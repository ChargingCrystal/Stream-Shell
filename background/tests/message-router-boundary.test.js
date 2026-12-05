require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const helpers = fs.readFileSync(path.join(__dirname, '../src/09-message-helpers.js'), 'utf8');
const router = fs.readFileSync(path.join(__dirname, '../src/09-message-router.js'), 'utf8');
const eventSource = fs.readFileSync(path.join(__dirname, '../src/11-playback-state-events.js'), 'utf8');
const readState = eventSource.slice(eventSource.indexOf('async function readShellUiState()'));
const twitchSource = fs.readFileSync(path.join(__dirname, '../src/05aa-twitch-workspace-v2.js'), 'utf8');
const focusSlot = twitchSource.slice(twitchSource.indexOf('async function focusTwitchWorkspaceV2Slot('),
    twitchSource.indexOf('async function raiseExistingTwitchWorkspaceV2('));
const recordWrites = twitchSource.slice(twitchSource.indexOf('async function readTwitchWorkspaceV2Record('),
    twitchSource.indexOf('let twitchWorkspaceV2PendingFocus'));
const focusCalls = [];

let handler = null;
const writes = [];
const state = { reject: false };
let twitchRecord = {version: 7, selectedSlot: "a", slots: {a: {windowId: 10}, b: {windowId: 20}}};
const chrome = {
    runtime: { onMessage: { addListener(fn) { handler = fn; } } },
    windows: {async update(id, options) { focusCalls.push(['focus', id, options.focused]); }},
    storage: {
        local: {
            async set({twitch}) { twitchRecord = twitch; focusCalls.push(['write', twitch.selectedSlot]); },
            get: key => key === "twitch" ? Promise.resolve({twitch: twitchRecord}) : state.reject
                ? Promise.reject(new Error('Storage temporarily unavailable'))
                : Promise.resolve({ activeProvider: 'youtube', leftMode: 'youtube', rightMode: 'dashboard' })
        }
    }
};
let exposureProbes = 0;
const worker = {
    chrome,
    TWITCH_WORKSPACE_V2_SLOT_IDS: ['a','b','c','d'],
    TWITCH_WORKSPACE_V2_STORAGE_KEY: 'twitch',
    TWITCH_WORKSPACE_V2_VERSION: 7,
    TWITCH_WORKSPACE_V2_LIFECYCLE: 'test',
    isTwitchWorkspaceV2WindowId: async id => id === 10,
    raiseTwitchWorkspaceV2NativeCluster: slotId => focusCalls.push(['raise', slotId]),
    isLandingExposed: async () => { exposureProbes++; return true; },
    getStreamShellDisplayProfile: () => Promise.resolve({ mode: 'wide' }),
    getTwitchWorkspaceV2Summary: () => Promise.resolve({ active: true }),
    Promise, console, shuttingDown: false,
    LANDING_URL: 'chrome-extension://shell/landing/landing.html',
    DASHBOARD_URL: 'chrome-extension://shell/dashboard/dashboard.html',
    isProviderOwnedMediaUrl: (provider, url) => provider === 'youtube' && url === 'https://www.youtube.com/watch?v=test',
    requestDirectLinks: async () => ["saved"],
    writeContinueWatchingList: async (action, payload) => {
        writes.push({action, payload});
        return action === 'progress' ? undefined : [];
    }
};
vm.runInNewContext(helpers + "\n" + readState + "\n" + recordWrites + focusSlot + "\n" + router, worker);
assert.equal(typeof handler, 'function');
for (const invalid of [null, undefined, false, 'get-state', [], {}, { type: 3 }]) {
    assert.equal(handler(invalid, {}, () => { throw Error('Unexpected response'); }), false);
}
function invoke(message, sender = {}) {
    return new Promise(resolve => {
        const returned = handler(message, sender, resolve);
        assert.equal(returned, true, 'Async message channel must stay open');
    });
}
(async () => {
    const ok = await invoke({ type: 'get-state' });
    assert.equal(ok.activeProvider, 'youtube');
    assert.equal(ok.layoutProfile, 'wide');
    assert.equal(ok.landingExposed, true);
    worker.shuttingDown = true;
    const shutdownState = await invoke({type: 'get-state'});
    assert.equal(shutdownState.ok, false);
    assert.equal((await worker.readShellUiState()).landingExposed, false);
    assert.equal(exposureProbes, 1, 'get-state skips the visibility probe during shutdown');
    worker.shuttingDown = false;
    const direct = {type: "direct-links", action: "get"};
    const home = {url: worker.LANDING_URL};
    assert.deepEqual((await invoke(direct, home)).result, ["saved"]);
    for (const [message, sender] of [[direct, {url: "https://example.com/"}], [{...direct, action: "clear"}, home]]) {
        let reply;
        assert.equal(handler(message, sender, result => { reply = result; }), false);
        assert.equal(reply.ok, false);
    }
    const progress = {type:'continue-watching-write',action:'progress',payload:{provider:'youtube',currentTime:12}};
    const sender = {frameId:0,url:'https://www.youtube.com/watch?v=test'};
    for (const [request, from] of [[progress,{...sender,frameId:1}], [progress,{...sender,url:'https://example.com/'}],
        [{...progress,action:'clear'},sender]]) {
        let reply;
        assert.equal(handler(request, from, value => { reply = value; }), false);
        assert.equal(reply.ok,false);
    }
    assert.equal(writes.length,0);
    const accepted = await invoke(progress,sender);
    assert.equal(accepted.ok,true);
    assert.equal(accepted.result,undefined);
    assert.equal(writes[0].payload,progress.payload);
    const cleared = await invoke({...progress,action:'clear'},{url:'chrome-extension://shell/dashboard/dashboard.html'});
    assert.equal(cleared.ok,true);
    assert.equal(cleared.result.length,0);
    const request = {type:'twitch-workspace-v2-focus-slot', slotId:'B'};
    assert.equal((await invoke(request,{tab:{windowId:99}})).ok,false);
    assert.equal((await invoke({...request,slotId:'invalid'},{tab:{windowId:10}})).ok,false);
    assert.equal((await invoke({...request,slotId:'C'},{tab:{windowId:10}})).ok,false);
    assert.deepEqual(focusCalls, []);
    assert.equal((await invoke(request,{tab:{windowId:10}})).ok,true);
    assert.deepEqual(focusCalls, [['write','b'],['focus',20,true],['raise','b']]);
    assert.equal(twitchRecord.selectedSlot, 'b');
    assert.equal((await invoke(request,{tab:{windowId:10}})).ok,true);
    assert.equal(focusCalls.filter(([type]) => type === 'write').length,1);
    state.reject = true;
    const failed = await invoke({ type: 'get-state' });
    assert.equal(failed.ok, false);
    assert.match(failed.error, /Storage temporarily unavailable/);
    console.log('PASS message router: malformed envelopes ignored; get-state always settles');
})().catch(error => { console.error(error); process.exitCode = 1; });
