require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = name => fs.readFileSync(path.join(__dirname, '../src', name), 'utf8');

function element(hidden = false) {
    const classes = new Set();
    const handlers = {};
    return {
        hidden,
        dataset: {},
        handlers,
        classList: {
            add: name => classes.add(name),
            remove: name => classes.delete(name),
            contains: name => classes.has(name)
        },
        addEventListener: (type, handler) => { handlers[type] = handler; }
    };
}

test('Shell click and Now Playing keyboard activation use the same provider action', () => {
    const panel = element();
    panel.dataset.provider = 'netflix';
    const rating = element();
    rating.textContent = 'PG-13';
    rating.dataset.ratingKind = 'age';
    const sent = [];
    const document = element();
    document.getElementById = id => ({'now-playing': panel, 'now-playing-rating': rating})[id] || null;
    document.querySelector = () => null;
    document.body = {dataset: {layoutProfile: 'wide'}};
    const context = vm.createContext({
        document,
        chrome: {runtime: {sendMessage: message => sent.push({...message})}},
        handleSettingsClick: () => false,
        hasDashboardProvider: provider => provider === 'netflix'
    });
    vm.runInContext(source('now-playing-ui.js'), context);
    vm.runInContext(source('click-router.js'), context);
    const target = {closest: selector => selector === '#now-playing' ? panel : null};
    const event = {target, preventDefault() {}, stopImmediatePropagation() {}};
    document.handlers.click(event);
    panel.handlers.keydown({...event, key: 'Enter'});
    assert.deepEqual(sent, Array(2).fill({type: 'dashboard-switch-provider', provider: 'netflix'}));
    panel.handlers.keydown({...event, key: ' ', target: {closest: selector => selector === 'button'}});
    panel.classList.add('empty');
    document.handlers.click(event);
    panel.handlers.keydown({...event, key: 'Enter'});
    assert.equal(sent.length, 2);
    assert.deepEqual({...context.readDashboardNowPlayingRating()}, {hasRating: true, ratingKind: 'age'});
    rating.hidden = true;
    assert.equal(context.readDashboardNowPlayingRating().hasRating, false);
});

test('Closing Diagnostics cancels a queued reveal and ignores its late refresh', async () => {
    const center = element();
    const overlay = element(true);
    const refresh = Promise.withResolvers();
    const frames = [];
    const timers = new Map();
    const rendered = [];
    let timerId = 0;
    const context = vm.createContext({
        document: {getElementById: id => id === 'settings-diagnostics-overlay' ? overlay : element()},
        settingsCenter: center,
        requestAnimationFrame: callback => frames.push(callback),
        setTimeout: callback => { timers.set(++timerId, callback); return timerId; },
        clearTimeout: id => timers.delete(id),
        performance: {now: () => 0},
        fixtureRefresh: () => refresh.promise,
        fixtureRender: snapshot => rendered.push(snapshot)
    });
    vm.runInContext(source('settings-diagnostics.js'), context);
    vm.runInContext('collectSettingsDiagnostics = fixtureRefresh; renderSettingsDiagnostics = fixtureRender;', context);
    context.openSettingsDiagnostics();
    context.closeSettingsDiagnostics();
    frames.shift()();
    assert.equal(context.diagnosticsIsOpen(), false);
    refresh.resolve({ok: true});
    await refresh.promise;
    assert.deepEqual(rendered, [null]);
    for (const callback of timers.values()) callback();
    assert.equal(overlay.hidden, true);
    assert.equal(center.classList.contains('diagnostics-open'), false);
});
