require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..', '..');
const source = fs.readFileSync(path.join(root, 'background/src/09-message-router.js'), 'utf8');
const start = source.indexOf('        if (message.type === "dashboard-diagnostics-lite") {');
const end = source.indexOf('        if (\n            message.type ===\n                "dashboard-diagnostics"',start);
assert.ok(start > 0 && end > start, 'lite handler exists');
const block = source.slice(start, end);
const healthSource = fs.readFileSync(path.join(root, "background/src/13a-dashboard-diagnostics.js"), "utf8");
const snapshot = healthSource.slice(0, healthSource.indexOf("async function getDashboardDiagnostics("));
assert.doesNotMatch(block + snapshot, /chrome\.(?:storage|windows|tabs|scripting)\./, 'panel must not do browser work');
assert.doesNotMatch(block + snapshot, /await\s/, 'cached reply must not wait on promises');
let reply = null;
const now = Date.now();
const selfTest = { startedAt: now - 10000, ok:true, providers: {youtube:{windowAlive:true, report:{ok:true,apiVersion:1,capabilities:{'common.playback':{supported:true,available:true}}}}}};
const ctx = {
 structuredClone, chrome: {storage: {onChanged: {addListener() {}}}},
 message:{type:'dashboard-diagnostics-lite'}, sender:{},
 isDashboardSender:()=>true,sendResponse:data=>{ reply = data; },
 shellWideFocusCache:{ activeProvider:'youtube',leftMode:'youtube',rightMode:'twitch',providerWindows:{youtube:100},landingWindowId:10,dashboardWindowId:20, streamShellLaunchSelfTest:selfTest, twitchv2:{version:7,selectedSlot:'b',slots:{a:{kind:'page',windowId:41},b:{kind:'stream',windowId:42},c:{kind:'stream',windowId:43},d:{kind:'stream',windowId:44}}}},
 TWITCH_WORKSPACE_V2_STORAGE_KEY:'twitchv2',STREAM_SHELL_SELF_TEST_KEY:'streamShellLaunchSelfTest',
 TWITCH_WORKSPACE_V2_SLOT_IDS:['a','b','c','d'], TWITCH_WORKSPACE_V2_VERSION:7,
 twitchWorkspaceV2ClaimStates:new Map([[41,{phase:'confirmed',member:'a',attempts:1,sentAt:now-1000,acknowledgedAt:now-200}],[42,{phase:'pending',member:'b',attempts:2,sentAt:now-300}]]),
 twitchWorkspaceV2ForceRebindIds:new Set(),
 shuttingDown:false,nativePort:{},TITLEBAR_PROTOCOL_VERSION:9,TITLEBAR_RECONCILE_INTERVAL_MS:2500,
 shellWideFocusVisibility:'shell',
 shellWideFocusEventCount:20,shellWideFocusLastId:10,shellWideFocusCacheReady:true,
 shellWindowEventPendingCount:0,shellWindowEventRunning:false,streamShellTransitionActive:null,streamShellTransitionWaiters:0,
 streamShellLastRendererLaunchKind:'twitch',streamShellLastRendererLaunchFinishedAt:now,
 getCachedStreamShellDisplayMode:()=> 'wide',
 getCachedStreamShellDisplayProfile:()=>({mode:'wide',targetDisplay:{referenceTarget:'32:9'}}),
};
const twitchSource=fs.readFileSync(path.join(root,'background/src/05aa-twitch-workspace-v2.js'),'utf8');
vm.createContext(ctx);
vm.runInContext(twitchSource.slice(twitchSource.indexOf('function getTwitchWorkspaceV2ClaimSnapshot('),twitchSource.indexOf('function resetTwitchWorkspaceV2ClaimCache(')),ctx);
const recorder = fs.readFileSync(path.join(root, 'background/src/00a-flight-recorder.js'), 'utf8');
vm.runInContext(recorder, ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'background/src/00-provider-targets.js'), 'utf8'), ctx);
vm.runInContext('flightRecorderEvents = Array.from({length: 80}, (_, at) => ({at: at + 1}));', ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'background/src/06-titlebar.js'), 'utf8'), ctx);
const audioSource = fs.readFileSync(path.join(root, 'background/src/06a-volume-capture.js'), 'utf8');
vm.runInContext(audioSource.slice(0, audioSource.indexOf('const VOLUME_CAPTURE_SESSION_KEY')), ctx);
vm.runInContext(`
    titlebarPort = nativePort;
    titlebarProtocolReady = true;
    titlebarVolumeActive = true;
    handleTitlebarNativeMessage({
        event: 'status', heartbeatFresh: true, twitchClusterMembers: 4,
        twitchClusterMap: 'a=123', details: {ready:true}
    });
    streamShellTitlebarArtworkStatus.set('youtube', {source: 'native-png'});
    titlebarProviderSyncPhase = 'artwork-ready';
    titlebarProviderGeneration = 2;
    titlebarProviderAckGeneration = 2;
    titlebarSlowReconcileSkippedUnmanaged = 3;
`, ctx);
const focusSource = fs.readFileSync(path.join(__dirname, '../src/focus-cache.js'), 'utf8');
vm.runInContext(focusSource.slice(focusSource.indexOf('function readCachedRendererWindowIds('),
    focusSource.indexOf('chrome.storage.onChanged.addListener((changes, area)', focusSource.indexOf('function readCachedFocusDiagnostics('))), ctx);
