require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = name => fs.readFileSync(path.join(__dirname, '../src', name), 'utf8');
const providers = [
    ['netflix', ['netflix-enhancements.js'], 'netflixEnhancementSettings', 'NETFLIX_ENHANCEMENT_DEFAULTS'],
    ['prime', ['prime-enhancements.js'], 'primeSettings', 'PRIME_SETTINGS_DEFAULTS'],
    ['crunchyroll', ['crunchyroll-enhancements.js'], 'crunchyrollEnhancementSettings', 'CRUNCHYROLL_ENHANCEMENT_DEFAULTS'],
    ['youtube', ['youtube-utilities-base.js', 'youtube-utilities-start.js'], 'youtubeUtilitySettings', 'YOUTUBE_UTILITY_DEFAULTS']
];

for (const [provider, files, settingsName, defaultsName] of providers) {
    test(`${provider} runtime repair reloads owner settings before rebuilding the adapter`, async () => {
        const reads = [];
        const applied = [];
        let expected = {};
        let failReads = false;
        let onMessage;
        const context = vm.createContext({
            getCurrentProvider: () => provider,
            recordProviderFlightEvent: () => {},
            initializeContinueWatchingCompletePercent: async () => {},
            rebuildProviderAdapterForRepair: () => {
                applied.push({
                    playback: vm.runInContext('playbackUtilitySettings', context)[speedKey],
                    feature: vm.runInContext(settingsName, context)[featureKey]
                });
                return { adapterKind: provider };
            },
            startManagedMarkerGuard: () => {},
            syncPlaybackUtilities: () => {},
            publishProviderApiSelfTest: async () => {},
            providerApiNotifyExtensionChange: () => {},
            displayScopedStorageKey: key => `${key}__wide`,
            WINDOWED_PLAYER_PROVIDERS: new Set(),
            window: {},
            chrome: {
                runtime: { onMessage: { addListener: listener => { onMessage = listener; } } },
                storage: { local: { get: async keys => {
                    reads.push(Array.from(keys));
                    if (failReads) throw new Error('test storage failure');
                    return Object.fromEntries(keys
                        .filter(key => Object.hasOwn(expected, key))
                        .map(key => [key, expected[key]]));
                } } }
            }
        });
        for (const file of ['playback-utilities-core.js', 'windowed-player-start.js', ...files, 'provider-repair.js']) {
            vm.runInContext(source(file), context);
        }

        const defaults = vm.runInContext(defaultsName, context);
        const [featureKey, absentKey] = Object.keys(defaults);
        const speedKey = `streamShellPlaybackSpeed_${provider}`;
        vm.runInContext(settingsName, context)[absentKey] = 'stale';
        expected = { [speedKey]: '1.5', [featureKey]: !defaults[featureKey] };

        const repair = action => new Promise(resolve => {
            assert.equal(onMessage({ type: 'stream-shell-provider-repair', action }, {}, resolve), true);
        });
        assert.equal((await repair('reinitialize-runtime')).ok, true);
        assert.equal(reads.length, 2);
        assert.ok(reads[0].includes(speedKey));
        assert.deepEqual(reads[1], Object.keys(defaults));
        assert.deepEqual(applied[0], { playback: '1.5', feature: expected[featureKey] });
        assert.equal(vm.runInContext(settingsName, context)[absentKey], defaults[absentKey]);

        failReads = true;
        assert.equal((await repair('reinitialize-runtime')).ok, true);
        assert.equal(reads.length, 4);
        assert.deepEqual(applied[1], applied[0]);
    });
}
