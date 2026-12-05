require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/** v0.20.23: provider-specific factories inherit capabilities and media snapshots
 * from the resolved adapter, not from a stale base adapter closure. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const sourceRoot = path.join(__dirname, '../src');
const names = ['disney', 'netflix', 'crunchyroll', 'prime', 'youtube'];
const events = [];
const fakeVideo = { duration: 120 };
const location = { href: 'https://example.test/watch/1', origin: 'https://example.test' };
const ctx = vm.createContext({
    readPlayerProviderLabel: provider => names.includes(provider) ? provider : null,
    window: { location },
    getCurrentProvider: () => 'disney',
    getPrimaryVideo: () => fakeVideo,
    getPlaybackSnapshot: () => ({ duration: 120, currentTime: 30, playbackState: 'paused' }),
    isWatchContext: () => true,
    getProviderTitle: () => 'Generic title',
    getProviderArtwork: () => 'Generic image',
    getProviderMediaIdentity: () => 'identity',
    normalizeProviderResumeUrl: (_, url) => url,
    resolveProviderMediaLink: () => null,
    recordProviderFlightEvent: (action, event) => events.push({ action, event })
});
vm.runInContext(fs.readFileSync(path.join(sourceRoot, 'provider-api-core.js'), 'utf8'), ctx);

const metadata = vm.runInNewContext(
    fs.readFileSync(path.join(sourceRoot, 'bootstrap-state.js'), 'utf8') +
    '\nreturn { readPlayerProviderLabel, resolvePlayerProviderForHostname }; })();'
);
assert.equal(metadata.readPlayerProviderLabel('prime'), 'Prime Video');
assert.equal(metadata.readPlayerProviderLabel('constructor'), null);
assert.equal(metadata.resolvePlayerProviderForHostname('WWW.AMAZON.DE'), 'prime');
assert.equal(metadata.resolvePlayerProviderForHostname('fakeprimevideo.com'), null);

for (const name of names) {
    vm.runInContext(`registerProviderAdapter(${JSON.stringify(name)}, base => ({
        ...base, adapterKind: ${JSON.stringify(name)},
        extensions: { uniqueFeature: { id: ${JSON.stringify(name)}, storageKeys: ["testKey"] } },
        resumeConfirmation: { checks: 2 },
        getExtensionCapabilities: () => ({ uniqueFeature: { supported: true, available: true, state: ${JSON.stringify(name)} } }),
        getTitle: () => ${JSON.stringify(name + ' title')}
    }));`, ctx);

    const adapter = vm.runInContext(`getProviderAdapter(${JSON.stringify(name)})`, ctx);
    assert.equal(adapter.id, name);
    assert.equal(adapter.adapterKind, name);
    assert.equal(adapter.getCapabilities().extensions.uniqueFeature.state, name,
        `${name} capabilities must consult the resolved adapter (not the base closure)`);
    assert.equal(vm.runInContext(`getProviderAdapter(${JSON.stringify(name)})`, ctx), adapter,
        'resolved adapter must remain cached');
    assert.equal(Reflect.set(adapter, 'label', 'changed'), false);
    assert.equal(Reflect.set(adapter.extensions, 'uniqueFeature', {}), false);
    assert.equal(Reflect.set(adapter.extensions.uniqueFeature, 'id', 'changed'), false);
    assert.equal(Reflect.set(adapter.extensions.uniqueFeature.storageKeys, 0, 'changed'), false);
    assert.equal(Reflect.set(adapter.resumeConfirmation, 'checks', 0), false);
    assert.equal(typeof adapter.getMediaSnapshot, 'function');
}

// A provider deliberately overriding the generic contract keeps its own semantics.
vm.runInContext(`registerProviderAdapter('disney', base => ({
    ...base, adapterKind: 'custom-disney', getCapabilities: () => ({ custom: true })
}));`, ctx);
assert.equal(vm.runInContext(`getProviderAdapter('disney').getCapabilities().custom`, ctx), true,
    'explicit factory capability overrides must not be replaced');
// Restore the ordinary adapter contract for the snapshot checks below.
vm.runInContext(`registerProviderAdapter('disney', base => ({
    ...base, adapterKind: 'disney', getTitle: () => 'disney title'
}));`, ctx);

(async () => {
    for (const name of names) {
        const adapter = vm.runInContext(`getProviderAdapter(${JSON.stringify(name)})`, ctx);
        const snapshot = await adapter.getMediaSnapshot();
        assert.equal(snapshot.title, name + ' title', 'snapshot must use the resolved provider title getter');
        assert.equal(snapshot.provider, name);
    }
    assert.equal(events.filter(event => event.action === 'initialized').length, names.length + 2,
        'adapter init must happen once per cached factory generation');

    // Real provider files must not redeclare common bindings. YouTube intentionally
    // keeps its specialized cached getMediaSnapshot implementation.
    for (const name of names) {
        const source = fs.readFileSync(path.join(sourceRoot, `provider-adapter-${name}.js`), 'utf8');
        assert.doesNotMatch(source, /adapter\.getCapabilities\s*=/, `${name} must inherit common capability binding`);
        if (name !== 'youtube') {
            assert.doesNotMatch(source, /adapter\.getMediaSnapshot\s*=/, `${name} must inherit common media snapshot`);
        } else {
            assert.match(source, /async getMediaSnapshot\s*\(/, 'YouTube must retain its cached snapshot override');
        }
    }
    // Exercise both the native video seek and the Netflix bridge with the same inputs.
    vm.runInContext(fs.readFileSync(path.join(sourceRoot, 'provider-seek.js'), 'utf8'), ctx);
    ctx.location = location;
    ctx.getNetflixProviderTitle = () => 'Netflix title';
    ctx.setTimeout = setTimeout;
    ctx.clearTimeout = clearTimeout;
    let onBridgeMessage;
    const seekCommands = [];
    ctx.window.addEventListener = (_, handler) => { onBridgeMessage = handler; };
    ctx.window.postMessage = command => {
        seekCommands.push(command);
        onBridgeMessage({ source: ctx.window, data: { ...command, type: 'ack', ok: true } });
    };
    vm.runInContext(fs.readFileSync(path.join(sourceRoot, 'provider-adapter-netflix.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(sourceRoot, 'provider-adapter-prime.js'), 'utf8'), ctx);
    const htmlAdapter = ctx.getProviderAdapter('prime');
    assert.equal(htmlAdapter.prepareResume.name, 'preparePrimeAdapterResume');
    const netflixAdapter = ctx.getProviderAdapter('netflix');
    assert.equal(netflixAdapter.seekTo.name, 'netflixAdapterBridgeSeekTo');
    for (const [seconds, duration, target] of [
        ['12.3456', 120, 12.3456],
        [-5, 120, 0],
        [150, 120, 119.75],
        [1, 0.1, 0],
        [42, Infinity, 42],
        [42, '10', 42]
    ]) {
        fakeVideo.duration = duration;
        assert.equal(htmlAdapter.seekTo(seconds), true);
        assert.equal(fakeVideo.currentTime, target);
        assert.equal(await netflixAdapter.seekTo(seconds), true);
        assert.equal(seekCommands.at(-1).action, 'seek');
        assert.equal(seekCommands.at(-1).payload.milliseconds, Math.round(target * 1000));
    }
    const beforeInvalid = seekCommands.length;
    assert.equal(htmlAdapter.seekTo('invalid'), false);
    assert.equal(await netflixAdapter.seekTo('invalid'), false);
    assert.equal(seekCommands.length, beforeInvalid);
    assert.equal(fakeVideo.currentTime, 42);
    ctx.getPrimaryVideo = () => null;
    assert.equal(htmlAdapter.seekTo(10), false);
    assert.equal(await netflixAdapter.seekTo(10), true);
    assert.equal(seekCommands.at(-1).payload.milliseconds, 10000);

    console.log('Provider API adapter capability and snapshot contracts: PASS');
})().catch(err => { console.error(err); process.exitCode = 1; });
