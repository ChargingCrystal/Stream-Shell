require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/* Shared provider registry + Dashboard layout smoke tests.
   Run: node dashboard/tests/provider-registry.test.js */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '../..');
function element(tag = 'div') {
    return {
        tag, children: [], dataset: {}, style: { properties: {}, setProperty(name, value) { this.properties[name] = value; } }, className: '', textContent: '',
        classList: { active: false, toggle(name, enabled) { if (name === "active") this.active = enabled; }, add() {} },
        addEventListener() {}, remove() {},
        setAttribute(name, value) { this[name] = value; },
        append(...children) { this.children.push(...children); },
        appendChild(child) { this.children.push(child); },
        replaceChildren(...children) { this.children = [...children]; }
    };
}
const selector = element('section');
const stored = {};
const ctx = vm.createContext({
    URL, console,
    document: { querySelector: s => s === '.provider-selector' ? selector : null, createElement: element },
    chrome: { runtime: { getURL: file => `chrome-extension://test/${file}` }, storage: { local: { get: async () => ({...stored}), set: async payload => Object.assign(stored, payload) } } },
    crypto: { randomUUID: () => '22222222-2222-2222-2222-222222222222' },
    settingsValues: {},
    renderProviderPlaybackIndicators() {}, renderAvailabilityIndicators() {},
    settingsPageIsOpen: () => false,
    console
});
const stateSource = fs.readFileSync(path.join(root, 'dashboard/src/state.js'), 'utf8');
vm.runInContext(stateSource.slice(stateSource.indexOf('let currentLeftMode =')), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'dashboard/src/settings-storage.js'), 'utf8'), ctx);
for (const rel of ['shared/provider-registry-core.js','dashboard/src/provider-identity.js','dashboard/src/provider-registry.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx);
}
const exec = expression => vm.runInContext(expression, ctx);
const plain = expr => JSON.parse(JSON.stringify(exec(expr)));
assert.deepEqual(plain('streamShellPinnedProviders(defaultStreamShellProviderRegistry()).map(p => p.id)'), ['youtube','netflix','prime','disney','crunchyroll']);
assert.equal(exec('defaultStreamShellProviderRegistry().providers.find(p => p.id === "mangayomi").kind'), 'native');
assert.equal(exec('defaultStreamShellProviderRegistry().providers.find(p => p.id === "mangayomi").showOnDashboard'), false);
assert.equal(exec('defaultStreamShellProviderRegistry().providers.find(p => p.id === "mangayomi").showInTitlebar'), false);
assert.deepEqual(plain('STREAM_SHELL_PROVIDER_GRID_PATTERNS'), {
    1: [1], 2: [2], 3: [3], 4: [1,2,1], 5: [1,3,1], 6: [2,2,2], 7: [2,3,2]
});
assert.equal(exec('ssDashboardPorts.shared.isStreamShellBuiltinProvider("youtube")'), true);
assert.equal(exec('ssDashboardPorts.shared.isStreamShellBuiltinProvider("mangayomi")'), false);
assert.equal(exec('Reflect.set(STREAM_SHELL_PROVIDER_BUILTINS[0], "id", "custom")'), false);
assert.equal(exec('Reflect.set(ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_GRID_PATTERNS[4], 0, 9)'), false);
exec('defaultStreamShellProviderRegistry().providers.find(p => p.id === "mangayomi").showOnDashboard = true');
assert.equal(exec('defaultStreamShellProviderRegistry().providers.find(p => p.id === "mangayomi").showOnDashboard'), false);
const clean = plain('normalizeStreamShellProviderRegistry({dashboardOrder:["disney","disney","prime","bogus"],providers:[{id:"prime",showOnDashboard:false}]})');
assert.equal(clean.dashboardOrder.length, 7);
assert.equal(clean.dashboardOrder[0], 'disney');
assert.equal(clean.providers.find(p => p.id === 'prime').showOnDashboard, false);
assert.equal(plain('streamShellPinnedProviders(normalizeStreamShellProviderRegistry({providers:[{id:"youtube",showOnDashboard:false},{id:"netflix",showOnDashboard:false},{id:"prime",showOnDashboard:false},{id:"disney",showOnDashboard:false},{id:"crunchyroll",showOnDashboard:false}]})).length'), 1);
for (const url of ['javascript:alert(1)','file:///etc/passwd','http://localhost/','chrome://settings/','https://user:pass@example.com/','https://example.com/\nhttps://evil.com/']) {
    ctx.badUrl = url;
    assert.equal(exec('streamShellValidatedCustomUrl(badUrl)'), null, url);
}
assert.equal(exec('streamShellValidatedCustomUrl("https://example.com/a")'), 'https://example.com/a');
assert.equal(exec('streamShellValidatedArtworkKey("PaRaMoUnT")'), 'paramount');
assert.equal(exec('streamShellValidatedArtworkKey("../escape")'), '');
assert.equal(exec('streamShellValidatedArtworkKey("foo/bar")'), '');
assert.equal(exec('streamShellCustomArtworkPath("paramount", "wide")'), 'assets/backgrounds/custom_paramount_wide.png');
assert.equal(exec('streamShellCustomArtworkPath("paramount", "icon")'), 'assets/providers/custom/custom_paramount_icon.svg');
assert.equal(exec('streamShellCustomArtworkPath("paramount", "wordmark")'), 'assets/providers/custom/custom_paramount_wordmark.svg');

const custom = Array.from({length:9}, (_, i) => ({id:'custom-aaaaaaa'+String(i),kind:'custom',name:'Provider '+i,url:'https://example.com/'+i,enabled:true,showOnDashboard:i<4,showInTitlebar:true}));
ctx.custom = custom;
const norm = plain('normalizeStreamShellProviderRegistry({providers: custom, dashboardOrder: custom.map(p=>p.id)})');
const branded = plain('normalizeStreamShellProviderRegistry({providers:[{id:"custom-aabbccdd",kind:"custom",name:"Example",url:"https://example.com/",artKey:"CuStom_Art"}]})');
assert.equal(branded.providers.find(p => p.id === 'custom-aabbccdd').artKey, 'custom_art');
assert.equal(norm.providers.length,16);
assert.equal(norm.providers.filter(p=>p.enabled && p.showOnDashboard).length,7);
assert.equal(norm.titlebarOrder.length,16);
const bad = plain('normalizeStreamShellProviderRegistry({ providers: [...custom,{id:"custom-aaaaaaa1",kind:"custom",name:"X",url:"https://duplicate.com"},{id:"custom-evil000",kind:"custom",name:"X",url:"javascript:foo"}]})');
assert.equal(bad.providers.length,16);
ctx.registry = norm;
exec('cacheDashboardProviderConfiguration(registry, false); syncDashboardProviderIdentities(getStreamShellProviderRegistry());');
assert.equal(exec('hasDashboardProvider("custom-aaaaaaa1")'), true);
assert.equal(exec('getDashboardProviderName("custom-aaaaaaa1")'), 'Provider 1');
exec('listDashboardProviderNames().find(([id]) => id === "custom-aaaaaaa1")[1] = "Changed"');
assert.equal(exec('getDashboardProviderName("custom-aaaaaaa1")'), 'Provider 1', 'returned names are detached');
exec('syncDashboardProviderIdentities(defaultStreamShellProviderRegistry())');
assert.equal(exec('hasDashboardProvider("custom-aaaaaaa1")'), false);
assert.equal(exec('getDashboardProviderName("custom-aaaaaaa1")'), undefined);
// Music remains opt-in when upgrading an existing registry.
assert.equal(exec('normalizeStreamShellProviderRegistry({providers:[]}).providers.find(p=>p.id==="youtube-music").enabled'),false);
exec('settingsValues[STREAM_SHELL_PROVIDER_REGISTRY_KEY] = defaultStreamShellProviderRegistry(); cacheDashboardProviderConfiguration(getCachedProviderRegistry(), false);');
exec('Object.assign(settingsValues[STREAM_SHELL_PROVIDER_REGISTRY_KEY].providers.find(p=>p.id==="youtube-music"), {enabled:true,showOnDashboard:true,showInTitlebar:true});cacheDashboardProviderConfiguration(getCachedProviderRegistry(),false);renderProviderSelector();');
exec('ssDashboardPorts.state.updateDashboardLeftMode("netflix");renderProviderSelector();');
assert.equal(selector.children.flatMap(row => row.children).find(card => card.classList.active)?.dataset.provider, 'netflix');
exec('ssDashboardPorts.state.updateDashboardLeftMode("prime");renderProviderSelector();');
assert.equal(selector.children.flatMap(row => row.children).find(card => card.classList.active)?.dataset.provider, 'prime');
assert.equal(selector.dataset.providerCount,'5','YouTube and Music share one footprint');
const pair=selector.children.flatMap(r=>r.children).find(c=>c.className==='provider-card-split');
assert.ok(pair);assert.deepEqual(pair.children.map(c=>c.dataset.provider),['youtube','youtube-music']);
assert.ok(pair.children.every(c=>c.tag==='button'),'separate accessible controls, no nested buttons');
exec('settingsValues[STREAM_SHELL_PROVIDER_REGISTRY_KEY].providers.find(p=>p.id==="youtube").showOnDashboard=false;cacheDashboardProviderConfiguration(getCachedProviderRegistry(),false);renderProviderSelector();');
assert.equal(selector.dataset.providerCount,'5');
assert.ok(selector.children.flatMap(r=>r.children).some(c=>c.dataset.provider==='youtube-music'),'Music alone is a full card');
for (let count=1;count<=7;count++) {
    ctx.count=count;
    exec(`streamShellPinnedProviders = () => registry.providers.filter(p => p.id !== "youtube-music").slice(0,count); renderProviderSelector()`);
    assert.deepEqual(selector.children.map(row=>row.children.length), plain(`STREAM_SHELL_PROVIDER_GRID_PATTERNS[${count}]`));
    assert.equal(Number(selector.dataset.providerCount), count);
    assert.equal(selector.style.properties["--compact-provider-count"], String(count));
    assert.equal(Number(selector.style.properties["--compact-provider-gap-factor"]), Math.min(1.8, Math.max(0.7, 5 / count)));
    assert.equal(selector.children.flatMap(row=>row.children).length, count);
}
console.log('Shared registry + custom URL validation + all Dashboard layouts: PASS');

(async () => {
    const key = 'streamShellProviderRegistry';
    // Start at six Dashboard slots. Only one of two queued pins may claim the last slot.
    stored[key] = plain('normalizeStreamShellProviderRegistry({providers: custom.slice(0,3).map((p,i)=>({...p,showOnDashboard:i===0}))})');
    const results = await exec('Promise.allSettled([setProviderVisibility("dashboard","custom-aaaaaaa1",true), setProviderVisibility("dashboard","custom-aaaaaaa2",true)])');
    assert.deepEqual(Array.from(results, result => result.status), ['fulfilled', 'rejected']);
    assert.equal(stored[key].providers.find(p => p.id === 'custom-aaaaaaa1').showOnDashboard, true);
    assert.equal(stored[key].providers.find(p => p.id === 'custom-aaaaaaa2').showOnDashboard, false);

    // An import and a subsequent edit use the same queue and the edit reads the imported state.
    ctx.imported = plain('defaultStreamShellProviderRegistry()');
    ctx.imported.titlebarOrder.unshift(ctx.imported.titlebarOrder.pop());
    const order = [...ctx.imported.titlebarOrder];
    await exec('Promise.all([persistProviderRegistrySettings({streamShellProviderRegistry: imported}), setProviderVisibility("titlebar", "netflix", false)])');
    assert.deepEqual(Array.from(stored[key].titlebarOrder), order);
    assert.equal(stored[key].providers.find(p => p.id === 'netflix').showInTitlebar, false);
    assert.equal(stored[key].providers.find(p => p.id === 'netflix').showOnDashboard, true);
    console.log('Provider writes validate against current storage and preserve imported order: PASS');
})().catch(error => { console.error(error); process.exitCode = 1; });
