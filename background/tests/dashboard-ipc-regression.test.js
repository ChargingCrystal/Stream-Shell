require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const helpers = fs.readFileSync(path.join(__dirname, '../src/09-message-helpers.js'), 'utf8').split('async function isManagedProviderWindow(')[0];
const router = fs.readFileSync(path.join(__dirname, '../src/09-message-router.js'), 'utf8');
const eventSource = fs.readFileSync(path.join(__dirname, '../src/11-playback-state-events.js'), 'utf8');
const readState = eventSource.slice(eventSource.indexOf('async function readShellUiState()'));
const deepDiagnostics = fs.readFileSync(path.join(__dirname, '../src/13a-dashboard-diagnostics.js'), 'utf8');


let listener;
const state = { allowed: true, mode: 'success', calls: [], reads: 0 };
const pageProbes = [];
const chrome = {
    runtime: { onMessage: { addListener(fn) { listener = fn; } }, getContexts: async () => [] },
    storage: {local: {get: async () => {
        state.reads++;
        return {activeProvider:'youtube', providerWindows:{youtube:10, netflix:20}};
    }}},
    windows: {getAll: async () => [{id:10}, {id:20}]},
    tabs: {
        query: async ({windowId}) => [{id: windowId + 1}],
        sendMessage: async (id, message) => {
            assert.equal(message.type, 'stream-shell-provider-diagnostics');
            pageProbes.push(id);
            return {ok:true};
        }
    }
};
const context = {
    chrome, Promise, console, shuttingDown: false,
    isDashboardSender: () => state.allowed,
    getProviderTarget: id => ['youtube', 'netflix'].includes(id) ? {} : undefined,
    listProviderTargetIds: () => ['youtube', 'netflix'],
    getTitlebarDiagnosticsSnapshot: () => ({
        titlebarConnected: true,
        titlebarArtwork: {},
        runtimeCounters: {nativeSlowAuditDeferred: true}
    }),
    shellWideFocusEventCount: 12,
    getDiscordNativeStatus: async () => ({ok:true}),
    getVolumeCaptureSession: async () => null,
    getTitlebarVisibilityMode: async () => 'none',
    getFlightRecorderSnapshot: async limit => ({limit}),
    getTwitchSplitLabDiagnostics: async () => ({}),
    getTwitchWorkspaceV2Diagnostics: async () => ({}),
    isLandingExposed: () => Promise.resolve(false),
    getStreamShellDisplayProfile: () => Promise.resolve({mode:'wide'}),
    getTwitchWorkspaceV2Summary: () => Promise.resolve({active:true}),
    setTitlebarSettingsOpen: open => {state.calls.push(['settings',open]);if (state.mode === 'throw') throw Error('Settings throw');if (state.mode === 'reject') return Promise.reject(Error('Settings rejected'));return Promise.resolve();},
    recordFlightEvent: event => {state.calls.push(['flight',event.source]);if (state.mode === 'throw') throw Error('Recorder throw');if (state.mode === 'reject') return Promise.reject(Error('Recorder rejected'));return Promise.resolve();},
    runStreamShellProviderRepair: (provider,action) => {state.calls.push(['repair',provider,action]);if(state.mode==='throw')throw Error('Repair throw');if (state.mode === 'reject') return Promise.reject(Error('Repair rejected'));return Promise.resolve({ok:true,repair:'completed'})}
};
// The VM fixture supplies the snapshot values exposed by these production ports.
for (const [, name] of deepDiagnostics.matchAll(/ssBackgroundPorts\.\w+\.(\w+)/g)) {
    if (!(name in context)) context[name] = null;
}
vm.runInNewContext(helpers + '\n' + readState + "\n" + deepDiagnostics + "\n" + router, context);
assert.equal(typeof listener, 'function');
function invoke(message) {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error('IPC timeout: '+message.type)), 1500);
        let replied = false;
        const result = listener(message, {}, value => {
            if (replied) return reject(Error('Duplicate response'));
            replied = true;clearTimeout(timeout);resolve({value});
        });
        if (result !== true && !replied) reject(Error('No async channel or sync response'));
    });
}
(async () => {
    const cases = [
        ['dashboard-settings-visibility',{open:true}, 'settings'],
        ['dashboard-flight-event',{event:{category:'test',action:'audit'}},'flight'],
        ['dashboard-diagnostics-repair',{provider:'youtube',action:'resync-content-state'},'repair']
    ];
    for (const [type,payload,operation] of cases) {
        for (const mode of ['success','throw','reject']) {
            state.mode = mode; state.allowed = true;
            const result = await invoke({type,...payload});
            assert.equal(result.value.ok,mode === 'success',`${type} / ${mode}`);
            if (type==='dashboard-diagnostics-repair') {
                assert.equal(result.value.error, mode==='success' ? undefined : `Repair ${mode==='throw'?'throw':'rejected'}`);
            }
            assert.equal(state.calls.at(-1)[0],operation);
        }
        state.allowed=false;
        const before = state.calls.length;
        const denied = await invoke({type,...payload});
        assert.equal(denied.value.ok,false);
        assert.equal(state.calls.length,before,`${type} must reject untrusted senders before any work`);
    }
    state.allowed=true;
    state.mode='success';
    const stateReply = await invoke({type:'get-state'});
    assert.equal(stateReply.value.activeProvider,'youtube');
    assert.equal(stateReply.value.layoutProfile,'wide');
    state.allowed = false;
    const before = state.reads;
    assert.equal((await invoke({type:'dashboard-diagnostics', full:true})).value.ok, false);
    assert.equal(state.reads, before, 'unauthorized deep diagnostics do no work');
    state.allowed = true;
    const panel = (await invoke({type:'dashboard-diagnostics'})).value;
    assert.equal(panel.ok, true, panel.error);
    assert.equal(panel.diagnosticsMode, 'panel');
    assert.equal(panel.titlebarConnected, true);
    assert.equal(panel.titlebarVisibilityMode, 'none');
    assert.equal(panel.runtimeCounters.nativeSlowAuditDeferred, true);
    assert.equal(panel.runtimeCounters.focusEvents, 12);
    assert.equal(panel.providerWindowsAlive, 2);
    assert.equal(panel.flightRecorder.limit, 60);
    assert.deepEqual(pageProbes.splice(0), [11]);
    const full = (await invoke({type:'dashboard-diagnostics', full:true})).value;
    assert.equal(full.diagnosticsMode, 'full');
    assert.equal(full.flightRecorder.limit, null);
    assert.deepEqual(pageProbes, [11, 21]);
    console.log('PASS dashboard IPC: trust boundaries, async replies, failure contracts');
})().catch(error => { console.error(error); process.exitCode = 1; });
