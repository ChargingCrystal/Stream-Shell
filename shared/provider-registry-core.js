/* Stream Shell provider registry v2: shared validation for Dashboard and background.
 * Custom providers are HTTPS-only basic windows, never injected adapters. */
const STREAM_SHELL_PROVIDER_REGISTRY_KEY = "streamShellProviderRegistry";
const STREAM_SHELL_PROVIDER_BUILTINS = Object.freeze([
    { id: "youtube", name: "YouTube", url: "https://www.youtube.com/" },
    { id: "youtube-music", name: "YouTube Music", url: "https://music.youtube.com/", optional: true },
    { id: "netflix", name: "Netflix", url: "https://www.netflix.com/browse" },
    { id: "prime", name: "Prime Video", url: "https://www.primevideo.com/" },
    { id: "disney", name: "Disney+", url: "https://www.disneyplus.com/" },
    { id: "crunchyroll", name: "Crunchyroll", url: "https://www.crunchyroll.com/" }
].map(provider => Object.freeze(provider)));
const STREAM_SHELL_NATIVE_APPS = Object.freeze([
    { id: "mangayomi", name: "Mangayomi", kind: "native", enabled: true,
      showOnDashboard: false, showInTitlebar: false }
].map(provider => Object.freeze(provider)));
const STREAM_SHELL_NATIVE_APP_IDS = new Set(STREAM_SHELL_NATIVE_APPS.map(p => p.id));
const STREAM_SHELL_PROVIDER_GRID_PATTERNS = Object.freeze({
    1: Object.freeze([1]),
    2: Object.freeze([2]),
    3: Object.freeze([3]),
    4: Object.freeze([1, 2, 1]),
    5: Object.freeze([1, 3, 1]),
    6: Object.freeze([2, 2, 2]),
    7: Object.freeze([2, 3, 2])
});
const STREAM_SHELL_BUILTIN_IDS = new Set(STREAM_SHELL_PROVIDER_BUILTINS.map(p => p.id));

function isStreamShellBuiltinProvider(id) {
    return STREAM_SHELL_BUILTIN_IDS.has(id);
}

function isStreamShellNativeProvider(id) {
    return STREAM_SHELL_NATIVE_APP_IDS.has(id);
}

function streamShellValidatedCustomUrl(input) {
    const raw = typeof input === "string" ? input.trim() : "";
    if (!raw || raw.length > 2048 || /[\x00-\x20\x7f]/.test(raw)) return null;
    try {
        const url = new URL(raw);
        if (url.protocol !== "https:" || !url.hostname || url.username || url.password) return null;
        return url.href;
    } catch {
        return null;
    }
}

// Local artwork paths are strictly keyed by a user-chosen slug; no arbitrary
// file paths or remote image URLs enter the extension's DOM.
function streamShellValidatedArtworkKey(input) {
    const key = typeof input === "string" ? input.trim().toLowerCase() : "";
    return /^[a-z0-9][a-z0-9_-]{0,31}$/.test(key) ? key : "";
}

// Empty means: retain the integrated icon palette. Custom fallback defaults
// to a soft neutral accent. A user override is always canonical #RRGGBB.
function streamShellValidatedTitlebarColor(input) {
    const raw = typeof input === "string" ? input.trim() : "";
    return /^#[0-9a-f]{6}$/i.test(raw) ? raw.toUpperCase() : "";
}

function streamShellNativeCustomIconPath(key) {
    const slug = streamShellValidatedArtworkKey(key);
    return slug ? `native/titlebar-icons/custom/custom_${slug}.png` : null;
}

function streamShellCustomArtworkPath(key, kind) {
    const slug = streamShellValidatedArtworkKey(key);
    if (!slug) return null;
    if (kind === "wide" || kind === "compact") return `assets/backgrounds/custom_${slug}_${kind}.png`;
    if (kind === "icon" || kind === "wordmark") return `assets/providers/custom/custom_${slug}_${kind}.svg`;
    return null;
}

function defaultStreamShellProviderRegistry() {
    const ids = STREAM_SHELL_PROVIDER_BUILTINS.map(p => p.id);
    return {
        version: 3,
        providers: [
            ...STREAM_SHELL_PROVIDER_BUILTINS.map(p => ({
                ...p, kind: "builtin", enabled: !p.optional, showOnDashboard: !p.optional,
                showInTitlebar: !p.optional
            })),
            ...STREAM_SHELL_NATIVE_APPS.map(provider => ({ ...provider }))
        ],
        dashboardOrder: [...ids, ...STREAM_SHELL_NATIVE_APP_IDS],
        titlebarOrder: [...ids, ...STREAM_SHELL_NATIVE_APP_IDS]
    };
}

