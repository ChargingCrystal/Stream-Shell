require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const read = file => fs.readFileSync(path.join(__dirname, '../src', file), 'utf8');

test('native transport passes commands and claim events to their bound owners', async () => {
    const calls = [];
    const scope = vm.createContext({
        console,
        chrome: { storage: { onChanged: { addListener() {} } } },
        shuttingDown: false,
        getProviderTarget: action => action === 'youtube' ? {} : null,
        switchProvider: async provider => calls.push(['provider', provider]),
        resetTwitchWorkspaceV2ClaimCache: () => calls.push(['reset']),
        getTwitchWorkspaceV2Record: async () => ({ slots: {} }),
        scheduleTwitchWorkspaceV2Claims: record => calls.push(['schedule', record]),
        reconcileTwitchWorkspaceV2Claims: async () => calls.push(['audit']),
        rememberTwitchWorkspaceV2NativeCaption: message => calls.push(['caption', message.member]),
        acknowledgeTwitchWorkspaceV2Claim: message => calls.push(['accepted', message.member]),
        invalidateTwitchWorkspaceV2Claim: message => calls.push(['expired', message.member]),
    });
    for (const file of ['06-titlebar.js', 'titlebar-twitch-lifecycle.js', 'titlebar-actions.js']) {
        vm.runInContext(read(file), scope);
    }
    vm.runInContext(`
        handleTitlebarNativeMessage({ event: 'claim-accepted', member: 'a' });
        handleTitlebarNativeMessage({ event: 'claim-expired', member: 'a' });
        handleTitlebarNativeMessage({ event: 'action', action: 'youtube' });
        handleTitlebarNativeMessage({ event: 'action', action: [] });
    `, scope);
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(calls, [['caption', 'a'], ['accepted', 'a'], ['expired', 'a'], ['provider', 'youtube']]);
    await vm.runInContext('titlebarTwitchLifecycle.reconnected()', scope);
    assert.deepEqual(calls.at(-1), ['schedule', { slots: {} }]);
    assert.throws(() => vm.runInContext('bindTitlebarActionHandler(() => {})', scope), /exactly once/);
    assert.throws(() => vm.runInContext('bindTitlebarTwitchLifecycle(titlebarTwitchLifecycle)', scope), /exactly once/);
});
