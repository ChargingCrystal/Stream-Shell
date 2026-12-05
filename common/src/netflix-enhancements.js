    /*
     * ============================================================
     * NETFLIX ENHANCEMENTS
     * ============================================================
     * Settings + scheduling lifecycle only. Netflix DOM knowledge now
     * lives in the dedicated Provider API adapter.
     */

    const NETFLIX_ENHANCEMENT_DEFAULTS = {
        streamShellNetflixAutoSkipIntro: false,
        streamShellNetflixAutoSkipRecap: false,
        streamShellNetflixAutoNextEpisode: false,
        streamShellNetflixContinueWatching: true
    };

    let netflixEnhancementSettings = {
        ...NETFLIX_ENHANCEMENT_DEFAULTS
    };

    let netflixEnhancementObserver = null;
    let netflixEnhancementObserverActive = false;
    let netflixEnhancementTimer = null;
    let netflixEnhancementScheduleTimer = null;

    function runNetflixEnhancements() {
        const automation = (0, ssPlayerPorts.providerApi.getProviderAdapter)("netflix")
            ?.extensions
            ?.automation;

        if (typeof automation?.run !== "function") {
            return false;
        }

        try {
            return automation.run(netflixEnhancementSettings) === true;
        } catch {
            return false;
        }
    }

    function scheduleNetflixEnhancementRun() {
        if (netflixEnhancementScheduleTimer) {
            return;
        }

        netflixEnhancementScheduleTimer = setTimeout(
            () => {
                netflixEnhancementScheduleTimer = null;
                runNetflixEnhancements();
            },
            100
        );
    }


    function syncNetflixEnhancementObserver() {
        if (typeof MutationObserver !== "function") {
            return false;
        }

        const automationEnabled = Boolean(
            netflixEnhancementSettings.streamShellNetflixAutoSkipIntro ||
            netflixEnhancementSettings.streamShellNetflixAutoSkipRecap ||
            netflixEnhancementSettings.streamShellNetflixAutoNextEpisode ||
            netflixEnhancementSettings.streamShellNetflixContinueWatching
        );

        const shouldObserve =
            automationEnabled &&
            !(0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)("netflix") &&
            (0, ssPlayerPorts.providerApi.shouldProviderResourceObserveDom)();

        if (!netflixEnhancementObserver) {
            netflixEnhancementObserver = new MutationObserver(
                scheduleNetflixEnhancementRun
            );
        }

        if (shouldObserve && !netflixEnhancementObserverActive) {
            netflixEnhancementObserver.observe(
                document.documentElement,
                {
                    childList: true,
                    subtree: true
                }
            );
            netflixEnhancementObserverActive = true;
            return true;
        }

        if (!shouldObserve && netflixEnhancementObserverActive) {
            netflixEnhancementObserver.disconnect();
            netflixEnhancementObserverActive = false;
        }

        return netflixEnhancementObserverActive;
    }

    function suspendNetflixFeaturesForSafeMode() {
        document.documentElement?.removeAttribute("data-stream-shell-netflix-wallpaper");
        try { syncNetflixEnhancementObserver(); } catch {}
    }

    function restoreNetflixFeaturesAfterSafeMode() {
        try { syncNetflixEnhancementObserver(); } catch {}
        try { runNetflixEnhancements(); } catch {}
    }

    async function reloadNetflixEnhancementSettings() {
        const stored = await chrome.storage.local.get(Object.keys(NETFLIX_ENHANCEMENT_DEFAULTS));
        netflixEnhancementSettings = { ...NETFLIX_ENHANCEMENT_DEFAULTS, ...stored };
    }

    async function startNetflixEnhancements() {
        if ((0, ssPlayerPorts.nowPlaying.getCurrentProvider)() !== "netflix") return;
        return (0, ssPlayerPorts.providerApi.startProviderFeatureOnce)(`netflix-enhancements:${(0, ssPlayerPorts.nowPlaying.getCurrentProvider)()}`, async () => {
        if ((0, ssPlayerPorts.nowPlaying.getCurrentProvider)() !== "netflix") {
            return;
        }

        try {
            await reloadNetflixEnhancementSettings();
        } catch {
        }

        chrome.storage.onChanged.addListener(
            (changes, areaName) => {
                if (areaName !== "local") {
                    return;
                }

                let relevant = false;

                for (const [key, change] of Object.entries(changes)) {
                    if (!Object.prototype.hasOwnProperty.call(
                        NETFLIX_ENHANCEMENT_DEFAULTS,
                        key
                    )) {
                        continue;
                    }

                    netflixEnhancementSettings[key] = change.newValue === undefined
                        ? NETFLIX_ENHANCEMENT_DEFAULTS[key]
                        : change.newValue;
                    relevant = true;
                }

                if (relevant) {
                    syncNetflixEnhancementObserver();
                    scheduleNetflixEnhancementRun();
                    (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)("netflixAutomationSettings");
                }
            }
        );

        syncNetflixEnhancementObserver();

        netflixEnhancementTimer = (0, ssPlayerPorts.providerApi.createProviderResourceLoop)(
            "netflix-enhancements",
            runNetflixEnhancements,
            750,
            "dom"
        );

        (0, ssPlayerPorts.providerApi.onProviderResourceGovernorChange)((next, previous) => {
            // A focus-only or playback-rate state update does not change
            // whether Netflix's DOM observer may run. Avoid rechecking the
            // same full-document DOM on every Opera/window focus event.
            if (
                previous &&
                next?.domObserversAllowed === previous.domObserversAllowed
            ) {
                return;
            }

            syncNetflixEnhancementObserver();
            if (next?.domObserversAllowed === true) {
                scheduleNetflixEnhancementRun();
            }
        });

        runNetflixEnhancements();
        });
    }
