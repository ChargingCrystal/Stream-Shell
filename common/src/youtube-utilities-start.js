    function clearYouTubeSafeModeState() {
        const root = document.documentElement;
        if (!root) return;

        root.removeAttribute("data-stream-shell-youtube-theme");
        root.removeAttribute("data-stream-shell-youtube-extras");
        root.removeAttribute("data-stream-shell-youtube-top-ui");

        for (const attribute of Object.values(YOUTUBE_CLEANUP_SETTINGS)) {
            root.removeAttribute(attribute);
        }

        try { (0, ssPlayerPorts.windowed.clearYouTubeTopUiTimer)(); } catch {}
        try { (0, ssPlayerPorts.windowed.restoreYouTubeTheaterModeIfNeeded)(); } catch {}
        try { clearYouTubeTextCleanupTargets(); } catch {}
        try { restoreYouTubeUploadDate(); } catch {}
        try { clearYouTubeShortsLikeIcons(); } catch {}

        const video = (0, ssPlayerPorts.nowPlaying.getPrimaryVideo)();
        if (video) {
            try {
                video.loop = location.pathname.startsWith("/shorts/");
            } catch {
            }
        }
    }

    function suspendYouTubeFeaturesForSafeMode() {
        clearYouTubeSafeModeState();
        try { disconnectYouTubeRuntimeObservers(); } catch {}
        try { clearYouTubeUtilityDomTimer(); } catch {}
        try { cancelYouTubeUtilitySettlePasses(); } catch {}
    }

    function restoreYouTubeFeaturesAfterSafeMode() {
        try { setYouTubeThemeMarker(); } catch {}
        try { syncYouTubeCleanupMarkers(); } catch {}
        try { syncYouTubeRuntimeObservers(); } catch {}
        try { handleYouTubeUtilityNavigation(); } catch {}
    }

    async function reloadYouTubeUtilitySettings() {
        const stored = await chrome.storage.local.get(Object.keys(YOUTUBE_UTILITY_DEFAULTS));
        youtubeUtilitySettings = { ...YOUTUBE_UTILITY_DEFAULTS, ...stored };
    }

    async function startYouTubeUtilities() {
        if ((0, ssPlayerPorts.nowPlaying.getCurrentProvider)() !== "youtube") return;
        return (0, ssPlayerPorts.providerApi.startProviderFeatureOnce)(`youtube-utilities:${(0, ssPlayerPorts.nowPlaying.getCurrentProvider)()}`, async () => {
        if (
            (0, ssPlayerPorts.nowPlaying.getCurrentProvider)() !==
                "youtube"
        ) {
            return;
        }


        try {
            await reloadYouTubeUtilitySettings();
        } catch {
        }


        setYouTubeThemeMarker();
        syncYouTubeCleanupMarkers();
        handleYouTubeUtilityNavigation();


        chrome.storage.onChanged.addListener(
            (
                changes,
                areaName
            ) => {
                if (
                    areaName !==
                        "local"
                ) {
                    return;
                }


                let relevant =
                    false;


                for (
                    const [key, change]
                    of Object.entries(
                        changes
                    )
                ) {
                    if (
                        !Object.prototype.hasOwnProperty.call(
                            YOUTUBE_UTILITY_DEFAULTS,
                            key
                        )
                    ) {
                        continue;
                    }


                    youtubeUtilitySettings[key] =
                        change.newValue ===
                            undefined
                            ? YOUTUBE_UTILITY_DEFAULTS[key]
                            : change.newValue;


                    relevant =
                        true;
                }


                if (
                    !relevant
                ) {
                    return;
                }


                setYouTubeThemeMarker();
                syncYouTubeCleanupMarkers();
                applyYouTubeUploadDate();
                syncYouTubeLoopSetting();
                dismissYouTubeContinueWatching();
                scheduleYouTubePreferredQuality();


                (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)(
                    "youtubeUtilities",
                    {
                        reason: "settings"
                    }
                );
            }
        );


        document.addEventListener(
            "yt-navigate-finish",
            handleYouTubeUtilityNavigation,
            true
        );


        document.addEventListener(
            "yt-popup-opened",
            () => {
                scheduleYouTubeUtilityDomSync(
                    "popup",
                    0
                );
            },
            true
        );


        document.addEventListener(
            "loadedmetadata",
            () => {
                if (
                    !(0, ssPlayerPorts.providerApi.shouldProviderResourceObserveDom)()
                ) {
                    return;
                }


                applyYouTubePreferredQuality(
                    true
                );


                applyYouTubeUploadDate();
                syncYouTubeLoopSetting();
            },
            true
        );


        syncYouTubeRuntimeObservers();


        (0, ssPlayerPorts.providerApi.onProviderResourceGovernorChange)(
            (state, previous) => {
                // Provider focus or playback-rate changes need not restart
                // five SPA settle passes while DOM observing remains allowed.
                // Actual SPA navigation uses its own rebinding path.
                if (
                    previous &&
                    state?.domObserversAllowed === previous.domObserversAllowed
                ) {
                    return;
                }

                if (
                    state?.domObserversAllowed ===
                        true
                ) {
                    syncYouTubeRuntimeObservers();
                    scheduleYouTubeNavigationSettle();

                } else {
                    clearYouTubeUtilityDomTimer();
                    cancelYouTubeUtilitySettlePasses();
                    disconnectYouTubeRuntimeObservers();
                }
            }
        );


        youtubeAutoLikeTimer =
            (0, ssPlayerPorts.providerApi.createProviderResourceLoop)(
                "youtube-auto-like",
                () => {
                    if (
                        (0, ssPlayerPorts.providerApi.shouldProviderResourceObserveDom)()
                    ) {
                        runYouTubeAutoLike();
                    }
                },
                1000,
                "dom"
            );
        });
    }

