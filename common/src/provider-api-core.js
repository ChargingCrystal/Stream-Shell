    /*
     * ============================================================
     * PROVIDER API CORE
     * ============================================================
     * Stable shell-facing contract above provider DOM details.
     * Shared contract, adapter registry and generic playback primitives.
     * Provider-specific DOM/state belongs in dedicated provider adapters.
     */

    const STREAM_SHELL_PROVIDER_API_VERSION = 1;
    const CONTINUE_WATCHING_COMPLETE_PERCENT_STORAGE_KEY = "streamShellContinueWatchingCompletePercent";
    const CONTINUE_WATCHING_DEFAULT_COMPLETE_PERCENT = 95;
    let continueWatchingCompletePercent = CONTINUE_WATCHING_DEFAULT_COMPLETE_PERCENT;
    const PENDING_RESUME_KEY_PREFIX = "streamShellPendingResume_";

    const providerApiListeners = new Map();
    const providerAdapterFactories = new Map();
    const providerAdapterInstances = new Map();
    let providerApiStarted = false;
    let providerApiProgressEventAt = 0;
    let providerApiSelfTestTimer = null;
    let providerApiResumeRunning = false;
    let providerApiLastLaunchSelfTestStartedAt = null;
    let providerApiLastResumeFlightKey = "";
    let providerApiResumeGeneration = 0;

    function isContinueWatchingComplete(progressPercent) {
        return progressPercent >= continueWatchingCompletePercent;
    }

    function setContinueWatchingCompletePercent(value) {
        continueWatchingCompletePercent = (0, ssPlayerPorts.shared.normalizeContinueWatchingCompletePercent)(
            value,
            CONTINUE_WATCHING_DEFAULT_COMPLETE_PERCENT
        );
        return continueWatchingCompletePercent;
    }

    async function initializeContinueWatchingCompletePercent() {
        try {
            const stored = await chrome.storage.local.get(
                CONTINUE_WATCHING_COMPLETE_PERCENT_STORAGE_KEY
            );
            return setContinueWatchingCompletePercent(
                stored[CONTINUE_WATCHING_COMPLETE_PERCENT_STORAGE_KEY]
            );
        } catch {
            return setContinueWatchingCompletePercent(
                CONTINUE_WATCHING_DEFAULT_COMPLETE_PERCENT
            );
        }
    }

    function providerApiOn(type, listener) {
        if (typeof listener !== "function") return () => {};
        const listeners = providerApiListeners.get(type) || new Set();
        listeners.add(listener);
        providerApiListeners.set(type, listeners);
        return () => listeners.delete(listener);
    }

    function providerApiEmit(type, detail = {}) {
        const listeners = providerApiListeners.get(type);
        if (!listeners) return;
        for (const listener of [...listeners]) {
            try {
                listener(detail);
            } catch {
            }
        }
    }

    function registerProviderAdapter(provider, factory) {
        if (!provider || !(0, ssPlayerPorts.bootstrap.readPlayerProviderLabel)(provider) || typeof factory !== "function") {
            return false;
        }

        providerAdapterFactories.set(provider, factory);
        providerAdapterInstances.delete(provider);
        return true;
    }

    function providerApiNotifyExtensionChange(name, detail = {}) {
        const provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)();
        if (!provider) return;

        providerApiEmit("extensionchange", {
            provider,
            name: String(name || "unknown"),
            ...detail
        });

        scheduleProviderApiSelfTest(`extension:${String(name || "unknown")}`, 350);
    }


    function makeCapability(supported, available, state = null, detail = null) {
        return {
            supported: supported === true,
            available: supported === true && available === true,
            state: state === undefined ? null : state,
            detail: detail === undefined ? null : detail
        };
    }


    function getProviderCapabilities(provider, adapter = null) {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        const playback = (0, ssPlayerPorts.nowPlaying.getPlaybackSnapshot)();
        const watchContext = Boolean(provider && (0, ssPlayerPorts.nowPlaying.isWatchContext)(provider));
        const hasDuration = Number.isFinite(playback.duration) && playback.duration > 0;

        return {
            common: {
                watchContext: makeCapability(true, watchContext, watchContext ? "active" : "inactive"),
                playback: makeCapability(true, Boolean(video), playback.playbackState),
                seek: makeCapability(true, Boolean(video) && hasDuration, Boolean(video) && hasDuration ? "ready" : "unavailable"),
                progress: makeCapability(true, Boolean(video) && hasDuration && Number.isFinite(playback.currentTime), Boolean(video) && hasDuration ? "ready" : "unavailable"),
                volume: makeCapability(true, Boolean(video), video ? "ready" : "unavailable"),
                playbackRate: makeCapability(true, Boolean(video), video ? "ready" : "unavailable"),
                resume: makeCapability(
                    true,
                    watchContext && Boolean(video) && hasDuration,
                    watchContext && Boolean(video) && hasDuration ? "ready" : "waiting",
                    adapter?.resumeStrategy || "pending-seek"
                ),
                linkResolver: makeCapability(
                    true,
                    typeof adapter?.resolveMediaUrl === "function",
                    typeof adapter?.resolveMediaUrl === "function" ? "ready" : "unavailable",
                    adapter?.linkResolverStrategy || "identity + canonical fallback"
                )
            },
            extensions: typeof adapter?.getExtensionCapabilities === "function"
                ? adapter.getExtensionCapabilities({
                    watchContext,
                    video,
                    playback
                })
                : {}
        };
    }

    async function getProviderMediaSnapshot(
        provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)(),
        adapter = null
    ) {
        const resolvedAdapter = adapter || getProviderAdapter(provider);
        const watchContext = resolvedAdapter?.isWatchContext?.() === true;
        if (!provider || !watchContext) return null;

        const title = await (
            typeof resolvedAdapter?.getTitle === "function"
                ? resolvedAdapter.getTitle()
                : (0, ssPlayerPorts.nowPlaying.getProviderTitle)(provider)
        );
        if (!title) return null;

        const image = await (
            typeof resolvedAdapter?.getArtwork === "function"
                ? resolvedAdapter.getArtwork()
                : (0, ssPlayerPorts.nowPlaying.getProviderArtwork)(provider)
        );
        const playback = typeof resolvedAdapter?.getPlayback === "function"
            ? resolvedAdapter.getPlayback()
            : (0, ssPlayerPorts.nowPlaying.getPlaybackSnapshot)();

        const resumeUrl = typeof resolvedAdapter?.getResumeUrl === "function"
            ? resolvedAdapter.getResumeUrl()
            : (0, ssPlayerPorts.shared.normalizeProviderResumeUrl)(provider, window.location.href);

        return {
            provider,
            title,
            image,
            url: resumeUrl || (0, ssPlayerPorts.shared.normalizeProviderResumeUrl)(provider, window.location.href),
            identity: resolvedAdapter?.getIdentity?.() || (0, ssPlayerPorts.shared.getProviderMediaIdentity)(provider, window.location.href),
            likeRatio: null,
            ...playback
        };
    }

    async function providerApiPlay() {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        if (!video) return false;
        await video.play();
        return true;
    }

    function providerApiPause() {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        if (!video) return false;
        video.pause();
        return true;
    }

    function providerApiSeekTo(seconds) {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        const value = Number(seconds);
        if (!video || !Number.isFinite(value)) return false;
        video.currentTime = (0, ssPlayerPorts.shared.clampProviderSeekTarget)(value, video.duration);
        return true;
    }

    function providerApiSeekBy(seconds) {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        return video ? providerApiSeekTo(video.currentTime + Number(seconds || 0)) : false;
    }

    function providerApiSetVolume(value) {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        const numeric = Number(value);
        if (!video || !Number.isFinite(numeric)) return false;
        video.volume = Math.max(0, Math.min(1, numeric));
        return true;
    }

    function providerApiToggleMute() {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        if (!video) return false;
        video.muted = !video.muted;
        return video.muted;
    }

    function providerApiSetPlaybackRate(value) {
        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        const numeric = Number(value);
        if (!video || !Number.isFinite(numeric) || numeric <= 0) return false;

        video.playbackRate = numeric;

        try {
            video.defaultPlaybackRate = numeric;
        } catch {
        }

        return true;
    }

    function createBaseProviderAdapter(provider, label) {
        const adapter = {
            id: provider,
            label,
            apiVersion: STREAM_SHELL_PROVIDER_API_VERSION,
            adapterKind: "generic",
            getUrl: () => window.location.href,
            getResumeUrl: () => (0, ssPlayerPorts.shared.normalizeProviderResumeUrl)(provider, window.location.href),
            getIdentity: () => (0, ssPlayerPorts.shared.getProviderMediaIdentity)(provider, window.location.href),
            linkResolverStrategy: "identity + canonical fallback",
            resolveMediaUrl: (identity, fallbackUrl = "") =>
                (0, ssPlayerPorts.shared.resolveProviderMediaLink)(
                    provider,
                    identity,
                    fallbackUrl,
                    window.location.origin
                ),
            isWatchContext: () => (0, ssPlayerPorts.nowPlaying.isWatchContext)(provider),
            getTitle: () => (0, ssPlayerPorts.nowPlaying.getProviderTitle)(provider),
            getArtwork: () => (0, ssPlayerPorts.nowPlaying.getProviderArtwork)(provider),
            getPlayback: () => (0, ssPlayerPorts.nowPlaying.getPlaybackSnapshot)(),
            getMediaSnapshot: () => getProviderMediaSnapshot(provider),
            play: providerApiPlay,
            pause: providerApiPause,
            seekTo: providerApiSeekTo,
            seekBy: providerApiSeekBy,
            setVolume: providerApiSetVolume,
            toggleMute: providerApiToggleMute,
            setPlaybackRate: providerApiSetPlaybackRate,
            extensions: {},
            getExtensionState: () => null
        };

        adapter.getCapabilities = () => getProviderCapabilities(provider, adapter);
        return adapter;
    }

    function rebuildProviderAdapterForRepair(provider) {
        providerAdapterInstances.delete(provider);
        const adapter = getProviderAdapter(provider);
        return adapter?.adapterKind === provider ? adapter : null;
    }

    function getProviderAdapter(provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)()) {
        const label = (0, ssPlayerPorts.bootstrap.readPlayerProviderLabel)(provider);
        if (!label) return null;

        if (providerAdapterInstances.has(provider)) {
            return providerAdapterInstances.get(provider);
        }

        const baseAdapter = createBaseProviderAdapter(provider, label);
        const factory = providerAdapterFactories.get(provider);
        let adapter = baseAdapter;

        if (factory) {
            try {
                adapter = factory(baseAdapter) || baseAdapter;
            } catch {
                adapter = baseAdapter;
            }
        }

        adapter.id = provider;
        adapter.label = adapter.label || label;
        adapter.apiVersion = STREAM_SHELL_PROVIDER_API_VERSION;
        adapter.adapterKind = String(adapter.adapterKind || "generic");
        // Rebind the inherited generic getter to the *resolved* adapter.
        // The base closure captures the base instance and misses extensions;
        // explicit factory overrides must still take precedence.
        if (
            typeof adapter.getCapabilities !== "function" ||
            adapter.getCapabilities === baseAdapter.getCapabilities
        ) {
            adapter.getCapabilities = () => getProviderCapabilities(provider, adapter);
        }
        adapter.extensions = adapter.extensions || {};
        for (const extension of Object.values(adapter.extensions)) {
            if (Array.isArray(extension?.storageKeys)) Object.freeze(extension.storageKeys);
            Object.freeze(extension);
        }
        Object.freeze(adapter.extensions);
        if (adapter.resumeConfirmation) Object.freeze(adapter.resumeConfirmation);
        Object.freeze(adapter);

        providerAdapterInstances.set(provider, adapter);

        (0, ssPlayerPorts.bootstrap.recordProviderFlightEvent)("initialized", {
            category: "adapter",
            provider,
            detail: {
                adapterKind: adapter.adapterKind,
                apiVersion: adapter.apiVersion
            }
        });

        return adapter;
    }

