require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/* v0.20.9 regression: do not confuse extension FIFO serialization with
 * actual Chromium renderer initialization; rapid cross-surface launches must
 * be staggered and a fresh A-D grid must not spawn four Twitch tabs at once. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const config = fs.readFileSync(path.join(root, '00-config-home.js'), 'utf8');
const admission = fs.readFileSync(path.join(root, 'workspace-admission.js'), 'utf8');
const begin = admission.indexOf('const STREAM_SHELL_TRANSITION_MAX_WAITERS');
const end = admission.indexOf('function reopenWorkspaceAdmission()');
assert.ok(begin >= 0 && end > begin);

async function checkLaunchSelfTestOrder() {
    const calls = [];
    let snapshot;
    let releaseProbe;
    const probe = new Promise(resolve => { releaseProbe = resolve; });
    const ctx = vm.createContext({
        shuttingDown: false, LEFT: {}, RIGHT: {},
        refreshStreamShellDisplayProfile: async () => ({mode: 'wide'}),
        clearTitlebarFullscreenState() {},
        deactivateTwitchForRightSurface: async () => {},
        stopVolumeCaptureForProviderChange: async () => {},
        ensureLandingWindow: async () => 10,
        ensureDashboardWindow: async () => 11,
        getProviderWindows: async () => ({}),
        restoreWindow: async id => { calls.push('restore:' + id); },
        ensureTitlebarNative: async () => { calls.push('connect'); },
        claimFocusedTitlebarSurface: async id => { calls.push('claim:' + id); },
        scheduleTitlebarClaimRetries() {},
        broadcastState: async () => { calls.push('broadcast'); },
        isTitlebarConnected: () => { calls.push('read-titlebar'); return true; },
        STREAM_SHELL_PROVIDER_BUILTINS: ['youtube', 'youtube-music', 'netflix', 'prime', 'disney', 'crunchyroll'].map(id => ({id})),
        getProviderTarget: name => name === 'youtube' ? {} : null,
        recordFlightEvent: async () => {},
        chrome: {
            runtime: {getManifest: () => ({manifest_version: 3, version: 'test'})},
            windows: {getAll: async () => probe},
            storage: {local: {
                get: async keys => {
                    if (Array.isArray(keys)) calls.push('probe');
                    return {providerWindows: {youtube: 20}, streamShellLaunchSelfTest: snapshot};
                },
                set: async value => {
                    if ('streamShellLaunchSelfTest' in value) {
                        calls.push('save');
                        snapshot = value.streamShellLaunchSelfTest;
                    }
                }
            }}
        }
    });
    vm.runInContext(fs.readFileSync(path.join(root,'13-self-test.js'),'utf8'),ctx);
    vm.runInContext(config.slice(config.indexOf('async function _openShellHome()'),
        config.indexOf('function openShellWarmLastProvider()')),ctx);
    await ctx._openShellHome();
    assert.deepEqual(calls, ['connect','restore:10','claim:10','restore:11','claim:11','probe','broadcast']);
    assert.equal(snapshot, undefined, 'opening Home must not wait for the self-test probe');

    releaseProbe([{id: 20}]);
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(calls.slice(-2), ['read-titlebar','save']);
    assert.equal(snapshot.checks.titlebarHelper.ok, true);
    assert.equal(snapshot.providers.youtube.state, 'waiting');

    snapshot = undefined;
    assert.equal(await ctx.updateProviderSelfTestReport('youtube',{ok:true},ctx.isTitlebarConnected),true);
    assert.equal(snapshot.providers.youtube.state, 'reported');

    ctx.ensureDashboardWindow = async () => { ctx.shuttingDown = true; return 11; };
    const previousCalls = calls.length;
    await ctx._openShellHome();
    assert.deepEqual(calls.slice(previousCalls), [], 'an interrupted Home open never starts the self-test');
}

(async () => {
    let now = 1000;
    const pauses = [];
    const events = [];
    class TestDate extends Date { static now() { return now; } }
    const ctx = vm.createContext({
        Date: TestDate, Promise, console, shuttingDown: false,
        shellWideFocusCacheReady:true,
        shellWideFocusCache:{providerWindows:{youtube:10},'workspace-v2':{slots:{a:{windowId:1},b:{windowId:2},c:{windowId:3},d:{windowId:4}}}},
        TWITCH_WORKSPACE_V2_STORAGE_KEY:'workspace-v2',
        chrome:{runtime:{sendMessage:async()=>{}}},
        setTimeout: (cb, ms) => { pauses.push(ms); now += ms; cb(); },
        recordFlightEvent: async event => { events.push(event); }
    });
    const focusSource = fs.readFileSync(path.join(__dirname, '../src/focus-cache.js'), 'utf8');
    vm.runInContext(focusSource.slice(focusSource.indexOf('function readCachedRendererWindowIds('),
        focusSource.indexOf('chrome.storage.onChanged.addListener((changes, area)', focusSource.indexOf('function readCachedFocusDiagnostics('))), ctx);
    vm.runInContext(admission.slice(begin, end), ctx);
    const launch = name => vm.runInContext(
        `runStreamShellWindowTransition('${name}', async () => Date.now())`, ctx);

    assert.equal(await launch('provider:youtube'), 1000);
    assert.equal(await launch('twitch:workspace'), 6500, 'Twitch must wait for YouTube renderer to settle');
    assert.deepEqual(pauses, [5500]);
    assert.equal(await launch('twitch:workspace'), 6500, 'Twitch-to-Twitch must stay fast');
    assert.deepEqual(pauses, [5500]);
    assert.equal(await launch('provider:youtube'), 12000, 'opposite transition must be protected too');
    now += 7000;
    assert.equal(await launch('twitch:workspace'), 19000, 'no artificial delay after quiet period');
    assert.equal(pauses.length, 2);
    assert.equal(events.filter(e => e.action === 'renderer-handoff-staggered').length, 2);
    // Warm after 30s, with all cached windows already alive, but not at cold start.
    now = 44000;
    await launch('provider:youtube');
    const beforeWarm = pauses.length;
    assert.equal(await launch('twitch:workspace'), 47000, 'warm handoff must be 3 seconds');
    assert.deepEqual(pauses.slice(beforeWarm), [3000]);
    assert.equal(events.filter(e=>e.action==='renderer-handoff-staggered').at(-1).detail.graceMs,3000);
    // A missing Twitch slot stays cold even after 30 seconds.
    vm.runInContext("shellWideFocusCache['workspace-v2'].slots.d.windowId = null", ctx);
    await launch('provider:youtube');
    assert.equal(await launch('twitch:workspace'), 55500, 'fresh popup keeps 5.5s protection');

    const twitch = fs.readFileSync(path.join(root, '05aa-twitch-workspace-v2.js'), 'utf8');
    const start = twitch.indexOf('const TWITCH_WORKSPACE_V2_COLD_SLOT_SPACING_MS');
    const stop = twitch.indexOf('async function raiseExistingTwitchWorkspaceV2(', start);
    assert.ok(start >= 0 && stop > start);
    const delays = [], focused = [], created = [];
    let id = 100;
    let coldMarks = 0;
    const slots = ['a','b','c','d'];
    const grid = Object.fromEntries(slots.map(s=>[s,{windowId:null}]));
    const twin = vm.createContext({
        Date: TestDate, Promise, console, shuttingDown:false,
        TWITCH_WORKSPACE_V2_SLOT_IDS:slots,
        markStreamShellRendererCold: () => {
            coldMarks++;
            ctx.markStreamShellRendererCold();
        },
        setTimeout:(cb,ms)=>{delays.push(ms);cb();},
        ensureTwitchWorkspaceV2Slot:async(rec,slot)=>{
            const old=rec.slots[slot].windowId;
            const windowId=old||++id;
            if(!old)created.push(slot);
            return {record:{...rec,slots:{...rec.slots,[slot]:{windowId}}},window:{id:windowId}};
        },
        chrome:{windows:{update:async(win,opts)=>focused.push({win,...opts})}},
        raiseTwitchWorkspaceV2NativeCluster:()=>{},
        setTwitchWorkspaceV2NativePaneFullscreen:async()=>{},
        recordFlightEvent:async ev=>events.push(ev)
    });
    vm.runInContext(twitch.slice(start,stop),twin);
    const result=await twin.raiseTwitchWorkspaceV2({slots:grid,paneFullscreenSlot:null,selectedSlot:'a'}, 'a');
    assert.deepEqual(created, slots);
    assert.deepEqual(delays,[1250,1250,1250]);
    assert.deepEqual(focused,[{win:101,focused:true}]);
    assert.equal(coldMarks, 1, 'Opening the grid marks the Workspace renderer cold once');
    vm.runInContext("shellWideFocusCache['workspace-v2'].slots.d.windowId = 4", ctx);
    assert.equal(await launch('provider:youtube'), 61000, 'Creating Twitch windows restores the cold handoff delay');

    now = 85500;
    await twin.raiseTwitchWorkspaceV2(result,'a');
    assert.equal(coldMarks, 1, 'Reusing the grid does not extend the warm-up interval');
    assert.equal(await launch('provider:youtube'), 85500, 'Start from a quiet period at the warm-up boundary');
    assert.equal(await launch('twitch:workspace'), 88500, 'Once warm, the verified grid uses the shorter handoff');
    assert.equal(created.length,4,'existing Twitch pages must not be recreated');
    assert.equal(delays.length,3,'warm Twitch switching must not be delayed');
    assert.ok(events.some(e=>e.action==='staggered-popup-startup'&&e.detail.newPopups===4));
    await checkLaunchSelfTestOrder();
    console.log('Renderer handoff, cold Twitch startup pacing and non-blocking launch self-test: PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});
