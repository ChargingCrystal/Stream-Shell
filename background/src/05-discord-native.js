const DISCORD_NATIVE_HOST = "com.streamshell.discord";
const DISCORD_EXECUTABLE_PATH = "";

async function sendDiscordWindowAction(action, {left, top, width, height}) {
    const response = await chrome.runtime.sendNativeMessage(DISCORD_NATIVE_HOST, {
        action,
        executablePath: DISCORD_EXECUTABLE_PATH,
        left,
        top,
        width,
        height
    });
    if (!response?.ok) {
        throw new Error(response?.error || "Discord native helper did not respond successfully.");
    }
    return response;
}

async function readNativeForegroundWindow() {
    try {
        const response = await chrome.runtime.sendNativeMessage(DISCORD_NATIVE_HOST, {action: "foreground"});
        return response?.ok && response.hasWindow ? response : null;
    } catch {
        // Older or unavailable helpers cannot identify the foreground window.
        return null;
    }
}

async function hideDiscordForDashboard() {
    try {
        await sendDiscordWindowAction("hide", ssBackgroundPorts.display.RIGHT);
    } catch {
        /*
         * Dashboard/provider navigation must still work if Discord is closed,
         * the native host is unavailable, or the helper has not been installed.
         */
    }
}


