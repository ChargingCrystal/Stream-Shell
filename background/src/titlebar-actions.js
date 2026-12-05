function dispatchNativeTitlebarAction(action) {
    Promise.resolve()
        .then(
            async () => {
                if (
                    action ===
                    "landing"
                ) {
                    if ((0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") {
                        await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    } else {
                        await (0, ssBackgroundPorts.landing.showLanding)(true);
                    }
                    return;
                }

                if (action === "reload") {
                    await (0, ssBackgroundPorts.landing.reloadLeft)();
                    return;
                }

                if (typeof action === "string" && action.startsWith("custom-") && !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(action)) {
                    await (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)();
                }
                if (action === "mangayomi") {
                    await (0, ssBackgroundPorts.providerSelection.switchProvider)("mangayomi");
                    return;
                }
                if (
                    (0, ssBackgroundPorts.providerTargets.getProviderTarget)(action)
                ) {
                    await (0, ssBackgroundPorts.providerSelection.switchProvider)(
                        action
                    );
                    return;
                }

                if (
                    action ===
                    "dashboard"
                ) {
                    await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    (0, ssBackgroundPorts.titlebar.requestTitlebarFocus)(
                        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact" ? "left" : "right"
                    );
                    return;
                }

                if (
                    action ===
                    "settings"
                ) {
                    await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    (0, ssBackgroundPorts.titlebar.requestTitlebarFocus)(
                        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact" ? "left" : "right"
                    );

                    const state =
                        await chrome.storage.local.get([
                            "leftMode",
                            "activeProvider"
                        ]);

                    const provider =
                        (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.leftMode)
                            ? state.leftMode
                            : (
                                (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.activeProvider)
                                    ? state.activeProvider
                                    : "youtube"
                            );

                    try {
                        await chrome.runtime.sendMessage({
                            type:
                                "dashboard-toggle-settings",

                            provider
                        });
                    } catch {
                    }

                    return;
                }

                if (
                    action ===
                    "discord"
                ) {
                    await (0, ssBackgroundPorts.discord.showDiscord)();
                    return;
                }

                if (
                    action ===
                    "twitch"
                ) {
                    await (0, ssBackgroundPorts.twitch.showTwitch)("resume");
                    return;
                }

                if (
                    action ===
                    "twitch-drops"
                ) {
                    await (0, ssBackgroundPorts.twitch.showTwitch)("drops");
                    return;
                }

                if (
                    action ===
                    "kill"
                ) {
                    await (0, ssBackgroundPorts.shutdown.killStreamShell)();
                }
            }
        )
        .catch(
            error => {
                console.error(
                    "Native titlebar action failed:",
                    error
                );
            }
        );
}

// Wire the request ingress after the application's command owners are loaded.
(0, ssBackgroundPorts.titlebar.bindTitlebarActionHandler)(dispatchNativeTitlebarAction);
