const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const geometry = read('titlebar-src/13-Overlay-Geometry.cs');
const cluster = read('titlebar-src/03-Surface-Ownership-And-Twitch-ZOrder.cs');
const core = read('StreamShellTitlebarHost.cs');
assert.match(core, /SWP_NOOWNERZORDER = 0x0200/);
// Every passive chrome positioning/demotion call must leave the owner alone.
for (const call of geometry.matchAll(/SetWindowPos\([\s\S]*?\);/g)) {
    assert.match(call[0], /SWP_NOOWNERZORDER/);
    assert.match(call[0], /SWP_NOACTIVATE/);
}
for (const name of ['PositionRightChrome', 'PositionRightSplitChrome', 'HideRightChrome', 'HideRightSplitChrome']) {
    const start = geometry.indexOf('private static void ' + name + '(');
    assert.ok(start >= 0);
    const end = geometry.indexOf('\n    private static ', start + 1);
    const body = geometry.slice(start, end < 0 ? undefined : end);
    for (const call of body.matchAll(/SetWindowPos\([\s\S]*?\);/g))
        assert.match(call[0], /SWP_NOZORDER/, name + ' must not promote an owned helper');
}
const start = cluster.indexOf('private static void RaiseWideTwitchClusterOnce(');
const end = cluster.indexOf('private static void RepairWideTwitchClusterZOrder(', start);
const raise = cluster.slice(start, end);
assert.ok(raise.indexOf('if (foreground == IntPtr.Zero) return;') < raise.indexOf('SetWindowPos('));
assert.ok(raise.indexOf('if (!IsExplicitShellSurfaceHandle(foregroundRoot)) return;') < raise.indexOf('SetWindowPos('));
assert.match(raise, /foreach \(string member in order\)[\s\S]*?if \(GetForegroundWindow\(\) != foreground\) return;[\s\S]*?SetWindowPos/);
console.log('PASS native source guards: foreign/unknown foreground blocks queued cluster raises; passive chrome preserves owner Z-order');
