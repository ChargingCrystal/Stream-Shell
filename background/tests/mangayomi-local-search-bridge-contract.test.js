/* Static guardrails for the optional Mangayomi Windows fork bridge.
 * Does not claim to compile Flutter/Windows C#. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = rel => fs.readFileSync(path.join(root,rel),'utf8');
const bridge = read('integrations/mangayomi/fork-patches/files/lib/services/stream_shell_search_bridge.dart');
const native = read('integrations/mangayomi/StreamShellMangayomiHost.cs');
const apply = read('integrations/mangayomi/apply-bridge-to-source.py');
const build = read('integrations/mangayomi/build-patched-mangayomi.ps1');
const ui = read('landing/src/mangayomi-search-handoff.js');
assert.match(bridge, /InternetAddress\.loopbackIPv4/);
assert.match(bridge, /Random\.secure\(\)/);
assert.match(bridge, /'Bearer \$_secret'/);
assert.match(bridge, /maxSources = 18/);
assert.match(bridge, /i \+= 3/);
assert.match(bridge, /serviceType: 'search'/);
assert.match(bridge, /_searchSource\(source, query, proxyServer\)/);
assert.match(bridge, /'status': 'timeout'/);
assert.match(bridge, /'truncatedSources'/);
assert.match(bridge, /marker\.exists\(\)/);
assert.match(native, /action == "lookup"/);
assert.match(native, /QueryInstalledSources\(query, itemType, process\)/);
assert.match(native, /http:\/\/127\.0\.0\.1:/);
assert.match(native, /request\.Proxy = null/);
assert.match(native, /Authorization/);
assert.match(native, /WaitForBridge\(process, 40000\)/);
assert.match(ui, /streamShellRenderMangayomiSourceResults/);
assert.match(ui, /ss-mangayomi-results/);
assert.match(ui, /hit\.resultId/);
for (const home of ['landing/landing.js', 'dashboard/compact-home.js']) {
    assert.match(read(home), /function streamShellRenderMangayomiSourceResults\(/, home);
}
assert.doesNotMatch(read('dashboard/dashboard.js'), /stream-shell-mangayomi-source-results/);
assert.match(apply, /app\.write_text/);
assert.match(build, /flutter_rust_bridge_codegen generate/);
assert.match(build, /build windows --release/);
assert.match(build, /Get-CimInstance Win32_Process/);
assert.match(build, /Patched Mangayomi is still running/);
assert.ok(build.indexOf('$runningFork.Count') < build.indexOf('flutter_rust_bridge_codegen generate'), 'running fork must be detected before code generation');
assert.match(bridge,/\/v1\/open/);
assert.match(bridge,/onOpenResult/);
assert.match(bridge,/_recentHits/);
assert.match(native,/action == "open-result"/);
assert.match(native,/OpenInstalledResult/);
assert.match(ui,/landing-mangayomi-open-result/);
assert.match(read('background/src/09-message-router.js'),/landing-mangayomi-open-result/);
console.log('Mangayomi search and source-specific detail bridge contracts: PASS');
