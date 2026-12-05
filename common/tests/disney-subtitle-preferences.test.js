require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

test('Disney subtitle presentation and diagnostics use current Playback preferences', async () => {
    const attributes = new Map();
    const styles = new Map();
    const notifications = [];
    let safeMode = false;
    let stored = {
        streamShellSubtitleOverride_disney: true,
        streamShellSubtitleScale_disney: '1.4',
        streamShellSubtitleColor_disney: '#aabbcc',
        streamShellSubtitleFont_disney: 'Arial'
    };
    const context = vm.createContext({
        document: {
            title: 'Disney',
            querySelectorAll: () => [],
            documentElement: {
                getAttribute: name => attributes.get(name),
                setAttribute: (name, value) => attributes.set(name, value),
                removeAttribute: name => attributes.delete(name),
                style: {
                    getPropertyValue: name => styles.get(name),
                    setProperty: (name, value) => styles.set(name, value),
                    removeProperty: name => styles.delete(name)
                }
            }
        },
        window: { location: { pathname: '/video/episode' } },
        chrome: { storage: { local: { get: async () => stored } } },
        registerProviderAdapter: () => {},
        cleanProviderTitle: title => title,
        getTextFromSelectors: () => '',
        getMetaContent: () => '',
        getPrimaryVideo: () => ({}),
        shouldProviderResourceRunVisualWork: () => true,
        providerApiNotifyExtensionChange: (_, detail) => notifications.push(detail)
    });
    for (const file of ['playback-utilities-core.js', 'playback-anarchy.js',
        'provider-safe-mode-state.js', 'provider-safe-mode.js', 'provider-adapter-disney.js']) {
        vm.runInContext(fs.readFileSync(path.join(__dirname, '../src', file), 'utf8'), context);
    }
    context.isProviderSafeModeEnabled = () => safeMode;
    const playback = context.ssPlayerPorts.playback;
    const { subtitleStyling: subtitles } = context.createDisneyProviderAdapter({}).extensions;
    await playback.reloadPlaybackUtilitySettings('disney');
    const preferences = playback.getPlaybackSubtitlePreferences('disney');
    preferences.color = '#000000';

    assert.equal(subtitles.sync(), true);
    assert.equal(styles.get('--stream-shell-subtitle-color'), '#aabbcc');
    assert.equal(styles.get('--stream-shell-subtitle-scale'), '1.4');
    assert.equal(subtitles.getState().configuredFont, 'Arial');
    assert.equal(subtitles.getState().enabled, true);

    stored = { streamShellSubtitleAnarchy: true };
    await playback.reloadPlaybackUtilitySettings('disney');
    assert.equal(subtitles.getState().configuredEnabled, false);
    assert.equal(subtitles.getState().configuredAnarchy, true);
    subtitles.sync();
    assert.equal(notifications.at(-1).anarchy, true);
    assert.equal(styles.has('--stream-shell-subtitle-font'), false);

    safeMode = true;
    subtitles.sync();
    const state = subtitles.getState();
    assert.equal(state.anarchy, false);
    assert.equal(state.configuredAnarchy, true);
    assert.equal(state.marker, false);
    assert.equal(styles.has('--stream-shell-subtitle-scale'), false);
});
