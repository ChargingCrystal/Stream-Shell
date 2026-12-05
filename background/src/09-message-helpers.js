// Shared response boundary for low-risk runtime messages. Keep sender checks in
// the router BEFORE entering this helper; this never grants permissions.
// Returning true holds the MV3 sendResponse channel open while work settles.
function streamShellMessageErrorText(error, fallback = "Request failed.") {
    const message = error?.message || (typeof error === "string" ? error : null);
    return typeof message === "string" && message.trim() ? message : fallback;
}

function streamShellRespondAsync(sendResponse, operation, options = {}) {
    const success = options.success || (result => result);
    const failure = options.failure || (error => ({
        ok: false,
        error: streamShellMessageErrorText(error, options.fallback)
    }));

    // Exactly one reply on either success or failure. The operation is invoked
    // INSIDE the try block: synchronously throwing APIs are handled as well as
    // rejecting promises. Closed sender ports must not leak an unhandled error.
    void (async () => {
        let reply;
        try {
            reply = success(await operation());
        } catch (error) {
            if (options.logLabel) console.error(options.logLabel, error);
            try {
                reply = failure(error);
            } catch (responseError) {
                reply = {
                    ok: false,
                    error: streamShellMessageErrorText(responseError)
                };
            }
        }
        try {
            sendResponse(reply);
        } catch {
            // The requesting page/port may have closed during asynchronous work.
        }
    })();
    return true;
}

async function isManagedProviderWindow(
    windowId
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return false;
    }

    const windows =
        await (0, ssBackgroundPorts.providers.getProviderWindows)();

    return Object.values(
        windows
    ).includes(
        windowId
    );
}


function isLandingSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.LANDING_URL ||

        sender?.tab?.url ===
            ssBackgroundPorts.config.LANDING_URL
    );
}


function isDashboardSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.DASHBOARD_URL ||

        sender?.tab?.url ===
            ssBackgroundPorts.config.DASHBOARD_URL
    );
}


function isShellHomeUiSender(
    sender
) {
    return isLandingSender(sender) || isDashboardSender(sender);
}


function isTwitchWorkspaceSlotUiSender(sender, expectedSlotId = null) {
    const url = String(sender?.url || sender?.tab?.url || "");
    if (!url.startsWith(ssBackgroundPorts.config.TWITCH_WORKSPACE_SLOT_URL)) return false;

    if (!expectedSlotId) return true;
    try {
        const parsed = new URL(url);
        return String(parsed.searchParams.get("slot") || "").toLowerCase() ===
            String(expectedSlotId || "").toLowerCase();
    } catch {
        return false;
    }
}


function isPopupSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.POPUP_URL
    );
}


function applyYouTubeQualityInMainWorld(
    preferred
) {
    const player =
        document.getElementById(
            "movie_player"
        );


    if (
        !player
    ) {
        return {
            ok:
                false
        };
    }


    const order = [
        "highres",
        "hd2880",
        "hd2160",
        "hd1440",
        "hd1080",
        "hd720",
        "large",
        "medium",
        "small",
        "tiny"
    ];


    let available =
        [];


    try {
        available =
            player.getAvailableQualityLevels?.() ||
            [];
    } catch {
    }


    if (
        !available.length
    ) {
        return {
            ok:
                false
        };
    }


    let chosen =
        String(
            preferred ||
            "hd1080"
        );


    if (
        chosen ===
            "highest"
    ) {
        chosen =
            order.find(
                quality =>
                    available.includes(
                        quality
                    )
            ) ||
            available[0];

    } else if (
        chosen !==
            "auto"
    ) {
        const targetIndex =
            order.indexOf(
                chosen
            );


        if (
            targetIndex >= 0
        ) {
            chosen =
                order
                    .slice(
                        targetIndex
                    )
                    .find(
                        quality =>
                            available.includes(
                                quality
                            )
                    ) ||
                order.find(
                    quality =>
                        available.includes(
                            quality
                        )
                ) ||
                available[0];
        }
    }


    try {
        if (
            typeof player.setPlaybackQualityRange ===
                "function"
        ) {
            player.setPlaybackQualityRange(
                chosen,
                chosen
            );
        }


        if (
            chosen !==
                "auto" &&
            typeof player.setPlaybackQuality ===
                "function"
        ) {
            player.setPlaybackQuality(
                chosen
            );
        }


        return {
            ok:
                true,

            chosen
        };

    } catch {
        return {
            ok:
                false
        };
    }
}
