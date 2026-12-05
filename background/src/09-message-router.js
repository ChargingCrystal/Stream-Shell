chrome.runtime.onMessage.addListener(
    (
        message,
        sender,
        sendResponse
    ) => {
        // Unexpected or malformed extension messages must not throw from the
        // background listener. Unknown message types are left to other listeners.
        if (message?.type === "library-storage") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid library storage sender." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.libraryStorage.requestLibraryStorage)(message.store, message.action, message.args),
                { success: result => ({ ok: true, result }) });
        }

        if (message?.type === "direct-links") {
            if (!isShellHomeUiSender(sender) || !["get", "merge", "import", "remove"].includes(message.action)) {
                sendResponse({ ok: false, error: "Invalid Direct Links request." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.links.requestDirectLinks)(message.action, message.payload),
                { success: result => ({ ok: true, result }) });
        }

        if (message?.type === "continue-watching-write") {
            const { action, payload } = message;
            const senderUrl = sender.url || sender.tab?.url;
            const allowed = action === "progress"
                ? sender.frameId === 0 && (0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(payload?.provider, senderUrl)
                : isShellHomeUiSender(sender) && ["prune", "remove", "replace", "merge", "import", "clear"].includes(action);
            if (!allowed) {
                sendResponse({ ok: false, error: "Invalid Continue Watching request." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.continueStore.writeContinueWatchingList)(action, payload),
                { success: result => ({ ok: true, result }) });
        }

        if (!message || typeof message !== "object" || typeof message.type !== "string") {
            return false;
        }

        if (
            message.type ===
                "kill-stream-shell" ||

            message.type ===
                "dashboard-kill-stream-shell"
        ) {
            if (
                message.type ===
                    "dashboard-kill-stream-shell" &&

                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            (0, ssBackgroundPorts.shutdown.killStreamShell)()
                .catch(
                    error => {
                        console.error(
                            "Kill switch failed:",
                            error
                        );
                    }
                );

            return;
        }


        if (
            message.type === "popup-has-direct-link" ||
            message.type ===
                "popup-open-shell" ||
            message.type ===
                "popup-open-direct" ||
            message.type ===
                "popup-save-direct-link"
        ) {
            if (
                !isPopupSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid popup sender."
                });

                return;
            }


            if (message.type === "popup-has-direct-link") {
                return streamShellRespondAsync(sendResponse, () =>
                    (0, ssBackgroundPorts.links.requestDirectLinks)("has", message.url),
                    { success: exists => ({ ok: true, exists }) });
            }

            if (
                message.type ===
                "popup-save-direct-link"
            ) {
                (0, ssBackgroundPorts.links.saveDirectLinkFromBrowser)(
                    message.url,
                    message.title
                )
                    .then(
                        saved => {
                            sendResponse({
                                ok:
                                    Boolean(
                                        saved
                                    )
                            });
                        }
                    )
                    .catch(
                        error => {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    error.message
                            });
                        }
                    );

                return true;
            }


            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.workspace.openWorkspaceFromPopup)(message.type === "popup-open-direct"),
                { success: () => ({ ok: true }) });
        }


        if (message.type === "dashboard-settings-visibility") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.titlebar.setTitlebarSettingsOpen)(message.open === true),
                { success: () => ({ ok: true }), failure: () => ({ ok: false }) }
            );
        }


        if (
            message.type ===
                "provider-fullscreen-state"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.windowId)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) {
                        sendResponse({ ok: false });
                        return;
                    }

                    await (0, ssBackgroundPorts.titlebar.updateTitlebarFullscreenState)(
                        sender.tab.windowId, message.active === true);
                    sendResponse({ ok: true });
                })
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
                "provider-volume-fullscreen-bridge"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.id) ||
                !Number.isInteger(sender.tab.windowId) ||
                (
                    message.action !== "suspend" &&
                    message.action !== "resume"
                )
            ) {
                sendResponse({
                    ok: false,
                    suspended: false,
                    resumed: false
                });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(managed => {
                    if (!managed) {
                        sendResponse({
                            ok: false,
                            suspended: false,
                            resumed: false
                        });
                        return;
                    }

                    const operation =
                        message.action === "suspend"
                            ? (0, ssBackgroundPorts.audio.suspendVolumeCaptureForFullscreen)(sender.tab.id)
                            : (0, ssBackgroundPorts.audio.resumeVolumeCaptureAfterFullscreen)(sender.tab.id);

                    return operation.then(sendResponse);
                })
                .catch(error => {
                    sendResponse({
                        ok: false,
                        suspended: false,
                        resumed: false,
                        error: String(error?.message || error || "Fullscreen audio bridge failed.")
                    });
                });

            return true;
        }


        if (
            message.type ===
                "stream-shell-flight-event"
        ) {
            const event = message.event || {};
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.windowId) ||
                !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(event.provider)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(managed => {
                    if (!managed) {
                        sendResponse({ ok: false });
                        return;
                    }

                    return (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                        source: "provider",
                        category: event.category,
                        action: event.action,
                        level: event.level,
                        provider: event.provider,
                        detail: event.detail
                    }).then(() => sendResponse({ ok: true }));
                })
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (message.type === 'stream-shell-performance-event') {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok: false});
                return;
            }
            const origin = isDashboardSender(sender) ? 'dashboard' : 'landing';
            const raw = message.incident || {};
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.titlebar.reportStreamShellPerformanceIncident)({
                    source: origin, kind: raw.kind,
                    durationMs: raw.durationMs,
                    visible: raw.visible
                }), { success: () => ({ok: true}), failure: () => ({ok: false}) }
            );
        }

        if (message.type === "dashboard-flight-event") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            const event = message.event || {};
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    source: "dashboard",
                    category: event.category,
                    action: event.action,
                    level: event.level,
                    provider: event.provider,
                    detail: event.detail
                }),
                { success: () => ({ ok: true }), failure: () => ({ ok: false }) }
            );
        }


        if (message.type === "dashboard-diagnostics-repair") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.health.runStreamShellProviderRepair)(message.provider, message.action),
                { fallback: "Repair failed." }
            );
        }


        // v0.20.10: rich, synchronous panel diagnostics. This intentionally
        // observes *existing* caches only. It does not enumerate windows,
        // query storage, invoke the native helper or probe provider renderers.
        if (message.type === "dashboard-diagnostics-lite") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            sendResponse((0, ssBackgroundPorts.health.getCachedDashboardDiagnostics)());
            return;
        }

        if (
            message.type ===
                "dashboard-diagnostics"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.health.getDashboardDiagnostics)(message.full === true),
                { failure: error => ({ ok: false, error: error?.message || "Diagnostics failed." }) }
            );
        }


        if (
            message.type ===
            "provider-api-self-test-report"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(message.provider)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (!managed) {
                            sendResponse({ ok: false });
                            return;
                        }

                        return (0, ssBackgroundPorts.selfTest.updateProviderSelfTestReport)(
                            message.provider,
                            message.report,
                            ssBackgroundPorts.titlebar.isTitlebarConnected
                        )
                            .then(
                                ok => {
                                    sendResponse({ ok: ok === true });
                                }
                            );
                    }
                )
                .catch(
                    () => {
                        sendResponse({ ok: false });
                    }
                );

            return true;
        }


        if (
            ssBackgroundPorts.admission.shuttingDown
        ) {
            sendResponse({
                ok:
                    false,

                error:
                    "Stream Shell is shut down."
            });

            return;
        }


        if (
            message.type ===
            "provider-resource-state"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                )
            ) {
                sendResponse({
                    managed: false
                });

                return;
            }

            (0, ssBackgroundPorts.resources.getProviderResourceWindowState)(
                sender.tab.windowId
            )
                .then(sendResponse)
                .catch(
                    () => {
                        sendResponse({
                            managed: false
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "provider-now-playing-eligible"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                )
            ) {
                sendResponse({
                    eligible:
                        false
                });

                return;
            }


            Promise.all([
                isManagedProviderWindow(
                    sender.tab.windowId
                ),
                chrome.windows.get(
                    sender.tab.windowId
                )
            ])
                .then(
                    ([managed, window]) => {
                        sendResponse({
                            eligible:
                                Boolean(
                                    managed &&
                                    window?.state !==
                                        "minimized"
                                )
                        });
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            eligible:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "is-stream-shell-twitch-window"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ managed: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.isStreamShellTwitchAutomationWindow)(sender.tab.windowId)
                .then(managed => sendResponse({ managed }))
                .catch(() => sendResponse({ managed: false }));

            return true;
        }


        if (
            message.type ===
            "is-stream-shell-window"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    managed:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        sendResponse({
                            managed
                        });
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            managed:
                                false
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
                "crunchyroll-skip-events"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !/\.crunchyroll\.com\//i.test(
                    String(
                        sender.tab.url ||
                        ""
                    )
                )
            ) {
                sendResponse({
                    ok: false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    async managed => {
                        if (!managed) {
                            return {
                                ok: false
                            };
                        }

                        const events =
                            await (0, ssBackgroundPorts.skip.fetchCrunchyrollSkipEvents)(
                                message.episodeId
                            );

                        return {
                            ok: Boolean(events),
                            events: events || {}
                        };
                    }
                )
                .then(sendResponse)
                .catch(
                    () => sendResponse({
                        ok: false,
                        events: {}
                    })
                );

            return true;
        }


        if (
            message.type ===
                "youtube-set-quality"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.id
                ) ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !/\.youtube\.com\//i.test(
                    String(
                        sender.tab.url ||
                        ""
                    )
                )
            ) {
                sendResponse({
                    ok:
                        false
                });


                return;
            }


            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            return {
                                ok:
                                    false
                            };
                        }


                        return chrome.scripting.executeScript({
                            target: {
                                tabId:
                                    sender.tab.id
                            },

                            world:
                                "MAIN",

                            func:
                                applyYouTubeQualityInMainWorld,

                            args: [
                                String(
                                    message.preferred ||
                                    "hd1080"
                                )
                            ]
                        })
                            .then(
                                results =>
                                    results?.[0]?.result ||
                                    {
                                        ok:
                                            false
                                    }
                            );
                    }
                )
                .then(
                    result => {
                        sendResponse(
                            result ||
                            {
                                ok:
                                    false
                            }
                        );
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            ok:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "dashboard-switch-provider"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid dashboard sender."
                });

                return;
            }

            Promise.resolve()
                .then(
                    async () => {
                        const compact = (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact";
                        // A provider button (including Now Playing) changes the
                        // LEFT pane only. Do not touch the Discord native host
                        // on the right in Wide mode; even a no-op hide call can
                        // perturb the sibling Opera window z-order.
                        if (compact) {
                            const rightState = await chrome.storage.local.get("rightMode");
                            if (rightState.rightMode === "discord") {
                                await (0, ssBackgroundPorts.discordNative.hideDiscordForDashboard)();
                            }
                        }

                        await (0, ssBackgroundPorts.providerSelection.switchProvider)(
                            message.provider
                        );
                    }
                )
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Dashboard provider switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "switch-provider"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    "Provider switch rejected."
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.providerSelection.switchProvider)(
                            message.provider
                        )
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Provider switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "landing-show-twitch-workspace"
        ) {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid landing sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.showTwitchWorkspaceV2)("workspace")
                .then(status => sendResponse({ ok: true, status }))
                .catch(error => {
                    console.error("Twitch workspace failed:", error);
                    sendResponse({ ok: false, error: error.message });
                });

            return true;
        }


        if (
            message.type ===
            "landing-show-twitch"
        ) {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid landing sender." });
                return;
            }

            const target = message.target === "drops" ? "drops" : "resume";
            (0, ssBackgroundPorts.twitch.showTwitch)(target)
                .then(() => sendResponse({ ok: true }))
                .catch(error => {
                    console.error("Twitch utility failed:", error);
                    sendResponse({ ok: false, error: error.message });
                });

            return true;
        }


        if (message.type === "twitch-workspace-v2-load-automation" ||
            message.type === "twitch-workspace-v2-load-hud") {
            const kind = message.type === "twitch-workspace-v2-load-automation" ? "automation" : "hud";
            (0, ssBackgroundPorts.twitch.loadTwitchWorkspaceV2Content)(sender, kind)
                .then(sendResponse)
                .catch(error => sendResponse({ ok: false, error: String(error?.message || error) }));
            return true;
        }

        if (
            message.type ===
            "get-stream-shell-twitch-workspace-context"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ managed: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Context)(sender.tab.windowId)
                .then(context => sendResponse(context))
                .catch(() => sendResponse({ managed: false }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-assign-slot"
        ) {
            const requestedSlotId = String(message.slotId || "").toLowerCase();
            if (
                isShellHomeUiSender(sender) ||
                isTwitchWorkspaceSlotUiSender(sender, requestedSlotId)
            ) {
                (0, ssBackgroundPorts.twitch.assignTwitchWorkspaceV2Slot)(
                    requestedSlotId,
                    message.input,
                    message.kind,
                    true
                )
                    .then(() => sendResponse({ ok: true }))
                    .catch(error => sendResponse({ ok: false, error: error.message }));
                return true;
            }

            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.assignTwitchWorkspaceV2Slot)(
                        String(message.slotId || "").toLowerCase(),
                        message.input,
                        message.kind,
                        true
                    );
                })
                .then(() => sendResponse({ ok: true }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-clear-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.clearTwitchWorkspaceV2Slot)(String(message.slotId || "").toLowerCase());
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-set-muted"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.setTwitchWorkspaceV2SlotMuted)(slotId, message.muted === true);
                })
                .then(muted => sendResponse({ ok: true, muted }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-set-raid-protection"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.setTwitchWorkspaceV2SlotRaidProtection)(
                        slotId,
                        message.enabled === true
                    );
                })
                .then(enabled => sendResponse({ ok: true, enabled }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-reload-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.reloadTwitchWorkspaceV2Slot)(slotId);
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-toggle-pane-fullscreen"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.toggleTwitchWorkspaceV2PaneFullscreen)(slotId);
                })
                .then(result => sendResponse({ ok: true, ...result }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-focus-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.focusTwitchWorkspaceV2Slot)(slotId);
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-raise"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.raiseExistingTwitchWorkspaceV2)(String(message.slotId || "").toLowerCase());
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-show"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.showTwitchWorkspaceV2)("workspace");
                })
                .then(() => sendResponse({ ok: true }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-user-interaction"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.markTwitchUserInteraction)(sender.tab)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
            "twitch-arm-raid-guard"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.armTwitchRaidGuard)(sender.tab, message.sourceUrl || sender.tab.url)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
            "twitch-disarm-raid-guard"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.disarmTwitchRaidGuard)(sender.tab)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (message.type === "dashboard-kill-mangayomi") {
            if (!isDashboardSender(sender)) {
                sendResponse({ok:false,error:"Only Stream Shell Dashboard can terminate Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.killMangayomiByUserRequest)()
                .then(() => sendResponse({ok:true}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-mangayomi-open-result") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only Stream Shell may open Mangayomi results."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.streamShellMangayomiOpenSourceResult)(message.resultId)
                .then(result => sendResponse({ok:true, ...result}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-mangayomi-direct-search") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only the managed Stream Shell UI may search Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.streamShellMangayomiDirectSearch)(message.query, message.itemType)
                .then(result => sendResponse({ok:true, dispatched:result.dispatched, fallback:result.fallback === true, reason:result.reason || null, searchResults:result.searchResults || null}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-show-mangayomi") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only a managed Landing/Dashboard may launch Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.providerSelection.switchProvider)("mangayomi")
                .then(() => sendResponse({ok:true}))
                .catch(error => sendResponse({ok:false,error:error.message}));
            return true;
        }
        if (
            message.type ===
            "landing-show-discord"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }

            (0, ssBackgroundPorts.discord.showDiscord)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Discord desktop failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "get-discord-status"
        ) {
            if (
                !isLandingSender(
                    sender
                ) &&
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    visible:
                        false
                });

                return;
            }


            (0, ssBackgroundPorts.discord.syncDiscordVisibilityState)()
                .then(
                    status => {
                        sendResponse(
                            status
                        );
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            ok:
                                false,

                            visible:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "show-discord"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.discord.showDiscord)()
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "show-landing"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    "Landing switch rejected."
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.landing.showLanding)(
                            true
                        )
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Landing switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "sync-subscriptions"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }


            (0, ssBackgroundPorts.subscriptions.syncSubscriptions)(typeof message.providerId === "string" ? message.providerId : null)
                .then(
                    state => {
                        sendResponse({
                            ok:
                                true,

                            state
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Subscription sync failed:",
                            error
                        );


                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "restore-home-layout"
        ) {
            if (
                !isLandingSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }

            (0, ssBackgroundPorts.workspace.openShellHome)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Home layout restore failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "show-dashboard"
        ) {
            (0, ssBackgroundPorts.dashboard.showDashboard)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "dashboard-reload-left"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            (0, ssBackgroundPorts.landing.reloadLeft)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "landing-resume-provider"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok: false,
                    error: "Invalid landing sender."
                });
                return;
            }

            (0, ssBackgroundPorts.providers.resumeProviderFromContinue)(
                message.provider,
                message.url,
                message.currentTime,
                message.identity
            )
                .then(
                    () => {
                        sendResponse({ ok: true });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok: false,
                            error: error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "open-direct-link"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });


                return;
            }


            (0, ssBackgroundPorts.links.openDirectLinkInBrowser)(
                message.url
            )
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );


            return true;
        }


        if (message.type === "get-state") {
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.events.readShellUiState)(),
                { fallback: "Unable to read shell state." }
            );
        }

    }
);


