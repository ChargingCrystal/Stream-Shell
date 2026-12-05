// Route only the native claim lifecycle to Twitch's record and claim owners.
(0, ssBackgroundPorts.titlebar.bindTitlebarTwitchLifecycle)({
    reset: ssBackgroundPorts.twitch.resetTwitchWorkspaceV2ClaimCache,
    async reconnected() {
        const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
        if (record) (0, ssBackgroundPorts.twitch.scheduleTwitchWorkspaceV2Claims)(record);
    },
    audit: ssBackgroundPorts.twitch.reconcileTwitchWorkspaceV2Claims,
    accepted(message) {
        (0, ssBackgroundPorts.twitch.rememberTwitchWorkspaceV2NativeCaption)(message);
        (0, ssBackgroundPorts.twitch.acknowledgeTwitchWorkspaceV2Claim)(message);
    },
    expired: ssBackgroundPorts.twitch.invalidateTwitchWorkspaceV2Claim,
});
