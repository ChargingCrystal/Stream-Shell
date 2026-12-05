/* Mangayomi is a native left-pane app, not an Opera web provider. */
async function mangayomiNativeCommand(action, search = null) {
    // A disabled setting is a runtime denial, not merely a hidden UI control.
    // `hide` remains available so an existing window can be cleaned up on revoke.
    if (action !== "hide" && action !== "kill") {
        const gate = await chrome.storage.local.get("streamShellSevenSeasAcknowledged");
        if (gate.streamShellSevenSeasAcknowledged !== true)
            throw new Error("Mangayomi is disabled. Acknowledge the Seven Seas in General settings first.");
    }
    const stored = await chrome.storage.local.get(ssBackgroundPorts.config.MANGAYOMI_PATH_KEY);
    const path = String(stored[ssBackgroundPorts.config.MANGAYOMI_PATH_KEY] || "").trim();
    // Align Flutter's content below Stream Shell's Wide chrome (two live screenshot adjustments).
    // Preserve LEFT bottom edge: inset and height reduction always match.
    const profile = (action === "show" || action === "search" || action === "lookup" || action === "open-result")
        ? await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null) : null;
    const isWide = profile?.mode !== "compact";
    const wideTopInset = 6;
    const geometry = (action === "show" || action === "search" || action === "lookup" || action === "open-result") && isWide
        ? {...ssBackgroundPorts.display.LEFT, top: ssBackgroundPorts.display.LEFT.top + wideTopInset, height: ssBackgroundPorts.display.LEFT.height - wideTopInset} : ssBackgroundPorts.display.LEFT;
    const response = await chrome.runtime.sendNativeMessage(ssBackgroundPorts.config.MANGAYOMI_NATIVE_HOST, {
        action, executablePath: path, ...geometry,
        ...((action === "open-result" && search ? {resultId:search.resultId} :
            (action === "search" || action === "lookup") && search ? {query:search.query, itemType:search.itemType} : {}))
    });
    if (response?.ok !== true) {
        throw new Error(response?.error || "Mangayomi native helper unavailable. Install integrations/mangayomi/install-mangayomi-helper.ps1.");
    }
    return response;
}

async function hideMangayomiIfActive() {
    const { leftMode } = await chrome.storage.local.get("leftMode");
    if (leftMode !== "mangayomi") return;
    try {
        await mangayomiNativeCommand("hide");
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source: "background", category: "native-app", action: "mangayomi-hidden", provider: "mangayomi"}).catch(() => {});
    } catch (error) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source: "background", category: "native-app", action: "mangayomi-hide-failed", provider: "mangayomi",
            detail: {error: String(error?.message || error).slice(0, 180)}}).catch(() => {});
        console.warn("Mangayomi hide unavailable:", error?.message || error);
    }
}

/*
 * Dashboard can raise its Win32 Landing owner above the external Mangayomi
 * window whenever focus returns to Opera. Unlike `show`, `raise` is passive:
 * the native host reorders an already-visible HWND WITHOUT taking keyboard focus,
 * restoring/minimizing any window, or touching Discord/right Twitch.
 * Only schedule on a RIGHT Dashboard focus event while LEFT is Mangayomi.
 */
let mangayomiWideRaiseTimer = null;
let mangayomiWideRaiseInFlight = false;
let mangayomiWideRaiseLastAt = 0;
function scheduleMangayomiWideReassert() {
    if (ssBackgroundPorts.admission.shuttingDown || (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") return;
    if (mangayomiWideRaiseTimer !== null) clearTimeout(mangayomiWideRaiseTimer);
    mangayomiWideRaiseTimer = setTimeout(async () => {
        mangayomiWideRaiseTimer = null;
        if (ssBackgroundPorts.admission.shuttingDown || mangayomiWideRaiseInFlight) return;
        // Verify the CURRENT state, not the stale onFocusChanged cache.
        const state = await chrome.storage.local.get(["leftMode", "rightMode"]);
        if (state.leftMode !== "mangayomi" || state.rightMode !== "dashboard" ||
            (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") return;
        if (Date.now() - mangayomiWideRaiseLastAt < 150) return;
        mangayomiWideRaiseInFlight = true;
        try {
            await mangayomiNativeCommand("raise");
            mangayomiWideRaiseLastAt = Date.now();
        } catch (error) {
            console.warn("Mangayomi passive Wide reassert unavailable:", error?.message || error);
        } finally {
            mangayomiWideRaiseInFlight = false;
        }
    }, 80);
}

