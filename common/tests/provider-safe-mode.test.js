require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const cases = {
    youtube: {
        file: 'youtube-utilities-start.js',
        marker: 'data-stream-shell-youtube-theme',
        suspend: ['clearYouTubeTopUiTimer', 'restoreYouTubeTheaterModeIfNeeded',
            'clearYouTubeTextCleanupTargets', 'restoreYouTubeUploadDate', 'clearYouTubeShortsLikeIcons',
            'disconnectYouTubeRuntimeObservers', 'clearYouTubeUtilityDomTimer', 'cancelYouTubeUtilitySettlePasses'],
        restore: ['setYouTubeThemeMarker', 'syncYouTubeCleanupMarkers',
            'syncYouTubeRuntimeObservers', 'handleYouTubeUtilityNavigation']
    },
    netflix: {
        file: 'netflix-enhancements.js',
        marker: 'data-stream-shell-netflix-wallpaper',
        suspend: ['syncNetflixEnhancementObserver'],
        restore: ['syncNetflixEnhancementObserver', 'runNetflixEnhancements']
    },
    prime: {
        file: 'prime-enhancements.js',
        marker: 'data-stream-shell-prime-ui-fix',
        suspend: ['syncPrimeEnhancementMarkers', 'syncPrimeAutoSkipObserver'],
        restore: ['syncPrimeEnhancementMarkers', 'syncPrimeAutoSkipObserver']
    },
    crunchyroll: {
        file: 'provider-adapter-crunchyroll.js',
        marker: 'data-stream-shell-crunchyroll-blur-thumbnails',
        suspend: [],
        restore: ['syncSettings', 'loadSkipEvents']
    }
};

for (const [provider, { file, marker, suspend, restore }] of Object.entries(cases)) {
    test(`${provider} Safe Mode delegates cleanup and restoration in order`, async () => {
        const calls = [];
        const attributes = new Map([[marker, 'true'], ['data-stream-shell-subtitle-override', 'true']]);
        const styles = new Map([['--stream-shell-subtitle-scale', '1.5']]);
        const root = {
            setAttribute: (key, value) => attributes.set(key, value),
            removeAttribute: key => attributes.delete(key),
            style: { removeProperty: key => styles.delete(key) }
        };
        const video = { loop: false };
        const context = vm.createContext({
            document: { documentElement: root },
            location: { pathname: '/shorts/example' },
            YOUTUBE_CLEANUP_SETTINGS: { filter: 'cleanup-marker' },
            getPrimaryVideo: () => video,
            registerProviderAdapter: () => {},
            getProviderAdapter: () => ({ extensions: {
                enhancements: { syncSettings: () => calls.push('syncSettings') },
                skipEvents: { load: async force => { assert.equal(force, true); calls.push('loadSkipEvents'); } }
            } }),
            readPlayerProviderLabel: id => id === provider ? provider : null,
            WINDOWED_PLAYER_PROVIDERS: new Set([provider]),
            getWindowedPlayerStorageKey: () => 'windowed',
            displayScopedStorageKey: key => `${key}__wide`,
            readDisplayScopedSetting: (stored, key, fallback) => stored[`${key}__wide`] ?? stored[key] ?? fallback,
            syncWindowedPlayerMode: (_, enabled) => calls.push(`windowed:${enabled}`),
            syncPlaybackUtilities: () => calls.push('playback'),
            recordProviderFlightEvent: action => calls.push(action),
            providerApiNotifyExtensionChange: () => {},
            chrome: { storage: { local: { get: async () => ({ windowed: false, windowed__wide: true }) } } }
        });
        for (const name of [file, 'playback-utilities-core.js', 'windowed-player-start.js', 'provider-safe-mode-state.js', 'provider-safe-mode.js']) {
            const source = fs.readFileSync(path.join(__dirname, '../src', name), 'utf8');
            vm.runInContext(source, context);
        }
        for (const name of new Set([...suspend, ...restore])) {
            if (name === 'syncSettings' || name === 'loadSkipEvents') continue;
            context[name] = () => {
                calls.push(name);
                if (name === 'restoreYouTubeUploadDate') throw new Error('test cleanup failure');
            };
        }

        const { applyProviderSafeModeState: apply } = context;
        await apply(provider, false, 'startup');
        assert.deepEqual(calls, []);

        attributes.set('cleanup-marker', 'true');
        await apply(provider, true, 'settings');
        assert.equal(attributes.get('data-stream-shell-safe-mode'), provider);
        assert.equal(attributes.has(marker), false);
        assert.equal(attributes.has('data-stream-shell-subtitle-override'), false);
        assert.equal(styles.has('--stream-shell-subtitle-scale'), false);
        assert.deepEqual(calls.splice(0), ['windowed:false', 'playback', ...suspend, 'enabled']);
        if (provider === 'youtube') {
            assert.equal(video.loop, true);
            assert.equal(attributes.has('cleanup-marker'), false);
        }

        await apply(provider, false, 'settings');
        assert.equal(attributes.has('data-stream-shell-safe-mode'), false);
        assert.deepEqual(calls, ['windowed:true', 'playback', ...restore, 'disabled']);

        if (provider === 'youtube') {
            await apply(provider, true, 'settings');
            let completeRead;
            context.chrome.storage.local.get = () => new Promise(resolve => { completeRead = resolve; });
            context.syncWindowedPlayerMode = (_, enabled) => {
                calls.push(`windowed:${enabled && !context.isProviderSafeModeEnabled(provider)}`);
            };

            const leaving = apply(provider, false, 'settings');
            await apply(provider, true, 'settings');
            calls.length = 0;
            completeRead({ windowed__wide: true });
            assert.equal((await leaving).enabled, true);
            assert.equal(attributes.get('data-stream-shell-safe-mode'), provider);
            assert.deepEqual(calls, ['windowed:false'],
                'a superseded exit cannot restore provider features or publish a disabled event');
        }
    });
}
