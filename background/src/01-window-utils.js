function streamShellWindowBoundsMatch(
    window,
    bounds,
    tolerance = 8
) {
    if (
        !window ||
        !bounds
    ) {
        return false;
    }

    return (
        Math.abs(Number(window.left) - Number(bounds.left)) <= tolerance &&
        Math.abs(Number(window.top) - Number(bounds.top)) <= tolerance &&
        Math.abs(Number(window.width) - Number(bounds.width)) <= tolerance &&
        Math.abs(Number(window.height) - Number(bounds.height)) <= tolerance
    );
}


async function restoreWindow(
    windowId,
    bounds,
    focused
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        /* A warm provider that is already normal and exactly on its target
         * pane needs only focus. The legacy restore path performed 3-5 Opera
         * window API mutations/checks even for this no-op geometry case. Keep
         * the full verification/retry path for minimized or displaced windows. */
        const current = await chrome.windows.get(windowId).catch(() => null);
        if (current?.state === "normal" && streamShellWindowBoundsMatch(current, bounds, 2)) {
            if (focused && !current.focused && !ssBackgroundPorts.admission.shuttingDown) {
                await chrome.windows.update(windowId, { focused: true });
            }
            return;
        }
        /*
         * A remembered warm provider can be minimized with a browser-owned
         * restore rectangle. Opera may briefly restore that rectangle before a
         * following bounds update lands. Keep focus away until LEFT/RIGHT is
         * verified so a stale 32:9 restore rectangle can never become the
         * claimed Stream Shell surface.
         */
        await chrome.windows.update(
            windowId,
            {
                state:
                    "normal",

                focused:
                    false
            }
        );

        if (
            ssBackgroundPorts.admission.shuttingDown
        ) {
            return;
        }

        const delays =
            [0, 40, 100];

        let geometryReady =
            false;

        for (
            let attempt = 0;
            attempt < delays.length;
            attempt++
        ) {
            const delay =
                delays[attempt];

            if (delay > 0) {
                await new Promise(
                    resolve =>
                        setTimeout(resolve, delay)
                );
            }

            if (
                ssBackgroundPorts.admission.shuttingDown
            ) {
                return;
            }

            try {
                await chrome.windows.update(
                    windowId,
                    {
                        left:
                            bounds.left,

                        top:
                            bounds.top,

                        width:
                            bounds.width,

                        height:
                            bounds.height,

                        focused:
                            false
                    }
                );

                const observed =
                    await chrome.windows.get(
                        windowId
                    );

                if (
                    streamShellWindowBoundsMatch(
                        observed,
                        bounds
                    )
                ) {
                    geometryReady =
                        true;

                    break;
                }
            } catch {
            }
        }

        if (
            focused &&
            !ssBackgroundPorts.admission.shuttingDown
        ) {
            await chrome.windows.update(
                windowId,
                {
                    focused:
                        true
                }
            );
        }

        if (!geometryReady) {
            console.warn(
                "Could not verify restored window geometry:",
                windowId,
                bounds
            );
        }
    } catch (error) {
        console.warn(
            "Could not restore window:",
            windowId,
            error
        );
    }
}


async function getStreamShellParkingBounds(
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    let displays = [];

    try {
        displays = await chrome.system.display.getInfo();
    } catch {
    }

    const rects = (Array.isArray(displays) ? displays : [])
        .map(display => display?.bounds)
        .filter(bounds =>
            Number.isFinite(Number(bounds?.left)) &&
            Number.isFinite(Number(bounds?.top)) &&
            Number(bounds?.width) > 0 &&
            Number(bounds?.height) > 0
        );

    const virtualBottom = rects.length
        ? Math.max(...rects.map(bounds => Number(bounds.top) + Number(bounds.height)))
        : Number(referenceBounds?.top || 0) + Number(referenceBounds?.height || 1080);

    const width = Math.max(320, Number(referenceBounds?.width) || 960);
    const height = Math.max(240, Number(referenceBounds?.height) || 540);

    return {
        left: Number(referenceBounds?.left) || 0,
        top: virtualBottom + 240,
        width,
        height
    };
}


async function parkWindowOffscreen(
    windowId,
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(windowId)
    ) {
        return;
    }

    try {
        const bounds = await getStreamShellParkingBounds(referenceBounds);

        await chrome.windows.update(windowId, {
            left: bounds.left,
            top: bounds.top,
            width: bounds.width,
            height: bounds.height,
            focused: false
        });
    } catch {
    }
}


async function parkWindowOffscreenAndMinimize(
    windowId,
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(windowId)
    ) {
        return;
    }

    /*
     * Compact provider windows must remember an off-screen restore rectangle.
     * Minimizing first lets Opera keep the visible full-surface bounds, which
     * can flash the provider back on-screen before Stream Shell restores and
     * claims it. Park while normal/unfocused, then minimize.
     */
    try {
        await chrome.windows.update(windowId, {
            state: "normal",
            focused: false
        });
    } catch {
    }

    await parkWindowOffscreen(windowId, referenceBounds);
    await safelyMinimizeWindow(windowId);
}


async function safelyMinimizeWindow(
    windowId
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        await chrome.windows.update(
            windowId,
            {
                state:
                    "minimized"
            }
        );
    } catch {
    }
}


async function safelyRemoveWindow(
    windowId
) {
    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        await chrome.windows.remove(
            windowId
        );
    } catch {
    }
}


