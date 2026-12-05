async function showDiscord() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.twitch.deactivateTwitchForRightSurface)();

    /*
     * Keep Dashboard alive behind the native Discord window so
     * switching back is instant.
     */
    const dashboardId =
        await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.windows.restoreWindow)(
        dashboardId,
        ssBackgroundPorts.display.RIGHT,
        false
    );

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.discordNative.sendDiscordWindowAction)("show", ssBackgroundPorts.display.RIGHT);

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await chrome.storage.local.set({
        rightMode:
            "discord"
    });

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}


async function getDiscordNativeStatus() {
    try {
        const response =
            await (0, ssBackgroundPorts.discordNative.sendDiscordWindowAction)("status", ssBackgroundPorts.display.RIGHT);


        return {
            ok:
                true,

            running:
                response.running ===
                    true,

            visible:
                response.visible ===
                    true
        };

    } catch {

        return {
            ok:
                false,

            running:
                false,

            visible:
                false
        };
    }
}


async function syncDiscordVisibilityState() {
    const status =
        await getDiscordNativeStatus();


    if (
        !status.ok
    ) {
        return status;
    }


    const stored =
        await chrome.storage.local.get(
            "rightMode"
        );


    if (
        stored.rightMode ===
            "discord" &&
        !status.visible
    ) {
        await chrome.storage.local.set({
            rightMode:
                "dashboard"
        });


        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    }


    return status;
}


