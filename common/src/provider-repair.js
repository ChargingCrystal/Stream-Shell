    /*
     * ============================================================
     * PROVIDER SELF-HEAL / REPAIR
     * ============================================================
     * Targeted, provider-local recovery primitives used by Diagnostics.
     * No broad reinjection: repair escalates from marker/state resync to
     * adapter/runtime rebuild and only the background may reload a tab.
     */
    let providerRepairLastResult = null;

    const PROVIDER_REPAIR_ACTIONS = new Set([
        "restore-managed-marker",
        "clear-pending-resume",
        "resync-adapter",
        "resync-content-state",
        "reinitialize-runtime",
        "netflix-bridge-probe"
    ]);

    function setProviderRepairResult(provider, action, ok, detail = {}) {
        providerRepairLastResult = {
            provider,
            action,
            ok: ok === true,
            detail: detail && typeof detail === "object" ? detail : {},
            at: Date.now()
        };

        (0, ssPlayerPorts.bootstrap.recordProviderFlightEvent)(ok === true ? "completed" : "failed", {
            category: "repair",
            level: ok === true ? "info" : "error",
            provider,
            detail: {
                action,
                ...providerRepairLastResult.detail
            }
        });

        return providerRepairLastResult;
    }

    async function hydrateProviderFeatureRepairSettings(provider) {
        try {
            switch (provider) {
                case "youtube":
                    await (0, ssPlayerPorts.youtube.reloadYouTubeUtilitySettings)();
                    break;
                case "netflix":
                    await (0, ssPlayerPorts.netflix.reloadNetflixEnhancementSettings)();
                    break;
                case "prime":
                    await (0, ssPlayerPorts.prime.reloadPrimeSettings)();
                    break;
                case "crunchyroll":
                    await (0, ssPlayerPorts.crunchyroll.reloadCrunchyrollEnhancementSettings)();
                    break;
            }
        } catch {
            // A storage read failure leaves the provider settings in memory.
        }
    }

    async function applyProviderRepairState(provider, adapter) {
        (0, ssPlayerPorts.bootstrap.startManagedMarkerGuard)();
        await (0, ssPlayerPorts.windowed.restoreWindowedPlayerSettings)(provider, adapter);

        try {
            (0, ssPlayerPorts.playback.syncPlaybackUtilities)(provider);
        } catch {
        }

        if (provider === "youtube") {
            try { (0, ssPlayerPorts.youtube.setYouTubeThemeMarker)(); } catch {}
            try { (0, ssPlayerPorts.youtube.syncYouTubeCleanupMarkers)(); } catch {}
            try { (0, ssPlayerPorts.youtube.handleYouTubeUtilityNavigation)(); } catch {}
        } else if (provider === "netflix") {
            try { (0, ssPlayerPorts.netflix.runNetflixEnhancements)(); } catch {}
        } else if (provider === "prime") {
            try { (0, ssPlayerPorts.prime.syncPrimeEnhancementMarkers)(); } catch {}
            try { (0, ssPlayerPorts.prime.syncPrimeAutoSkipObserver)(); } catch {}
        } else if (provider === "crunchyroll") {
            try {
                adapter?.extensions?.enhancements?.syncSettings?.();
                await adapter?.extensions?.skipEvents?.load?.(true);
            } catch {
            }
        } else if (provider === "disney") {
            try {
                adapter?.extensions?.subtitleStyling?.sync?.();
            } catch {
            }
        }

        (0, ssPlayerPorts.providerApi.providerApiNotifyExtensionChange)("diagnosticsRepair", {
            repair: "content-state"
        });
        return true;
    }

    async function executeProviderRepair(action) {
        const provider = (0, ssPlayerPorts.nowPlaying.getCurrentProvider)();
        const normalizedAction = String(action || "");

        if (!provider || !PROVIDER_REPAIR_ACTIONS.has(normalizedAction)) {
            return setProviderRepairResult(
                provider || null,
                normalizedAction || "unknown",
                false,
                { reason: "unsupported-action" }
            );
        }

        (0, ssPlayerPorts.bootstrap.recordProviderFlightEvent)("requested", {
            category: "repair",
            provider,
            detail: { action: normalizedAction }
        });

        try {
            let detail = {};

            if (normalizedAction === "restore-managed-marker") {
                (0, ssPlayerPorts.bootstrap.startManagedMarkerGuard)();
                const restored = document.documentElement
                    ?.getAttribute("data-stream-shell") === "true";
                detail = { markerPresent: restored };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    restored,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }

            if (normalizedAction === "clear-pending-resume") {
                const cleared = await (0, ssPlayerPorts.providerApi.cancelPendingProviderResume)(
                    provider,
                    "diagnostics-repair"
                );
                detail = { cleared };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    cleared,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }

            if (normalizedAction === "netflix-bridge-probe") {
                if (provider !== "netflix") {
                    return setProviderRepairResult(
                        provider,
                        normalizedAction,
                        false,
                        { reason: "not-netflix" }
                    );
                }

                const bridgeReady = await (0, ssPlayerPorts.netflix.probeNetflixPlayerBridge)();
                detail = {
                    bridgeReady,
                    lastError: ssPlayerPorts.netflix.netflixPlayerBridgeLastError || null
                };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    bridgeReady,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }

            if (normalizedAction === "resync-adapter") {
                const adapter = (0, ssPlayerPorts.providerApi.rebuildProviderAdapterForRepair)(provider);
                const ok = Boolean(adapter);
                detail = {
                    adapterKind: adapter?.adapterKind || null,
                    apiVersion: adapter?.apiVersion || null
                };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    ok,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }

            if (normalizedAction === "resync-content-state") {
                const adapter = (0, ssPlayerPorts.providerApi.getProviderAdapter)(provider);
                const ok = await applyProviderRepairState(provider, adapter);
                detail = { adapterKind: adapter?.adapterKind || null };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    ok,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }

            if (normalizedAction === "reinitialize-runtime") {
                await (0, ssPlayerPorts.providerApi.initializeContinueWatchingCompletePercent)();
                await (0, ssPlayerPorts.playback.reloadPlaybackUtilitySettings)(provider);
                await hydrateProviderFeatureRepairSettings(provider);
                const adapter = (0, ssPlayerPorts.providerApi.rebuildProviderAdapterForRepair)(provider);
                const ok = Boolean(adapter) &&
                    await applyProviderRepairState(provider, adapter);
                detail = {
                    adapterKind: adapter?.adapterKind || null,
                    settingsRehydrated: true
                };
                const result = setProviderRepairResult(
                    provider,
                    normalizedAction,
                    ok,
                    detail
                );
                await (0, ssPlayerPorts.providerApi.publishProviderApiSelfTest)(`repair:${normalizedAction}`);
                return result;
            }
        } catch (error) {
            return setProviderRepairResult(
                provider,
                normalizedAction,
                false,
                { reason: String(error?.message || error || "repair-failed") }
            );
        }

        return setProviderRepairResult(
            provider,
            normalizedAction,
            false,
            { reason: "unhandled-action" }
        );
    }

    function getProviderRepairDiagnosticState(provider, context = {}) {
        const recommendations = [];
        const seen = new Set();
        const addRecommendation = (action, reason, severity = "warn") => {
            if (seen.has(action)) return;
            seen.add(action);
            recommendations.push({ action, reason, severity });
        };

        const managed = context.managed === true;
        const pendingResume = context.pendingResume || null;
        const currentIdentity = context.currentIdentity || null;
        const selfTest = context.selfTest || null;
        const extensionState = context.extensionState || {};
        const watchContext = selfTest?.watchContext === true;
        const pendingAgeMs = pendingResume?.requestedAt
            ? Math.max(0, Date.now() - Number(pendingResume.requestedAt))
            : null;
        const identityMismatch = Boolean(
            pendingResume?.identity &&
            currentIdentity &&
            pendingResume.identity !== currentIdentity
        );

        if (!managed) {
            addRecommendation(
                "restore-managed-marker",
                "Stream Shell managed marker is missing.",
                "error"
            );
        }

        if (pendingResume && (identityMismatch || pendingAgeMs > 60000)) {
            addRecommendation(
                "clear-pending-resume",
                identityMismatch
                    ? "Pending resume belongs to a different media identity."
                    : "Pending resume has remained unresolved for over 60 seconds.",
                "warn"
            );
        }

        const failures = Array.isArray(selfTest?.failures)
            ? selfTest.failures
            : [];
        if (failures.some(failure =>
            failure === "adapter-missing" ||
            failure === "api-version-mismatch" ||
            /adapter-not-registered$/.test(String(failure)) ||
            String(failure).startsWith("contract-missing:")
        )) {
            addRecommendation(
                "resync-adapter",
                "Provider API adapter contract is not healthy.",
                "error"
            );
        }

        let markerStateMismatch = false;
        const safeMode = (0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)(provider);
        if (!safeMode && provider === "youtube") {
            markerStateMismatch = Boolean(
                extensionState?.theme?.enabled &&
                !extensionState?.theme?.marker
            );
        } else if (!safeMode && provider === "prime") {
            markerStateMismatch = [
                extensionState?.uiFix,
                extensionState?.hideXray,
                extensionState?.hideOverlay
            ].some(state => state?.enabled === true && state?.marker !== true);
        } else if (!safeMode && provider === "crunchyroll") {
            markerStateMismatch = Boolean(
                extensionState?.spoilerProtection?.enabled &&
                !extensionState?.spoilerProtection?.marker
            );
        }

        if (markerStateMismatch) {
            addRecommendation(
                "resync-content-state",
                "Enabled provider feature state and DOM markers are out of sync.",
                "warn"
            );
        }

        if (provider === "netflix") {
            const bridge = extensionState?.playerBridge || {};
            if (
                bridge.lastError ||
                (watchContext && bridge.ready !== true)
            ) {
                addRecommendation(
                    "netflix-bridge-probe",
                    bridge.lastError
                        ? `Netflix player bridge reported ${bridge.lastError}.`
                        : "Netflix player bridge is not ready in watch context.",
                    "error"
                );
            }
        }

        if (selfTest?.ok === false && recommendations.length === 0) {
            addRecommendation(
                "reinitialize-runtime",
                "Provider self-test reports a fault without a narrower repair target.",
                "warn"
            );
        }

        const availableActions = [
            "resync-content-state",
            "reinitialize-runtime"
        ];
        if (!managed) availableActions.unshift("restore-managed-marker");
        if (pendingResume) availableActions.push("clear-pending-resume");
        if (provider === "netflix") availableActions.push("netflix-bridge-probe");
        if (failures.length) availableActions.push("resync-adapter");

        return {
            healthy: recommendations.length === 0,
            recommendations,
            availableActions: [...new Set(availableActions)],
            lastResult: providerRepairLastResult?.provider === provider
                ? providerRepairLastResult
                : null
        };
    }

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message?.type !== "stream-shell-provider-repair") return;

        executeProviderRepair(message.action)
            .then(sendResponse)
            .catch(error => sendResponse({
                ok: false,
                provider: (0, ssPlayerPorts.nowPlaying.getCurrentProvider)(),
                action: String(message.action || ""),
                detail: {
                    reason: String(error?.message || error || "repair-failed")
                },
                at: Date.now()
            }));

        return true;
    });
