    let providerSafeModeStorageBound = false;

    function clearProviderInvasiveState(provider) {
        try { (0, ssPlayerPorts.windowed.syncWindowedPlayerMode)(provider, false); } catch {}
        (0, ssPlayerPorts.playback.clearPlaybackSubtitlePresentation)();
        try { (0, ssPlayerPorts.playback.syncPlaybackUtilities)(provider); } catch {}

        switch (provider) {
            case "youtube":
                (0, ssPlayerPorts.youtube.suspendYouTubeFeaturesForSafeMode)();
                break;
            case "netflix":
                (0, ssPlayerPorts.netflix.suspendNetflixFeaturesForSafeMode)();
                break;
            case "prime":
                (0, ssPlayerPorts.prime.suspendPrimeFeaturesForSafeMode)();
                break;
            case "crunchyroll":
                (0, ssPlayerPorts.crunchyroll.suspendCrunchyrollFeaturesForSafeMode)();
                break;
        }
    }

    async function restoreProviderInvasiveState(provider, revision) {
        try {
            await (0, ssPlayerPorts.windowed.restoreWindowedPlayerSettings)(provider);
        } catch {
        }

        // A newer Safe Mode transition owns provider restoration now.
        if (!(0, ssPlayerPorts.safeModeState.isProviderSafeModeRevisionCurrent)(revision)) return;

        try { (0, ssPlayerPorts.playback.syncPlaybackUtilities)(provider); } catch {}

        if (provider === "youtube") {
            (0, ssPlayerPorts.youtube.restoreYouTubeFeaturesAfterSafeMode)();
        } else if (provider === "netflix") {
            (0, ssPlayerPorts.netflix.restoreNetflixFeaturesAfterSafeMode)();
        } else if (provider === "prime") {
            (0, ssPlayerPorts.prime.syncPrimeSafeModeFeatures)();
        } else if (provider === "crunchyroll") {
            try {
                const adapter = (0, ssPlayerPorts.providerApi.getProviderAdapter)("crunchyroll");
                adapter?.extensions?.enhancements?.syncSettings?.();
                await adapter?.extensions?.skipEvents?.load?.(true);
            } catch {
            }
        } else if (provider === "disney") {
            try {
                (0, ssPlayerPorts.providerApi.getProviderAdapter)("disney")
                    ?.extensions
                    ?.subtitleStyling
                    ?.sync?.();
            } catch {
            }
        }
    }

    async function applyProviderSafeModeState(provider, enabled, reason = "runtime") {
        const { next, changed, wasInitialized, revision } =
            (0, ssPlayerPorts.safeModeState.commitProviderSafeMode)(provider, enabled);


        if (next) {
            clearProviderInvasiveState(provider);
        } else if (changed && wasInitialized) {
            await restoreProviderInvasiveState(provider, revision);
        }

        if ((0, ssPlayerPorts.safeModeState.isProviderSafeModeRevisionCurrent)(revision) && changed && (wasInitialized || next)) {
            (0, ssPlayerPorts.bootstrap.recordProviderFlightEvent)(next ? "enabled" : "disabled", {
                category: "safe-mode",
                provider,
                detail: { reason }
            });

            try {
                (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)("safeMode", {
                    enabled: next,
                    reason
                });
            } catch {
            }
        }

        return (0, ssPlayerPorts.safeModeState.getProviderSafeModeState)(provider);
    }

    async function initializeProviderSafeMode() {
        const provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)();
        if (!provider) return (0, ssPlayerPorts.safeModeState.getProviderSafeModeState)(null);

        const storageKey = (0, ssPlayerPorts.safeModeState.getProviderSafeModeStorageKey)(provider);
        let enabled = false;

        try {
            const stored = await chrome.storage.local.get(storageKey);
            enabled = stored[storageKey] === true;
        } catch {
        }

        await applyProviderSafeModeState(provider, enabled, "startup");

        if (!providerSafeModeStorageBound) {
            providerSafeModeStorageBound = true;
            chrome.storage.onChanged.addListener((changes, areaName) => {
                if (
                    areaName !== "local" ||
                    !Object.prototype.hasOwnProperty.call(changes, storageKey)
                ) {
                    return;
                }

                applyProviderSafeModeState(
                    provider,
                    changes[storageKey]?.newValue === true,
                    "settings"
                ).catch(() => {});
            });
        }

        return (0, ssPlayerPorts.safeModeState.getProviderSafeModeState)(provider);
    }
