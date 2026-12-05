    /*
     * ============================================================
     * DISNEY+ PROVIDER ADAPTER
     * ============================================================
     * Owns the Disney+-specific watch-route/title/subtitle contract.
     * The subtitle renderer is still styled by shared CSS, but marker and
     * runtime state now live behind the provider adapter instead of the
     * generic playback utility layer knowing Disney+ details directly.
     */

    let disneyAdapterNavigationTimer = null;

    const DISNEY_ADAPTER_TITLE_SELECTORS = [
        '[data-testid="title"]',
        '[class*="player"] h1',
        '[class*="Player"] h1'
    ];

    const DISNEY_ADAPTER_SUBTITLE_SELECTORS = [
        'span.dss-subtitle-renderer-cue',
        '.dss-subtitle-renderer-cue-window',
        '.dss-subtitle-renderer-line'
    ];

    function isDisneyAdapterWatchContext() {
        const path = String(window.location.pathname || "");
        return (
            path.includes("/video/") ||
            path.includes("/play/")
        ) && Boolean((0, ssPlayerPorts.nowPlaying.getPrimaryVideo)());
    }

    function getDisneyAdapterTitle() {
        return (0, ssPlayerPorts.nowPlaying.cleanProviderTitle)(
            (0, ssPlayerPorts.nowPlaying.getTextFromSelectors)(DISNEY_ADAPTER_TITLE_SELECTORS) ||
            (0, ssPlayerPorts.nowPlaying.getMetaContent)('meta[property="og:title"]') ||
            document.title,
            "disney"
        );
    }

    function setDisneyAdapterBooleanMarker(attribute, enabled) {
        const root = document.documentElement;
        if (!root) return false;

        if (enabled) {
            root.setAttribute(attribute, "true");
        } else {
            root.removeAttribute(attribute);
        }

        return true;
    }

    function syncDisneyAdapterSubtitleStyling() {
        const root = document.documentElement;
        if (!root) return false;

        if ((0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)("disney")) {
            (0, ssPlayerPorts.playback.clearPlaybackSubtitlePresentation)();
            (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)("disneySubtitleStyling", {
                enabled: false,
                anarchy: false,
                safeMode: true
            });
            return true;
        }

        const anarchy = (0, ssPlayerPorts.playback.subtitleAnarchyEnabled)("disney");
        const preferences = (0, ssPlayerPorts.playback.getPlaybackSubtitlePreferences)("disney");
        const enabled = anarchy || preferences.overrideEnabled;

        setDisneyAdapterBooleanMarker(
            "data-stream-shell-subtitle-override",
            enabled
        );
        root.setAttribute(
            "data-stream-shell-subtitle-provider",
            "disney"
        );

        if (!anarchy) {
            root.style.setProperty(
                "--stream-shell-subtitle-scale",
                String((0, ssPlayerPorts.playback.normalizeSubtitleScale)(
                    preferences.scale
                ))
            );
            root.style.setProperty(
                "--stream-shell-subtitle-color",
                (0, ssPlayerPorts.playback.normalizeSubtitleColor)(
                    preferences.color
                )
            );
        }

        const font = String(
            preferences.font || "default"
        );
        const stack = (0, ssPlayerPorts.playback.getSubtitleFontStack)(font);

        setDisneyAdapterBooleanMarker(
            "data-stream-shell-subtitle-font-override",
            Boolean(stack)
        );

        if (stack) {
            root.style.setProperty(
                "--stream-shell-subtitle-font",
                stack
            );
        } else {
            root.style.removeProperty(
                "--stream-shell-subtitle-font"
            );
        }

        (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)("disneySubtitleStyling", {
            enabled,
            anarchy
        });

        return true;
    }

    function getDisneyAdapterExtensionState() {
        const root = document.documentElement;
        const title = getDisneyAdapterTitle();
        const safeMode = (0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)("disney");
        const subtitleNodes = document.querySelectorAll(
            DISNEY_ADAPTER_SUBTITLE_SELECTORS.join(",")
        ).length;
        const marker = root?.getAttribute(
            "data-stream-shell-subtitle-override"
        ) || null;
        const providerMarker = root?.getAttribute(
            "data-stream-shell-subtitle-provider"
        ) || null;
        const fontMarker = root?.getAttribute(
            "data-stream-shell-subtitle-font-override"
        ) || null;

        const preferences = (0, ssPlayerPorts.playback.getPlaybackSubtitlePreferences)("disney");

        return {
            safeMode,
            metadata: {
                titleAvailable: Boolean(title),
                source: title ? "player-or-page-dom" : "waiting"
            },
            subtitles: {
                enabled: !safeMode && preferences.overrideEnabled,
                configuredEnabled: preferences.overrideEnabled,
                anarchy: !safeMode && preferences.anarchyEnabled,
                configuredAnarchy: preferences.anarchyEnabled,
                suppressed: safeMode,
                marker: marker === "true",
                providerMarker,
                fontMarker: fontMarker === "true",
                configuredScale: String(
                    preferences.scale ?? "1"
                ),
                configuredColor: String(
                    preferences.color || "#ffffff"
                ),
                configuredFont: String(
                    preferences.font || "default"
                ),
                appliedScale: root?.style?.getPropertyValue(
                    "--stream-shell-subtitle-scale"
                ) || null,
                appliedColor: root?.style?.getPropertyValue(
                    "--stream-shell-subtitle-color"
                ) || null,
                cueNodes: subtitleNodes
            },
            rootReady: Boolean(root),
            watchContext: isDisneyAdapterWatchContext()
        };
    }

    function getDisneyAdapterExtensionCapabilities({ watchContext }) {
        const state = getDisneyAdapterExtensionState();
        const subtitleEnabled = state.subtitles.enabled ||
            state.subtitles.anarchy;

        return {
            titleMetadata: (0, ssPlayerPorts.providerApi.makeCapability)(
                true,
                state.metadata.titleAvailable,
                state.metadata.titleAvailable ? "ready" : "waiting"
            ),
            subtitleStyling: (0, ssPlayerPorts.providerApi.makeCapability)(
                true,
                state.rootReady,
                state.subtitles.anarchy
                    ? "anarchy"
                    : (subtitleEnabled
                        ? `on · ${state.subtitles.configuredScale}x`
                        : "off"),
                state.subtitles.cueNodes > 0
                    ? `${state.subtitles.cueNodes} cue node(s)`
                    : "cue DOM not currently visible"
            ),
            playerRoute: (0, ssPlayerPorts.providerApi.makeCapability)(
                true,
                watchContext,
                watchContext ? "active" : "inactive"
            )
        };
    }

    function startDisneyAdapterNavigationWatch(
        emitState,
        applyPendingResume
    ) {
        if (disneyAdapterNavigationTimer) return;

        let lastUrl = String(location.href || "");

        disneyAdapterNavigationTimer = (0, ssPlayerPorts.providerApi.createProviderResourceLoop)(
            "disney-navigation",
            () => {
                const nextUrl = String(location.href || "");
                if (nextUrl === lastUrl) return;

                lastUrl = nextUrl;
                emitState?.("disney-navigation");
                setTimeout(
                    () => applyPendingResume?.(),
                    80
                );
            },
            750,
            "navigation"
        );
    }

    function createDisneyProviderAdapter(baseAdapter) {
        const extensions = {
            subtitleStyling: {
                sync: syncDisneyAdapterSubtitleStyling,
                getState: () => getDisneyAdapterExtensionState().subtitles
            },
            metadata: {
                getState: () => getDisneyAdapterExtensionState().metadata
            }
        };

        const adapter = {
            ...baseAdapter,
            adapterKind: "disney",
            resumeStrategy: "clean-player-url + pending-seek (unverified)",
            linkResolverStrategy: "canonical provider fallback (identity mapping unverified)",
            resumeConfirmation: {
                delayMs: 350,
                checks: 2,
                toleranceSeconds: 5
            },
            extensions,
            isWatchContext: isDisneyAdapterWatchContext,
            getTitle: async () => getDisneyAdapterTitle(),
            getExtensionState: getDisneyAdapterExtensionState,
            bindProviderApiEvents({ emitState, applyPendingResume }) {
                startDisneyAdapterNavigationWatch(
                    emitState,
                    applyPendingResume
                );
            }
        };

        adapter.getExtensionCapabilities = context =>
            getDisneyAdapterExtensionCapabilities(context);

        return adapter;
    }

    (0, ssPlayerPorts.providerApi.registerProviderAdapter)(
        "disney",
        createDisneyProviderAdapter
    );
