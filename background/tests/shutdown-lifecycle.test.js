require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');

async function testShutdownLifecycle() {
    const order = [];
    const closedWindows = [];
    const transitionStarted = Promise.withResolvers();
    const transitionRelease = Promise.withResolvers();
    const closeStarted = Promise.withResolvers();
    const closeRelease = Promise.withResolvers();
    const providerWindows = {youtube: 20};
    const stored = {landingWindowId: 10, dashboardWindowId: 11,
        streamShellTwitchSplitLab: {windowIds: [11, 12]}};

    const context = vm.createContext({
        order,
        async activateWindow() {
            transitionStarted.resolve();
            await transitionRelease.promise;
            providerWindows.netflix = 21;
            order.push('activation-finished');
        },
        chrome: {
            runtime: {getURL: value => value},
            storage: {
                onChanged: {addListener() {}},
                local: {
                    get: async () => ({...stored}),
                    remove: async () => { order.push('clear-window-state'); },
                    set: async value => {
                        assert.equal(value.streamShellPendingLandingPanel, 'direct');
                        order.push('open-direct');
                    }
                },
                session: {remove: async () => { order.push('clear-session'); }}
            }
        },
        console: {warn() {}},
        recordFlightEvent: async () => {},
        stopVolumeCapture: async () => {
            order.push('stop-audio');
            throw new Error('audio unavailable');
        },
        clearProviderCreationLocks() {},
        clearLandingCreationLock() {},
        clearDashboardCreationLock() {},
        stopTitlebarNative() { order.push('stop-titlebar'); },
        mangayomiNativeCommand: async action => { assert.equal(action, 'kill'); },
        closeTwitchWorkspaceV2Windows: async preserve => { assert.equal(preserve, true); },
        takeProviderWindowsForShutdown: async () => ({...providerWindows}),
        safelyRemoveWindow: async id => {
            closedWindows.push(id);
            if (id === 10) {
                closeStarted.resolve();
                await closeRelease.promise;
            }
        }
    });
    for (const name of ['config.js', 'workspace-admission.js', '00-config-home.js', '07-shutdown.js']) {
        vm.runInContext(fs.readFileSync(path.join(__dirname, '../src', name), 'utf8'), context);
    }
    const run = text => vm.runInContext(text, context);
    run("_openShellHome = async () => { order.push('home'); };");
    const active = run('runStreamShellWindowTransition("active", activateWindow)');
    await transitionStarted.promise;
    const queued = run('runStreamShellWindowTransition("queued", () => { order.push("queued"); })');
    const killed = run('killStreamShell()');
    assert.equal(run('killStreamShell()'), killed, 'repeated Kill shares the pending cleanup');
    assert.equal(run('shuttingDown'), true, 'shutdown blocks admission before its first await');
    const rejected = assert.rejects(queued, /shutting down/);
    await assert.rejects(run('runStreamShellWindowTransition("late", () => {})'), /shutting down/);
    const reopened = run('openWorkspaceFromPopup(true)');
    assert.deepEqual(order, [], 'cleanup and reopen are held while the active transition settles');

    transitionRelease.resolve();
    await Promise.all([active, rejected, closeStarted.promise]);
    assert.deepEqual(order, ['activation-finished', 'stop-audio', 'stop-titlebar', 'clear-window-state']);
    assert.equal(run('shuttingDown'), true, 'popup must wait until window removal finishes');
    closeRelease.resolve();
    await Promise.all([killed, reopened]);
    assert.deepEqual(closedWindows.sort((a,b) => a-b), [10,11,12,20,21]);
    assert.deepEqual(order.slice(-3), ['clear-session','open-direct','home']);
    assert.equal(run('shuttingDown'), false);
}

test('Shutdown serializes overlapping activations and popup reopening', testShutdownLifecycle);
