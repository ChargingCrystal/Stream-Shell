const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
require('../../tools/architecture/test-ports.cjs').install(vm);

const source = fs.readFileSync(path.join(__dirname, '../src/05aa-twitch-workspace-v2.js'), 'utf8');
const start = source.indexOf('async function readTwitchWorkspaceV2Record');
const end = source.indexOf('async function createInitialTwitchWorkspaceV2Record', start);
assert.ok(start >= 0 && end > start);

const key = 'tw-v2';
const reads = [];
let writeGate;
const writes = [];
const context = vm.createContext({
    TWITCH_WORKSPACE_V2_STORAGE_KEY: key,
    TWITCH_WORKSPACE_V2_VERSION: 7,
    TWITCH_WORKSPACE_V2_LIFECYCLE: 'test',
    shuttingDown: false,
    TWITCH_WORKSPACE_V2_SLOT_IDS: ['a', 'b', 'c', 'd'],
    readFixtureRecord: async () => writes.at(-1),
    getTwitchWorkspaceV2SlotTab: async () => null,
    resetTwitchWorkspaceV2ClaimCache: () => {},
    twitchWorkspaceV2ForceRebindIds: new Set(),
    safelyRemoveWindow: async () => {},
    broadcastState: () => assert.fail('Passive focus must not broadcast UI state'),
    chrome: { storage: { local: {
        get: queriedKey => {
            assert.equal(queriedKey, key);
            const read = Promise.withResolvers();
            reads.push(read);
            return read.promise;
        },
        set: async patch => {
            if (writeGate) await writeGate.promise;
            writes.push(patch[key]);
        }
    } } }
});
const preferences = source.slice(source.indexOf('function updateTwitchWorkspaceV2SlotPreference'),
    source.indexOf('async function reloadTwitchWorkspaceV2Slot'));
const close = source.slice(source.indexOf('async function closeTwitchWorkspaceV2Windows'),
    source.indexOf('function twitchWorkspaceV2SummaryFromRecord'));
vm.runInContext(source.slice(start, end) + preferences + close +
    '\nreadTwitchWorkspaceV2Record = readFixtureRecord;', context);

const fresh = {
    version: 7,
    selectedSlot: 'a',
    paneFullscreenSlot: 'c',
    slots: { a: { windowId: 41 }, b: { windowId: 42 }, c: { windowId: 43, audioMuted: false } }
};
const flush = () => new Promise(resolve => setImmediate(resolve));

(async () => {
    context.rememberTwitchWorkspaceV2Focus('b', 42);
    await flush();
    context.rememberTwitchWorkspaceV2Focus('a', 41);
    context.rememberTwitchWorkspaceV2Focus('c', 43);
    await flush();
    assert.equal(reads.length, 1, 'Only one read may be in flight');
    reads[0].resolve({ [key]: fresh });
    await flush();
    assert.equal(writes.length, 0, 'Superseded focus cannot persist');
    assert.equal(reads.length, 2, 'Only the latest pending focus is retried');
    reads[1].resolve({ [key]: fresh });
    await flush();
    assert.equal(writes[0].selectedSlot, 'c');
    assert.equal(writes[0].paneFullscreenSlot, 'c');
    assert.deepEqual(writes[0].slots, fresh.slots, 'Current slot and mute state survive');

    for (const [description, snapshot, shuttingDown, slotId, windowId] of [
        ['replacement window', fresh, false, 'b', 99],
        ['removed workspace', undefined, false, 'b', 42],
        ['legacy schema', { ...fresh, version: 6 }, false, 'b', 42],
        ['unchanged selection', fresh, false, 'a', 41],
        ['shutdown during read', fresh, true, 'b', 42]
    ]) {
        context.rememberTwitchWorkspaceV2Focus(slotId, windowId);
        await flush();
        context.shuttingDown = shuttingDown;
        reads.at(-1).resolve({ [key]: snapshot });
        await flush();
        assert.equal(writes.length, 1, description);
    }
    context.shuttingDown = false;
    context.rememberTwitchWorkspaceV2Focus('b', 42);
    await flush();
    reads.at(-1).reject(new Error('storage unavailable'));
    await flush();
    context.rememberTwitchWorkspaceV2Focus('b', 42);
    await flush();
    reads.at(-1).resolve({ [key]: fresh });
    await flush();
    assert.equal(writes[1].selectedSlot, 'b', 'The next focus recovers from a read failure');
    writeGate = Promise.withResolvers();
    context.rememberTwitchWorkspaceV2Focus('c', 43);
    await flush();
    reads.at(-1).resolve({ [key]: writes.at(-1) });
    await flush();

    const mute = context.setTwitchWorkspaceV2SlotMuted('a', true);
    const raid = context.setTwitchWorkspaceV2SlotRaidProtection('a', true);
    const closing = context.closeTwitchWorkspaceV2Windows(true);
    await flush();
    assert.equal(writes.length, 2, 'Preferences and close wait for the in-flight selection write');
    writeGate.resolve();
    await Promise.all([mute, raid, closing]);
    const closed = writes.at(-1);
    assert.equal(closed.selectedSlot, 'c');
    assert.equal(closed.slots.a.audioMuted, true);
    assert.equal(closed.slots.a.raidProtectionEnabled, true);
    assert.equal(closed.paneFullscreenSlot, null);
    assert.ok(Object.values(closed.slots).every(slot => slot.windowId === null && slot.tabId === null));

    console.log('Twitch focus persistence and queued preference/shutdown writes: PASS');
})().catch(error => { console.error(error); process.exitCode = 1; });
