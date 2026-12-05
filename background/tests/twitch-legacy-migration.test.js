const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
require('../../tools/architecture/test-ports.cjs').install(vm);

const source = fs.readFileSync(path.join(__dirname, '../src/05aa-twitch-workspace-v2.js'), 'utf8');
const start = source.indexOf('async function readTwitchWorkspaceV2Record');
const end = source.indexOf('let twitchWorkspaceV2PendingFocus', start);
const key = 'workspace';
const flush = () => new Promise(resolve => setImmediate(resolve));

function fixture(record) {
    const probe = Promise.withResolvers();
    const writes = [];
    const retired = [];
    const probes = [];
    const context = vm.createContext({
        TWITCH_WORKSPACE_V2_STORAGE_KEY: key,
        TWITCH_WORKSPACE_V2_VERSION: 7,
        TWITCH_WORKSPACE_V2_LIFECYCLE: 'current',
        TWITCH_WORKSPACE_V2_SLOT_IDS: ['a', 'b', 'c', 'd'],
        shuttingDown: false,
        getTwitchWorkspaceV2Window: async id => {
            if (!Number.isInteger(id)) return null;
            probes.push(id);
            await probe.promise;
            return { tabs: [{ active: true, mutedInfo: { muted: false } }] };
        },
        twitchWorkspaceV2EmptySlot: () => ({kind: 'empty'}),
        safelyRemoveWindow: async id => { retired.push(id); },
        chrome: { storage: { local: {
            get: async () => ({ [key]: record }),
            set: async ({ [key]: next }) => { writes.push(next); record = next; }
        } } }
    });
    vm.runInContext(source.slice(start, end), context);
    return { context, writes, retired, probes, probe, replaceRecord: next => { record = next; } };
}

test('Twitch legacy migrations share a commit and retire only superseded windows', async () => {
    const legacy = { version: 5, slots: {
        a: { windowId: 40, tabId: 400 },
        b: { windowId: 41, tabId: 401, audioMuted: true }
    }, chat: { windowId: 41 } };
    const f = fixture(legacy);
    const first = f.context.getTwitchWorkspaceV2Record();
    const second = f.context.getTwitchWorkspaceV2Record();
    const selection = f.context.updateTwitchWorkspaceV2Record(record => ({ ...record, selectedSlot: 'b' }));
    await flush();
    assert.deepEqual(f.probes, [40], 'Concurrent reads and writes share one migration');
    assert.equal(f.writes.length, 0);
    f.probe.resolve();
    const [upgraded, same, selected] = await Promise.all([first, second, selection]);
    assert.equal(upgraded, same);
    assert.deepEqual(f.retired.sort(), [40, 41], 'Each retired window is closed once');
    assert.equal(f.writes.length, 2, 'The preference write follows the migration');
    assert.equal(selected.selectedSlot, 'b');
    assert.equal(selected.slots.a.audioMuted, false);
    assert.equal(selected.slots.b.audioMuted, true);
    assert.equal(selected.slots.a.windowId, null);
    assert.equal(selected.chat, null);

    const six = fixture({ ...legacy, version: 6 });
    const [left, right] = await Promise.all([
        six.context.getTwitchWorkspaceV2Record(), six.context.getTwitchWorkspaceV2Record()
    ]);
    assert.equal(left, right);
    assert.equal(six.writes.length, 1);
    assert.equal(left.paneFullscreenSlot, null);
    assert.equal(left.slots.a.windowId, 40);
    assert.deepEqual(six.retired, []);

    const stale = fixture(legacy);
    const pending = stale.context.getTwitchWorkspaceV2Record();
    await flush();
    const newer = { version: 7, selectedSlot: 'd' };
    stale.replaceRecord(newer);
    stale.probe.resolve();
    assert.equal(await pending, newer, 'An already upgraded record wins against a stale snapshot');
    assert.deepEqual(stale.writes, []);
    assert.deepEqual(stale.retired, []);
});
