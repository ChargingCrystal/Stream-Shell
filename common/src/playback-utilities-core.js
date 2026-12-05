    /*
     * ============================================================
     * PLAYBACK UTILITIES
     * ============================================================
     * Shared provider-local playback conveniences: preferred playback
     * speed, optional subtitle overrides, sleep-timer signaling and
     * double-click toggling of Stream Shell's windowed player mode.
     */

    const PLAYBACK_UTILITY_PROVIDERS = [
        "youtube",
        "netflix",
        "prime",
        "disney",
        "crunchyroll"
    ];

    const SUBTITLE_OVERRIDE_PROVIDERS = new Set([
        "youtube",
        "netflix",
        "disney"
    ]);

    const SUBTITLE_FONT_STACKS = {
        Arial: "Arial, sans-serif",
        Helvetica: "Helvetica, Arial, sans-serif",
        Georgia: "Georgia, serif",
        "Times New Roman": '"Times New Roman", Times, serif',
        "Courier New": '"Courier New", monospace',
        Verdana: "Verdana, sans-serif",
        Roboto: "Roboto, Arial, sans-serif"
    };

    function getSubtitleFontStack(font) {
        return SUBTITLE_FONT_STACKS[font];
    }

    const PLAYBACK_UTILITY_GLOBAL_KEYS = new Set([
        "streamShellPlaybackAnarchy",
        "streamShellSubtitleAnarchy",
        "streamShellDvdAnarchy",
        "streamShellVisualAnarchy", "streamShellVisualFrequency", "streamShellVisualIntensity",
        "streamShellVisualZoom", "streamShellVisualDeepFry", "streamShellVisualVhs",
        "streamShellVisualColor", "streamShellVisualGravity", "streamShellVisualAspect",
        "streamShellVisualBoss"
    ]);

    const playbackUtilityDefaults = {
        streamShellPlaybackAnarchy: false,
        streamShellSubtitleAnarchy: false,
        streamShellDvdAnarchy: false,
        streamShellVisualAnarchy: false,
        streamShellVisualFrequency: "occasional",
        streamShellVisualIntensity: 75,
        streamShellVisualZoom: true,
        streamShellVisualDeepFry: true,
        streamShellVisualVhs: true,
        streamShellVisualColor: true,
        streamShellVisualGravity: true,
        streamShellVisualAspect: true,
        streamShellVisualBoss: false
    };

    for (const provider of PLAYBACK_UTILITY_PROVIDERS) {
        playbackUtilityDefaults[`streamShellPlaybackSpeed_${provider}`] = "1";
    }

    playbackUtilityDefaults.streamShellDoubleClickWindowed_youtube = false;
    playbackUtilityDefaults.streamShellDoubleClickWindowed_crunchyroll = false;

    for (const provider of SUBTITLE_OVERRIDE_PROVIDERS) {
        playbackUtilityDefaults[`streamShellSubtitleOverride_${provider}`] = false;
        playbackUtilityDefaults[`streamShellSubtitleScale_${provider}`] = "1";
        playbackUtilityDefaults[`streamShellSubtitleColor_${provider}`] = "#ffffff";
        playbackUtilityDefaults[`streamShellSubtitleFont_${provider}`] = "default";
    }

    let playbackUtilitySettings = {
        ...playbackUtilityDefaults
    };

    function clearPlaybackSubtitlePresentation() {
        const root = document.documentElement;
        if (!root) return;

        root.removeAttribute("data-stream-shell-subtitle-override");
        root.removeAttribute("data-stream-shell-subtitle-font-override");
        root.removeAttribute("data-stream-shell-subtitle-provider");
        root.style.removeProperty("--stream-shell-subtitle-scale");
        root.style.removeProperty("--stream-shell-subtitle-color");
        root.style.removeProperty("--stream-shell-subtitle-font");
    }

    function getPlaybackSubtitlePreferences(provider) {
        return {
            overrideEnabled: playbackUtilitySettings[`streamShellSubtitleOverride_${provider}`] === true,
            anarchyEnabled: playbackUtilitySettings.streamShellSubtitleAnarchy === true,
            scale: playbackUtilitySettings[`streamShellSubtitleScale_${provider}`],
            color: playbackUtilitySettings[`streamShellSubtitleColor_${provider}`],
            font: playbackUtilitySettings[`streamShellSubtitleFont_${provider}`]
        };
    }

    function playbackUtilityKeysForProvider(provider) {
        const keys = Object.keys(playbackUtilityDefaults).filter(
            key => PLAYBACK_UTILITY_GLOBAL_KEYS.has(key) ||
                key.endsWith(`_${provider}`)
        );

        if (provider === "youtube" || provider === "crunchyroll") {
            keys.push(
                (0, ssPlayerPorts.bootstrap.displayScopedStorageKey)(
                    `streamShellDoubleClickWindowed_${provider}`
                )
            );
        }

        return keys;
    }

    async function reloadPlaybackUtilitySettings(provider) {
        const keys = playbackUtilityKeysForProvider(provider);
        if (!keys.length) return;

        try {
            const stored = await chrome.storage.local.get(keys);
            for (const key of keys) {
                playbackUtilitySettings[key] = stored[key] === undefined
                    ? playbackUtilityDefaults[key]
                    : stored[key];
            }
        } catch {
        }
    }

    function windowedDoubleClickEnabled(provider) {
        const baseKey = `streamShellDoubleClickWindowed_${provider}`;
        const scopedKey = (0, ssPlayerPorts.bootstrap.displayScopedStorageKey)(baseKey);

        if (Object.prototype.hasOwnProperty.call(playbackUtilitySettings, scopedKey)) {
            return playbackUtilitySettings[scopedKey] === true;
        }

        return playbackUtilitySettings[baseKey] === true;
    }

    let playbackUtilityTimer = null;
    let playbackAnarchyTimer = null;
    let playbackAnarchyState = null;
    let subtitleAnarchyTimer = null;
    let subtitleColorTimer = null;
    let subtitleAnarchyState = null;
    let visualAnarchyTimer = null;
    let visualAnarchyActive = null;
    let visualAnarchyProvider = null;
    let dvdAnarchyFrame = null;
    let dvdAnarchyHost = null;
    let dvdAnarchyLogo = null;
    let dvdAnarchyState = null;
    let sleepTimerEndArmed = false;

    function normalizePlaybackRate(value) {
        const numeric = Number(value);

        if (!Number.isFinite(numeric)) {
            return 1;
        }

        return Math.min(2, Math.max(0.25, numeric));
    }


    function normalizeSubtitleScale(value) {
        const numeric = Number(value);

        if (!Number.isFinite(numeric)) {
            return 1;
        }

        return Math.min(2, Math.max(0.5, numeric));
    }

    function normalizeSubtitleColor(value) {
        const text = String(value || "").trim();
        return /^#[0-9a-f]{6}$/i.test(text)
            ? text
            : "#ffffff";
    }

    function randomBetween(min, max) {
        return min + Math.random() * (max - min);
    }

    function smoothStep(value) {
        const t = Math.max(0, Math.min(1, value));
        return t * t * (3 - 2 * t);
    }