// The caller supplies a normalized registry. Each surface retains its own order.
function streamShellVisibleProviders(registry, surface, sevenSeas) {
    const dashboard = surface === "dashboard";
    const byId = new Map(registry.providers.map(provider => [provider.id, provider]));
    const order = dashboard ? registry.dashboardOrder : registry.titlebarOrder;
    return order.map(id => byId.get(id)).filter(provider => provider?.enabled &&
        (dashboard ? provider.showOnDashboard : provider.showInTitlebar) &&
        (provider.id !== "mangayomi" || sevenSeas === true));
}

function streamShellDashboardGroups(providers) {
    const youtube = providers.find(p => p.id === "youtube");
    const music = providers.find(p => p.id === "youtube-music");
    return providers.filter(p => !(youtube && music && p.id === "youtube-music"))
        .map(p => p.id === "youtube" && music ? [p, music] : [p]);
}

function normalizeStreamShellProviderRegistry(value) {
    const defaults = defaultStreamShellProviderRegistry();
    if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
    const supplied = Array.isArray(value.providers) ? value.providers : [];
    const providers = STREAM_SHELL_PROVIDER_BUILTINS.map((base, index) => {
        const incoming = supplied.find(p => p && p.id === base.id);
        return {
            ...defaults.providers[index],
            enabled: incoming ? incoming.enabled !== false : defaults.providers[index].enabled,
            showOnDashboard: incoming ? incoming.showOnDashboard !== false : defaults.providers[index].showOnDashboard,
            showInTitlebar: incoming ? incoming.showInTitlebar !== false : defaults.providers[index].showInTitlebar,
            titlebarColor: streamShellValidatedTitlebarColor(incoming?.titlebarColor)
        };
    });
    for (const native of STREAM_SHELL_NATIVE_APPS) {
        const incoming = supplied.find(p => p && p.id === native.id);
        providers.push({ ...native,
            enabled: incoming?.enabled !== false,
            showOnDashboard: incoming?.showOnDashboard === true,
            showInTitlebar: incoming?.showInTitlebar === true,
            titlebarColor: streamShellValidatedTitlebarColor(incoming?.titlebarColor)
        });
    }
    const seen = new Set([...STREAM_SHELL_BUILTIN_IDS, ...STREAM_SHELL_NATIVE_APP_IDS]);
    for (const item of supplied) {
        if (!item || typeof item !== "object" || item.kind !== "custom") continue;
        const id = String(item.id || "");
        if (!/^custom-[a-z0-9]{8,40}$/.test(id) || seen.has(id)) continue;
        const url = streamShellValidatedCustomUrl(item.url);
        const name = typeof item.name === "string" ? item.name.trim().slice(0, 48) : "";
        if (!url || !name) continue;
        seen.add(id);
        providers.push({
            id, kind: "custom", name, url,
            icon: typeof item.icon === "string" ? item.icon.trim().slice(0, 8) : "",
            artKey: streamShellValidatedArtworkKey(item.artKey),
            titlebarColor: streamShellValidatedTitlebarColor(item.titlebarColor),
            enabled: item.enabled !== false,
            showOnDashboard: item.showOnDashboard === true,
            showInTitlebar: item.showInTitlebar !== false
        });
    }
    const ids = providers.map(p => p.id);
    const allowed = new Set(ids);
    const order = input => {
        const ordered = [], used = new Set();
        for (const id of Array.isArray(input) ? input : []) {
            if (typeof id === "string" && allowed.has(id) && !used.has(id)) {
                used.add(id); ordered.push(id);
            }
        }
        for (const id of ids) if (!used.has(id)) ordered.push(id);
        return ordered;
    };
    const dashboardOrder = order(value.dashboardOrder);
    const titlebarOrder = order(value.titlebarOrder);
    const pinned = providers.filter(p => p.enabled && p.showOnDashboard);
    if (!pinned.length) {
        const first = providers.find(p => p.enabled) || providers[0];
        first.enabled = true;
        first.showOnDashboard = true;
    } else if (streamShellDashboardGroups(pinned).length > 7) {
        const ordered = dashboardOrder.map(id => pinned.find(p => p.id === id)).filter(Boolean);
        const kept = new Set(streamShellDashboardGroups(ordered).slice(0, 7).flat().map(p => p.id));
        for (const provider of pinned) if (!kept.has(provider.id)) provider.showOnDashboard = false;
    }
    return { version: 3, providers, dashboardOrder, titlebarOrder };
}


