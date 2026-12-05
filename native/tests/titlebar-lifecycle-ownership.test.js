const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const sources = path.join(__dirname, "..", "titlebar-src");
const read = file => fs.readFileSync(path.join(sources, file), "utf8");
const lifecycle = "01-HostLifecycle-And-WindowProc.cs";
const claims = "04-Surface-Claims-And-Rebind.cs";

const claimMap = "(?:PendingSurfaceClaims|CompactSurfaceWindows|WideSurfaceWindows|WideTwitchClusterWindows|WideTwitchClaimBrowserWindowIds)";
const claimMutation = new RegExp(
    "\\b" + claimMap + "\\s*(?:\\.\\s*(?:Add|Clear|Remove|TryAdd)\\s*\\(|\\[[^\\]\\n]+\\]\\s*=(?!=))"
);

const displayWrites = /\b(?:leftPane|rightPane|layoutProfile|leftMode|rightMode|twitchTarget|visibilityMode|settingsOpen|volumeActive|fullscreenActive|volumeShortcut|initialized)\s*=(?!=)/;
const taskbarState = /\b(?:TaskbarShellWindows|TaskbarNormalOperaWindows|PendingTaskbarShellIdentityRetries|OriginalTaskbarIdentities)\b/;
const altTabState = /\b(?:AltTabManagedWindows|OriginalAltTabOwners|OriginalAltTabPresentations|AltTabIcons)\b/;
const themeState = /\b(?:WindowChromeModes|DwmSetWindowAttribute)\b/;

for (const file of fs.readdirSync(sources).filter(file => file.endsWith(".cs"))) {
    const source = read(file);
    if (file !== claims) assert.doesNotMatch(source, claimMutation, file);
    const code = source.replace(/"(?:\\.|[^"\\])*"|\/\/[^\n]*/g, "");
    if (!file.startsWith("06-")) assert.doesNotMatch(code, displayWrites, file);
    if (!file.startsWith("05-")) assert.doesNotMatch(code, /\bprotocolCompatible\s*=(?!=)/, file);
    if (!file.startsWith("11-")) assert.doesNotMatch(code, /\bpendingFocusSide\s*=(?!=)/, file);
    if (!file.startsWith("08-") && !file.startsWith("10-")) assert.doesNotMatch(code, taskbarState, file);
    if (!file.startsWith("09-")) assert.doesNotMatch(code, altTabState, file);
    if (!file.startsWith("07-")) assert.doesNotMatch(code, themeState, file);
    if (file !== lifecycle) {
        assert.doesNotMatch(source, /\bshuttingDown\s*=(?!=)/, file);
        assert.doesNotMatch(source, /\b(?:PostQuitMessage\(|PostThreadMessage\([^,]+,\s*WM_QUIT)/, file);
    }
}

assert.match(read("15-Native-ReadLoop-And-Status.cs"), /finally\s*\{\s*RequestHostShutdown\(\);/);
assert.match(read("16-Native-Command-Routing.cs"), /"shutdown"[\s\S]*?RequestHostShutdown\(\);/);
assert.match(read(lifecycle), /private static volatile bool shuttingDown;/);
assert.match(read(lifecycle), /PostThreadMessage\(mainThreadId, WM_QUIT/);
assert.match(read(lifecycle), /finally\s*\{\s*shuttingDown = true;[\s\S]*?CleanupWindows\(\);[\s\S]*?StopPerformanceWatchdog\(\);/);
assert.match(read(lifecycle), /CleanupWindows\(\)\s*\{\s*ResetSurfaceClaims\(\);/);

for (const transport of ["16-Native-Command-Routing.cs", "17-Control-Bridge.cs"]) {
    assert.doesNotMatch(read(transport), /lock \(StateLock\)/, transport);
    assert.match(read(transport), /new NativeDisplaySnapshot\(\)/, transport);
}
assert.match(read("15-Native-ReadLoop-And-Status.cs"), /new SurfaceClaimStatus\(\)/);

console.log("Native lifecycle, claim, display, taskbar, Alt-Tab and theme source boundaries: PASS");