const cachedCopy = ctx.readCachedFocusDiagnostics();
cachedCopy.providerWindows.youtube = 999;
cachedCopy.workspace.slots.b.windowId = 999;
cachedCopy.launchSelfTest.providers.youtube.windowAlive = false;
assert.equal(ctx.shellWideFocusCache.providerWindows.youtube, 100);
assert.equal(ctx.shellWideFocusCache.twitchv2.slots.b.windowId, 42);
assert.equal(selfTest.providers.youtube.windowAlive, true);
vm.runInContext(snapshot,ctx);
vm.runInNewContext('(function () {\n'+block+'\n})()',ctx);
assert.equal(reply.ok,true);
assert.equal(reply.flightRecorder.count,80);
assert.equal(reply.flightRecorder.events.length,60);
assert.equal(reply.flightRecorder.events[0].at,21);
assert.equal(reply.flightRecorder.updatedAt,80);
assert.equal(reply.flightRecorder.persistence,undefined,'lite reply omits persistence state');
reply.flightRecorder.events.pop();
assert.equal(vm.runInContext('readCachedFlightRecorderSnapshot(60).events.length',ctx),60,
    'editing the returned array cannot change the recorder');
assert.equal(reply.titlebarProtocolReady,true);
assert.equal(reply.titlebarVolumeActive,true);
assert.equal(reply.titlebarConnected,true);
assert.equal(reply.titlebarProviderSync.acknowledgedGeneration,2);
assert.equal(reply.twitchWorkspaceV2.nativeClusterMembers,4);
assert.equal(reply.runtimeCounters.nativeSlowAuditSkippedUnmanaged,3);
assert.equal(reply.runtimeCounters.focusEvents,20);
assert.equal(reply.titlebarVisibilityMode,'shell');
reply.titlebarArtwork.youtube.source = 'changed';
reply.titlebarNativeStatus.details.ready = false;
const next = vm.runInContext('getTitlebarDiagnosticsSnapshot()',ctx);
assert.equal(next.titlebarArtwork.youtube.source,'native-png');
assert.equal(next.titlebarNativeStatus.details.ready,true);
assert.equal(reply.displayProfile.mode,'wide');
assert.equal(reply.providerWindows.youtube.windowId,100);
assert.equal(reply.launchSelfTest.providers.youtube.report.ok,true);
assert.equal(reply.twitchWorkspaceV2.windows[0].nativeClaim.phase,'confirmed');
assert.equal(reply.twitchWorkspaceV2.windows[1].nativeClaim.phase,'pending');
assert.equal(reply.twitchWorkspaceV2.windows[2].nativeClaim,null);
assert.equal(reply.browserWindowsTotal,null,'not falsely report browser total 0');
assert.equal(reply.discord,null,'unpolled Discord is not a failed helper');
const frontend=fs.readFileSync(path.join(root,'dashboard/src/settings-diagnostics.js'),'utf8');
const cellStart=frontend.indexOf('function diagnosticsCapabilityCell(');
const cellEnd=frontend.indexOf('async function collectSettingsDiagnostics',cellStart);
const names = {youtube:'YouTube',netflix:'Netflix'};
const htmlContext={getDashboardProviderName: id => names[id], listDashboardProviderNames: () => Object.entries(names),escapeSettingsHtml:value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;')};
vm.runInNewContext(frontend.slice(cellStart,cellEnd),htmlContext);
// vm declared functions are attached to context after execution.
const matrix=htmlContext.diagnosticsCapabilityMatrix({youtube:{known:true,alive:null,cached:true},netflix:{known:false}},selfTest);
assert.match(matrix,/v1\*/,'cached provider is not shown as down');
assert.doesNotMatch(matrix,/DOWN/,'unknown liveness must not mean DOWN');
assert.match(matrix,/OK/,'cached capability renders');
assert.match(frontend,/hydrateActiveProviderDiagnostics\(settingsDiagnosticsSnapshot, epoch\)/,'active provider gets one deferred targeted check');
async function checkNativeClaimAudit() {
    ctx.getTwitchWorkspaceV2Rects = () => ({b: {}});
    ctx.chrome.storage.local = {get: async () => ({rightMode: 'twitch', twitchv2: {
        version: 7, slots: {b: {windowId: 42}}
    }})};
    const observedPhases = [];
    ctx.claimTwitchWorkspaceV2Window = async id => observedPhases.push(ctx.twitchWorkspaceV2ClaimStates.get(id)?.phase);
    vm.runInContext('let twitchWorkspaceV2ClaimAuditRunning = false;',ctx);
    vm.runInContext(twitchSource.slice(twitchSource.indexOf('async function reconcileTwitchWorkspaceV2Claims()'),
        twitchSource.indexOf('function raiseTwitchWorkspaceV2NativeCluster(')),ctx);

    const run = text => vm.runInContext(text,ctx);
    assert.deepEqual({...run('getTitlebarTwitchClusterDiagnostics()')}, {nativeClusterMembers:4,nativeClusterMap:'a=123'});
    ctx.twitchWorkspaceV2ClaimStates.set(42,{phase:'confirmed'});
    run("handleTitlebarNativeMessage({event:'status', heartbeatFresh:false, twitchClusterMap:''})");
    assert.equal(run('getFreshTitlebarTwitchMemberIds()'),null);
    await run('reconcileTwitchWorkspaceV2Claims()');
    run("handleTitlebarNativeMessage({event:'status', heartbeatFresh:true, twitchClusterMap:''})");
    assert.equal(run('getFreshTitlebarTwitchMemberIds().size'),0);
    await run('reconcileTwitchWorkspaceV2Claims()');
    run("handleTitlebarNativeMessage({event:'status', heartbeatFresh:true, twitchClusterMap:'B=456'})");
    assert.deepEqual([...run('getFreshTitlebarTwitchMemberIds()')], ['b']);
    await run('reconcileTwitchWorkspaceV2Claims()');
    assert.deepEqual(observedPhases,['confirmed',undefined,undefined],
        'only fresh absence clears a claim; native membership never confirms a browser window');
}

checkNativeClaimAudit().then(() => {
    const calls = [];
    ctx.nativePort.postMessage = message => calls.push(message.type);
    ctx.nativePort.disconnect = () => calls.push('disconnect');
    ctx.resetTwitchWorkspaceV2ClaimCache = () => {};
    vm.runInContext('stopTitlebarNative()', ctx);
    assert.deepEqual(calls, ['shutdown', 'disconnect']);
    const stopped = vm.runInContext('getTitlebarDiagnosticsSnapshot()', ctx);
    assert.equal(stopped.titlebarVolumeActive, false);
    assert.equal(stopped.titlebarConnected, false);
    assert.equal(stopped.titlebarProtocolReady, false);
    console.log('Diagnostics panel, native cluster status, claim audit and titlebar shutdown: PASS');
})
    .catch(error => { console.error(error); process.exitCode = 1; });