// Shared by both shell surfaces; existing custom_ artwork remains first choice.
function streamShellProviderBackgroundPaths(provider, variant, registry) {
    if (!["wide", "compact"].includes(variant)) return [];
    if (STREAM_SHELL_BUILTIN_IDS.has(provider) || STREAM_SHELL_NATIVE_APP_IDS.has(provider))
        return [`assets/backgrounds/${provider}_${variant}.png`];
    const entry = registry.providers.find(p => p.id === provider && p.kind === "custom");
    if (!entry) return [];
    const key = streamShellValidatedArtworkKey(entry.artKey);
    const name = streamShellValidatedArtworkKey(entry.name);
    return [...new Set([
        key ? streamShellCustomArtworkPath(key, variant) : null,
        key ? `assets/backgrounds/${key}_${variant}.png` : null,
        name ? `assets/backgrounds/${name}_${variant}.png` : null
    ].filter(Boolean))];
}

// Extension pages share this origin-local visual preference. It does not
// change activeProvider, which also controls browser-player restoration.
function streamShellPersistentBackgroundProvider(state, registry, storage = globalThis.localStorage) {
    const known = id => STREAM_SHELL_BUILTIN_IDS.has(id) ||
        STREAM_SHELL_NATIVE_APP_IDS.has(id) ||
        registry.providers.some(p => p.id === id && p.enabled !== false);
    const key = "streamShellLastBackgroundProvider";
    const visible = known(state?.leftMode) ? state.leftMode : null;
    let previous = null;
    try { previous = storage?.getItem(key); } catch {}
    if (visible) {
        try { if (previous !== visible) storage?.setItem(key, visible); } catch {}
        return visible;
    }
    return known(previous) ? previous : (known(state?.activeProvider) ? state.activeProvider : "netflix");
}

const STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY = "streamShellSubscriptionConfig";
const STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS = Object.freeze({
    youtube: "https://www.youtube.com/paid_memberships",
    netflix: "https://www.netflix.com/account",
    prime: "https://www.amazon.de/gp/primecentral",
    disney: "https://www.disneyplus.com/account",
    crunchyroll: "https://www.crunchyroll.com/account/membership",
    discord: "https://discord.com/settings/subscriptions"
});
function streamShellSubscriptionEntries(registry, config) {
    const input = config && typeof config === "object" && !Array.isArray(config) ? config : {};
    const providers = registry.providers.filter(p => p.id !== "youtube-music");
    providers.push({id:"discord", name:"Discord", enabled:true});
    return providers.map(p => {
        const raw = input[p.id] || {};
        const supported = Object.prototype.hasOwnProperty.call(STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS, p.id);
        return {
            id:p.id, name:p.id === "youtube" ? "YouTube Premium / Music" : p.name,
            visible: typeof raw.visible === "boolean" ? raw.visible : supported,
            mode: supported && raw.mode !== "manual" ? "auto" : "manual",
            supported, url: streamShellValidatedCustomUrl(raw.url === undefined ?
                STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS[p.id] : raw.url) || "",
            plan: typeof raw.plan === "string" ? raw.plan.slice(0,80) : "",
            status: ["active","ending","inactive","unknown"].includes(raw.status) ? raw.status : "unknown",
            date: typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "",
            dateKind: raw.dateKind === "ends" ? "ends" : "renews",
            icon: p.kind === "custom" ? streamShellCustomArtworkPath(p.artKey,"icon") :
                `assets/providers/icons/${p.id}.svg`
        };
    });
}

// Shared control accents: explicit provider override takes precedence.
function streamShellProviderAccentRgb(id, registry) {
    const provider = registry?.providers?.find(item => item.id === id);
    const custom = streamShellValidatedTitlebarColor(provider?.titlebarColor);
    if (custom) {
        const value = parseInt(custom.slice(1),16);
        return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
    }
    return ({youtube:"255, 35, 72", "youtube-music":"255, 35, 72", netflix:"229, 9, 20",
        prime:"0, 168, 225", disney:"69, 116, 255", crunchyroll:"255, 101, 0",
        mangayomi:"220, 40, 80", discord:"88, 101, 242"})[id] || "157, 177, 210";
}
