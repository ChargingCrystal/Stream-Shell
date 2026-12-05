    /*
     * ============================================================
     * PER-PROVIDER SAFE MODE
     * ============================================================
     * Isolation switch for provider-specific DOM/UI manipulation.
     * Provider API, Continue/Resume, Now Playing and other shell basics
     * remain alive so Diagnostics can distinguish provider failures from
     * Stream Shell presentation/automation failures.
     */
    const PROVIDER_SAFE_MODE_KEY_PREFIX = "streamShellProviderSafeMode_";
    const PROVIDER_SAFE_MODE_ROOT_ATTRIBUTE = "data-stream-shell-safe-mode";

    let providerSafeModeProvider = null;
    let providerSafeModeEnabled = false;
    let providerSafeModeInitialized = false;
    let providerSafeModeChangedAt = null;
    let providerSafeModeRevision = 0;

    function getProviderSafeModeStorageKey(provider) {
        return `${PROVIDER_SAFE_MODE_KEY_PREFIX}${provider}`;
    }

    function isProviderSafeModeEnabled(provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)()) {
        return Boolean(
            provider &&
            providerSafeModeInitialized &&
            providerSafeModeProvider === provider &&
            providerSafeModeEnabled
        );
    }

    function getProviderSafeModeState(provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)()) {
        return {
            supported: Boolean(provider && (0, ssPlayerPorts.bootstrap.readPlayerProviderLabel)(provider)),
            provider: provider || null,
            enabled: isProviderSafeModeEnabled(provider),
            initialized: providerSafeModeInitialized,
            storageKey: provider ? getProviderSafeModeStorageKey(provider) : null,
            changedAt: providerSafeModeChangedAt
        };
    }

    function setProviderSafeModeMarker(provider, enabled) {
        const root = document.documentElement;
        if (!root) return;

        if (enabled) {
            root.setAttribute(PROVIDER_SAFE_MODE_ROOT_ATTRIBUTE, provider);
        } else {
            root.removeAttribute(PROVIDER_SAFE_MODE_ROOT_ATTRIBUTE);
        }
    }

    function commitProviderSafeMode(provider, enabled) {
        const next = enabled === true;
        const wasInitialized = providerSafeModeInitialized;
        const changed = providerSafeModeProvider !== provider ||
            providerSafeModeEnabled !== next ||
            !wasInitialized;

        providerSafeModeProvider = provider;
        providerSafeModeEnabled = next;
        providerSafeModeInitialized = true;
        if (changed) {
            providerSafeModeChangedAt = Date.now();
            providerSafeModeRevision++;
        }
        const revision = providerSafeModeRevision;

        setProviderSafeModeMarker(provider, next);
        return { next, changed, wasInitialized, revision };
    }

    function isProviderSafeModeRevisionCurrent(revision) {
        return revision === providerSafeModeRevision;
    }

