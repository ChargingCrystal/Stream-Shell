
/* Generated internal ports. Edit tools/architecture/contracts.json, not this output. */
const ssDashboardPorts = Object.freeze({
"shared": Object.freeze(Object.defineProperties(Object.create(null), {
"normalizeStreamShellProviderRegistry": {get: () => normalizeStreamShellProviderRegistry},
"STREAM_SHELL_PROVIDER_REGISTRY_KEY": {get: () => STREAM_SHELL_PROVIDER_REGISTRY_KEY},
"streamShellDashboardGroups": {get: () => streamShellDashboardGroups},
"STREAM_SHELL_PROVIDER_GRID_PATTERNS": {get: () => STREAM_SHELL_PROVIDER_GRID_PATTERNS},
"streamShellCustomArtworkPath": {get: () => streamShellCustomArtworkPath},
"streamShellValidatedCustomUrl": {get: () => streamShellValidatedCustomUrl},
"streamShellValidatedArtworkKey": {get: () => streamShellValidatedArtworkKey},
"streamShellProviderAccentRgb": {get: () => streamShellProviderAccentRgb},
"streamShellNativeCustomIconPath": {get: () => streamShellNativeCustomIconPath},
"streamShellValidatedTitlebarColor": {get: () => streamShellValidatedTitlebarColor},
"streamShellSubscriptionEntries": {get: () => streamShellSubscriptionEntries},
"STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY": {get: () => STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY},
"defaultStreamShellProviderRegistry": {get: () => defaultStreamShellProviderRegistry},
"streamShellPersistentBackgroundProvider": {get: () => streamShellPersistentBackgroundProvider},
"streamShellProviderBackgroundPaths": {get: () => streamShellProviderBackgroundPaths},
"streamShellVisibleProviders": {get: () => streamShellVisibleProviders},
"updateSubscriptionFinanceItem": {get: () => updateSubscriptionFinanceItem},
"isStreamShellBuiltinProvider": {get: () => isStreamShellBuiltinProvider}
})),
"state": Object.freeze(Object.defineProperties(Object.create(null), {
"readDashboardLeftMode": {get: () => readDashboardLeftMode},
"updateDashboardLeftMode": {get: () => updateDashboardLeftMode}
})),
"providers": Object.freeze(Object.defineProperties(Object.create(null), {
"getStreamShellProviderRegistry": {get: () => getStreamShellProviderRegistry},
"renderProviderSelector": {get: () => renderProviderSelector},
"setProviderEnabled": {get: () => setProviderEnabled},
"setProviderVisibility": {get: () => setProviderVisibility},
"setProviderTitlebarColor": {get: () => setProviderTitlebarColor},
"persistProviderRegistrySettings": {get: () => persistProviderRegistrySettings},
"cacheDashboardProviderConfiguration": {get: () => cacheDashboardProviderConfiguration},
"streamShellPinnedProviders": {get: () => streamShellPinnedProviders},
"updateStreamShellProviderRegistry": {get: () => updateStreamShellProviderRegistry},
"deleteCustomProviderRegistration": {get: () => deleteCustomProviderRegistration}
})),
"subscriptions": Object.freeze(Object.defineProperties(Object.create(null), {
"renderSubscriptionSettingsPage": {get: () => renderSubscriptionSettingsPage},
"saveSubscriptionConfigField": {get: () => saveSubscriptionConfigField}
})),
"shell": Object.freeze(Object.defineProperties(Object.create(null), {
"renderState": {get: () => renderState}
})),
"nowPlaying": Object.freeze(Object.defineProperties(Object.create(null), {
"renderProviderPlaybackIndicators": {get: () => renderProviderPlaybackIndicators},
"renderNowPlaying": {get: () => renderNowPlaying},
"getLiveNowPlayingCurrentTime": {get: () => getLiveNowPlayingCurrentTime},
"formatPlaybackTime": {get: () => formatPlaybackTime},
"syncNowPlayingWidth": {get: () => syncNowPlayingWidth},
"readDashboardNowPlaying": {get: () => readDashboardNowPlaying},
"activateDashboardNowPlaying": {get: () => activateDashboardNowPlaying},
"readDashboardNowPlayingProvider": {get: () => readDashboardNowPlayingProvider},
"readDashboardNowPlayingRating": {get: () => readDashboardNowPlayingRating}
})),
"discovery": Object.freeze(Object.defineProperties(Object.create(null), {
"renderAvailabilityIndicators": {get: () => renderAvailabilityIndicators},
"openProvider": {get: () => openProvider}
})),
"settings": Object.freeze(Object.defineProperties(Object.create(null), {
"openSettingsCenter": {get: () => openSettingsCenter},
"selectSettingsSection": {get: () => selectSettingsSection},
"handleSettingsClick": {get: () => handleSettingsClick},
"toggleSettingsCenter": {get: () => toggleSettingsCenter}
})),
"providerIdentity": Object.freeze(Object.defineProperties(Object.create(null), {
"hasDashboardProvider": {get: () => hasDashboardProvider},
"getDashboardProviderName": {get: () => getDashboardProviderName},
"listDashboardProviderNames": {get: () => listDashboardProviderNames},
"NOW_PLAYING_KEYS": {get: () => NOW_PLAYING_KEYS},
"syncDashboardProviderIdentities": {get: () => syncDashboardProviderIdentities}
})),
"presentation": Object.freeze(Object.defineProperties(Object.create(null), {
"syncContextualSlotWidth": {get: () => syncContextualSlotWidth},
"setContextualControlVisible": {get: () => setContextualControlVisible},
"createAvailabilityIcon": {get: () => createAvailabilityIcon}
})),
"interactions": Object.freeze(Object.defineProperties(Object.create(null), {

}))
});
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
const STREAM_SHELL_FINANCE_CONFIG_KEY = "streamShellSubscriptionFinance";
let subscriptionFinanceWriteQueue = Promise.resolve();

function clampSubscriptionFinanceCents(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.min(999999999, Math.round(number)) : 0;
}

// Both extension pages use the same origin-scoped lock for read/merge/write.
function updateSubscriptionFinanceItem(id, field, value) {
    if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(id) ||
        (field !== "amountCents" && field !== "cadence")) {
        return Promise.reject(new Error("Invalid subscription finance update."));
    }
    const nextValue = field === "amountCents"
        ? clampSubscriptionFinanceCents(value)
        : (value === "yearly" ? "yearly" : "monthly");
    const write = async () => {
        const key = STREAM_SHELL_FINANCE_CONFIG_KEY;
        const stored = await chrome.storage.local.get(key);
        const current = stored[key] || { version: 1, items: {} };
        const previous = Object.hasOwn(current.items || {}, id) ? current.items[id] : undefined;
        await chrome.storage.local.set({ [key]: {
            ...current,
            items: { ...current.items, [id]: { amountCents: 0, cadence: "monthly", ...previous, [field]: nextValue } }
        } });
    };
    const pending = subscriptionFinanceWriteQueue.catch(() => {}).then(() =>
        globalThis.navigator?.locks
            ? globalThis.navigator.locks.request("stream-shell-subscription-finance", write)
            : write());
    subscriptionFinanceWriteQueue = pending;
    return pending;
}
let currentLeftMode = "landing";

function readDashboardLeftMode() {
    return currentLeftMode;
}

function updateDashboardLeftMode(mode) {
    currentLeftMode = mode;
}
const PROVIDER_NAMES = {
    youtube:
        "YouTube",

    netflix:
        "Netflix",

    prime:
        "Prime Video",

    disney:
        "Disney+",

    crunchyroll:
        "Crunchyroll",

    mangayomi:
        "Mangayomi"
};


// Browser adapters are available before the stored registry is hydrated.
const PROVIDERS =
    new Set(["youtube", "netflix", "prime", "disney", "crunchyroll"]);


const NOW_PLAYING_KEYS = Object.freeze(Object.fromEntries(
    Object.keys(PROVIDER_NAMES).map(provider => [provider, `streamShellNowPlaying_${provider}`])
));

function hasDashboardProvider(id) {
    return PROVIDERS.has(id);
}

function getDashboardProviderName(id) {
    return PROVIDER_NAMES[id];
}

function listDashboardProviderNames() {
    return Object.entries(PROVIDER_NAMES);
}

function syncDashboardProviderIdentities(registry) {
    for (const provider of registry.providers) {
        PROVIDERS.add(provider.id);
        PROVIDER_NAMES[provider.id] = provider.name;
    }
    for (const id of Array.from(PROVIDERS)) {
        if (!registry.providers.some(p => p.id === id)) {
            PROVIDERS.delete(id);
            delete PROVIDER_NAMES[id];
        }
    }
}

let dashboardProviderRegistry;
let dashboardProviderSevenSeas = false;

function cacheDashboardProviderConfiguration(registry, sevenSeas) {
    dashboardProviderRegistry = (0, ssDashboardPorts.shared.normalizeStreamShellProviderRegistry)(registry);
    dashboardProviderSevenSeas = sevenSeas === true;
}

function getStreamShellProviderRegistry() {
    return (0, ssDashboardPorts.shared.normalizeStreamShellProviderRegistry)(dashboardProviderRegistry);
}

function streamShellPinnedProviders(registry = getStreamShellProviderRegistry()) {
    return (0, ssDashboardPorts.shared.streamShellVisibleProviders)(registry, "dashboard", dashboardProviderSevenSeas);
}

function renderProviderSelector() {
    const root = document.querySelector(".provider-selector");
    if (!root) return;

    const pinned = (0, ssDashboardPorts.shared.streamShellDashboardGroups)(streamShellPinnedProviders());
    const layout = ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_GRID_PATTERNS[pinned.length] || [];
    root.replaceChildren();
    root.dataset.providerCount = String(pinned.length);
    root.style.setProperty("--compact-provider-count", String(Math.max(1, pinned.length)));
    // Keep the Compact rail fluid: fewer pins get more air, seven pins fit
    // comfortably without changing the fixed outer or media-column gutters.
    root.style.setProperty("--compact-provider-gap-factor",
        String(Math.min(1.8, Math.max(0.7, 5 / Math.max(1, pinned.length)))));
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    let index = 0;

    for (const size of layout) {
        const row = document.createElement("div");
        row.className = `provider-row provider-row-count-${size}`;
        for (let j = 0; j < size; j++) {
            const group = pinned[index++];
            const holder = group.length === 2 ? document.createElement("div") : row;
            if (group.length === 2) {
                holder.className = "provider-card-split";
                holder.setAttribute("role", "group");
                holder.setAttribute("aria-label", "YouTube and YouTube Music");
                row.appendChild(holder);
            }
            for (const provider of group) {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "provider-card";
            card.dataset.provider = provider.id;
            card.title = provider.name;
            card.setAttribute("aria-label", provider.name);
            card.classList.toggle("active", provider.id === leftMode);
            const icon = provider.kind === "custom"
                ? document.createElement("span")
                : document.createElement("img");
            if (provider.kind === "custom") {
                icon.className = "provider-card-custom-icon";
                icon.textContent = provider.icon || provider.name.slice(0, 2).toUpperCase();
                icon.setAttribute("aria-hidden", "true");
                card.classList.add("provider-card-custom");
                const assetPath = (0, ssDashboardPorts.shared.streamShellCustomArtworkPath)(provider.artKey, "icon");
                if (assetPath) {
                    const artwork = document.createElement("img");
                    artwork.className = "provider-card-custom-image";
                    artwork.alt = "";
                    artwork.addEventListener("load", () => icon.classList.add("has-image"));
                    artwork.addEventListener("error", () => artwork.remove());
                    artwork.src = chrome.runtime.getURL(assetPath);
                    icon.appendChild(artwork);
                }
            } else {
                icon.src = `../assets/providers/icons/${provider.id}.svg`;
                icon.alt = "";
                icon.addEventListener("error", () => { icon.hidden = true; });
            }
            const label = document.createElement("span");
            label.textContent = provider.id === "youtube-music" ? "Music" : provider.name;
            card.append(icon, label);
            holder.appendChild(card);
            }
        }
        root.appendChild(row);
    }

    // Reinstall per-card UI decorations after replacing the old DOM nodes.
    (0, ssDashboardPorts.nowPlaying.renderProviderPlaybackIndicators)();
    (0, ssDashboardPorts.discovery.renderAvailabilityIndicators)();
}

let streamShellProviderRegistryWriteQueue = Promise.resolve();

function queueProviderRegistryWrite(write) {
    const next = streamShellProviderRegistryWriteQueue.catch(() => {}).then(() =>
        globalThis.navigator?.locks
            ? globalThis.navigator.locks.request("stream-shell-provider-registry", write)
            : write());
    streamShellProviderRegistryWriteQueue = next;
    return next;
}

function persistProviderRegistrySettings(settings) {
    if (!Object.hasOwn(settings, ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY)) return chrome.storage.local.set(settings);
    return queueProviderRegistryWrite(() => chrome.storage.local.set(settings));
}

function updateStreamShellProviderRegistry(mutator) {
    return queueProviderRegistryWrite(async () => {
        const key = ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY;
        const stored = await chrome.storage.local.get([key, "streamShellSevenSeasAcknowledged"]);
        const current = (0, ssDashboardPorts.shared.normalizeStreamShellProviderRegistry)(stored[key]);
        const sevenSeas = stored.streamShellSevenSeasAcknowledged === true;
        const proposed = mutator(current, sevenSeas);
        if (!sevenSeas) {
            const native = proposed.providers.find(p => p.id === "mangayomi");
            if (native) { native.enabled = false; native.showOnDashboard = false; native.showInTitlebar = false; }
        }
        const next = (0, ssDashboardPorts.shared.normalizeStreamShellProviderRegistry)(proposed);
        await chrome.storage.local.set({ [ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]: next });
        return next;
    });
}

function setProviderEnabled(id, enabled) {
    return updateStreamShellProviderRegistry(registry => {
        const provider = registry.providers.find(item => item.id === id);
        if (provider) provider.enabled = enabled;
        return registry;
    });
}

function setProviderVisibility(surface, id, visible) {
    if (surface !== "dashboard" && surface !== "titlebar") {
        return Promise.reject(new Error("Invalid provider surface."));
    }
    return updateStreamShellProviderRegistry((registry, sevenSeas) => {
        const provider = registry.providers.find(item => item.id === id);
        if (!provider) return registry;
        if (surface === "titlebar") {
            provider.showInTitlebar = visible;
        } else {
            provider.showOnDashboard = visible;
            const pins = (0, ssDashboardPorts.shared.streamShellVisibleProviders)(registry, "dashboard", sevenSeas);
            if (!pins.length || (0, ssDashboardPorts.shared.streamShellDashboardGroups)(pins).length > 7) {
                throw new Error("Dashboard needs between one and seven provider slots.");
            }
        }
        return registry;
    });
}

function setProviderTitlebarColor(id, color) {
    return updateStreamShellProviderRegistry(registry => {
        const provider = registry.providers.find(item => item.id === id);
        if (provider) provider.titlebarColor = color;
        return registry;
    });
}

function deleteCustomProviderRegistration(id) {
    return updateStreamShellProviderRegistry(registry => {
        if (!registry.providers.some(item => item.id === id && item.kind === "custom")) return registry;
        registry.providers = registry.providers.filter(item => item.id !== id);
        registry.dashboardOrder = registry.dashboardOrder.filter(item => item !== id);
        registry.titlebarOrder = registry.titlebarOrder.filter(item => item !== id);
        return registry;
    });
}

let editingStreamShellProviderId = null;

function beginCustomProviderEdit(id) {
    editingStreamShellProviderId = id;
}

function cancelCustomProviderEdit() {
    editingStreamShellProviderId = null;
}

function streamShellCustomProviderId() {
    return `custom-${crypto.randomUUID().replaceAll("-", "")}`;
}
function streamShellProviderFormError(text) {
    const label = document.querySelector("#settings-custom-provider-error");
    if (label) label.textContent = text || "";
}
function saveStreamShellCustomProvider() {
    const name = document.querySelector("#settings-custom-provider-name")?.value.trim().slice(0, 48) || "";
    const url = (0, ssDashboardPorts.shared.streamShellValidatedCustomUrl)(document.querySelector("#settings-custom-provider-url")?.value);
    const icon = document.querySelector("#settings-custom-provider-icon")?.value.trim().slice(0, 8) || "";
    const rawArtKey = document.querySelector("#settings-custom-provider-art-key")?.value.trim() || "";
    const artKey = (0, ssDashboardPorts.shared.streamShellValidatedArtworkKey)(rawArtKey);
    if (rawArtKey && !artKey) {
        streamShellProviderFormError("Artwork key: a-z, 0-9, _ or -, maximum 32 characters.");
        return;
    }
    if (!name || !url) {
        streamShellProviderFormError("Name and valid HTTPS URL required (e.g. https://www.paramountplus.com/).");
        return;
    }
    const editId = editingStreamShellProviderId;
    editingStreamShellProviderId = null;
    applyProviderRegistryUpdate((0, ssDashboardPorts.providers.updateStreamShellProviderRegistry)((registry, sevenSeas) => {
        if (editId) {
            const item = registry.providers.find(p => p.id === editId && p.kind === "custom");
            if (!item) throw new Error("Provider no longer exists.");
            Object.assign(item, { name, url, icon, artKey });
        } else {
            const id = streamShellCustomProviderId();
            const hasSpace = (0, ssDashboardPorts.shared.streamShellVisibleProviders)(registry, "dashboard", sevenSeas).length < 7;
            registry.providers.push({ id, kind: "custom", name, url, icon, artKey,
                enabled: true, showOnDashboard: hasSpace, showInTitlebar: true });
            registry.dashboardOrder.push(id);
            registry.titlebarOrder.push(id);
        }
        return registry;
    })).catch(error => {
        editingStreamShellProviderId = editId;
        renderSettingsContent();
        streamShellProviderFormError(error.message);
    });
}

// Local filename convention only; image files are user-maintained, never bundled.
function streamShellLocalArtworkFiles(rawKey) {
    const key = (0, ssDashboardPorts.shared.streamShellValidatedArtworkKey)(rawKey) || "key";
    return {
        icon: `assets/providers/custom/custom_${key}_icon.svg`,
        wordmark: `assets/providers/custom/custom_${key}_wordmark.svg`,
        native: `native/titlebar-icons/custom/custom_${key}.png`,
        wide: `assets/backgrounds/custom_${key}_wide.png`,
        compact: `assets/backgrounds/custom_${key}_compact.png`
    };
}

function updateStreamShellLocalArtworkHints(rawKey) {
    const paths = streamShellLocalArtworkFiles(rawKey);
    for (const [type, path] of Object.entries(paths)) {
        const element = document.querySelector(`[data-artwork-path="${type}"]`);
        if (element) element.textContent = path;
    }
}

function renderProviderRegistrySettings() {
    if (typeof chrome !== "undefined" && chrome.storage?.local?.get) chrome.storage.local.get("streamShellMangayomiExecutable").then(stored => {
        const input = document.getElementById("settings-mangayomi-path");
        if (input && document.activeElement !== input) {
            input.value = stored.streamShellMangayomiExecutable || "";
        }
        cacheMangayomiExecutable(stored.streamShellMangayomiExecutable);
    }).catch(() => {});
    const registry = (0, ssDashboardPorts.providers.getStreamShellProviderRegistry)();
    const sevenSeas = isSevenSeasAcknowledged();
    const byId = new Map(registry.providers.map(p => [p.id, p]));
    const visible = (0, ssDashboardPorts.shared.streamShellDashboardGroups)((0, ssDashboardPorts.providers.streamShellPinnedProviders)(registry)).length;
    const rows = registry.dashboardOrder.map((id, index) => {
        const p = byId.get(id);
        const locked = p.id === "mangayomi" && !sevenSeas;
        const pinned = !locked && p.enabled && p.showOnDashboard;
        const label = escapeSettingsHtml(p.name);
        return `<div class="setting-row settings-provider-registry-row" data-ss-order-item="${id}" data-ss-order-surface="dashboard">
            ${settingsProviderDragHandle(id, "dashboard", p.name)}
            <span class="setting-copy"><strong>${label}</strong>
            <span>${p.kind === "native" ? "Native Windows app · optional helper" : p.kind === "builtin" ? "Integrated" : "Basic HTTPS window"}${p.kind === "custom" ? " · " + escapeSettingsHtml(p.url) : ""}</span></span>
            <label class="settings-provider-registry-toggle">
                <span class="settings-switch" style="--settings-accent-rgb:${(0, ssDashboardPorts.shared.streamShellProviderAccentRgb)(id, registry)}"><input type="checkbox" data-registry-enabled="${id}" ${p.enabled && !locked ? "checked" : ""} ${locked ? "disabled" : ""}><span aria-hidden="true"></span></span>
                <span>Enabled</span>
            </label>
            <label class="settings-provider-registry-toggle">
                <span class="settings-switch" style="--settings-accent-rgb:${(0, ssDashboardPorts.shared.streamShellProviderAccentRgb)(id, registry)}"><input type="checkbox" data-registry-visibility="${id}" ${pinned ? "checked" : ""} ${p.enabled && !locked ? "" : "disabled"}><span aria-hidden="true"></span></span>
                <span>Dashboard</span>
            </label>
            ${p.kind === "custom" ? `<button type="button" class="settings-provider-registry-move" data-registry-edit="${id}" aria-label="Edit ${label}">✎</button>
            <button type="button" class="settings-provider-registry-move" data-registry-remove="${id}" aria-label="Remove ${label}">×</button>` : ""}
        </div>`;
    }).join("");
    const titlebarRows = registry.titlebarOrder.map((id, index) => {
        const p = byId.get(id);
        if (!p) return "";
        const locked = p.id === "mangayomi" && !sevenSeas;
        return `<div class="setting-row settings-provider-registry-row" data-ss-order-item="${id}" data-ss-order-surface="titlebar">
            ${settingsProviderDragHandle(id, "titlebar", p.name)}
            <span class="setting-copy"><strong>${escapeSettingsHtml(p.name)}</strong>
                <span>${p.kind === "native" ? "Native Windows app" : p.kind === "builtin" ? "Integrated" : "Basic HTTPS window"}</span></span>
            <label class="settings-provider-registry-toggle">
                <span class="settings-switch" style="--settings-accent-rgb:${(0, ssDashboardPorts.shared.streamShellProviderAccentRgb)(id, registry)}"><input type="checkbox" data-registry-titlebar-visible="${id}" ${p.showInTitlebar && p.enabled && !locked ? "checked" : ""} ${p.enabled && !locked ? "" : "disabled"}><span aria-hidden="true"></span></span>
                <span>Titlebar</span>
            </label>
            <label class="settings-provider-titlebar-color" title="Titlebar theme / active-state background color; icons always stay neutral monochrome">
                <input type="color" data-registry-titlebar-color-picker="${id}" value="${p.titlebarColor || '#D5D0DD'}" aria-label="${escapeSettingsHtml(p.name)} titlebar theme color">
                <input type="text" data-registry-titlebar-color-hex="${id}" maxlength="7" spellcheck="false" placeholder="Auto" value="${escapeSettingsHtml(p.titlebarColor || '')}" aria-label="${escapeSettingsHtml(p.name)} theme color hex">
            </label>
        </div>`;
    }).join("");

    const editing = registry.providers.find(p => p.id === editingStreamShellProviderId && p.kind === "custom");
    if (editingStreamShellProviderId && !editing) editingStreamShellProviderId = null;
    const paths = streamShellLocalArtworkFiles(editing?.artKey);
    const artworkHints = [
        ["Provider icon (SVG)", "icon"],
        ["Wordmark (SVG)", "wordmark"],
        ["Native titlebar (PNG)", "native"],
        ["Wide background (PNG)", "wide"],
        ["Compact background (PNG)", "compact"]
    ].map(([label, type]) => `<div class="settings-custom-provider-artwork-item">
        <span>${label}</span><code data-artwork-path="${type}">${escapeSettingsHtml(paths[type])}</code>
    </div>`).join("");
    const form = `<div class="settings-custom-provider-form">
        <div class="settings-custom-provider-fields">
            <label>Name<input id="settings-custom-provider-name" maxlength="48" placeholder="Provider name" value="${escapeSettingsHtml(editing?.name || "")}"></label>
            <label>Icon / initials<input id="settings-custom-provider-icon" maxlength="8" placeholder="AB" value="${escapeSettingsHtml(editing?.icon || "")}"></label>
            <label>HTTPS URL<input id="settings-custom-provider-url" type="url" placeholder="https://example.com/" value="${escapeSettingsHtml(editing?.url || "")}"></label>
        </div>
        <div class="settings-custom-provider-bottom">
            <label>Local artwork key (optional)<input id="settings-custom-provider-art-key" maxlength="32" placeholder="my_provider" value="${escapeSettingsHtml(editing?.artKey || "")}"></label>
            <div class="settings-custom-provider-actions">
                <button type="button" class="settings-provider-registry-move" id="settings-custom-provider-save">${editing ? "Save changes" : "Add provider"}</button>
                ${editing ? `<button type="button" class="settings-provider-registry-move" id="settings-custom-provider-cancel">Cancel</button>` : ""}
            </div>
        </div>
        <span id="settings-custom-provider-error" role="status"></span>
        <div class="settings-custom-provider-artwork" aria-label="Local artwork paths">${artworkHints}</div>
    </div>`;
    const nativeSetup = `<div class="settings-custom-provider-form">
        <div class="settings-custom-provider-fields"><label>Mangayomi.exe path (optional)
        <input id="settings-mangayomi-path" placeholder="C:\\Apps\\Mangayomi\\Mangayomi.exe" spellcheck="false" value="${escapeSettingsHtml(getCachedMangayomiExecutable() || '')}">
        </label></div><div class="settings-custom-provider-actions">
        <button type="button" id="settings-mangayomi-save" class="settings-provider-registry-move">Save path</button>
        <button type="button" id="settings-mangayomi-kill" class="settings-provider-registry-move" title="Force-close the configured Mangayomi process and its child processes">Kill Mangayomi (process)</button></div>
        <span id="settings-mangayomi-status" role="status">Install integrations/mangayomi/install-mangayomi-helper.ps1 once. Enable the button above when ready.</span>
    </div>`;
    return settingsPage("Providers",
        `<p class="ss-seven-seas-status">${sevenSeas ? "Third-party integrations unlocked." : "Mangayomi is locked. Enable General → Seven Seas to unlock it."}</p>` +
        `<div class="settings-provider-registry-columns">` +
            settingsSubgroup("Dashboard", `<div class="ss-provider-list">${rows}</div>` +
                `<p class="ss-provider-selection-count">${(0, ssDashboardPorts.providers.streamShellPinnedProviders)(registry).length} providers selected · ${visible}/7 dashboard slots</p>` +
                renderSettingsProviderPreview(registry, "dashboard"),
                "Drag the handles or preview buttons to reorder. YouTube and Music share one slot.") +
            settingsSubgroup("Native titlebar (unlimited)", `<div class="ss-provider-list">${titlebarRows}</div>` +
                `<p class="ss-provider-selection-count">${registry.providers.filter(p => p.enabled && p.showInTitlebar).length} titlebar providers selected</p>` + renderSettingsProviderPreview(registry, "titlebar"),
                "Drag to reorder the horizontal preview or list. Extra buttons appear under … in the native titlebar.") +
        `</div>` +
        settingsSubgroup("Mangayomi · native integration", nativeSetup) +
        settingsSubgroup(editing ? "Edit custom provider" : "Add custom provider", form)
    );
}

async function applyProviderRegistryUpdate(operation) {
    const next = await operation;
    cacheProviderRegistry(next);
    syncProviderLayoutConfiguration();
    if (settingsPageIsOpen("general", "providers")) renderSettingsContent();
}

async function removeCustomProvider(id) {
    await applyProviderRegistryUpdate((0, ssDashboardPorts.providers.deleteCustomProviderRegistration)(id));
    if (editingStreamShellProviderId === id) cancelCustomProviderEdit();
}
/* Settings-only layout previews. Both surfaces write the existing registry order. */
function settingsProviderDragHandle(id, surface, label) {
    return `<button type="button" class="ss-provider-drag" draggable="true"
        data-ss-drag="${escapeSettingsHtml(id)}" data-ss-order-surface="${surface}"
        aria-label="Reorder ${escapeSettingsHtml(label)}" title="Drag to reorder · Alt + arrow keys">⠿</button>`;
}
function settingsProviderPreviewContent(provider, surface) {
    const label = provider.id === "youtube-music" ? "Music" : provider.name;
    const path = surface === "titlebar"
        ? (provider.kind === "custom" ? (0, ssDashboardPorts.shared.streamShellNativeCustomIconPath)(provider.artKey) : `native/titlebar-icons/${provider.id}.png`)
        : provider.kind === "custom"
        ? (0, ssDashboardPorts.shared.streamShellCustomArtworkPath)(provider.artKey,"icon")
        : `assets/providers/icons/${provider.id}.svg`;
    const icon = path ? `<img src="${escapeSettingsHtml(chrome.runtime.getURL(path))}" alt="" draggable="false">` :
        `<span class="ss-preview-initials">${escapeSettingsHtml(provider.icon || provider.name.slice(0,2))}</span>`;
    return icon + `<span>${escapeSettingsHtml(label)}</span>`;
}
function renderSettingsProviderPreview(registry, surface) {
    const groups = surface === "dashboard" ? (0, ssDashboardPorts.shared.streamShellDashboardGroups)((0, ssDashboardPorts.providers.streamShellPinnedProviders)(registry)) :
        (0, ssDashboardPorts.shared.streamShellVisibleProviders)(registry, "titlebar",
            isSevenSeasAcknowledged()).map(p=>[p]);
    const tile = group => {
        const first=group[0], id=first.id;
        const color=(0, ssDashboardPorts.shared.streamShellValidatedTitlebarColor)(first.titlebarColor);
        return `<button type="button" draggable="true" class="ss-layout-tile ${group.length===2?"ss-layout-tile-split":""}"
            data-ss-drag="${id}" data-ss-order-item="${id}" data-ss-order-surface="${surface}"
            ${color && surface==="titlebar" ? `style="--preview-tint:${color}"` : ""}
            aria-label="Reorder ${escapeSettingsHtml(group.map(p=>p.name).join(" and "))}" title="Drag to reorder · Alt + arrow keys">
            ${group.map(p=>`<span class="ss-layout-segment">${settingsProviderPreviewContent(p, surface)}</span>`).join("")}
        </button>`;
    };
    let content;
    if(surface==="dashboard") {
        let index=0;
        content=(ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_GRID_PATTERNS[groups.length] || []).map(count=>
            `<div class="ss-layout-preview-row" data-columns="${count}">${Array.from({length:count},()=>tile(groups[index++])).join("")}</div>`).join("");
    } else content=groups.map(tile).join("");
    return `<div class="ss-layout-preview ss-layout-preview-${surface}" aria-label="${surface} layout preview">
        <div class="ss-layout-preview-heading">${surface==="dashboard"?"Dashboard layout":"Titlebar layout"}<span>Drag to arrange</span></div>
        <div class="ss-layout-preview-canvas">${content || '<span class="ss-layout-empty">Select providers above to build this layout.</span>'}</div>
        <span class="ss-reorder-status" role="status" aria-live="polite"></span>
    </div>`;
}
function reorderSettingsProviders(registry, surface, sourceId, targetId, after=false) {
    if(!["dashboard","titlebar"].includes(surface)) return registry;
    const key=surface==="dashboard"?"dashboardOrder":"titlebarOrder";
    let order=registry[key];
    if(!order.includes(sourceId) || !order.includes(targetId) || sourceId===targetId) return registry;
    const paired=surface==="dashboard" && ["youtube","youtube-music"].every(id=>{
        const p=registry.providers.find(p=>p.id===id);
        return p?.enabled && p.showOnDashboard;
    });
    // Canonicalize the shared slot even when old list ordering separated Music.
    if (paired) {
        order=order.filter(id=>id!=="youtube-music");
        order.splice(order.indexOf("youtube")+1,0,"youtube-music");
    }
    const members=id=>paired && ["youtube","youtube-music"].includes(id)?["youtube","youtube-music"]:[id];
    const moving=members(sourceId), target=members(targetId);
    if(target.some(id=>moving.includes(id)))return registry;
    const remaining=order.filter(id=>!moving.includes(id));
    const positions=target.map(id=>remaining.indexOf(id)).filter(index=>index>=0);
    const index=after?Math.max(...positions)+1:Math.min(...positions);
    remaining.splice(index,0,...moving);
    return {...registry,[key]:remaining};
}
let settingsProviderDrag = null;
function clearSettingsProviderDrop() {
    document.querySelectorAll(".ss-drop-before,.ss-drop-after,.ss-dragging").forEach(el=>{
        el.classList.remove("ss-drop-before","ss-drop-after","ss-dragging");
    });
}
function reorderProviders(surface, source, target, after) {
    return applyProviderRegistryUpdate((0, ssDashboardPorts.providers.updateStreamShellProviderRegistry)(registry => reorderSettingsProviders(registry, surface, source, target, after)));
}
function saveSettingsProviderDrop(surface,source,target,after) {
    return reorderProviders(surface, source, target, after)
        .then(()=>{
            const status=document.querySelector(`.ss-layout-preview-${surface} .ss-reorder-status`);
            if(status)status.textContent="Order saved";
        }).catch(error=>{
            const status=document.querySelector(`.ss-layout-preview-${surface} .ss-reorder-status`);
            if(status)status.textContent="Unable to save order: "+error.message;
        });
}
document.addEventListener("dragstart",event=>{
    const handle=event.target.closest?.("[data-ss-drag]");
    if(!handle)return;
    settingsProviderDrag={id:handle.dataset.ssDrag,surface:handle.dataset.ssOrderSurface};
    event.dataTransfer.effectAllowed="move";
    event.dataTransfer.setData("text/plain",settingsProviderDrag.id);
    handle.classList.add("ss-dragging");
});
document.addEventListener("dragover",event=>{
    const target=event.target.closest?.("[data-ss-order-item]");
    if(!target || !settingsProviderDrag || target.dataset.ssOrderSurface!==settingsProviderDrag.surface)return;
    event.preventDefault(); event.dataTransfer.dropEffect="move";
    const rect=target.getBoundingClientRect();
    const horizontal=target.classList.contains("ss-layout-tile");
    const after=horizontal?event.clientX>rect.left+rect.width/2:event.clientY>rect.top+rect.height/2;
    document.querySelectorAll(".ss-drop-before,.ss-drop-after").forEach(el=>el.classList.remove("ss-drop-before","ss-drop-after"));
    target.classList.add(after?"ss-drop-after":"ss-drop-before");
});
document.addEventListener("drop",event=>{
    const target=event.target.closest?.("[data-ss-order-item]");
    if(!target || !settingsProviderDrag || target.dataset.ssOrderSurface!==settingsProviderDrag.surface)return;
    event.preventDefault();
    const drag=settingsProviderDrag;
    const after=target.classList.contains("ss-drop-after");
    settingsProviderDrag=null;clearSettingsProviderDrop();
    saveSettingsProviderDrop(drag.surface,drag.id,target.dataset.ssOrderItem,after);
});
document.addEventListener("dragend",()=>{settingsProviderDrag=null;clearSettingsProviderDrop();});
document.addEventListener("keydown",event=>{
    const handle=event.target.closest?.("[data-ss-drag]");
    if(!handle || !event.altKey || !["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key))return;
    event.preventDefault();
    const surface=handle.dataset.ssOrderSurface,id=handle.dataset.ssDrag;
    const registry=(0, ssDashboardPorts.providers.getStreamShellProviderRegistry)();
    const order=registry[surface==="dashboard"?"dashboardOrder":"titlebarOrder"];
    const step=["ArrowDown","ArrowRight"].includes(event.key)?1:-1;
    let index=order.indexOf(id)+step;
    while(index>=0 && index<order.length) {
        const next=reorderSettingsProviders(registry,surface,id,order[index],step>0);
        if(next!==registry) {
            saveSettingsProviderDrop(surface,id,order[index],step>0).then(()=>{
                document.querySelector(`[data-ss-drag="${id}"][data-ss-order-surface="${surface}"]`)?.focus();
            });break;
        }
        index+=step;
    }
});
document.addEventListener("error",event=>{
    if(event.target.matches?.(".ss-layout-tile img"))event.target.hidden=true;
},true);

// Observe only the preview width; keep the existing draggable button nodes.
let settingsTitlebarPreviewObserver = null;
function settingsTitlebarRowCapacity(width) {
    return Math.max(1, Math.floor((width - 60) / 110));
}
function syncSettingsTitlebarPreview() {
    settingsTitlebarPreviewObserver?.disconnect();
    settingsTitlebarPreviewObserver = null;
    const canvas = document.querySelector(".ss-layout-preview-titlebar .ss-layout-preview-canvas");
    if (!canvas) return;
    const tiles = Array.from(canvas.querySelectorAll(".ss-layout-tile"));
    if (!tiles.length) return;
    let previousCapacity = 0;
    const arrange = () => {
        const width = canvas.clientWidth;
        if (!width) return;
        const capacity = settingsTitlebarRowCapacity(width);
        if (capacity === previousCapacity) return;
        previousCapacity = capacity;
        const focused = document.activeElement;
        const fragment = document.createDocumentFragment();
        const marker = () => {
            const span = document.createElement("span");
            span.className = "ss-titlebar-continuation";
            span.textContent = "…";
            span.setAttribute("aria-hidden", "true");
            return span;
        };
        for (let start = 0; start < tiles.length; start += capacity) {
            const row = document.createElement("div");
            row.className = "ss-titlebar-preview-line";
            if (start) row.append(marker());
            tiles.slice(start, start + capacity).forEach(tile => row.append(tile));
            if (start + capacity < tiles.length) row.append(marker());
            fragment.append(row);
        }
        canvas.replaceChildren(fragment);
        if (tiles.includes(focused)) focused.focus({preventScroll:true});
    };
    arrange();
    if (typeof ResizeObserver !== "undefined") {
        settingsTitlebarPreviewObserver = new ResizeObserver(arrange);
        settingsTitlebarPreviewObserver.observe(canvas);
    }
}
function renderSubscriptionSettingsPage(registry, config, financeItems, esc) {
    const entries = (0, ssDashboardPorts.shared.streamShellSubscriptionEntries)(registry, config);
    const field = (p,key,label,type="text",value=p[key]) =>
        `<label>${label}<input type="${type}" data-subscription-id="${esc(p.id)}"
          data-subscription-field="${key}" value="${esc(value ?? "")}" ${type === "number" ? 'min="0" max="100000" step="0.01"' : ""}></label>`;
    const select = (p,key,label,options) => `<label>${label}<select
        data-subscription-id="${esc(p.id)}" data-subscription-field="${key}">
        ${options.map(([id,name])=>`<option value="${id}" ${p[key]===id?"selected":""}>${name}</option>`).join("")}
        </select></label>`;
    return `<p>Choose subscriptions independently of Dashboard pins.
        Prices and billing intervals are shared with Finance. YouTube Premium and Music share one entry.
        Automatic sync uses existing provider adapters; custom providers use manual details.</p>
        <div id="subscription-settings-feedback" role="status"></div>` +
        `<div class="subscription-settings-grid">` + entries.map(p=>`<fieldset class="subscription-settings-entry"><legend>${esc(p.name)}</legend>
        <label class="subscription-settings-visible"><span class="settings-switch" style="--settings-accent-rgb:${(0, ssDashboardPorts.shared.streamShellProviderAccentRgb)(p.id, registry)}"><input type="checkbox"
        data-subscription-id="${esc(p.id)}" data-subscription-field="visible" ${p.visible?"checked":""}><span aria-hidden="true"></span></span> Show on Landing</label>
        <div class="subscription-settings-finance">
        <label>Price (EUR)<input type="number" min="0" max="9999999.99" step="0.01"
          data-subscription-finance="amountCents" data-subscription-id="${esc(p.id)}"
          value="${((financeItems[p.id]?.amountCents || 0)/100).toFixed(2)}"></label>
        <label>Interval<select data-subscription-finance="cadence" data-subscription-id="${esc(p.id)}">
          <option value="monthly">Monthly</option><option value="yearly" ${financeItems[p.id]?.cadence==="yearly"?"selected":""}>Yearly</option></select></label>
        </div>
        <div class="subscription-settings-fields">
        ${select(p,"mode","Data source",p.supported?[["auto",p.id==="discord"?"Automatic (Google Play)":"Automatic"],["manual","Manual"]]:[["manual","Manual"]])}
        ${field(p,"plan","Plan")}
        ${select(p,"status","Manual status",[["unknown","Unknown"],["active","Active"],["ending","Ending"],["inactive","Inactive"]])}
        ${field(p,"date","Next payment / end date","date")}
        ${select(p,"dateKind","Date meaning",[["renews","Renews"],["ends","Ends"]])}
        ${field(p,"url","Billing / account URL","url")}
        </div></fieldset>`).join("") + "</div>";
}

let subscriptionSettingsWriteQueue = Promise.resolve();
function saveSubscriptionConfigField(id, field, value) {
    const key = ssDashboardPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY;
    const pending = subscriptionSettingsWriteQueue.catch(() => {}).then(async () => {
        const stored = await chrome.storage.local.get(key);
        const config = {...stored[key]};
        config[id] = {...config[id], [field]: value};
        await chrome.storage.local.set({[key]: config});
        return config;
    });
    subscriptionSettingsWriteQueue = pending;
    return pending;
}
/*
 * ============================================================
 * CONTEXTUAL DASHBOARD MOTION
 * ============================================================
 */

function syncContextualSlotWidth(
    slot,
    control
) {
    if (
        !slot ||
        !control ||
        slot.hidden
    ) {
        return;
    }


    const width =
        Math.ceil(
            control
                .getBoundingClientRect()
                .width
        );


    if (
        width > 0
    ) {
        slot.style.setProperty(
            "--contextual-slot-width",
            `${width}px`
        );
    }
}


function setContextualControlVisible(
    slot,
    control,
    visible
) {
    if (
        !slot ||
        !control
    ) {
        return;
    }


    const shouldShow =
        Boolean(
            visible
        );


    slot.dataset.requestedVisible =
        shouldShow
            ? "true"
            : "false";


    if (
        shouldShow
    ) {
        if (
            slot.hidden
        ) {
            slot.hidden =
                false;


            control.hidden =
                false;


            slot.classList.remove(
                "visible"
            );


            slot.classList.add(
                "measuring"
            );


            const measuredWidth =
                Math.ceil(
                    control
                        .getBoundingClientRect()
                        .width
                );


            slot.classList.remove(
                "measuring"
            );


            if (
                measuredWidth > 0
            ) {
                slot.style.setProperty(
                    "--contextual-slot-width",
                    `${measuredWidth}px`
                );
            }


            void slot.offsetWidth;
        }


        syncContextualSlotWidth(
            slot,
            control
        );


        requestAnimationFrame(
            () => {
                if (
                    slot.dataset.requestedVisible ===
                    "true"
                ) {
                    slot.classList.add(
                        "visible"
                    );
                }
            }
        );


        return;
    }


    if (
        slot.hidden
    ) {
        return;
    }


    syncContextualSlotWidth(
        slot,
        control
    );


    slot.classList.remove(
        "visible"
    );


    const finish =
        () => {
            if (
                slot.dataset.requestedVisible ===
                "false" &&
                !slot.classList.contains(
                    "visible"
                )
            ) {
                slot.hidden =
                    true;


                control.hidden =
                    true;
            }
        };


    setTimeout(
        finish,
        220
    );
}
const statusGroup = document.querySelector(".status-group");
const nowPlayingSlot = document.getElementById("now-playing-slot");
const nowPlayingPanel = document.getElementById("now-playing");
const nowPlayingSettingsButton = document.getElementById("now-playing-settings");
const nowPlayingArtwork = document.getElementById("now-playing-artwork");
const nowPlayingTitleViewport = document.getElementById("now-playing-title-viewport");
const nowPlayingTitle = document.getElementById("now-playing-title");
const nowPlayingState = document.getElementById("now-playing-state");
const nowPlayingRating = document.getElementById("now-playing-rating");
const nowPlayingProgress = document.getElementById("now-playing-progress");
const nowPlayingTime = document.getElementById("now-playing-time");

function readDashboardNowPlayingProvider() {
    return nowPlayingPanel?.dataset.provider || null;
}

function readDashboardNowPlayingRating() {
    return {
        hasRating: nowPlayingRating?.hidden === false && Boolean(nowPlayingRating.textContent?.trim()),
        ratingKind: nowPlayingRating?.dataset.ratingKind || null
    };
}

function activateDashboardNowPlaying(event) {
    if (!nowPlayingPanel || nowPlayingPanel.classList.contains("empty")) return false;

    event.preventDefault();
    const provider = readDashboardNowPlayingProvider();
    if (provider && (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(provider)) {
        chrome.runtime.sendMessage({ type: "dashboard-switch-provider", provider });
    }
    return true;
}

nowPlayingPanel?.addEventListener("keydown", event => {
    if (event.target.closest?.("button") || (event.key !== "Enter" && event.key !== " ")) return;
    activateDashboardNowPlaying(event);
});

let nowPlayingMarqueeSignature = "";

/*
 * ============================================================
 * NOW PLAYING
 * ============================================================
 */

function syncNowPlayingWidth() {
    if (
        !statusGroup ||
        !nowPlayingPanel
    ) {
        return;
    }


    const width =
        Math.round(
            statusGroup
                .getBoundingClientRect()
                .width
        );


    if (
        width > 0
    ) {
        nowPlayingPanel.style.width =
            `${width}px`;


        (0, ssDashboardPorts.presentation.syncContextualSlotWidth)(
            nowPlayingSlot,
            nowPlayingPanel
        );
    }
}


function refreshNowPlayingMarquee(
    force = false
) {
    if (
        !nowPlayingTitle ||
        !nowPlayingTitleViewport
    ) {
        return;
    }


    requestAnimationFrame(
        () => {
            const viewportWidth =
                Math.max(
                    0,
                    Math.round(
                        nowPlayingTitleViewport.clientWidth
                    )
                );


            const overflow =
                Math.ceil(
                    nowPlayingTitle.scrollWidth -
                    viewportWidth
                );


            if (
                overflow <= 2
            ) {
                nowPlayingMarqueeSignature =
                    "";


                nowPlayingTitle.classList.remove(
                    "scrolling"
                );


                nowPlayingTitle.style.removeProperty(
                    "--now-playing-scroll-distance"
                );


                nowPlayingTitle.style.removeProperty(
                    "--now-playing-scroll-duration"
                );


                return;
            }


            const distance =
                overflow + 18;


            const duration =
                Math.max(
                    14,
                    Math.min(
                        30,
                        10 +
                        distance / 24
                    )
                );


            const signature =
                JSON.stringify([
                    nowPlayingTitle.textContent,
                    viewportWidth,
                    distance,
                    duration
                ]);


            /*
             * Playback progress updates every ~1.5 seconds. Do not restart
             * an already-correct marquee on every progress tick; otherwise
             * a playing title never survives the animation delay long enough
             * to visibly move.
             */
            if (
                !force &&
                signature ===
                    nowPlayingMarqueeSignature &&
                nowPlayingTitle.classList.contains(
                    "scrolling"
                )
            ) {
                return;
            }


            nowPlayingMarqueeSignature =
                signature;


            nowPlayingTitle.classList.remove(
                "scrolling"
            );


            nowPlayingTitle.style.setProperty(
                "--now-playing-scroll-distance",
                `${distance}px`
            );


            nowPlayingTitle.style.setProperty(
                "--now-playing-scroll-duration",
                `${duration}s`
            );


            /*
             * Force a fresh animation only when title/layout actually changed.
             */
            void nowPlayingTitle.offsetWidth;


            nowPlayingTitle.classList.add(
                "scrolling"
            );
        }
    );
}



function setNowPlayingArtwork(
    src,
    onError = null
) {
    const value =
        String(
            src ||
            ""
        ).trim();


    if (
        value &&
        nowPlayingArtwork.dataset.streamShellSource ===
            value &&
        nowPlayingArtwork.hasAttribute(
            "src"
        )
    ) {
        return;
    }


    nowPlayingPanel.classList.remove(
        "has-artwork"
    );


    nowPlayingPanel.style.removeProperty(
        "--now-playing-artwork-width"
    );


    nowPlayingArtwork.removeAttribute(
        "src"
    );


    delete nowPlayingArtwork.dataset.streamShellSource;


    if (
        !/^https?:\/\//i.test(
            value
        )
    ) {
        return;
    }


    nowPlayingArtwork.referrerPolicy =
        "no-referrer";


    nowPlayingArtwork.onload =
        () => {
            const naturalWidth =
                Number(
                    nowPlayingArtwork.naturalWidth
                );


            const naturalHeight =
                Number(
                    nowPlayingArtwork.naturalHeight
                );


            if (
                Number.isFinite(
                    naturalWidth
                ) &&
                Number.isFinite(
                    naturalHeight
                ) &&
                naturalWidth > 0 &&
                naturalHeight > 0
            ) {
                /*
                 * Keep the artwork height fixed while matching the real
                 * image ratio. This naturally yields 96x54 for 16:9,
                 * 54x54 for square art and ~36x54 for a 2:3 poster.
                 * Clamp only pathological extremes so one odd asset cannot
                 * consume the whole footer.
                 */
                const ratio =
                    Math.max(
                        0.6,
                        Math.min(
                            16 / 9,
                            naturalWidth /
                                naturalHeight
                        )
                    );


                const width =
                    Math.round(
                        54 * ratio * 10
                    ) / 10;


                nowPlayingPanel.style.setProperty(
                    "--now-playing-artwork-width",
                    `${width}px`
                );
            }


            nowPlayingPanel.classList.add(
                "has-artwork"
            );


            refreshNowPlayingMarquee(
                true
            );
        };


    nowPlayingArtwork.onerror =
        () => {
            nowPlayingPanel.classList.remove(
                "has-artwork"
            );


            nowPlayingPanel.style.removeProperty(
                "--now-playing-artwork-width"
            );


            nowPlayingArtwork.removeAttribute(
                "src"
            );


            delete nowPlayingArtwork.dataset.streamShellSource;


            if (
                typeof onError ===
                    "function"
            ) {
                onError();
            }
        };


    nowPlayingArtwork.dataset.streamShellSource =
        value;


    nowPlayingArtwork.src =
        value;
}


function formatPlaybackTime(
    seconds
) {
    const value =
        Number(
            seconds
        );


    if (
        !Number.isFinite(
            value
        ) ||
        value < 0
    ) {
        return "--:--";
    }


    const total =
        Math.floor(
            value
        );


    const hours =
        Math.floor(
            total / 3600
        );


    const minutes =
        Math.floor(
            (total % 3600) / 60
        );


    const secs =
        total % 60;


    if (
        hours > 0
    ) {
        return `${hours}:${String(
            minutes
        ).padStart(
            2,
            "0"
        )}:${String(
            secs
        ).padStart(
            2,
            "0"
        )}`;
    }


    return `${minutes}:${String(
        secs
    ).padStart(
        2,
        "0"
    )}`;
}


function formatSessionAge(
    startedAt
) {
    const value =
        Number(
            startedAt
        );


    if (
        !Number.isFinite(
            value
        ) ||
        value <= 0
    ) {
        return "";
    }


    const elapsedMinutes =
        Math.max(
            0,
            Math.floor(
                (
                    Date.now() -
                    value
                ) / 60000
            )
        );


    if (
        elapsedMinutes < 60
    ) {
        return `${elapsedMinutes}m`;
    }


    const hours =
        Math.floor(
            elapsedMinutes / 60
        );


    const minutes =
        elapsedMinutes % 60;


    return minutes
        ? `${hours}h ${minutes}m`
        : `${hours}h`;
}


function getPlaybackLabel(
    state
) {
    const labels = {
        playing:
            "PLAYING",

        paused:
            "PAUSED",

        ready:
            "READY",

        ended:
            "ENDED",

        unknown:
            "ACTIVE"
    };


    return (
        labels[
            state
        ] ||
        "ACTIVE"
    );
}


function renderProviderPlaybackIndicators() {
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const visibleProvider =
        (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
            leftMode
        )
            ? leftMode
            : null;


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                const buttonProvider =
                    button.dataset.provider;


                const media =
                    nowPlayingByProvider[
                        buttonProvider
                    ];


                const state =
                    media?.playbackState ||
                    "unknown";


                /*
                 * Persistent Now Playing indication belongs to the provider
                 * actually visible in Wide's left pane. Compact has no second
                 * pane and therefore does not retain a background player state
                 * on Shell Home.
                 */
                const active =
                    buttonProvider ===
                        visibleProvider &&
                    Boolean(
                        media?.title
                    );


                button.classList.toggle(
                    "now-playing-active",
                    active
                );


                button.classList.toggle(
                    "now-playing-paused",
                    active &&
                    (
                        state ===
                            "paused" ||
                        state ===
                            "ready"
                    )
                );
            }
        );
}


const nowPlayingTmdbMatches =
    new Map();

const nowPlayingArtworkFallbacks =
    new Map();

const failedNowPlayingArtworkSources =
    new Set();

function normalizeNowPlayingArtworkQuery(
    rawTitle
) {
    let title =
        String(
            rawTitle ||
            ""
        ).trim();


    if (
        !title
    ) {
        return "";
    }


    /*
     * Player titles often append episode metadata to the show name, e.g.
     * "Rick and Morty E7: ...". TMDB works much better with the series
     * title than with the complete episode label.
     */
    title =
        title
            .replace(
                /\s+(?:S(?:eason|taffel)?\s*\d+\s*[:·/\-]?\s*)?E(?:P(?:ISODE)?)?\s*\d+.*$/i,
                ""
            )
            .replace(
                /\s+S(?:eason|taffel)?\s*\d+\s*[:·/\-]?\s*F(?:olge)?\s*\d+.*$/i,
                ""
            )
            .replace(
                /\s+[·–—-]\s*(?:S\d+\s*)?E\d+\b.*$/i,
                ""
            )
            .replace(
                /\s+[·–—-]\s*(?:Episode|Folge|Chapter|Kapitel)\s+\d+\b.*$/i,
                ""
            )
            .replace(
                /\s+(?:Episode|Folge|Chapter|Kapitel)\s+\d+\b.*$/i,
                ""
            )
            .replace(
                /\s*[·–—-]\s*$/,
                ""
            )
            .trim();


    return title;
}


async function resolveNowPlayingTmdbMatch(
    provider,
    rawTitle
) {
    if (
        provider ===
            "youtube"
    ) {
        return null;
    }


    const query =
        normalizeNowPlayingArtworkQuery(
            rawTitle
        );


    if (
        query.length <
            2
    ) {
        return null;
    }


    const cacheKey =
        `${provider}|${query.toLowerCase()}`;


    if (
        nowPlayingTmdbMatches.has(
            cacheKey
        )
    ) {
        return nowPlayingTmdbMatches.get(
            cacheKey
        );
    }


    const promise =
        (async () => {
            try {
                if (!await window.StreamShellMediaApi?.hasToken()) {
                    return null;
                }

                const results = await window.StreamShellMediaApi.searchMedia(query);

                if (
                    !Array.isArray(
                        results
                    ) ||
                    results.length ===
                        0
                ) {
                    return null;
                }


                const normalizedQuery =
                    query.toLocaleLowerCase();


                return results.find(
                    item =>
                        [
                            item.title,
                            item.originalTitle
                        ]
                            .filter(Boolean)
                            .some(
                                value =>
                                    String(
                                        value
                                    )
                                        .trim()
                                        .toLocaleLowerCase() ===
                                    normalizedQuery
                            )
                ) ||
                results[0] ||
                null;

            } catch {
                return null;
            }
        })();


    nowPlayingTmdbMatches.set(
        cacheKey,
        promise
    );


    const result =
        await promise;


    nowPlayingTmdbMatches.set(
        cacheKey,
        result
    );


    return result;
}


async function resolveNowPlayingArtworkFallback(
    provider,
    rawTitle
) {
    if (
        provider ===
            "youtube"
    ) {
        return "";
    }


    const query =
        normalizeNowPlayingArtworkQuery(
            rawTitle
        );


    if (
        query.length <
            2
    ) {
        return "";
    }


    const cacheKey =
        `${provider}|${query.toLowerCase()}`;


    if (
        nowPlayingArtworkFallbacks.has(
            cacheKey
        )
    ) {
        return nowPlayingArtworkFallbacks.get(
            cacheKey
        );
    }


    const promise =
        resolveNowPlayingTmdbMatch(
            provider,
            rawTitle
        )
            .then(
                match =>
                    String(
                        match?.backdropUrl ||
                        match?.posterUrl ||
                        ""
                    ).trim()
            );


    nowPlayingArtworkFallbacks.set(
        cacheKey,
        promise
    );


    const result =
        await promise;


    nowPlayingArtworkFallbacks.set(
        cacheKey,
        result
    );


    return result;
}


async function applyNowPlayingRating(
    provider,
    media
) {
    if (!nowPlayingRating) return;

    const clearRating = () => {
        nowPlayingRating.hidden = true;
        nowPlayingRating.textContent = "";
        nowPlayingRating.title = "";
        delete nowPlayingRating.dataset.identity;
        delete nowPlayingRating.dataset.ratingKind;
        nowPlayingPanel?.classList.remove("has-rating");
    };

    if (!media?.title) {
        clearRating();
        return;
    }

    if (provider === "youtube") {
        if (
            media.likeRatio === null ||
            media.likeRatio === undefined ||
            media.likeRatio === ""
        ) {
            clearRating();
            return;
        }

        const ratio = Number(media.likeRatio);
        if (!Number.isFinite(ratio) || ratio < 0 || ratio > 100) {
            clearRating();
            return;
        }

        const like = Math.min(100, Math.max(0, ratio));
        const dislike = Math.max(0, 100 - like);
        const likeText = like.toFixed(1);
        const dislikeText = dislike.toFixed(1);

        nowPlayingRating.dataset.identity = `youtube|${media.url || media.title}`;
        nowPlayingRating.dataset.ratingKind = "youtube";
        nowPlayingRating.textContent = `👍 ${likeText}% · 👎 ${dislikeText}%`;
        nowPlayingRating.title = "Like / dislike ratio from Return YouTube Dislike";
        nowPlayingRating.hidden = false;
        nowPlayingPanel?.classList.add("has-rating");
        return;
    }

    const rawTitle = String(media.title || "").trim();
    const title = provider === "netflix"
        ? normalizeNowPlayingArtworkQuery(rawTitle) || rawTitle
        : rawTitle;
    const identity = `${provider}|${title}`;

    if (
        nowPlayingRating.dataset.identity === identity &&
        nowPlayingRating.dataset.ratingKind === "tmdb" &&
        !nowPlayingRating.hidden &&
        nowPlayingRating.textContent
    ) {
        return;
    }

    nowPlayingRating.hidden = true;
    nowPlayingRating.textContent = "";
    nowPlayingRating.dataset.identity = identity;
    nowPlayingRating.dataset.ratingKind = "tmdb";
    nowPlayingPanel?.classList.remove("has-rating");

    const match = await resolveNowPlayingTmdbMatch(provider, rawTitle);
    const currentProvider = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const currentRawTitle = String(
        nowPlayingByProvider[currentProvider]?.title || ""
    ).trim();
    const currentTitle = currentProvider === "netflix"
        ? normalizeNowPlayingArtworkQuery(currentRawTitle) || currentRawTitle
        : currentRawTitle;
    const currentIdentity = `${currentProvider}|${currentTitle}`;

    if (
        identity !== currentIdentity ||
        nowPlayingRating.dataset.identity !== identity
    ) {
        return;
    }

    const rating = Number(match?.rating);
    if (!Number.isFinite(rating) || rating <= 0) return;

    const display = rating.toFixed(1);
    nowPlayingRating.textContent = `TMDB ${display}`;
    nowPlayingRating.title = `TMDB rating ${display} / 10`;
    nowPlayingRating.hidden = false;
    nowPlayingPanel?.classList.add("has-rating");
}


function applyNowPlayingArtwork(
    provider,
    media
) {
    const directArtwork =
        String(
            media?.image ||
            ""
        ).trim();


    const title =
        String(
            media?.title ||
            ""
        ).trim();


    const identity =
        `${provider}|${title}`;


    const identityIsCurrent =
        () =>
            (0, ssDashboardPorts.state.readDashboardLeftMode)() ===
                provider &&
            `${provider}|${String(
                nowPlayingByProvider[
                    provider
                ]?.title ||
                ""
            ).trim()}` ===
                identity;


    const applyFallback =
        async (
            fallbackOnMiss =
                ""
        ) => {
            const fallback =
                await resolveNowPlayingArtworkFallback(
                    provider,
                    title
                );


            if (
                !identityIsCurrent()
            ) {
                return;
            }


            if (
                fallback
            ) {
                setNowPlayingArtwork(
                    fallback
                );

                return;
            }


            if (
                fallbackOnMiss &&
                !failedNowPlayingArtworkSources.has(
                    fallbackOnMiss
                )
            ) {
                setNowPlayingArtwork(
                    fallbackOnMiss
                );

                return;
            }


            setNowPlayingArtwork(
                ""
            );
        };


    if (
        provider ===
            "netflix"
    ) {
        /*
         * Netflix now supplies artwork from its member metadata endpoint.
         * Prefer that real title artwork first; TMDB remains the safety net
         * if Netflix returns nothing or the image cannot be loaded.
         */
        if (
            directArtwork &&
            !failedNowPlayingArtworkSources.has(
                directArtwork
            )
        ) {
            setNowPlayingArtwork(
                directArtwork,
                () => {
                    failedNowPlayingArtworkSources.add(
                        directArtwork
                    );

                    applyFallback();
                }
            );

            return;
        }


        applyFallback();

        return;
    }


    if (
        directArtwork &&
        !failedNowPlayingArtworkSources.has(
            directArtwork
        )
    ) {
        /*
         * Some providers expose an URL that exists in metadata but cannot be
         * hot-linked from an extension page. If the image element rejects it,
         * remember that source and fall back to the TMDB backdrop instead of
         * retrying the same broken URL on every progress update.
         */
        setNowPlayingArtwork(
            directArtwork,
            () => {
                failedNowPlayingArtworkSources.add(
                    directArtwork
                );


                applyFallback();
            }
        );


        return;
    }


    applyFallback();
}


function getLiveNowPlayingCurrentTime(
    media
) {
    let currentTime =
        Number(
            media?.currentTime
        );


    if (
        !Number.isFinite(
            currentTime
        ) ||
        currentTime < 0
    ) {
        return null;
    }


    if (
        media?.playbackState ===
            "playing" &&
        Number.isFinite(
            Number(
                media?.updatedAt
            )
        )
    ) {
        currentTime +=
            Math.max(
                0,
                Date.now() -
                    Number(
                        media.updatedAt
                    )
            ) /
            1000;
    }


    const duration =
        Number(
            media?.duration
        );


    if (
        Number.isFinite(
            duration
        ) &&
        duration > 0
    ) {
        currentTime =
            Math.min(
                currentTime,
                duration
            );
    }


    return currentTime;
}


function refreshNowPlayingProgress() {
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const provider =
        (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
            leftMode
        )
            ? leftMode
            : null;


    const media =
        provider
            ? nowPlayingByProvider[
                provider
            ]
            : null;


    if (
        !media?.title
    ) {
        return;
    }


    const currentTime =
        getLiveNowPlayingCurrentTime(
            media
        );


    const duration =
        Number(
            media.duration
        );


    const hasCurrentTime =
        Number.isFinite(
            currentTime
        ) &&
        currentTime >= 0;


    const hasDuration =
        Number.isFinite(
            duration
        ) &&
        duration > 0;


    const progress =
        (
            hasCurrentTime &&
            hasDuration
        )
            ? Math.max(
                0,
                Math.min(
                    100,
                    currentTime /
                    duration *
                    100
                )
            )
            : 0;


    nowPlayingProgress.style.width =
        `${progress}%`;


    nowPlayingTime.textContent =
        `${formatPlaybackTime(
            hasCurrentTime
                ? currentTime
                : null
        )} / ${formatPlaybackTime(
            hasDuration
                ? duration
                : null
        )}`;


    nowPlayingState.textContent =
        [
            getPlaybackLabel(
                String(
                    media.playbackState ||
                    "unknown"
                )
            ),
            formatSessionAge(
                media.sessionStartedAt
            )
        ]
            .filter(Boolean)
            .join(
                " · "
            );
}


const nowPlayingByProvider = {};
let startupNowPlayingChanges = new Set();

function readDashboardNowPlaying(provider) {
    const media = nowPlayingByProvider[provider];
    if (!media) return null;
    const { currentTime, duration, playbackState, updatedAt } = media;
    return { currentTime, duration, playbackState, updatedAt };
}

function renderNowPlaying() {
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const provider =
        (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
            leftMode
        )
            ? leftMode
            : null;


    const media =
        provider
            ? nowPlayingByProvider[
                provider
            ]
            : null;


    renderProviderPlaybackIndicators();


    if (
        !media?.title
    ) {
        (0, ssDashboardPorts.presentation.setContextualControlVisible)(
            nowPlayingSlot,
            nowPlayingPanel,
            false
        );


        nowPlayingPanel.classList.add(
            "empty"
        );


        nowPlayingPanel.removeAttribute(
            "data-provider"
        );


        nowPlayingPanel.dataset.playbackState =
            "unknown";


        nowPlayingPanel.setAttribute(
            "aria-disabled",
            "true"
        );


        nowPlayingPanel.tabIndex =
            -1;


        nowPlayingPanel.title =
            "No active player";


        nowPlayingTitle.textContent =
            "Nothing playing";


        nowPlayingState.textContent =
            "—";


        if (
            nowPlayingRating
        ) {
            nowPlayingRating.hidden =
                true;
            nowPlayingRating.textContent =
                "";
            delete nowPlayingRating.dataset.identity;
            delete nowPlayingRating.dataset.ratingKind;
            nowPlayingPanel.classList.remove(
                "has-rating"
            );
        }


        nowPlayingProgress.style.width =
            "0%";


        nowPlayingTime.textContent =
            "--:-- / --:--";


        setNowPlayingArtwork(
            ""
        );


        refreshNowPlayingMarquee();

        return;
    }


    const playbackState =
        String(
            media.playbackState ||
            "unknown"
        );


    const currentTime =
        getLiveNowPlayingCurrentTime(
            media
        );


    const duration =
        Number(
            media.duration
        );


    const hasCurrentTime =
        Number.isFinite(
            currentTime
        ) &&
        currentTime >= 0;


    const hasDuration =
        Number.isFinite(
            duration
        ) &&
        duration > 0;


    const progress =
        (
            hasCurrentTime &&
            hasDuration
        )
            ? Math.max(
                0,
                Math.min(
                    100,
                    currentTime /
                    duration *
                    100
                )
            )
            : 0;


    const sessionAge =
        formatSessionAge(
            media.sessionStartedAt
        );


    (0, ssDashboardPorts.presentation.setContextualControlVisible)(
        nowPlayingSlot,
        nowPlayingPanel,
        true
    );


    nowPlayingPanel.classList.remove(
        "empty"
    );


    nowPlayingPanel.dataset.provider =
        provider;


    if (
        nowPlayingSettingsButton
    ) {
        const providerName =
            (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) ||
            provider;


        nowPlayingSettingsButton.title =
            `${providerName} settings`;


        nowPlayingSettingsButton.setAttribute(
            "aria-label",
            `Open ${providerName} settings`
        );
    }


    nowPlayingPanel.dataset.playbackState =
        playbackState;


    nowPlayingPanel.setAttribute(
        "aria-disabled",
        "false"
    );


    nowPlayingPanel.tabIndex =
        0;


    nowPlayingPanel.title =
        `Return to ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider}`;


    const displayTitle =
        provider ===
            "netflix"
            ? normalizeNowPlayingArtworkQuery(
                media.title
            ) ||
                String(
                    media.title
                ).trim()
            : String(
                media.title
            ).trim();


    nowPlayingTitle.textContent =
        displayTitle;


    nowPlayingState.textContent =
        [
            getPlaybackLabel(
                playbackState
            ),
            sessionAge
        ]
            .filter(Boolean)
            .join(
                " · "
            );


    nowPlayingProgress.style.width =
        `${progress}%`;


    nowPlayingTime.textContent =
        `${formatPlaybackTime(
            hasCurrentTime
                ? currentTime
                : null
        )} / ${formatPlaybackTime(
            hasDuration
                ? duration
                : null
        )}`;


    applyNowPlayingArtwork(
        provider,
        provider ===
            "netflix"
            ? {
                ...media,
                title:
                    displayTitle
            }
            : media
    );


    applyNowPlayingRating(
        provider,
        provider ===
            "netflix"
            ? {
                ...media,
                title:
                    displayTitle
            }
            : media
    ).catch(
        () => {}
    );


    refreshNowPlayingMarquee();
}

function updateNowPlayingEntry(provider, value) {
    if (value?.title) nowPlayingByProvider[provider] = value;
    else delete nowPlayingByProvider[provider];
}

function handleNowPlayingStorageChanges(changes, areaName) {
    if (areaName !== "local") return;
    let changed = false;
    for (const [provider, key] of Object.entries(ssDashboardPorts.providerIdentity.NOW_PLAYING_KEYS)) {
        if (!Object.hasOwn(changes, key)) continue;
        startupNowPlayingChanges?.add(provider);
        updateNowPlayingEntry(provider, changes[key].newValue);
        changed = true;
    }
    if (changed) renderNowPlaying();
}

async function loadNowPlaying() {
    const providerKeys = Object.entries(ssDashboardPorts.providerIdentity.NOW_PLAYING_KEYS);
    try {
        const stored = await chrome.storage.local.get(providerKeys.map(([, key]) => key));
        for (const [provider, key] of providerKeys) {
            if (!startupNowPlayingChanges.has(provider)) updateNowPlayingEntry(provider, stored[key]);
        }
        renderNowPlaying();
    } finally {
        startupNowPlayingChanges = null;
    }
}

chrome.storage.onChanged.addListener(handleNowPlayingStorageChanges);

syncNowPlayingWidth();


if (
    typeof ResizeObserver ===
    "function"
) {
    new ResizeObserver(
        () => {
            syncNowPlayingWidth();
            refreshNowPlayingMarquee();
        }
    ).observe(
        statusGroup
    );
}


window.addEventListener(
    "resize",
    () => {
        syncNowPlayingWidth();
        refreshNowPlayingMarquee();
    }
);


loadNowPlaying()
    .catch(
        () => {}
    );


let nowPlayingProgressTimer = null;

function scheduleNowPlayingProgressRefresh(
    immediate = false
) {
    if (nowPlayingProgressTimer !== null) {
        clearTimeout(nowPlayingProgressTimer);
        nowPlayingProgressTimer = null;
    }

    // Native windows cover this Dashboard for hours while the Twitch scripts
    // remain independent. Do not wake this renderer just to reschedule itself.
    // visibilitychange below re-arms progress immediately when it reappears.
    if (document.visibilityState === "hidden") return;

    nowPlayingProgressTimer = setTimeout(
        () => {
            nowPlayingProgressTimer = null;
            if (document.visibilityState !== "hidden") {
                refreshNowPlayingProgress();
                scheduleNowPlayingProgressRefresh();
            }
        },
        immediate ? 0 : 1000
    );
}

scheduleNowPlayingProgressRefresh();

document.addEventListener(
    "visibilitychange",
    () => {
        scheduleNowPlayingProgressRefresh(
            document.visibilityState !==
                "hidden"
        );
    }
);


const clock = document.getElementById("clock");
const date = document.getElementById("date");

/*
 * ============================================================
 * CLOCK
 * ============================================================
 */

const clockTimeFormatter = new Intl.DateTimeFormat(
    "en-US",
    {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    }
);

const clockDateFormatter = new Intl.DateTimeFormat(
    "en-GB",
    {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    }
);

let clockUpdateTimer = null;

function updateClock() {
    const now = new Date();

    clock.textContent =
        clockTimeFormatter.format(now);

    date.textContent =
        clockDateFormatter.format(now);
}

function scheduleClockUpdate() {
    if (clockUpdateTimer !== null) {
        clearTimeout(clockUpdateTimer);
        clockUpdateTimer = null;
    }

    // The clock is presentation-only. Repaint immediately on reveal rather
    // than keeping a minute timer alive behind four Twitch windows or WuWa.
    if (document.visibilityState === "hidden") return;

    updateClock();

    const now = Date.now();
    const delay = 60000 - (now % 60000) + 50;
    clockUpdateTimer = setTimeout(scheduleClockUpdate, delay);
}

scheduleClockUpdate();

document.addEventListener(
    "visibilitychange",
    () => {
        scheduleClockUpdate();
    }
);
/*
 * ============================================================
 * SVG HELPERS
 * ============================================================
 */

function createSvgElement(
    name,
    attributes = {}
) {
    const element =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            name
        );


    for (
        const [key, value]
        of Object.entries(
            attributes
        )
    ) {
        element.setAttribute(
            key,
            String(
                value
            )
        );
    }


    return element;
}


function createAvailabilityIcon(
    state
) {
    const svg =
        createSvgElement(
            "svg",
            {
                viewBox:
                    "0 0 24 24",

                "aria-hidden":
                    "true"
            }
        );


    if (
        state ===
        "available"
    ) {
        svg.appendChild(
            createSvgElement(
                "circle",
                {
                    cx:
                        12,

                    cy:
                        12,

                    r:
                        8.5
                }
            )
        );


        svg.appendChild(
            createSvgElement(
                "path",
                {
                    d:
                        "M8.2 12.2L10.7 14.7L15.9 9.4"
                }
            )
        );


        return svg;
    }


    if (
        state ===
        "extra"
    ) {
        svg.appendChild(
            createSvgElement(
                "rect",
                {
                    x:
                        3.5,

                    y:
                        6,

                    width:
                        17,

                    height:
                        12,

                    rx:
                        2.8
                }
            )
        );


        svg.appendChild(
            createSvgElement(
                "path",
                {
                    d:
                        "M3.8 9.5H20.2"
                }
            )
        );


        svg.appendChild(
            createSvgElement(
                "path",
                {
                    d:
                        "M15.5 14.2H17.7"
                }
            )
        );


        return svg;
    }


    if (
        state ===
        "unavailable"
    ) {
        svg.appendChild(
            createSvgElement(
                "circle",
                {
                    cx:
                        12,

                    cy:
                        12,

                    r:
                        8.5
                }
            )
        );


        svg.appendChild(
            createSvgElement(
                "path",
                {
                    d:
                        "M8.5 12H15.5"
                }
            )
        );


        return svg;
    }


    svg.appendChild(
        createSvgElement(
            "circle",
            {
                cx:
                    12,

                cy:
                    12,

                r:
                    8.5
            }
        )
    );


    svg.appendChild(
        createSvgElement(
            "path",
            {
                d:
                    "M9.8 9.4C10.2 8.2 11.1 7.6 12.3 7.6C14 7.6 15 8.5 15 9.8C15 11.1 14.2 11.7 13.1 12.3C12.2 12.8 11.9 13.3 11.9 14.1"
            }
        )
    );


    svg.appendChild(
        createSvgElement(
            "circle",
            {
                cx:
                    11.9,

                cy:
                    16.7,

                r:
                    .75,

                fill:
                    "currentColor",

                stroke:
                    "none"
            }
        )
    );


    return svg;
}


/*
 * ============================================================
 * AVAILABILITY INDICATORS
 * ============================================================
 */

function ensureAvailabilityIndicators() {
    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                if (
                    button.querySelector(
                        ".provider-availability"
                    )
                ) {
                    return;
                }


                const indicator =
                    document.createElement(
                        "span"
                    );


                indicator.className =
                    "provider-availability";


                indicator.setAttribute(
                    "aria-hidden",
                    "true"
                );


                button.appendChild(
                    indicator
                );
            }
        );
}


function setAvailabilityIndicator(
    indicator,
    state
) {
    indicator.replaceChildren();


    indicator.className =
        `provider-availability visible ${state}`;


    indicator.appendChild(
        (0, ssDashboardPorts.presentation.createAvailabilityIcon)(
            state
        )
    );
}


function clearAvailabilityIndicators() {
    ensureAvailabilityIndicators();


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                const indicator =
                    button.querySelector(
                        ".provider-availability"
                    );


                indicator.replaceChildren();


                indicator.className =
                    "provider-availability";


                button.title =
                    (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(button.dataset.provider) ||
                    "";
            }
        );
}


function renderAvailabilityIndicators() {
    ensureAvailabilityIndicators();


    if (
        !selectedMedia
    ) {
        clearAvailabilityIndicators();

        return;
    }


    const dashboard =
        selectedAvailability
            ?.dashboard;


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                const provider =
                    button.dataset.provider;


                const indicator =
                    button.querySelector(
                        ".provider-availability"
                    );


                // No media-catalog availability exists for basic custom URLs.
                if (!ssDashboardPorts.shared.isStreamShellBuiltinProvider(provider)) {
                    indicator.replaceChildren();
                    indicator.className = "provider-availability";
                    button.title = `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} · Basic website`;
                    return;
                }

                const status =
                    dashboard?.[
                        provider
                    ];


                if (
                    !status
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "unknown"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · Availability unknown`;


                    return;
                }


                if (
                    status.state ===
                    "available"
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "available"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} available`;


                    return;
                }


                if (
                    status.state ===
                    "extra"
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "extra"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} requires purchase, rental or add-on`;


                    return;
                }


                setAvailabilityIndicator(
                    indicator,
                    "unavailable"
                );


                button.title =
                    `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} not listed`;
            }
        );
}


/*
 * ============================================================
 * PROVIDER SEARCH
 * ============================================================
 */

function buildProviderSearchUrl(
    provider,
    media
) {
    const title =
        encodeURIComponent(
            String(
                media?.title ||
                ""
            ).trim()
        );


    if (
        !title
    ) {
        return null;
    }


    switch (
        provider
    ) {
        case "youtube":

            return `https://www.youtube.com/results?search_query=${title}`;


        case "netflix":

            return `https://www.netflix.com/search?q=${title}`;


        case "prime":

            return `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${title}`;


        case "disney":

            return "https://www.disneyplus.com/search";


        case "crunchyroll":

            return `https://www.crunchyroll.com/search?q=${title}`;


        default:

            return null;
    }
}


async function navigateProviderToSelectedMedia(
    provider
) {
    if (
        !selectedMedia
    ) {
        return false;
    }


    const url =
        buildProviderSearchUrl(
            provider,
            selectedMedia
        );


    if (
        !url
    ) {
        return false;
    }


    const stored =
        await chrome.storage.local.get(
            "providerWindows"
        );


    const windowId =
        stored
            .providerWindows?.[
                provider
            ];


    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return false;
    }


    const tabs =
        await chrome.tabs.query({
            windowId
        });


    const tab =
        tabs.find(
            item =>
                Number.isInteger(
                    item.id
                )
        );


    if (
        !tab?.id
    ) {
        return false;
    }


    await chrome.tabs.update(
        tab.id,
        {
            url
        }
    );


    return true;
}


/*
 * ============================================================
 * OPEN PROVIDER + ADD TO RECENT
 * ============================================================
 */

async function openProvider(
    provider
) {
    try {
        const response =
            await chrome.runtime.sendMessage({
                type:
                    "dashboard-switch-provider",

                provider
            });


        if (provider === "mangayomi" && response?.ok === false) {
            window.alert(response.error || "Mangayomi is unavailable. Install its optional native helper and check the executable path in General → Providers.");
            return;
        }
        if (
            !response?.ok ||
            !selectedMedia ||
            !ssDashboardPorts.shared.isStreamShellBuiltinProvider(provider)
        ) {
            return;
        }


        const opened =
            await navigateProviderToSelectedMedia(
                provider
            );


        if (
            opened
        ) {
            await window
                .StreamShellHistory
                .add(
                    selectedMedia,
                    provider
                );
        }

    } catch (error) {

        console.error(
            "Provider open failed:",
            error
        );
    }
}


/*
 * ============================================================
 * SELECTED MEDIA
 * ============================================================
 */

const SELECTED_MEDIA_KEY =
    "streamShellSelectedMedia";


const SELECTED_AVAILABILITY_KEY =
    "streamShellSelectedAvailability";


let selectedMedia =
    null;


let selectedAvailability =
    null;


async function loadSelectedMedia() {
    const stored =
        await chrome.storage.local.get([
            SELECTED_MEDIA_KEY,
            SELECTED_AVAILABILITY_KEY
        ]);


    selectedMedia =
        stored[
            SELECTED_MEDIA_KEY
        ] ||
        null;


    selectedAvailability =
        stored[
            SELECTED_AVAILABILITY_KEY
        ] ||
        null;


    renderAvailabilityIndicators();
}


ensureAvailabilityIndicators();


loadSelectedMedia()
    .catch(
        () => {}
    );


chrome.storage.onChanged.addListener(
    (
        changes,
        areaName
    ) => {
        if (
            areaName !==
            "local"
        ) {
            return;
        }


        let changed =
            false;


        if (
            changes[
                SELECTED_MEDIA_KEY
            ]
        ) {
            selectedMedia =
                changes[
                    SELECTED_MEDIA_KEY
                ].newValue ||
                null;


            changed =
                true;
        }


        if (
            changes[
                SELECTED_AVAILABILITY_KEY
            ]
        ) {
            selectedAvailability =
                changes[
                    SELECTED_AVAILABILITY_KEY
                ].newValue ||
                null;


            changed =
                true;
        }


        if (
            changed
        ) {
            renderAvailabilityIndicators();
        }
    }
);


/*
 * ============================================================
 * PROVIDER SETTINGS CENTER
 * ============================================================
 */

const DISPLAY_SETTING_TARGETS = ["32:9", "16:9", "16:10"];
const DISPLAY_SCOPED_SETTING_KEYS = new Set([
    "streamShellWindowedPlayer_youtube",
    "streamShellWindowedPlayer_crunchyroll",
    "streamShellYoutubeExtrasEnabled",
    "streamShellDoubleClickWindowed_youtube",
    "streamShellDoubleClickWindowed_crunchyroll"
]);

function displayScopedSettingStorageKey(baseKey, target) {
    const normalizedTarget = DISPLAY_SETTING_TARGETS.includes(target)
        ? target
        : "32:9";

    return `${baseKey}__${normalizedTarget.replace(":", "_")}`;
}

function baseSettingKeyForStorageKey(storageKey) {
    const match = String(storageKey || "").match(/__(32_9|16_9|16_10)$/);
    if (!match) {
        return storageKey;
    }

    const baseKey = storageKey.slice(0, -match[0].length);
    return DISPLAY_SCOPED_SETTING_KEYS.has(baseKey)
        ? baseKey
        : storageKey;
}

const SETTINGS_DEFAULTS = {
    streamShellSubscriptionConfig: {},
    streamShellDisplayMode: "auto",
    streamShellSevenSeasAcknowledged: false,
    streamShellProviderRegistry: (0, ssDashboardPorts.shared.defaultStreamShellProviderRegistry)(),

    streamShellTwitchKeepActive: true,
    streamShellTwitchAutoClaimPoints: true,
    streamShellTwitchAutoClaimDrops: true,
    streamShellTwitchPreventRaids: true,
    streamShellTwitchMarblesAutoJoin: true,
    streamShellTwitchMarblesMinDelaySeconds: 1,
    streamShellTwitchMarblesMaxDelaySeconds: 4,
    streamShellTwitchMarblesMinViewerPercent: 5,
    streamShellTwitchMarblesMaxViewerPercent: 10,
    streamShellTwitchAutoMute: true,
    streamShellVolumeBoost_twitch: 100,
    streamShellAudioProfile_twitch: "normal",

    streamShellYoutubeThemeEnabled: true,
    streamShellNetflixThemeEnabled: true,
    streamShellWindowedPlayer_youtube: false,
    streamShellWindowedPlayer_crunchyroll: false,

    streamShellProviderSafeMode_youtube: false,
    streamShellProviderSafeMode_netflix: false,
    streamShellProviderSafeMode_prime: false,
    streamShellProviderSafeMode_disney: false,
    streamShellProviderSafeMode_crunchyroll: false,
    streamShellYoutubeExtrasEnabled: true,
    streamShellPrimeUiFixEnabled: true,
    streamShellPrimeHideXray: true,
    streamShellPrimeHideOverlay: true,
    streamShellPrimeAutoSkipIntro: false,
    streamShellPrimeAutoSkipRecap: false,
    streamShellPrimeAutoSkipPromos: true,
    streamShellPrimeSubtitleScale: "0.5",
    streamShellPrimeSubtitleColor: "#ffffff",
    streamShellPrimeSubtitleFont: "default",

    streamShellNetflixAutoSkipIntro: false,
    streamShellNetflixAutoSkipRecap: false,
    streamShellNetflixAutoNextEpisode: false,
    streamShellNetflixContinueWatching: true,

    streamShellCrunchyrollAutoSkipIntro: false,
    streamShellCrunchyrollAutoSkipRecap: false,
    streamShellCrunchyrollAutoSkipCredits: false,

    streamShellYoutubeKeepPlaying: true,
    streamShellYoutubeLoopEnabled: false,
    streamShellYoutubeLoopVideos: false,
    streamShellYoutubeLoopShorts: true,

    streamShellPlaybackSpeed_youtube: "1",
    streamShellPlaybackSpeed_netflix: "1",
    streamShellPlaybackSpeed_prime: "1",
    streamShellPlaybackSpeed_disney: "1",
    streamShellPlaybackSpeed_crunchyroll: "1",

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
    streamShellVisualBoss: false,


    streamShellDoubleClickWindowed_youtube: false,
    streamShellDoubleClickWindowed_crunchyroll: false,

    streamShellSubtitleOverride_youtube: false,
    streamShellSubtitleOverride_netflix: false,
    streamShellSubtitleOverride_disney: false,
    streamShellSubtitleScale_youtube: "1",
    streamShellSubtitleScale_netflix: "1",
    streamShellSubtitleScale_disney: "1",
    streamShellSubtitleColor_youtube: "#ffffff",
    streamShellSubtitleColor_netflix: "#ffffff",
    streamShellSubtitleColor_disney: "#ffffff",
    streamShellSubtitleFont_youtube: "default",
    streamShellSubtitleFont_netflix: "default",
    streamShellSubtitleFont_disney: "default",

    streamShellVolumeBoost_youtube: 100,
    streamShellVolumeBoost_netflix: 100,
    streamShellVolumeBoost_prime: 100,
    streamShellVolumeBoost_disney: 100,
    streamShellVolumeBoost_crunchyroll: 100,

    streamShellAudioProfile_youtube: "normal",
    streamShellAudioProfile_netflix: "normal",
    streamShellAudioProfile_prime: "normal",
    streamShellAudioProfile_disney: "normal",
    streamShellAudioProfile_crunchyroll: "normal",

    streamShellSleepTimerAction: "pause",
    streamShellContinueWatchingCompletePercent: 95,

    streamShellCrunchyrollBlurEpisodeThumbnails: false,

    streamShellYoutubeQualityEnabled: true,
    streamShellYoutubeQuality: "hd1080",

    streamShellYoutubeUploadDateEnabled: true,
    streamShellYoutubeUploadDateFormat: "friendly",
    streamShellYoutubeUploadDateRelativeEnabled: true,
    streamShellYoutubeUploadDateRelativeDays: 1,

    streamShellYoutubeAutoLikeEnabled: true,
    streamShellYoutubeAutoLikeTrigger: "percent",
    streamShellYoutubeAutoLikePercent: 69,
    streamShellYoutubeAutoLikeSeconds: 30,
    streamShellYoutubeAutoLikeSubscribedOnly: false,
    streamShellYoutubeAutoLikeWaitForAds: false,
    streamShellYoutubeAutoLikeShorts: true,

    streamShellYoutubeCleanupHideHomeFeed: false,
    streamShellYoutubeCleanupHideHomePromotions: true,
    streamShellYoutubeCleanupHidePlayables: true,
    streamShellYoutubeCleanupHideVideoSidebar: false,
    streamShellYoutubeCleanupHideRecommended: false,
    streamShellYoutubeCleanupHideLiveChat: false,
    streamShellYoutubeCleanupHidePlaylist: false,
    streamShellYoutubeCleanupHideFundraiser: false,
    streamShellYoutubeCleanupHideTranscriptChapters: false,
    streamShellYoutubeCleanupHideEndScreenFeed: false,
    streamShellYoutubeCleanupHideEndScreenCards: false,
    streamShellYoutubeCleanupHideComments: false,
    streamShellYoutubeCleanupHideProfilePhotos: false,
    streamShellYoutubeCleanupHideMixes: false,
    streamShellYoutubeCleanupHideMerch: true,
    streamShellYoutubeCleanupHideVideoInfo: false,
    streamShellYoutubeCleanupHideTopHeader: false,
    streamShellYoutubeCleanupHideNotifications: false,
    streamShellYoutubeCleanupHideInaptSearchResults: true,
    streamShellYoutubeCleanupHideExploreTrending: false,
    streamShellYoutubeCleanupHideMoreFromYouTube: true,
    streamShellYoutubeCleanupHideShortsTab: false,
    streamShellYoutubeCleanupHideSubscriptions: false,
    streamShellYoutubeCleanupDisableAutoplay: false,
    streamShellYoutubeCleanupDisableAnnotations: false
};

const SETTINGS_STORAGE_KEYS = [
    ...Object.keys(SETTINGS_DEFAULTS),
    ...Array.from(DISPLAY_SCOPED_SETTING_KEYS).flatMap(
        baseKey => DISPLAY_SETTING_TARGETS.map(
            target => displayScopedSettingStorageKey(baseKey, target)
        )
    )
];
const SETTINGS_STORAGE_KEY_SET = new Set(SETTINGS_STORAGE_KEYS);

const SETTINGS_SECTIONS = {
    general: [
        ["display", "Display"],
        ["providers", "Providers"],
        ["subscriptions", "Subscriptions"],
        ["seven-seas", "Seven Seas"],
        ["anarchy", "Anarchy"],
        ["twitch", "Twitch"]
    ],
    youtube: [
        ["search", "Search"],
        ["blocklist", "Content filters"],
        ["appearance", "Appearance"],
        ["player", "Player"],
        ["playback", "Playback"],
        ["automation", "Automation"],
        ["subtitles", "Subtitles"],
        ["audio", "Audio"],
        ["quality", "Quality"],
        ["upload-date", "Upload date"],
        ["auto-like", "Auto Like"],
        ["cleanup", "Cleanup"],
        ["safe-mode", "Safe mode"]
    ],
    netflix: [
        ["search", "Search"],
        ["appearance", "Appearance"],
        ["playback", "Playback"],
        ["automation", "Automation"],
        ["subtitles", "Subtitles"],
        ["audio", "Audio"],
        ["safe-mode", "Safe mode"]
    ],
    prime: [
        ["search", "Search"],
        ["player", "Player"],
        ["playback", "Playback"],
        ["automation", "Automation"],
        ["subtitles", "Subtitles"],
        ["audio", "Audio"],
        ["safe-mode", "Safe mode"]
    ],
    disney: [
        ["search", "Search"],
        ["playback", "Playback"],
        ["automation", "Automation"],
        ["subtitles", "Subtitles"],
        ["audio", "Audio"],
        ["safe-mode", "Safe mode"]
    ],
    crunchyroll: [
        ["search", "Search"],
        ["appearance", "Appearance"],
        ["player", "Player"],
        ["playback", "Playback"],
        ["automation", "Automation"],
        ["audio", "Audio"],
        ["safe-mode", "Safe mode"]
    ]
};

const SETTINGS_SEARCH_ITEMS = {
    youtube: [
        ["appearance", "Stream Shell background", "background wallpaper transparent shell appearance theme"],
        ["player", "Windowed fullscreen", "windowed fullscreen player layout"],
        ["player", "Fullscreen quick actions", "like dislike share more buttons controls extras"],
        ["playback", "Default playback speed", "speed rate playback"],
        ["playback", "Double-click windowed fullscreen", "double click fullscreen gesture"],
        ["playback", "Override loop behavior", "loop looping replay repeat"],
        ["playback", "Regular videos", "loop regular videos"],
        ["playback", "Shorts", "loop shorts vertical videos"],
        ["automation", "Keep Playing", "continue watching inactivity confirmation automation"],
        ["automation", "Sleep timer", "sleep stop pause 30 60 90 end of video"],
        ["subtitles", "Custom subtitle style", "subtitles captions style override"],
        ["subtitles", "Subtitle scale", "subtitles captions size scale"],
        ["subtitles", "Text color", "subtitles captions color"],
        ["subtitles", "Font family", "subtitles captions font"],
        ["audio", "Processing mode", "audio normal dialogue night speech compressor"],
        ["audio", "Provider volume", "volume booster gain amplification audio"],
        ["quality", "Set video quality automatically", "quality resolution 1080p 4k 8k hd"],
        ["quality", "Preferred quality", "quality resolution 1080p 4k 8k hd"],
        ["upload-date", "Show exact upload date", "upload published date timestamp time"],
        ["upload-date", "Date style", "upload date 12 hour clock format"],
        ["upload-date", "Keep relative wording", "upload date hours ago relative"],
        ["auto-like", "Auto Like videos", "automatic like autolike"],
        ["auto-like", "Threshold type", "auto like percent seconds threshold"],
        ["auto-like", "Apply to Shorts", "auto like shorts"],
        ["auto-like", "Subscribed channels only", "auto like subscriptions channels"],
        ["auto-like", "Wait for ads to finish", "auto like ads"],
        ["cleanup", "Hide Home Feed", "cleanup home feed"],
        ["cleanup", "Hide Home Promotions", "cleanup home featured promo promotion banner statement youtube featured"],
        ["cleanup", "Hide Playables", "cleanup playables games instant games youtube playables"],
        ["cleanup", "Hide Video Sidebar", "cleanup sidebar recommendations"],
        ["cleanup", "Hide Recommended", "cleanup recommendations"],
        ["cleanup", "Hide Live Chat", "cleanup live chat"],
        ["cleanup", "Hide Playlist", "cleanup playlist"],
        ["cleanup", "Hide Transcript / Chapters", "cleanup transcript chapters"],
        ["cleanup", "Hide End Screen Feed", "cleanup endscreen feed"],
        ["cleanup", "Hide End Screen Cards", "cleanup endscreen cards"],
        ["cleanup", "Hide Comments", "cleanup comments"],
        ["cleanup", "Hide Mixes", "cleanup mixes radio"],
        ["cleanup", "Hide Merch, Tickets, Offers", "cleanup merch tickets offers"],
        ["cleanup", "Hide Video Info", "cleanup video info metadata"],
        ["cleanup", "Hide Top Header", "cleanup header masthead"],
        ["cleanup", "Hide Notifications", "cleanup notifications"],
        ["cleanup", "Hide Inapt Search Results", "cleanup search results shelves"],
        ["cleanup", "Hide Explore / Trending", "cleanup explore trending"],
        ["cleanup", "Hide More from YouTube", "cleanup more from youtube guide"],
        ["cleanup", "Hide Shorts Tab", "cleanup shorts navigation"],
        ["cleanup", "Hide Subscriptions", "cleanup subscriptions navigation"],
        ["cleanup", "Disable Autoplay", "cleanup autoplay"],
        ["cleanup", "Disable Annotations", "cleanup annotations cards"],
        ["safe-mode", "Provider Safe Mode", "safe mode isolation diagnostics dom ui debug provider"]
    ],
    netflix: [
        ["appearance", "Stream Shell background", "background wallpaper transparent shell appearance theme"],
        ["playback", "Default playback speed", "speed rate playback"],
        ["automation", "Skip intros", "automation skip intro"],
        ["automation", "Skip recaps", "automation skip recap"],
        ["automation", "Start next episode", "automation next episode binge credits"],
        ["automation", "Dismiss still-watching prompt", "automation continue watching inactivity"],
        ["automation", "Sleep timer", "sleep stop pause 30 60 90 end of video"],
        ["subtitles", "Custom subtitle style", "subtitles captions style override"],
        ["subtitles", "Subtitle scale", "subtitles captions size scale"],
        ["subtitles", "Text color", "subtitles captions color"],
        ["subtitles", "Font family", "subtitles captions font"],
        ["audio", "Processing mode", "audio normal dialogue night speech compressor"],
        ["audio", "Provider volume", "volume booster gain amplification audio"],
        ["safe-mode", "Provider Safe Mode", "safe mode isolation diagnostics dom ui debug provider"]
    ],
    prime: [
        ["player", "Ultrawide player UI fix", "player ultrawide ui controls layout"],
        ["player", "Hide X-Ray", "player xray trivia cast"],
        ["player", "Hide dark overlay", "player dim overlay"],
        ["playback", "Default playback speed", "speed rate playback"],
        ["automation", "Skip intros", "automation skip intro"],
        ["automation", "Skip recaps", "automation skip recap"],
        ["automation", "Skip promos", "automation skip promos trailer preroll"],
        ["automation", "Sleep timer", "sleep stop pause 30 60 90 end of video"],
        ["subtitles", "Subtitle scale", "subtitles captions size scale"],
        ["subtitles", "Text color", "subtitles captions color"],
        ["subtitles", "Font family", "subtitles captions font"],
        ["audio", "Processing mode", "audio normal dialogue night speech compressor"],
        ["audio", "Provider volume", "volume booster gain amplification audio"],
        ["safe-mode", "Provider Safe Mode", "safe mode isolation diagnostics dom ui debug provider"]
    ],
    disney: [
        ["playback", "Default playback speed", "speed rate playback"],
        ["automation", "Sleep timer", "sleep stop pause 30 60 90 end of video"],
        ["subtitles", "Custom subtitle style", "subtitles captions style override"],
        ["subtitles", "Subtitle scale", "subtitles captions size scale"],
        ["subtitles", "Text color", "subtitles captions color"],
        ["subtitles", "Font family", "subtitles captions font"],
        ["audio", "Processing mode", "audio normal dialogue night speech compressor"],
        ["audio", "Provider volume", "volume booster gain amplification audio"],
        ["safe-mode", "Provider Safe Mode", "safe mode isolation diagnostics dom ui debug provider"]
    ],
    crunchyroll: [
        ["appearance", "Blur episode thumbnails", "spoiler protection blur thumbnails artwork"],
        ["player", "Windowed fullscreen", "windowed fullscreen player layout"],
        ["playback", "Default playback speed", "speed rate playback"],
        ["playback", "Double-click windowed fullscreen", "double click fullscreen gesture"],
        ["automation", "Skip intros", "automation skip intro"],
        ["automation", "Skip recaps", "automation skip recap"],
        ["automation", "Skip credits", "automation skip credits outro"],
        ["automation", "Sleep timer", "sleep stop pause 30 60 90 end of video"],
        ["audio", "Processing mode", "audio normal dialogue night speech compressor"],
        ["audio", "Provider volume", "volume booster gain amplification audio"],
        ["safe-mode", "Provider Safe Mode", "safe mode isolation diagnostics dom ui debug provider"]
    ]
};


function defaultSettingsSection(provider) {
    const sections = SETTINGS_SECTIONS[provider] || [];

    return sections.find(([id]) => id !== "search")?.[0] ||
        sections[0]?.[0] ||
        "search";
}

const settingsCenter = document.getElementById("settings-center");
const settingsProviderTabs = document.getElementById("settings-provider-tabs");
const settingsSidebar = document.getElementById("settings-sidebar");
const settingsContent = document.getElementById("settings-content");
const settingsImportFile = document.getElementById("settings-import-file");
const settingsIoStatus = document.getElementById("settings-io-status");

let settingsProvider = "youtube";
let settingsSection = "appearance";
let settingsDisplayTarget = "32:9";
let settingsValues = {
    ...SETTINGS_DEFAULTS
};
let settingsLoaded = false;
let settingsCloseTimer = null;
let sleepTimerState = null;
let settingsIoStatusTimer = null;
let settingsSearchQuery = "";

const ANARCHY_NEON_COLORS = [
    "#ff1744", "#ff2d55", "#ff006e", "#ff1493",
    "#ff00aa", "#ff00d4", "#ff00ff", "#d500f9",
    "#b000ff", "#7c00ff", "#651fff", "#304ffe",
    "#0066ff", "#0091ff", "#00b8ff", "#00e5ff",
    "#00ffff", "#00ffd5", "#00ff9d", "#00ff66",
    "#00ff00", "#64ff00", "#a8ff00", "#d4ff00",
    "#ffff00", "#ffd600", "#ffb300", "#ff8c00",
    "#ff6d00", "#ff3d00", "#ff5252", "#ff4081"
];

let anarchySettingsColorTimer = null;
const anarchySettingsColorBags = { playback: [], subtitles: [], dvd: [] };

function refillAnarchyColorBag(kind) {
    const bag = [...ANARCHY_NEON_COLORS];
    for (let i = bag.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    anarchySettingsColorBags[kind] = bag;
}

function nextAnarchyColor(kind) {
    if (!anarchySettingsColorBags[kind]?.length) {
        refillAnarchyColorBag(kind);
    }
    return anarchySettingsColorBags[kind].pop();
}

function hexToRgbTriplet(hex) {
    const numeric = Number.parseInt(String(hex || "").replace(/^#/, ""), 16);
    if (!Number.isFinite(numeric)) return "255, 0, 255";
    return `${(numeric >> 16) & 255}, ${(numeric >> 8) & 255}, ${numeric & 255}`;
}

function paintAnarchySettings() {
    if (!settingsCenter || settingsSection !== "anarchy") return;
    settingsCenter.querySelectorAll('.settings-switch:has(input[data-setting-key^="streamShellVisual"])').forEach((control, index) => {
        control.style.setProperty("--anarchy-dvd-rgb", hexToRgbTriplet(nextAnarchyColor("visual-" + index)));
    });
    settingsCenter.querySelectorAll('input[type="range"]').forEach(control => {
        control.style.setProperty("--settings-accent-rgb", hexToRgbTriplet(nextAnarchyColor("intensity")));
    });
    settingsCenter.style.setProperty(
        "--anarchy-playback-rgb",
        hexToRgbTriplet(nextAnarchyColor("playback"))
    );
    settingsCenter.style.setProperty(
        "--anarchy-subtitle-rgb",
        hexToRgbTriplet(nextAnarchyColor("subtitles"))
    );
    settingsCenter.style.setProperty(
        "--anarchy-dvd-rgb",
        hexToRgbTriplet(nextAnarchyColor("dvd"))
    );
}

function startAnarchySettingsColors() {
    if (anarchySettingsColorTimer) return;
    if (document.visibilityState === "hidden" || !settingsCenter || settingsCenter.hidden) return;
    paintAnarchySettings();
    anarchySettingsColorTimer = setInterval(paintAnarchySettings, 200);
}

function stopAnarchySettingsColors() {
    if (!anarchySettingsColorTimer) return;
    clearInterval(anarchySettingsColorTimer);
    anarchySettingsColorTimer = null;
}

function syncAnarchySettingsVisuals() {
    const active = settingsSection === "anarchy";
    settingsContent?.classList.toggle("settings-content-anarchy", active);
    if (active && document.visibilityState !== "hidden" && settingsCenter && !settingsCenter.hidden) {
        startAnarchySettingsColors();
    } else {
        stopAnarchySettingsColors();
    }
}

// Stop animated decoration the moment Dashboard goes into the background.
// No new timer is needed: reopening/revealing Settings reactivates it.
document.addEventListener("visibilitychange", syncAnarchySettingsVisuals);

/* Settings storage contracts. Dashboard-only: do not use for shell/window state.
 * Keep codec/persistence separate from DOM renderers and provider-registry writes.
 */
function streamShellHydrateSettings(stored) {
    const input = stored && typeof stored === "object" && !Array.isArray(stored)
        ? stored : {};
    const values = { ...SETTINGS_DEFAULTS };
    for (const key of SETTINGS_STORAGE_KEYS) {
        if (Object.prototype.hasOwnProperty.call(input, key) && input[key] !== undefined) {
            values[key] = input[key];
        }
    }
    return values;
}

function streamShellExportSettings(stored) {
    const values = streamShellHydrateSettings(stored);
    const exported = {};
    for (const key of SETTINGS_STORAGE_KEYS) {
        const baseKey = baseSettingKeyForStorageKey(key);
        // Legacy installations had no display-scoped keys. Preserve that
        // fallback when exporting a portable settings file.
        exported[key] = values[key] === undefined ? values[baseKey] : values[key];
    }
    return exported;
}

// Known Dashboard input contracts. These mirror the actual controls, NOT the
// provider/runtime storage schema. No additional reads or watchers are added.
const STREAM_SHELL_SETTING_BOUNDS = Object.freeze({
    streamShellTwitchMarblesMinDelaySeconds: [0, 120, 1],
    streamShellTwitchMarblesMaxDelaySeconds: [0, 120, 1],
    streamShellTwitchMarblesMinViewerPercent: [1, 100, 1],
    streamShellTwitchMarblesMaxViewerPercent: [1, 100, 1],
    streamShellContinueWatchingCompletePercent: [1, 100, 1],
    streamShellYoutubeUploadDateRelativeDays: [0, 30, 1],
    streamShellYoutubeAutoLikePercent: [1, 100, 1],
    streamShellYoutubeAutoLikeSeconds: [1, 7200, 1]
});
const STREAM_SHELL_SETTING_CHOICES = Object.freeze({
    streamShellDisplayMode: ["auto", "wide", "compact"],
    streamShellSleepTimerAction: ["pause", "dashboard"],
    streamShellYoutubeAutoLikeTrigger: ["percent", "seconds"],
    streamShellYoutubeQuality: ["auto", "highest", "highres", "hd2160", "hd1440", "hd1080", "hd720", "large", "medium", "small", "tiny"],
    streamShellYoutubeUploadDateFormat: ["friendly", "numeric", "iso"],
    streamShellPrimeSubtitleScale: ["0.5", "0.8", "1", "1.25", "1.5", "2"]
});
const STREAM_SHELL_PLAYBACK_SPEED_CHOICES = ["0.5", "0.75", "1", "1.25", "1.5", "1.75", "2"];
const STREAM_SHELL_SUBTITLE_SCALE_CHOICES = ["0.5", "0.8", "1", "1.25", "1.5", "2"];
const STREAM_SHELL_SUBTITLE_COLOR_CHOICES = ["#ffffff", "#e8e8e8", "#fff0b3", "#c7e6ff", "#d2efd8"];
const STREAM_SHELL_SUBTITLE_FONT_CHOICES = ["default", "Arial", "Helvetica", "Georgia", "Times New Roman", "Courier New", "Verdana", "Roboto"];

function streamShellSettingValidationRule(key) {
    const base = baseSettingKeyForStorageKey(key);
    if (/^streamShellVolumeBoost_(twitch|youtube|netflix|prime|disney|crunchyroll)$/.test(base)) {
        return { bounds: [100, 600, 10] };
    }
    if (base === "streamShellVisualIntensity") return { bounds: [0, 100, 5] };
    if (base === "streamShellVisualFrequency") return { choices: ["occasional", "chaotic", "absolute"] };
    if (STREAM_SHELL_SETTING_BOUNDS[base]) return { bounds: STREAM_SHELL_SETTING_BOUNDS[base] };
    if (STREAM_SHELL_SETTING_CHOICES[base]) return { choices: STREAM_SHELL_SETTING_CHOICES[base] };
    if (/^streamShellPlaybackSpeed_(youtube|netflix|prime|disney|crunchyroll)$/.test(base)) {
        return { choices: STREAM_SHELL_PLAYBACK_SPEED_CHOICES };
    }
    if (/^streamShellAudioProfile_(twitch|youtube|netflix|prime|disney|crunchyroll)$/.test(base)) {
        return { choices: ["normal", "dialogue", "night"] };
    }
    if (/^streamShellSubtitleScale_(youtube|netflix|disney)$/.test(base)) {
        return { choices: STREAM_SHELL_SUBTITLE_SCALE_CHOICES };
    }
    if (/^streamShell(PrimeSubtitleColor|SubtitleColor_(youtube|netflix|disney))$/.test(base)) {
        return { choices: STREAM_SHELL_SUBTITLE_COLOR_CHOICES };
    }
    if (/^streamShell(PrimeSubtitleFont|SubtitleFont_(youtube|netflix|disney))$/.test(base)) {
        return { choices: STREAM_SHELL_SUBTITLE_FONT_CHOICES };
    }
    return null;
}

function streamShellNormalizeSettingValue(key, value) {

    if (!SETTINGS_STORAGE_KEY_SET.has(key)) {
        throw new Error(`Unknown Stream Shell setting: ${key}`);
    }
    if (key === ssDashboardPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY) {
        if (!value || typeof value !== "object" || Array.isArray(value))
            throw new Error("Invalid subscription configuration");
        const result = {};
        for (const [id,raw] of Object.entries(value).slice(0,200)) {
            if (!/^(youtube|netflix|prime|disney|crunchyroll|discord|mangayomi|custom-[a-z0-9]{8,40})$/.test(id) ||
                !raw || typeof raw !== "object" || Array.isArray(raw)) continue;
            const entry = (0, ssDashboardPorts.shared.streamShellSubscriptionEntries)({providers:[
                {id, name:id, kind:id.startsWith("custom-")?"custom":"builtin"}
            ]}, {[id]:raw}).find(p=>p.id===id);
            if (!entry) continue;
            result[id] = {};
            for (const field of ["visible","mode","url","plan","status","date","dateKind"])
                result[id][field] = entry[field];
        }
        return result;
    }
    if (key === ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY) {
        return (0, ssDashboardPorts.shared.normalizeStreamShellProviderRegistry)(value);
    }
    const base = baseSettingKeyForStorageKey(key);
    const fallback = SETTINGS_DEFAULTS[base];
    const rule = streamShellSettingValidationRule(key);
    if (typeof fallback === "boolean") {
        if (typeof value !== "boolean") throw new Error(`Invalid boolean setting: ${key}`);
        return value;
    }
    if (typeof fallback === "number") {
        // Do not turn null, empty strings, booleans or non-finite values into defaults.
        if ((typeof value !== "number" && typeof value !== "string") ||
            (typeof value === "string" && !value.trim())) {
            throw new Error(`Invalid numeric setting: ${key}`);
        }
        const number = Number(value);
        if (!Number.isFinite(number)) throw new Error(`Invalid numeric setting: ${key}`);
        if (!rule?.bounds) return number;
        const [min, max, step] = rule.bounds;
        const clamped = Math.max(min, Math.min(max, number));
        const snapped = min + Math.round((clamped - min) / step) * step;
        return Math.max(min, Math.min(max, snapped));
    }
    if (typeof value !== "string") throw new Error(`Invalid text setting: ${key}`);
    if (rule?.choices && !rule.choices.includes(value)) {
        throw new Error(`Invalid option for ${key}: ${value}`);
    }
    return value;
}

function streamShellNormalizeImportedSetting(key, value) {
    return streamShellNormalizeSettingValue(key, value);
}

function streamShellPrepareSettingsImport(source) {
    if (!source || typeof source !== "object" || Array.isArray(source)) {
        throw new Error("Invalid Stream Shell settings file.");
    }
    const next = {};
    const explicitScopedBases = new Set();
    for (const key of SETTINGS_STORAGE_KEYS) {
        if (!Object.prototype.hasOwnProperty.call(source, key)) continue;
        next[key] = streamShellNormalizeImportedSetting(key, source[key]);
        const base = baseSettingKeyForStorageKey(key);
        if (base !== key) explicitScopedBases.add(base);
    }
    if (!Object.keys(next).length) {
        throw new Error("No recognized Stream Shell settings in file.");
    }
    // Only clear overrides for a legacy scoped BASE that the backup actually
    // supplies. A partial unrelated import must never erase display profiles.
    const legacyScopedKeys = [];
    for (const base of DISPLAY_SCOPED_SETTING_KEYS) {
        if (!Object.prototype.hasOwnProperty.call(next, base) || explicitScopedBases.has(base)) continue;
        for (const target of DISPLAY_SETTING_TARGETS) {
            legacyScopedKeys.push(displayScopedSettingStorageKey(base, target));
        }
    }
    return { next, legacyScopedKeys };
}

// Serialize only writes to the SAME settings key. Different settings remain
// independent; this introduces no extra polling, reads or browser IPC.
const streamShellSettingWriteQueues = new Map();
function streamShellWriteSetting(key, value) {
    const previous = streamShellSettingWriteQueues.get(key) || Promise.resolve();
    const pending = previous.catch(() => {}).then(
        () => chrome.storage.local.set({ [key]: value })
    );
    streamShellSettingWriteQueues.set(key, pending);
    pending.then(
        () => { if (streamShellSettingWriteQueues.get(key) === pending) streamShellSettingWriteQueues.delete(key); },
        () => { if (streamShellSettingWriteQueues.get(key) === pending) streamShellSettingWriteQueues.delete(key); }
    );
    return pending;
}

// Cache ports return detached JSON-compatible values. Persistence stays with
// the existing settings, provider registry and subscription write operations.
function cloneSettingsCacheValue(value) {
    return value == null || typeof value !== "object"
        ? value
        : JSON.parse(JSON.stringify(value));
}

function getCachedProviderRegistry() {
    return cloneSettingsCacheValue(settingsValues[ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]);
}

function cacheProviderRegistry(value) {
    settingsValues[ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY] = cloneSettingsCacheValue(value);
}

function isSevenSeasAcknowledged() {
    return settingsValues.streamShellSevenSeasAcknowledged === true;
}

function getCachedMangayomiExecutable() {
    return settingsValues.streamShellMangayomiExecutable || "";
}

function cacheMangayomiExecutable(value) {
    settingsValues.streamShellMangayomiExecutable = value || "";
}

function getCachedSubscriptionConfig() {
    return cloneSettingsCacheValue(settingsValues[ssDashboardPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY]);
}

function cacheSubscriptionConfig(value) {
    settingsValues[ssDashboardPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY] = cloneSettingsCacheValue(value);
}

function getCachedSubscriptionFinanceItem(id) {
    return cloneSettingsCacheValue(settingsValues.streamShellSubscriptionFinance?.items?.[id]);
}

function cacheSubscriptionFinance(value) {
    settingsValues.streamShellSubscriptionFinance = cloneSettingsCacheValue(value);
}
let settingsExplanationsVisible = false;
function settingsSectionIcon(id) {
    const paths = {
        search: 'M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15 15l6 6',
        display: 'M3 4h18v13H3zM8 21h8M12 17v4',
        providers: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
        subscriptions: 'M3 5h18v15H3zM3 10h18M7 15h4',
        playback: 'M8 4l12 8-12 8z',
        player: 'M3 4h18v16H3zM9 8l7 4-7 4z',
        audio: 'M3 9h4l5-5v16l-5-5H3zM16 8q5 4 0 8M19 5q8 7 0 14',
        subtitles: 'M3 5h18v14H3zM6 10h5M14 10h4M6 14h3M12 14h6',
        automation: 'M13 2L4 14h7l-1 8 10-13h-7z',
        anarchy: 'M13 2L4 14h7l-1 8 10-13h-7z',
        appearance: 'M12 3a9 9 0 1 0 9 9h-9z',
        quality: 'M12 3l9 5v8l-9 5-9-5V8zM8 12l3 3 5-6',
        'upload-date': 'M4 5h16v16H4zM8 2v6M16 2v6M4 10h16',
        'auto-like': 'M8 10l4-7h3v6h5l-2 12H8zM3 10h5v11H3z',
        cleanup: 'M4 7h16M9 3h6l2 4M6 7l1 14h10l1-14M10 11v6M14 11v6',
        'safe-mode': 'M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6',
        'seven-seas': 'M12 3v16M9 6h6M4 14q0 7 8 7t8-7M8 17l4 4 4-4',
        twitch: 'M4 3h17v13l-5 5h-5l-4 3v-3H4zM10 7v6M16 7v6'
    };
    return `<svg class="settings-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id] || paths.providers}"></path></svg>`;
}

function notifySettingsVisibility(open) {
    chrome.runtime.sendMessage({
        type: "dashboard-settings-visibility",
        open: open === true
    }).catch(() => {});
}

function settingStorageKey(key) {
    return DISPLAY_SCOPED_SETTING_KEYS.has(key)
        ? displayScopedSettingStorageKey(key, settingsDisplayTarget)
        : key;
}

function settingDefaultValue(key) {
    const baseKey = baseSettingKeyForStorageKey(key);
    return SETTINGS_DEFAULTS[baseKey];
}

function settingValue(key) {
    const storageKey = settingStorageKey(key);

    if (Object.prototype.hasOwnProperty.call(settingsValues, storageKey)) {
        return settingsValues[storageKey];
    }

    if (
        storageKey !== key &&
        Object.prototype.hasOwnProperty.call(settingsValues, key)
    ) {
        return settingsValues[key];
    }

    return SETTINGS_DEFAULTS[key];
}

function settingChecked(key) {
    return settingValue(key) === true
        ? "checked"
        : "";
}

function settingSwitch(key, title, description) {
    const anarchyKind = key === "streamShellPlaybackAnarchy"
        ? "playback"
        : key === "streamShellSubtitleAnarchy"
            ? "subtitles"
            : key === "streamShellDvdAnarchy" || key.startsWith("streamShellVisual")
                ? "dvd"
                : "";
    const anarchyClass = anarchyKind
        ? ` settings-switch-anarchy settings-switch-anarchy-${anarchyKind}`
        : "";

    return `
        <label class="setting-row setting-row-switch${anarchyKind ? " setting-row-anarchy" : ""}">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <span class="settings-switch${anarchyClass}">
                <input type="checkbox" data-setting-key="${settingStorageKey(key)}" ${settingChecked(key)}>
                <span aria-hidden="true"></span>
            </span>
        </label>
    `;
}

function settingDependentSwitch(key, title, description, enabled) {
    return `
        <label class="setting-row setting-row-switch setting-row-dependent${enabled ? "" : " is-disabled"}">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <span class="settings-switch">
                <input type="checkbox" data-setting-key="${key}" ${settingChecked(key)} ${enabled ? "" : "disabled"}>
                <span aria-hidden="true"></span>
            </span>
        </label>
    `;
}

function settingSelect(key, title, description, options) {
    const value = String(settingValue(key));
    const optionHtml = options.map(
        ([optionValue, label]) =>
            `<option value="${optionValue}" ${value === optionValue ? "selected" : ""}>${label}</option>`
    ).join("");

    return `
        <label class="setting-row setting-row-field">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <select class="settings-select" data-setting-key="${key}">${optionHtml}</select>
        </label>
    `;
}

function settingNumber(key, title, description, min, max, suffix = "") {
    const value = Number(settingValue(key));
    return `
        <label class="setting-row setting-row-field">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <span class="settings-number-wrap">
                <input
                    class="settings-number"
                    type="number"
                    min="${min}"
                    max="${max}"
                    step="1"
                    value="${Number.isFinite(value) ? value : min}"
                    data-setting-key="${key}"
                    data-setting-number="true"
                >
                ${suffix ? `<span>${suffix}</span>` : ""}
            </span>
        </label>
    `;
}

function settingRange(key, title, description, min, max, step = 10, suffix = "%") {
    const rawValue = Number(settingValue(key));
    const value = Number.isFinite(rawValue)
        ? Math.min(max, Math.max(min, rawValue))
        : min;

    return `
        <label class="setting-row setting-row-range">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <span class="settings-range-wrap">
                <input
                    class="settings-range"
                    type="range"
                    min="${min}"
                    max="${max}"
                    step="${step}"
                    value="${value}"
                    data-setting-key="${key}"
                    data-setting-number="true"
                >
                <output data-setting-output="${key}">${value}${suffix}</output>
            </span>
        </label>
    `;
}

function renderDisplaySettings() {
    return settingsPage(
        "Display",
        settingsSubgroup(
            "Layout profile",
            settingSegmented(
                "streamShellDisplayMode",
                "Display mode",
                "Auto priority: 32:9, then 16:9, then 16:10. Both 16:9 and 16:10 use the same Compact single-surface layout.",
                [
                    ["auto", "Auto"],
                    ["wide", "Wide"],
                    ["compact", "Compact"]
                ]
            ),
            "Known aspect targets: 32:9, 16:9 and 16:10. The override is global, not provider-specific."
        ),
        "Wide is anchored to the detected 32:9 display. Compact uses either 16:9 or 16:10 as one full-screen Shell Home/provider surface with the same titlebar and layout; profile changes use the next clean shell open/reopen boundary."
    );
}


function renderTwitchUtilitySettings() {
    return settingsPage(
        "Twitch",
        settingsSubgroup(
            "Window behavior",
            settingSwitch(
                "streamShellTwitchKeepActive",
                "Keep Twitch active while covered",
                "Leave the Twitch popup on its real right-pane coordinates underneath Dashboard or Discord instead of minimizing or parking it."
            ),
            "Designed for watch-time progress, Channel Points and Drops while another right-side surface is in front."
        ) +
        settingsSubgroup(
            "Automation",
            settingSwitch(
                "streamShellTwitchAutoClaimPoints",
                "Auto-claim Channel Points",
                "Claim the periodic Channel Points bonus when Twitch exposes its claim button."
            ) +
            settingSwitch(
                "streamShellTwitchAutoClaimDrops",
                "Auto-claim Twitch Drops",
                "Claim completed Twitch rewards whenever claim UI is exposed in the managed Twitch surface. No separate Inventory browser window is kept open."
            ) +
            settingSwitch(
                "streamShellTwitchPreventRaids",
                "Show anti-raid control",
                "Show the per-window anti-raid toggle in each Twitch Workspace HUD. This setting only controls HUD visibility; every Twitch slot keeps its own anti-raid state."
            ) +
            settingSwitch(
                "streamShellTwitchMarblesAutoJoin",
                "Marbles auto-join",
                "Watch for a burst of !play messages from distinct users within 30 seconds, then join after a random delay using the ranges below. Each Workspace slot keeps its 120-second cooldown."
            ),
            "All Twitch automation is local DOM automation; Stream Shell does not use Twitch OAuth or a Twitch API token."
        ) +
        settingsSubgroup(
            "Auto-join ranges",
            settingNumber("streamShellTwitchMarblesMinDelaySeconds", "Minimum jitter", "Shortest delay before sending !play.", 0, 120, "s") +
            settingNumber("streamShellTwitchMarblesMaxDelaySeconds", "Maximum jitter", "Longest delay before sending !play.", 0, 120, "s") +
            settingNumber("streamShellTwitchMarblesMinViewerPercent", "Minimum viewers", "Minimum percentage of viewers who must send !play.", 1, 100, "%") +
            settingNumber("streamShellTwitchMarblesMaxViewerPercent", "Maximum viewers", "Maximum percentage of viewers who must send !play.", 1, 100, "%"),
            "Viewer count is read once every five minutes per window. Auto-join waits when the count is unavailable or belongs to a different channel. The percentage is randomized for each burst. Equal values give a fixed delay or count; reversed limits are treated as an ordered range. Changes reset pending joins."
        ) +
        settingsSubgroup(
            "Audio",
            settingSwitch(
                "streamShellTwitchAutoMute",
                "Auto-mute Twitch streams",
                "Mute managed Twitch stream tabs at the Opera/Chromium tab level without touching Twitch's own player volume or mute control."
            ) +
            settingSelect(
                "streamShellAudioProfile_twitch",
                "Processing mode",
                "Applied while the Twitch titlebar speaker is enabled and browser-level auto-mute is disabled.",
                [
                    ["normal", "Normal"],
                    ["dialogue", "Dialogue"],
                    ["night", "Night"]
                ]
            ) +
            settingRange(
                "streamShellVolumeBoost_twitch",
                "Twitch volume",
                "Volume used while the Twitch titlebar speaker is enabled and browser-level auto-mute is disabled.",
                100,
                600,
                10,
                "%"
            ),
            "Auto-mute is applied by the browser tab, not by Twitch's player UI. Playback speed is intentionally omitted for the live-first Twitch utility."
        ),
        "Twitch is an auxiliary Wide utility, not a sixth Stream Shell provider.",
        "three"
    );
}


function volumeBoostKey(provider) {
    return `streamShellVolumeBoost_${provider}`;
}

function audioProfileKey(provider) {
    return `streamShellAudioProfile_${provider}`;
}

function renderVolumeSettings(provider) {
    return settingsPage(
        "Audio",
        settingsSubgroup(
            "Sound profile",
            settingSelect(
                audioProfileKey(provider),
                "Processing mode",
                "Applied while the titlebar speaker is enabled for this provider.",
                [
                    ["normal", "Normal"],
                    ["dialogue", "Dialogue"],
                    ["night", "Night"]
                ]
            ),
            "Dialogue reduces low-end rumble and lifts speech. Night compresses loud and quiet swings for more even listening."
        ) +
        settingsSubgroup(
            "Amplification",
            settingRange(
                volumeBoostKey(provider),
                "Provider volume",
                "Volume used while the titlebar speaker is enabled.",
                100,
                600,
                10,
                "%"
            ),
            "Saved separately for each provider. 100% is normal volume; higher values boost it."
        ),
        "The titlebar speaker toggles this audio chain for the current provider.",
        "two"
    );
}


function settingsPage(title, content, note = "", layout = "stack") {
    const layoutClass = layout === "two"
        ? " settings-layout-two"
        : layout === "three"
            ? " settings-layout-three"
            : layout === "columns-three"
                ? " settings-layout-columns-three"
                : "";

    return `
        <section class="settings-group settings-group-page">
            <div class="settings-group-heading">
                <h2>${title}</h2>
                ${note ? `<p>${note}</p>` : ""}
            </div>
            <div class="settings-subgroups${layoutClass}">${content}</div>
        </section>
    `;
}

function settingsColumn(content) {
    return `<div class="settings-column">${content}</div>`;
}

function settingsSubgroup(title, content, note = "") {
    return `
        <section class="settings-subgroup">
            <div class="settings-subgroup-heading">
                <h3>${title}</h3>
                ${note ? `<p>${note}</p>` : ""}
            </div>
            <div class="settings-group-rows">${content}</div>
        </section>
    `;
}

function settingSegmented(key, title, description, options) {
    const value = String(settingValue(key));

    return `
        <div class="setting-row setting-row-segmented">
            <span class="setting-copy">
                <strong>${title}</strong>
                <span>${description}</span>
            </span>
            <span class="settings-segmented" role="radiogroup" aria-label="${title}">
                ${options.map(
                    ([optionValue, label]) => `
                        <label class="settings-segmented-option">
                            <input
                                type="radio"
                                name="${key}"
                                value="${optionValue}"
                                data-setting-key="${key}"
                                ${value === optionValue ? "checked" : ""}
                            >
                            <span>${label}</span>
                        </label>
                    `
                ).join("")}
            </span>
        </div>
    `;
}

function activeShellDisplayTarget() {
    if (
        document.body.dataset.layoutProfile === "compact" &&
        DISPLAY_SETTING_TARGETS.includes(document.body.dataset.compactTarget)
    ) {
        return document.body.dataset.compactTarget;
    }

    return "32:9";
}

function renderDisplayTargetScopeRow(description = "These controls are stored separately for each supported display target.") {
    const labels = {
        "32:9": "32:9",
        "16:9": "16:9",
        "16:10": "16:10"
    };

    return `
        <div class="setting-row setting-row-segmented setting-row-display-target">
            <span class="setting-copy">
                <strong>Applies to</strong>
                <span>${description}</span>
            </span>
            <span class="settings-segmented" role="radiogroup" aria-label="Display target">
                ${DISPLAY_SETTING_TARGETS.map(target => `
                    <label class="settings-segmented-option">
                        <input
                            type="radio"
                            name="settings-display-target"
                            value="${target}"
                            data-settings-display-target="${target}"
                            ${settingsDisplayTarget === target ? "checked" : ""}
                        >
                        <span>${labels[target]}</span>
                    </label>
                `).join("")}
            </span>
        </div>
    `;
}

function playbackSpeedKey(provider) {
    return `streamShellPlaybackSpeed_${provider}`;
}

function renderPlaybackSettings(provider, extraContent = "") {
    const speed = settingsSubgroup(
        "Speed",
        settingSelect(
            playbackSpeedKey(provider),
            "Default playback speed",
            "Keep the provider at this speed while a video is playing.",
            [
                ["0.5", "0.5x"],
                ["0.75", "0.75x"],
                ["1", "1.0x"],
                ["1.25", "1.25x"],
                ["1.5", "1.5x"],
                ["1.75", "1.75x"],
                ["2", "2.0x"]
            ]
        )
    );

    const content = speed + extraContent;

    return settingsPage(
        "Playback",
        content,
        "Set the normal playback speed for this provider.",
        extraContent ? "two" : "stack"
    );
}

function renderWindowedGestureSetting(provider) {
    return settingsSubgroup(
        "Gestures",
        settingSwitch(
            `streamShellDoubleClickWindowed_${provider}`,
            "Double-click windowed fullscreen",
            "Double-click the player to toggle Stream Shell's windowed fullscreen mode."
        )
    );
}

function renderSubtitleSettings(provider) {
    return settingsPage(
        "Subtitles",
        settingsSubgroup(
            "Override",
            settingSwitch(
                `streamShellSubtitleOverride_${provider}`,
                "Custom subtitle style",
                "Override the provider's subtitle size, color and font."
            )
        ) +
        settingsSubgroup(
            "Size & color",
            settingSelect(
                `streamShellSubtitleScale_${provider}`,
                "Subtitle scale",
                "Scale subtitles relative to their normal size.",
                [
                    ["0.5", "0.5x"],
                    ["0.8", "0.8x"],
                    ["1", "1.0x"],
                    ["1.25", "1.25x"],
                    ["1.5", "1.5x"],
                    ["2", "2.0x"]
                ]
            ) +
            settingSelect(
                `streamShellSubtitleColor_${provider}`,
                "Text color",
                "Choose a subtitle text color.",
                [
                    ["#ffffff", "White"],
                    ["#e8e8e8", "Soft white"],
                    ["#fff0b3", "Warm"],
                    ["#c7e6ff", "Light blue"],
                    ["#d2efd8", "Light green"]
                ]
            )
        ) +
        settingsSubgroup(
            "Font",
            settingSelect(
                `streamShellSubtitleFont_${provider}`,
                "Font family",
                "Keep the provider font or use a local font family.",
                [
                    ["default", "Default"],
                    ["Arial", "Arial"],
                    ["Helvetica", "Helvetica"],
                    ["Georgia", "Georgia"],
                    ["Times New Roman", "Times New Roman"],
                    ["Courier New", "Courier New"],
                    ["Verdana", "Verdana"],
                    ["Roboto", "Roboto"]
                ]
            )
        ),
        "Changes apply locally to subtitle text rendered by the provider.",
        "three"
    );
}

function renderAnarchySettings() {
    return settingsPage(
        "Anarchy",
        settingsSubgroup(
            "Playback",
            settingSwitch(
                "streamShellPlaybackAnarchy",
                "Playback Anarchy",
                "Continuously drift between random playback speeds with smooth, randomly timed transitions on every supported provider."
            )
        ) +
        settingsSubgroup(
            "Subtitles",
            settingSwitch(
                "streamShellSubtitleAnarchy",
                "Subtitle Anarchy",
                "Flash through neon colors every 0.2 seconds while subtitle size smoothly changes at random speeds. Applies to YouTube, Netflix, Prime Video and Disney+; Crunchyroll is excluded."
            )
        ) +
        settingsSubgroup(
            "DVD",
            settingSwitch(
                "streamShellDvdAnarchy",
                "DVD Anarchy",
                "Bounce a DVD logo around whichever supported provider occupies the active left surface, randomly changing speed and color on collisions."
            )
        ) +
        settingsSubgroup("Visual director",
            settingSwitch("streamShellVisualAnarchy", "Visual Anarchy Director",
                "One event timer for random visual disasters. Active, playing video only; restores all video styles when disabled.") +
            settingSelect("streamShellVisualFrequency", "Chaos frequency", "Average interval between visual events.", [
                ["occasional","Occasional · 60–120 s"],
                ["chaotic","Chaotic · 20–60 s"],
                ["absolute","Absolute Anarchy · 5–15 s"]
            ]) +
            settingRange("streamShellVisualIntensity", "Chaos intensity", "Visual effect strength (GPU-intensive at high values).", 0, 100, 5)
        ) +
        settingsSubgroup("Effects",
            settingSwitch("streamShellVisualZoom", "Zoom Anarchy", "Random zoom and off-center focus.") +
            settingSwitch("streamShellVisualDeepFry", "Deep Fry Roulette", "Brief contrast and saturation overload.") +
            settingSwitch("streamShellVisualVhs", "VHS Meltdown", "Scanlines, color fringing and visual jitter.") +
            settingSwitch("streamShellVisualColor", "Colorblind Roulette", "Color inversion, sepia, grayscale and hue rotation.") +
            settingSwitch("streamShellVisualGravity", "Gravity.exe", "Tilt or rotate the video.") +
            settingSwitch("streamShellVisualAspect", "Aspect Ratio Crimes", "Stretch, squash and mirror the video.") +
            settingSwitch("streamShellVisualBoss", "Boss Fight Events", "Occasionally stack multiple enabled effects in one event.")
        ),
        "Global chaos controls. Provider Safe Mode still suppresses Anarchy locally without changing these saved global settings.",
        "three"
    );
}

function sleepTimerModeForProvider(provider) {
    return sleepTimerState?.provider === provider
        ? String(sleepTimerState.mode || "off")
        : "off";
}

function renderSleepTimerSubgroup(provider) {
    const mode = sleepTimerModeForProvider(provider);
    const foreign = sleepTimerState && sleepTimerState.provider !== provider;
    const foreignLabel = foreign
        ? (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(sleepTimerState.provider) || sleepTimerState.provider
        : "";

    const buttons = [
        ["off", "Off"],
        ["30", "30 min"],
        ["60", "60 min"],
        ["90", "90 min"],
        ["end", "End of video"]
    ].map(([value, label]) => `
        <button
            type="button"
            class="settings-segmented-button ${mode === value ? "active" : ""}"
            data-sleep-mode="${value}"
            data-sleep-provider="${provider}"
        >${label}</button>
    `).join("");

    return settingsSubgroup(
        "Sleep timer",
        `
            <div class="setting-row setting-row-segmented setting-row-sleep">
                <span class="setting-copy">
                    <strong>Stop playback</strong>
                    <span>${foreign ? `A timer is currently running for ${foreignLabel}. Choosing a value here replaces it.` : "Choose a fixed timer or stop after the current video ends."}</span>
                </span>
                <span class="settings-segmented settings-segmented-buttons">${buttons}</span>
            </div>
        ` +
        settingSelect(
            "streamShellSleepTimerAction",
            "When it ends",
            "Choose whether Stream Shell only pauses or also brings Dashboard forward.",
            [
                ["pause", "Pause"],
                ["dashboard", "Pause + show Dashboard"]
            ]
        )
    );
}

async function refreshSleepTimerState() {
    try {
        const response = await chrome.runtime.sendMessage({ type: "sleep-timer-get" });
        sleepTimerState = response?.session || null;
    } catch {
        sleepTimerState = null;
    }
}

async function setSleepTimerFromSettings(provider, mode) {
    try {
        const response = await chrome.runtime.sendMessage({
            type: "sleep-timer-set",
            provider,
            mode,
            action: settingValue("streamShellSleepTimerAction")
        });
        sleepTimerState = response?.session || null;
    } catch {
        sleepTimerState = null;
    }
    renderSettingsContent();
}

function showSettingsIoStatus(text) {
    if (!settingsIoStatus) return;
    settingsIoStatus.textContent = text || "";
    if (settingsIoStatusTimer) clearTimeout(settingsIoStatusTimer);
    if (text) {
        settingsIoStatusTimer = setTimeout(() => {
            settingsIoStatus.textContent = "";
            settingsIoStatusTimer = null;
        }, 2400);
    }
}

async function exportStreamShellSettings() {
    const stored = await chrome.storage.local.get(SETTINGS_STORAGE_KEYS);
    const settings = streamShellExportSettings(stored);

    const extensionVersion = chrome.runtime.getManifest?.().version || "unknown";
    const payload = {
        format: "stream-shell-settings",
        version: 1,
        streamShellVersion: extensionVersion,
        exportedAt: new Date().toISOString(),
        settings
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `StreamShell-settings-${extensionVersion}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    showSettingsIoStatus("Exported");
}

async function importStreamShellSettings(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const source = parsed?.format === "stream-shell-settings"
        ? parsed.settings
        : parsed;

    const { next, legacyScopedKeys } = streamShellPrepareSettingsImport(source);

    // Never discard old scoped values before the replacement write succeeds.
    await (0, ssDashboardPorts.providers.persistProviderRegistrySettings)(next);
    if (legacyScopedKeys.length) {
        await chrome.storage.local.remove(legacyScopedKeys);
    }
    try {
        await chrome.runtime.sendMessage({
            type: "dashboard-flight-event",
            event: {
                category: "settings",
                action: "imported",
                detail: { keys: Object.keys(next).length }
            }
        });
    } catch {
    }
    await loadSettingsValues();
    renderSettingsCenter();
    showSettingsIoStatus("Imported");
}

const settingsDiagnosticsOverlay = document.getElementById("settings-diagnostics-overlay");
const settingsDiagnosticsContent = document.getElementById("settings-diagnostics-content");
const settingsDiagnosticsStatus = document.getElementById("settings-diagnostics-status");

function escapeSettingsHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function diagnosticsStatusClass(ok, neutral = false) {
    if (neutral) return "neutral";
    return ok ? "good" : "bad";
}

function diagnosticsRow(label, value, status = "neutral") {
    const safeValue = escapeSettingsHtml(value);
    return `
        <div class="settings-diagnostics-row">
            <span>${escapeSettingsHtml(label)}</span>
            <strong class="settings-diagnostics-value ${status}" title="${safeValue}">
                ${safeValue}
            </strong>
        </div>
    `;
}

function diagnosticsCard(title, rows, note = "", className = "") {
    const classes = ["settings-diagnostics-card", className]
        .filter(Boolean)
        .join(" ");
    return `
        <section class="${escapeSettingsHtml(classes)}">
            <div class="settings-diagnostics-card-heading">
                <h3>${escapeSettingsHtml(title)}</h3>
                ${note ? `<p>${escapeSettingsHtml(note)}</p>` : ""}
            </div>
            <div class="settings-diagnostics-rows">${rows}</div>
        </section>
    `;
}

function diagnosticsSection(id, title, description, content, layout = "") {
    const layoutClass = layout ? ` settings-diagnostics-layout-${escapeSettingsHtml(layout)}` : "";
    return `
        <section class="settings-diagnostics-section${layoutClass}" data-diagnostics-section="${escapeSettingsHtml(id)}">
            <div class="settings-diagnostics-section-heading">
                <span>${escapeSettingsHtml(id)}</span>
                <div>
                    <h2>${escapeSettingsHtml(title)}</h2>
                    ${description ? `<p>${escapeSettingsHtml(description)}</p>` : ""}
                </div>
            </div>
            <div class="settings-diagnostics-section-grid">${content}</div>
        </section>
    `;
}

function diagnosticsCapabilityCell(capability) {
    if (!capability || capability.supported !== true) {
        return `<span class="settings-diagnostics-cap neutral">—</span>`;
    }

    const status = capability.available === true ? "good" : "bad";
    const label = capability.available === true ? "OK" : "WAIT";
    const detail = capability.state || capability.detail || "";
    return `<span class="settings-diagnostics-cap ${status}" title="${escapeSettingsHtml(detail)}">${label}</span>`;
}

function diagnosticsCapabilityMatrix(providerStates, selfTest = {}) {
    const rows = (0, ssDashboardPorts.providerIdentity.listDashboardProviderNames)().map(([provider, label]) => {
        const state = providerStates[provider] || {};
        const page = state.page || {};
        const cachedReport = selfTest?.providers?.[provider]?.report || null;
        const flattened = cachedReport?.capabilities || {};
        const cachedCommon = Object.fromEntries(
            Object.entries(flattened)
                .filter(([key]) => key.startsWith("common."))
                .map(([key, value]) => [key.slice("common.".length), value])
        );
        const cachedExtensions = Object.fromEntries(
            Object.entries(flattened)
                .filter(([key]) => key.startsWith("extensions."))
                .map(([key, value]) => [key.slice("extensions.".length), value])
        );
        const common = page.api?.capabilities?.common || cachedCommon;
        const extensions = page.api?.capabilities?.extensions || cachedExtensions;
        const extensionEntries = Object.entries(extensions);
        const extensionAvailable = extensionEntries.filter(([, capability]) => capability?.supported === true && capability?.available === true).length;
        const extensionSupported = extensionEntries.filter(([, capability]) => capability?.supported === true).length;
        const adapterState = !state.known
            ? `<span class="settings-diagnostics-cap neutral">COLD</span>`
            : state.alive === false
                ? `<span class="settings-diagnostics-cap bad">DOWN</span>`
                : page.ok && page.api?.adapterLoaded
                    ? `<span class="settings-diagnostics-cap good">v${escapeSettingsHtml(page.api.version || "?")}</span>`
                    : cachedReport?.apiVersion
                        ? `<span class="settings-diagnostics-cap ${cachedReport.ok === false ? "bad" : "good"}" title="Last cached Provider API self-test">v${escapeSettingsHtml(cachedReport.apiVersion || "?")}*</span>`
                        : `<span class="settings-diagnostics-cap neutral">IDLE</span>`;

        return `
            <tr>
                <th>${escapeSettingsHtml(label)}</th>
                <td>${adapterState}</td>
                <td>${diagnosticsCapabilityCell(common.watchContext)}</td>
                <td>${diagnosticsCapabilityCell(common.playback)}</td>
                <td>${diagnosticsCapabilityCell(common.seek)}</td>
                <td>${diagnosticsCapabilityCell(common.progress)}</td>
                <td>${diagnosticsCapabilityCell(common.resume)}</td>
                <td><span class="settings-diagnostics-cap ${extensionSupported && extensionAvailable === extensionSupported ? "good" : "neutral"}">${extensionSupported ? `${extensionAvailable}/${extensionSupported}` : "—"}</span></td>
            </tr>
        `;
    }).join("");

    return `
        <section class="settings-diagnostics-card settings-diagnostics-card-wide settings-diagnostics-capability-card">
            <div class="settings-diagnostics-card-heading">
                <h3>Provider capability matrix</h3>
                <p>Last recorded Provider API health; * indicates a cached self-test, not a current DOM probe. Deep export refreshes live details.</p>
            </div>
            <div class="settings-diagnostics-matrix-wrap">
                <table class="settings-diagnostics-matrix">
                    <thead>
                        <tr>
                            <th>Provider</th>
                            <th>Adapter</th>
                            <th>Watch</th>
                            <th>Playback</th>
                            <th>Seek</th>
                            <th>Progress</th>
                            <th>Resume</th>
                            <th>Extensions</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
        </section>
    `;
}

async function collectSettingsDiagnostics(options = {}) {
    const full = options.full === true;
    let runtime = {};
    try {
        runtime = await chrome.runtime.sendMessage({
            type: full ? "dashboard-diagnostics" : "dashboard-diagnostics-lite",
            full
        }) || {};
    } catch {
        runtime = { ok: false };
    }

    const modifiedKeys = Object.keys(SETTINGS_DEFAULTS)
        .filter(key => {
            const current = settingValue(key);
            const baseline = SETTINGS_DEFAULTS[key];
            return JSON.stringify(current) !== JSON.stringify(baseline);
        });

    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const liveProvider = (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(leftMode)
        ? leftMode
        : null;
    const liveMedia = liveProvider
        ? (0, ssDashboardPorts.nowPlaying.readDashboardNowPlaying)(liveProvider)
        : null;
    const liveCurrentTime = liveMedia
        ? (0, ssDashboardPorts.nowPlaying.getLiveNowPlayingCurrentTime)(liveMedia)
        : null;
    const liveDuration = Number(liveMedia?.duration);
    const { hasRating, ratingKind } = (0, ssDashboardPorts.nowPlaying.readDashboardNowPlayingRating)();

    const sleep = sleepTimerState
        ? {
            active: true,
            provider: sleepTimerState.provider || null,
            mode: sleepTimerState.mode || null,
            action: sleepTimerState.action || settingValue("streamShellSleepTimerAction")
        }
        : {
            active: false,
            provider: null,
            mode: null,
            action: settingValue("streamShellSleepTimerAction")
        };

    const manifest = chrome.runtime.getManifest() || {};
    const providerStates = runtime.providerWindows || {};

    return {
        format: "stream-shell-diagnostics",
        version: 13,
        mode: full ? "full" : "panel",
        generatedAt: new Date().toISOString(),
        extensionVersion: manifest.version || "unknown",
        environment: {
            userAgent: navigator.userAgent,
            platform: navigator.platform || null,
            language: navigator.language || null,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight,
                devicePixelRatio: window.devicePixelRatio || 1
            },
            screen: {
                width: window.screen?.width || null,
                height: window.screen?.height || null,
                availWidth: window.screen?.availWidth || null,
                availHeight: window.screen?.availHeight || null
            }
        },
        manifest: {
            manifestVersion: manifest.manifest_version || null,
            permissions: [...(manifest.permissions || [])],
            hostPermissions: [...(manifest.host_permissions || [])]
        },
        displayProfile: runtime.displayProfile || null,
        settingsUi: {
            provider: settingsProvider,
            section: settingsSection,
            searchQueryLength: settingsSearchQuery.length,
            diagnosticsOpen: diagnosticsIsOpen()
        },
        shell: {
            leftMode: runtime.leftMode || leftMode || "unknown",
            rightMode: runtime.rightMode || "unknown",
            activeProvider: runtime.activeProvider || null,
            browserWindowsTotal: Number.isInteger(runtime.browserWindowsTotal) ? runtime.browserWindowsTotal : null,
            managedWindowsRegistered: Number.isInteger(runtime.managedWindowsRegistered) ? runtime.managedWindowsRegistered : null,
            providerWindowsAlive: Number.isInteger(runtime.providerWindowsAlive) ? runtime.providerWindowsAlive : null,
            providerWindowsKnown: Number(runtime.providerWindowsKnown) || 0,
            providerWindows: providerStates,
            landingWindowAlive: runtime.landingWindowAlive === true,
            dashboardWindowAlive: runtime.dashboardWindowAlive === true,
            landingWindowRegistered: runtime.landingWindowRegistered === true,
            dashboardWindowRegistered: runtime.dashboardWindowRegistered === true,
            twitchSplitLab: runtime.twitchSplitLab || {
                active: false,
                windowCount: 0,
                windows: []
            },
            twitchWorkspaceV2: runtime.twitchWorkspaceV2 || {
                active: false,
                version: 1,
                windows: []
            }
        },
        native: {
            titlebarConnected: runtime.titlebarConnected === true,
            titlebarVisibilityMode: runtime.titlebarVisibilityMode || "unknown",
            titlebarSettingsOpen: runtime.titlebarSettingsOpen === true,
            titlebarVolumeActive: runtime.titlebarVolumeActive === true,
            titlebarArtwork: runtime.titlebarArtwork || {},
            titlebarProtocolReady: runtime.titlebarProtocolReady === true,
            titlebarProtocolVersion: runtime.titlebarProtocolVersion || null,
            titlebarNativeStatus: runtime.titlebarNativeStatus || null,
            titlebarProviderSync: runtime.titlebarProviderSync || null,
            discordHelperConnected: runtime.discord ? runtime.discord.ok === true : null,
            discordRunning: runtime.discord ? runtime.discord.running === true : null,
            discordVisible: runtime.discord ? runtime.discord.visible === true : null
        },
        audio: {
            active: runtime.audio?.active === true,
            provider: runtime.audio?.provider || null,
            percent: runtime.audio?.percent != null && Number.isFinite(Number(runtime.audio.percent))
                ? Number(runtime.audio.percent)
                : null,
            profile: runtime.audio?.profile || null,
            offscreenDocumentAlive: typeof runtime.offscreenDocumentAlive === 'boolean' ? runtime.offscreenDocumentAlive : null
        },
        playback: {
            provider: liveProvider,
            state: liveMedia?.playbackState || null,
            currentTime: Number.isFinite(Number(liveCurrentTime)) ? Number(liveCurrentTime) : null,
            duration: Number.isFinite(liveDuration) && liveDuration > 0 ? liveDuration : null,
            progressPercent: Number.isFinite(Number(liveCurrentTime)) && Number.isFinite(liveDuration) && liveDuration > 0
                ? Math.max(0, Math.min(100, Number(liveCurrentTime) / liveDuration * 100))
                : null,
            hasRating,
            ratingKind
        },
        sleepTimer: sleep,
        selfTest: runtime.launchSelfTest || null,
        runtimeCounters: runtime.runtimeCounters || null,
        cacheReady: runtime.cacheReady === true,
        flightRecorder: runtime.flightRecorder || {
            format: "stream-shell-flight-recorder",
            version: 1,
            maxEvents: 200,
            count: 0,
            updatedAt: null,
            events: []
        },
        settings: {
            loaded: settingsLoaded === true,
            keys: Object.keys(SETTINGS_DEFAULTS).length,
            modifiedFromDefaults: modifiedKeys.length,
            modifiedKeys,
            values: full
                ? Object.fromEntries(
                    Object.keys(SETTINGS_DEFAULTS).map(key => [key, settingValue(key)])
                )
                : null
        }
    };
}

function diagnosticsTimelineDetail(detail) {
    if (!detail || typeof detail !== "object") return "";
    const entries = Object.entries(detail)
        .filter(([, value]) => value !== null && value !== undefined && value !== "")
        .slice(0, 6);
    if (!entries.length) return "";

    return entries
        .map(([key, value]) => {
            const rendered = typeof value === "object"
                ? JSON.stringify(value)
                : String(value);
            return `${key}=${rendered}`;
        })
        .join(" · ")
        .slice(0, 260);
}

function diagnosticsTimelineCard(flightRecorder) {
    const events = Array.isArray(flightRecorder?.events)
        ? flightRecorder.events
        : [];
    const visibleEvents = events.slice(-60).reverse();
    const rows = visibleEvents.length
        ? visibleEvents.map(event => {
            const timestamp = Number(event?.at);
            const time = Number.isFinite(timestamp)
                ? new Date(timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    fractionalSecondDigits: 3
                })
                : "—";
            const provider = event?.provider
                ? ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(event.provider) || event.provider)
                : "Shell";
            const detail = diagnosticsTimelineDetail(event?.detail);
            const level = ["info", "warn", "error"].includes(event?.level)
                ? event.level
                : "info";

            return `
                <div class="settings-diagnostics-event ${level}">
                    <time>${escapeSettingsHtml(time)}</time>
                    <span class="settings-diagnostics-event-provider">${escapeSettingsHtml(provider)}</span>
                    <div class="settings-diagnostics-event-copy">
                        <strong>${escapeSettingsHtml(`${event?.category || "runtime"} · ${event?.action || "event"}`)}</strong>
                        ${detail ? `<span>${escapeSettingsHtml(detail)}</span>` : ""}
                    </div>
                </div>
            `;
        }).join("")
        : `
            <div class="settings-diagnostics-event-empty">
                No flight-recorder events yet. Provider and shell transitions will appear here as they happen.
            </div>
        `;

    const total = Number(flightRecorder?.count) || events.length;
    const maxEvents = Number(flightRecorder?.maxEvents) || 200;
    const shown = Math.min(visibleEvents.length, 60);

    return `
        <section class="settings-diagnostics-card settings-diagnostics-card-wide settings-diagnostics-timeline-card">
            <div class="settings-diagnostics-card-heading">
                <h3>Event timeline</h3>
                <p>Session flight recorder · ${escapeSettingsHtml(`${total}/${maxEvents} events`)}${total > shown ? ` · showing latest ${shown}` : ""}. Full buffer is included in JSON export.</p>
            </div>
            <div class="settings-diagnostics-timeline">${rows}</div>
        </section>
    `;
}


function diagnosticsSafeModeCard(provider, page) {
    if (!provider) {
        return diagnosticsCard(
            "Provider safe mode",
            diagnosticsRow("Safe mode", "No active provider", "neutral")
        );
    }

    const key = providerSafeModeSettingKey(provider);
    const storedEnabled = settingValue(key) === true;
    const runtimeState = page?.api?.safeMode || null;
    const runtimeEnabled = runtimeState?.initialized === true
        ? runtimeState.enabled === true
        : null;
    const runtimeMatches = runtimeEnabled === null || runtimeEnabled === storedEnabled;
    const label = (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider;

    return `
        <section class="settings-diagnostics-card settings-diagnostics-repair-card settings-diagnostics-action-card settings-diagnostics-safe-mode-card">
            <div class="settings-diagnostics-card-heading">
                <h3>Provider safe mode</h3>
                <p>Isolate ${escapeSettingsHtml(label)} by suppressing Stream Shell's provider DOM/UI features without disabling Provider API, Continue/Resume, Now Playing or Diagnostics.</p>
            </div>
            <div class="settings-diagnostics-rows">
                ${diagnosticsRow("Stored state", storedEnabled ? "Enabled" : "Disabled", storedEnabled ? "neutral" : "good")}
                ${diagnosticsRow(
                    "Runtime state",
                    runtimeEnabled === null ? "Not live-probed · see stored state" : (runtimeEnabled ? "Enabled · UI/DOM suppressed" : "Disabled · normal features active"),
                    runtimeEnabled === null ? "neutral" : (runtimeMatches ? "good" : "bad")
                )}
            </div>
            <div class="settings-diagnostics-repair-list">
                <div class="settings-diagnostics-repair-row ${storedEnabled ? "recommended" : ""}">
                    <div class="settings-diagnostics-repair-copy">
                        <strong>${storedEnabled ? "Leave isolation" : "Enter isolation"}</strong>
                        <span>${storedEnabled
                            ? "Restore the provider-specific features using their existing saved settings."
                            : "Disable invasive provider-specific presentation and automation until Safe Mode is turned off."}</span>
                    </div>
                    <button
                        type="button"
                        class="settings-diagnostics-repair-button"
                        data-diagnostics-safe-mode="${storedEnabled ? "false" : "true"}"
                        data-diagnostics-provider="${escapeSettingsHtml(provider)}"
                    >${storedEnabled ? "Disable" : "Enable"}</button>
                </div>
            </div>
        </section>
    `;
}

async function runSettingsDiagnosticsSafeMode(provider, enabled, button = null) {
    if (!provider || !(0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(provider)) return;

    if (button) button.disabled = true;
    const next = enabled === true;
    setDiagnosticsStatus(`${next ? "Enabling" : "Disabling"} ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} Safe Mode…`);

    try {
        const key = providerSafeModeSettingKey(provider);
        settingsValues[key] = next;
        await chrome.storage.local.set({ [key]: next });
        await new Promise(resolve => setTimeout(resolve, 180));
        setDiagnosticsStatus(next ? "Safe Mode enabled" : "Safe Mode disabled");
        await refreshSettingsDiagnostics();
    } catch {
        setDiagnosticsStatus("Safe Mode update failed");
        if (button) button.disabled = false;
    }
}

const DIAGNOSTICS_REPAIR_META = {
    "restore-managed-marker": {
        label: "Restore managed marker",
        description: "Restore Stream Shell's provider scope marker without reloading the page."
    },
    "clear-pending-resume": {
        label: "Clear pending resume",
        description: "Cancel and remove the current provider resume request."
    },
    "resync-adapter": {
        label: "Resync adapter",
        description: "Rebuild the Provider API adapter instance and re-run its contract check."
    },
    "resync-content-state": {
        label: "Resync content state",
        description: "Reapply current Stream Shell markers, playback utilities and provider feature state."
    },
    "reinitialize-runtime": {
        label: "Reinitialize provider runtime",
        description: "Reload provider settings from storage, rebuild the adapter and resync runtime state."
    },
    "netflix-bridge-probe": {
        label: "Repair Netflix bridge",
        description: "Probe the MAIN-world player bridge and reinject it only if the probe fails."
    },
    "reload-provider": {
        label: "Reload provider",
        description: "Last escalation step. Reload only this provider tab, not the whole shell.",
        danger: true
    }
};

function diagnosticsRepairCard(provider, page) {
    if (!provider) {
        return diagnosticsCard(
            "Targeted repair",
            diagnosticsRow("Repair state", "No active provider", "neutral")
        );
    }

    if (!page?.ok && page?.cached !== true) {
        const meta = DIAGNOSTICS_REPAIR_META["reload-provider"];
        return `
            <section class="settings-diagnostics-card settings-diagnostics-repair-card settings-diagnostics-action-card settings-diagnostics-targeted-repair-card">
                <div class="settings-diagnostics-card-heading">
                    <h3>Targeted repair</h3>
                    <p>Content diagnostics are unavailable, so in-page repair cannot currently run.</p>
                </div>
                <div class="settings-diagnostics-repair-list">
                    ${diagnosticsRepairAction(
                        provider,
                        "reload-provider",
                        meta,
                        "Provider window is alive but its content runtime cannot answer diagnostics.",
                        true
                    )}
                </div>
            </section>
        `;
    }

    const repair = page.api?.repair || {};
    const recommendations = Array.isArray(repair.recommendations)
        ? repair.recommendations
        : [];
    const recommendedByAction = new Map(
        recommendations.map(item => [item.action, item])
    );
    const available = Array.isArray(repair.availableActions)
        ? repair.availableActions
        : [];

    const actions = [];
    const addAction = action => {
        if (!DIAGNOSTICS_REPAIR_META[action] || actions.includes(action)) return;
        actions.push(action);
    };

    for (const recommendation of recommendations) addAction(recommendation.action);
    for (const action of available) addAction(action);
    addAction("resync-content-state");
    addAction("reinitialize-runtime");
    addAction("reload-provider");

    const lastResult = repair.lastResult || null;
    const lastResultText = lastResult?.at
        ? `${lastResult.ok ? "Succeeded" : "Failed"} · ${new Date(lastResult.at).toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit"
        })}`
        : null;

    const rows = actions.map(action => {
        const meta = DIAGNOSTICS_REPAIR_META[action];
        const recommendation = recommendedByAction.get(action);
        return diagnosticsRepairAction(
            provider,
            action,
            meta,
            recommendation?.reason || meta.description,
            Boolean(recommendation)
        );
    }).join("");

    return `
        <section class="settings-diagnostics-card settings-diagnostics-repair-card settings-diagnostics-action-card settings-diagnostics-targeted-repair-card">
            <div class="settings-diagnostics-card-heading">
                <h3>Targeted repair</h3>
                <p>${repair.healthy !== false
                    ? "No targeted repair is currently recommended. Manual low-risk repair actions remain available below."
                    : `${recommendations.length} repair action${recommendations.length === 1 ? " is" : "s are"} recommended from the current snapshot.`}</p>
            </div>
            ${lastResultText ? `
                <div class="settings-diagnostics-repair-last ${lastResult.ok ? "good" : "bad"}">
                    Last repair: ${escapeSettingsHtml(lastResultText)} · ${escapeSettingsHtml(DIAGNOSTICS_REPAIR_META[lastResult.action]?.label || lastResult.action)}
                </div>
            ` : ""}
            <div class="settings-diagnostics-repair-list">${rows}</div>
        </section>
    `;
}

function diagnosticsRepairAction(provider, action, meta, reason, recommended) {
    const danger = meta?.danger === true;
    return `
        <div class="settings-diagnostics-repair-row ${recommended ? "recommended" : ""} ${danger ? "danger" : ""}">
            <div class="settings-diagnostics-repair-copy">
                <strong>
                    ${escapeSettingsHtml(meta?.label || action)}
                    ${recommended ? '<span class="settings-diagnostics-repair-badge">Recommended</span>' : ""}
                    ${danger ? '<span class="settings-diagnostics-repair-badge last-resort">Last resort</span>' : ""}
                </strong>
                <span>${escapeSettingsHtml(reason || meta?.description || "")}</span>
            </div>
            <button
                type="button"
                class="settings-diagnostics-repair-button"
                data-diagnostics-repair="${escapeSettingsHtml(action)}"
                data-diagnostics-provider="${escapeSettingsHtml(provider)}"
            >Run</button>
        </div>
    `;
}

async function runSettingsDiagnosticsRepair(provider, action, button = null) {
    if (!provider || !action) return;

    if (button) button.disabled = true;
    setDiagnosticsStatus(`Repairing ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider}…`);

    try {
        const result = await chrome.runtime.sendMessage({
            type: "dashboard-diagnostics-repair",
            provider,
            action
        });

        if (result?.ok === true) {
            setDiagnosticsStatus(
                action === "reload-provider"
                    ? "Provider reload requested"
                    : "Repair completed"
            );
            await new Promise(resolve => setTimeout(
                resolve,
                action === "reload-provider" ? 900 : 160
            ));
            await refreshSettingsDiagnostics();
            return;
        }

        setDiagnosticsStatus(result?.error || result?.detail?.reason || "Repair failed");
        await refreshSettingsDiagnostics();
    } catch {
        setDiagnosticsStatus("Repair failed");
        if (button) button.disabled = false;
    }
}

function renderSettingsDiagnostics(snapshot) {
    if (!settingsDiagnosticsContent) return;

    if (!snapshot) {
        settingsDiagnosticsContent.innerHTML = `
            <div class="settings-diagnostics-loading">
                <span class="settings-diagnostics-spinner" aria-hidden="true"></span>
                <strong>Collecting diagnostics…</strong>
            </div>
        `;
        return;
    }

    const shell = snapshot.shell || {};
    const native = snapshot.native || {};
    const audio = snapshot.audio || {};
    const playback = snapshot.playback || {};
    const sleep = snapshot.sleepTimer || {};
    const selfTest = snapshot.selfTest || {};
    const settings = snapshot.settings || {};
    const environment = snapshot.environment || {};
    const manifest = snapshot.manifest || {};
    const displayProfile = snapshot.displayProfile || {};
    const displayTarget = displayProfile.targetDisplay || {};
    const providerStates = shell.providerWindows || {};
    const flightRecorder = snapshot.flightRecorder || {};

    const displayModeLabel = displayProfile.mode
        ? `${String(displayProfile.mode).toUpperCase()} · ${displayProfile.override === "auto" ? "Auto" : `forced ${displayProfile.override}`}`
        : "Unknown";
    const displayTargetLabel = displayTarget.referenceTarget || (
        displayTarget.bounds?.width && displayTarget.bounds?.height
            ? `${displayTarget.bounds.width}×${displayTarget.bounds.height} logical`
            : "Unavailable"
    );
    const appliedLayoutLabel = displayProfile.mode === "compact"
        ? (displayProfile.compactHostReady === true
            ? "Compact · single-surface Shell Home"
            : "Compact staging · fitted dual-pane · host pending")
        : displayProfile.mode === "wide"
            ? "Wide · target-display dual-pane"
            : (displayProfile.appliedLayout || "Legacy wide");

    const runtimeRows =
        diagnosticsRow("Extension", `v${snapshot.extensionVersion}`, "good") +
        diagnosticsRow("Display profile", displayModeLabel, displayProfile.supportedTarget ? "good" : "neutral") +
        diagnosticsRow("Target display", displayTargetLabel, displayProfile.supportedTarget ? "good" : "neutral") +
        diagnosticsRow("Applied layout", appliedLayoutLabel, displayProfile.mode === "compact" && displayProfile.compactHostReady !== true ? "neutral" : "good") +
        diagnosticsRow("Settings provider", snapshot.settingsUi?.provider === "general" ? "General" : ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(snapshot.settingsUi?.provider) || snapshot.settingsUi?.provider), "neutral") +
        diagnosticsRow("Settings section", settingsSectionLabel(snapshot.settingsUi?.provider, snapshot.settingsUi?.section), "neutral") +
        diagnosticsRow("Left pane", shell.leftMode === "dashboard" ? "Dashboard" : ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(shell.leftMode) || shell.leftMode), "neutral") +
        diagnosticsRow("Right pane", shell.rightMode === "discord" ? "Discord" : "Dashboard", "neutral");

    const windowRows =
        diagnosticsRow("Managed windows", shell.managedWindowsRegistered ?? "Not sampled", "neutral") +
        diagnosticsRow("Opera windows (total)", shell.browserWindowsTotal ?? "Deep only", "neutral") +
        diagnosticsRow("Provider registrations", `${shell.providerWindowsKnown ?? 0} known`, "good") +
        diagnosticsRow("Provider live probes", shell.providerWindowsAlive === null ? "Deep only" : `${shell.providerWindowsAlive} alive`, "neutral") +
        diagnosticsRow("Landing", shell.landingWindowRegistered ? "Registered · cached" : (shell.landingWindowAlive ? "Alive" : "Not registered"), shell.landingWindowRegistered || shell.landingWindowAlive ? "good" : "neutral") +
        diagnosticsRow("Dashboard", shell.dashboardWindowRegistered ? "Registered · cached" : (shell.dashboardWindowAlive ? "Alive" : "Not registered"), shell.dashboardWindowRegistered || shell.dashboardWindowAlive ? "good" : "neutral");

    const twitchWorkspace = shell.twitchWorkspaceV2 || {};
    const twitchRows = (twitchWorkspace.windows || []).map(slot => {
        const m = slot.twitchRuntime?.automation;
        const claim = slot.nativeClaim;
        const drift = Number.isFinite(m?.heartbeatMaxDriftMs) ? `${Math.round(m.heartbeatMaxDriftMs)}ms peak` : "not live-probed";
        const identity = Number.isInteger(slot.id) ? `window ${slot.id}` : "no window";
        const claimLabel = claim?.phase === 'confirmed' ? 'native claimed' :
            claim?.phase === 'pending' ? 'native pending' : claim ? `native ${claim.phase}` : 'claim not observed';
        const value = `${slot.kind || 'empty'} · ${identity} · ${claimLabel} · ${drift}`;
        return diagnosticsRow(`Twitch ${String(slot.slot || "?").toUpperCase()}`, value,
            claim?.phase === 'confirmed' ? 'good' : 'neutral');
    }).join("") || diagnosticsRow("Twitch Workspace", "Not running", "neutral");
    const nativeClusterRow = diagnosticsRow("Native Twitch cluster",
        Number.isInteger(twitchWorkspace.nativeClusterMembers) ?
            `${twitchWorkspace.nativeClusterMembers} HWNDs · helper cache` : 'Not reported',
        Number.isInteger(twitchWorkspace.nativeClusterMembers) ? 'good' : 'neutral');

    const providerRows = (0, ssDashboardPorts.providerIdentity.listDashboardProviderNames)().map(([provider, label]) => {
        const state = providerStates[provider] || {};
        const page = state.page || {};
        const cachedEntry = selfTest?.providers?.[provider] || null;
        const cachedReport = cachedEntry?.report || null;
        if (!state.known) return diagnosticsRow(label, "Not opened", "neutral");
        if (state.alive === false) return diagnosticsRow(label, "Window missing · last check", "bad");
        if (page.ok) return diagnosticsRow(label, "Live content OK", "good");
        if (cachedReport) return diagnosticsRow(label,
            `Window ${state.windowId ?? '?'} · API ${cachedReport.ok === false ? 'attention' : 'passed'} (cached)`,
            cachedReport.ok === false ? 'bad' : 'good');
        return diagnosticsRow(label, `Window ${state.windowId ?? '?'} registered · not live-probed`, "neutral");
    }).join("");

    const selfTestChecks = Object.values(selfTest.checks || {});
    const selfTestProviders = Object.values(selfTest.providers || {});
    const selfTestOpenProviders = selfTestProviders.filter(entry => entry?.windowKnown === true && entry?.windowAlive === true);
    const selfTestReported = selfTestOpenProviders.filter(entry => entry?.state === "reported").length;
    const selfTestFailed = selfTestOpenProviders.filter(entry => entry?.state === "failed").length;
    const selfTestRows =
        diagnosticsRow("Launch self-test", selfTest.startedAt ? (selfTest.ok ? "Passed" : "Attention") : "Not run", selfTest.startedAt ? diagnosticsStatusClass(selfTest.ok) : "neutral") +
        diagnosticsRow("Provider API", selfTest.providerApiVersion ? `Contract v${selfTest.providerApiVersion}` : "—", selfTest.providerApiVersion ? "good" : "neutral") +
        diagnosticsRow("Core checks", selfTestChecks.length ? `${selfTestChecks.filter(check => check?.ok !== false).length}/${selfTestChecks.length} passed` : "—", selfTestChecks.some(check => check?.ok === false) ? "bad" : (selfTestChecks.length ? "good" : "neutral")) +
        diagnosticsRow("Provider reports", selfTestOpenProviders.length ? `${selfTestReported}/${selfTestOpenProviders.length} open reported${selfTestFailed ? ` · ${selfTestFailed} failed` : ""}` : "No provider open", selfTestFailed ? "bad" : (selfTestOpenProviders.length && selfTestReported === selfTestOpenProviders.length ? "good" : "neutral")) +
        diagnosticsRow("Last check", selfTest.updatedAt ? new Date(selfTest.updatedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" }) : "—", "neutral");

    const activeProviderName = shell.activeProvider || null;
    const activeProviderPage = activeProviderName
        ? (providerStates[activeProviderName]?.page || (providerStates[activeProviderName]?.cached ? { cached: true } : null))
        : null;
    let activeRows = "";
    let resumeRows = "";
    let featureRows = "";

    if (activeProviderPage?.ok) {
        const video = activeProviderPage.video || {};
        const resourceGovernor = activeProviderPage.api?.resourceGovernor || {};
        const resourceModeLabels = {
            "foreground-playing": "Foreground · playing",
            "foreground-paused": "Foreground · paused",
            "idle-visible": "Visible · outside player",
            "background-playing": "Background · playing",
            "sleeping": "Sleeping / heavily throttled"
        };
        const resourceModeLabel = resourceModeLabels[resourceGovernor.mode] ||
            resourceGovernor.mode ||
            "Unknown";
        const governedWorkloads = Array.isArray(resourceGovernor.workloads)
            ? resourceGovernor.workloads
            : [];
        activeRows =
            diagnosticsRow("Provider", (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(activeProviderName) || activeProviderName, "good") +
            diagnosticsRow("Document", `${activeProviderPage.readyState || "?"} · ${activeProviderPage.visibility || "?"}`, "neutral") +
            diagnosticsRow("Managed marker", activeProviderPage.managed ? "Present" : "Missing", diagnosticsStatusClass(activeProviderPage.managed)) +
            diagnosticsRow(
                "Safe mode",
                activeProviderPage.api?.safeMode?.enabled ? "Enabled · provider UI/DOM suppressed" : "Disabled",
                activeProviderPage.api?.safeMode?.enabled ? "neutral" : "good"
            ) +
            diagnosticsRow(
                "Resource governor",
                resourceModeLabel,
                resourceGovernor.mode === "foreground-playing" ? "good" : "neutral"
            ) +
            diagnosticsRow(
                "Governor signals",
                `${resourceGovernor.visible ? "visible" : "hidden"} · ${resourceGovernor.shellActive ? "active" : "inactive"} · ${resourceGovernor.minimized ? "minimized" : "restored"} · ${resourceGovernor.watchContext ? "watch" : "browse"} · DOM ${resourceGovernor.domObserversAllowed ? "live" : "parked"}`,
                "neutral"
            ) +
            diagnosticsRow(
                "Governed loops",
                governedWorkloads.length
                    ? `${governedWorkloads.length} · ${governedWorkloads.map(workload => `${workload.name} ${workload.delayMs ?? "?"}ms`).join(" · ")}`
                    : "No adaptive loop registered",
                governedWorkloads.length ? "good" : "neutral"
            ) +
            diagnosticsRow("Media elements", `${activeProviderPage.counts?.video || 0} video · ${activeProviderPage.counts?.iframe || 0} iframe · ${activeProviderPage.counts?.canvas || 0} canvas`, "neutral") +
            diagnosticsRow("Video ready state", video.readyState ?? "—", video.readyState >= 2 ? "good" : "neutral") +
            diagnosticsRow("Playback rate", Number.isFinite(video.playbackRate) ? `${video.playbackRate.toFixed(2)}x` : "—", "neutral") +
            diagnosticsRow("Resolution", video.width && video.height ? `${video.width}×${video.height}` : "—", "neutral") +
            diagnosticsRow("Provider API", activeProviderPage.api?.adapterLoaded ? `v${activeProviderPage.api?.version || "?"} · ${activeProviderPage.api?.adapterKind || "generic"}` : "Adapter missing", activeProviderPage.api?.adapterLoaded ? "good" : "bad") +
            diagnosticsRow("Adapter self-test", activeProviderPage.api?.selfTest?.ok ? "Passed" : "Attention", activeProviderPage.api?.selfTest?.ok ? "good" : "bad");

        resumeRows =
            diagnosticsRow("Provider", (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(activeProviderName) || activeProviderName, "neutral") +
            diagnosticsRow("Resume strategy", activeProviderPage.api?.resume?.strategy || "pending-seek", "neutral") +
            diagnosticsRow(
                "Stale-link resolver",
                activeProviderPage.api?.capabilities?.common?.linkResolver?.available
                    ? (activeProviderPage.api.capabilities.common.linkResolver.detail || "Ready")
                    : "Unavailable",
                activeProviderPage.api?.capabilities?.common?.linkResolver?.available ? "good" : "neutral"
            ) +
            diagnosticsRow(
                "Pending resume",
                activeProviderPage.api?.resume?.pending
                    ? `${(0, ssDashboardPorts.nowPlaying.formatPlaybackTime)(activeProviderPage.api.resume.targetTime)} · ${activeProviderPage.api.resume.identityMatches === false ? "identity mismatch" : "waiting/applying"}`
                    : "None",
                activeProviderPage.api?.resume?.identityMatches === false ? "bad" : (activeProviderPage.api?.resume?.pending ? "neutral" : "good")
            );

        const extensionCapabilities = activeProviderPage.api?.capabilities?.extensions || {};
        for (const [name, capability] of Object.entries(extensionCapabilities)) {
            const label = name.replace(/([A-Z])/g, " $1").replace(/^./, value => value.toUpperCase());
            const value = capability?.supported !== true
                ? "Unsupported"
                : capability?.available === true
                    ? (capability.state || "Available")
                    : (capability.state || "Waiting");
            featureRows += diagnosticsRow(label, value, capability?.available === true ? "good" : "neutral");
        }

        if (activeProviderName === "netflix") {
            const netflixState = activeProviderPage.api?.extensionState || {};
            const metadata = netflixState.metadata || {};
            const wallpaper = netflixState.wallpaper || {};
            const continueWatching = netflixState.continueWatching || {};
            const skipRecap = netflixState.skipRecap || {};
            const skipIntro = netflixState.skipIntro || {};
            const nextEpisode = netflixState.nextEpisode || {};
            const automationLabel = state => state.enabled
                ? (state.buttonPresent ? "Enabled · control present" : "Enabled · armed")
                : "Disabled";

            featureRows +=
                diagnosticsRow("Netflix metadata", metadata.titleAvailable ? `Ready · ${metadata.source || "DOM"}` : "Waiting for player title", metadata.titleAvailable ? "good" : "neutral") +
                diagnosticsRow("Wallpaper runtime", wallpaper.state || "—", wallpaper.marker ? "good" : "neutral") +
                diagnosticsRow("Continue prompt", automationLabel(continueWatching), continueWatching.buttonPresent ? "good" : "neutral") +
                diagnosticsRow("Skip recap", automationLabel(skipRecap), skipRecap.buttonPresent ? "good" : "neutral") +
                diagnosticsRow("Skip intro", automationLabel(skipIntro), skipIntro.buttonPresent ? "good" : "neutral") +
                diagnosticsRow("Next episode", automationLabel(nextEpisode), nextEpisode.buttonPresent ? "good" : "neutral");
        }

        if (activeProviderName === "youtube") {
            const youtubeState = activeProviderPage.api?.extensionState || {};
            const cleanup = youtubeState.cleanup || {};
            const quality = youtubeState.quality || {};
            const uploadDate = youtubeState.uploadDate || {};
            const autoLike = youtubeState.autoLike || {};
            const loop = youtubeState.loop || {};

            featureRows +=
                diagnosticsRow("RYD tooltip", youtubeState.ryd?.tooltipPresent ? "Present" : "Missing", youtubeState.ryd?.tooltipPresent ? "good" : "neutral") +
                diagnosticsRow("Windowed runtime", youtubeState.windowedPlayer?.active ? "Active" : "Off", youtubeState.windowedPlayer?.active ? "good" : "neutral") +
                diagnosticsRow("Theme runtime", youtubeState.theme?.enabled ? (youtubeState.theme?.marker ? "Enabled · marker OK" : "Enabled · marker missing") : "Disabled", youtubeState.theme?.enabled && !youtubeState.theme?.marker ? "bad" : "neutral") +
                diagnosticsRow("Preferred quality", quality.enabled ? `${quality.preferred || "?"} · ${quality.playerPresent ? "player ready" : "player absent"}` : "Disabled", quality.playerPresent ? "good" : "neutral") +
                diagnosticsRow("Upload date", uploadDate.enabled ? `${uploadDate.format || "friendly"} · ${uploadDate.present ? "present" : "waiting"}` : "Disabled", uploadDate.present ? "good" : "neutral") +
                diagnosticsRow("Auto-like", autoLike.enabled ? `${autoLike.trigger || "percent"} · armed` : "Disabled", autoLike.enabled ? "good" : "neutral") +
                diagnosticsRow("Keep playing", youtubeState.keepPlaying?.enabled ? "Armed" : "Disabled", youtubeState.keepPlaying?.enabled ? "good" : "neutral") +
                diagnosticsRow("Loop", loop.overrideEnabled ? "Stream Shell override" : "YouTube native", "neutral") +
                diagnosticsRow("Cleanup", Number.isFinite(cleanup.enabledCount) ? `${cleanup.enabledCount}/${cleanup.configuredCount || 0} rules active` : "—", "neutral");
        }

        if (!featureRows) {
            featureRows = diagnosticsRow("Provider features", "No extension state reported", "neutral");
        }
    } else {
        const cachedReport = selfTest?.providers?.[activeProviderName]?.report || null;
        const providerWindowId = providerStates[activeProviderName]?.windowId;
        if (activeProviderName && cachedReport) {
            activeRows =
                diagnosticsRow("Provider", (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(activeProviderName) || activeProviderName, 'good') +
                diagnosticsRow("Window", Number.isInteger(providerWindowId) ? `Registered · ${providerWindowId}` : 'Not registered', 'neutral') +
                diagnosticsRow("Provider API", `v${cachedReport.apiVersion || '?'} · cached self-test`, cachedReport.ok !== false ? 'good' : 'bad') +
                diagnosticsRow("Managed marker", cachedReport.managed ? 'Confirmed at last test' : 'Absent at last test', cachedReport.managed ? 'good' : 'bad') +
                diagnosticsRow("Watch context", cachedReport.watchContext ? 'Active at last test' : 'Inactive at last test', 'neutral') +
                diagnosticsRow("Video", cachedReport.videoPresent ? 'Present at last test' : 'No video at last test', 'neutral') +
                diagnosticsRow("Last API check", cachedReport.checkedAt ? new Date(cachedReport.checkedAt).toLocaleTimeString() : 'Not recorded', 'neutral') +
                diagnosticsRow("Live DOM probe", 'Deep export only', 'neutral');
            const resumeCapability = cachedReport.capabilities?.['common.resume'];
            const resolverCapability = cachedReport.capabilities?.['common.linkResolver'];
            resumeRows = diagnosticsRow('Resume support', resumeCapability?.available ? (resumeCapability.detail || 'Available · cached') : 'Not reported', resumeCapability?.available ? 'good' : 'neutral') +
                diagnosticsRow('Stale-link resolver', resolverCapability?.available ? (resolverCapability.detail || 'Ready · cached') : 'Not reported', resolverCapability?.available ? 'good' : 'neutral') +
                diagnosticsRow('Live pending seek', 'Deep export only', 'neutral');
            const capabilities = Object.entries(cachedReport.capabilities || {}).filter(([key]) => key.startsWith('extensions.'));
            featureRows = capabilities.map(([key, cap]) => diagnosticsRow(
                key.slice('extensions.'.length).replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase()),
                `${cap?.state || (cap?.available ? 'Available' : 'Waiting')} · cached`,
                cap?.available ? 'good' : 'neutral'
            )).join('') || diagnosticsRow('Features', 'Not reported in last self-test', 'neutral');
        } else if (activeProviderName) {
            activeRows = diagnosticsRow('Provider', (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(activeProviderName) || activeProviderName, 'good') +
                diagnosticsRow('Window', Number.isInteger(providerWindowId) ? `Registered · ${providerWindowId}` : 'Not registered', 'neutral') +
                diagnosticsRow('Provider API', 'Waiting for cached self-test', 'neutral');
            resumeRows = diagnosticsRow('Resume', 'Not yet reported', 'neutral');
            featureRows = diagnosticsRow('Features', 'Not yet reported', 'neutral');
        } else {
            activeRows = diagnosticsRow('Provider', 'No active provider', 'neutral');
            resumeRows = diagnosticsRow('Resume', 'No active provider', 'neutral');
            featureRows = diagnosticsRow('Features', 'No active provider', 'neutral');
        }
    }

    const mediaRows =
        diagnosticsRow("Now Playing provider", playback.provider ? ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(playback.provider) || playback.provider) : "None", playback.provider ? "good" : "neutral") +
        diagnosticsRow("Playback state", playback.state || "Idle", playback.state ? "good" : "neutral") +
        diagnosticsRow("Progress", Number.isFinite(playback.progressPercent) ? `${playback.progressPercent.toFixed(1)}%` : "—", "neutral") +
        diagnosticsRow(playback.provider === "youtube" ? "RYD ratio" : "TMDB rating", playback.hasRating ? "Available" : "Not available", playback.hasRating ? "good" : "neutral");

    const audioRows =
        diagnosticsRow("Audio capture", audio.active ? "Active" : "Idle / not sampled", audio.active ? "good" : "neutral") +
        diagnosticsRow("Offscreen audio", audio.offscreenDocumentAlive === null ? 'Not polled (Deep only)' : (audio.offscreenDocumentAlive ? "Alive" : "Not present"), audio.offscreenDocumentAlive === true ? 'good' : 'neutral') +
        diagnosticsRow("Capture provider", audio.provider ? ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(audio.provider) || audio.provider) : "—", "neutral") +
        diagnosticsRow("Processing", audio.active ? `${audio.profile || "normal"} · ${audio.percent || 100}%` : "—", "neutral");

    const targetBounds = displayTarget.bounds;
    const targetWorkArea = displayTarget.workArea;
    const plannedLayout = displayProfile.plannedLayout || {};
    const appliedGeometry = displayProfile.appliedGeometry || {};
    const plannedLayoutText = displayProfile.mode === "wide" && plannedLayout.left && plannedLayout.right
        ? `${plannedLayout.left.width}×${plannedLayout.left.height} + ${plannedLayout.right.width}×${plannedLayout.right.height}`
        : plannedLayout.full
            ? `${plannedLayout.full.width}×${plannedLayout.full.height} single surface`
            : "Unavailable";
    const appliedGeometryText = appliedGeometry.left && appliedGeometry.right
        ? `L ${appliedGeometry.left.left},${appliedGeometry.left.top} ${appliedGeometry.left.width}×${appliedGeometry.left.height} · R ${appliedGeometry.right.left},${appliedGeometry.right.top} ${appliedGeometry.right.width}×${appliedGeometry.right.height}`
        : "Unavailable";
    const environmentRows =
        diagnosticsRow("Platform", environment.platform || "Unknown", "neutral") +
        diagnosticsRow("Language", environment.language || "Unknown", "neutral") +
        diagnosticsRow("Viewport", environment.viewport ? `${environment.viewport.width}×${environment.viewport.height} @ ${environment.viewport.devicePixelRatio || 1}x` : "Unknown", "neutral") +
        diagnosticsRow("Screen", environment.screen?.width ? `${environment.screen.width}×${environment.screen.height}` : "Unknown", "neutral") +
        diagnosticsRow("Display API", displayProfile.apiAvailable ? "Available" : "Unavailable · legacy fallback", displayProfile.apiAvailable ? "good" : "neutral") +
        diagnosticsRow("Connected displays", displayProfile.displayCount ?? 0, "neutral") +
        diagnosticsRow("Profile reason", displayProfile.reason || "Unknown", "neutral") +
        diagnosticsRow("Target class", displayTarget.targetClass || "Unknown", displayProfile.supportedTarget ? "good" : "neutral") +
        diagnosticsRow("Target bounds", targetBounds ? `${targetBounds.left},${targetBounds.top} · ${targetBounds.width}×${targetBounds.height}` : "Unavailable", "neutral") +
        diagnosticsRow("Target work area", targetWorkArea ? `${targetWorkArea.left},${targetWorkArea.top} · ${targetWorkArea.width}×${targetWorkArea.height}` : "Unavailable", "neutral") +
        diagnosticsRow("Display zoom", displayTarget.displayZoomFactor ? `${displayTarget.displayZoomFactor}x` : "—", "neutral") +
        diagnosticsRow("Display DPI", displayTarget.dpiX && displayTarget.dpiY ? `${displayTarget.dpiX}×${displayTarget.dpiY}` : "—", "neutral") +
        diagnosticsRow("Applied geometry", appliedGeometryText, "neutral") +
        diagnosticsRow("Planned layout", plannedLayoutText, "neutral");

    const helperRows =
        diagnosticsRow("Titlebar helper", native.titlebarConnected ? "Connected" : "Unavailable", diagnosticsStatusClass(native.titlebarConnected)) +
        diagnosticsRow("Titlebar mode", native.titlebarVisibilityMode || "Unknown", "neutral") +
        diagnosticsRow("Settings state", native.titlebarSettingsOpen ? "Open" : "Closed", "neutral") +
        diagnosticsRow("Volume state", native.titlebarVolumeActive ? "Active" : "Idle", "neutral") +
        diagnosticsRow('Native protocol', native.titlebarProtocolReady ? `v${native.titlebarProtocolVersion || '?'} ready` : 'Not confirmed', native.titlebarProtocolReady ? 'good' : 'neutral') +
        diagnosticsRow('Titlebar sync', native.titlebarProviderSync?.phase || 'Not reported', native.titlebarProviderSync?.acknowledgedGeneration >= native.titlebarProviderSync?.generation ? 'good' : 'neutral') +
        diagnosticsRow("Discord helper", native.discordHelperConnected === null ? "Not polled (Deep only)" : (native.discordHelperConnected ? "Connected" : "Unavailable"), native.discordHelperConnected === true ? "good" : "neutral") +
        diagnosticsRow("Discord process", native.discordRunning === null ? "Not polled (Deep only)" : native.discordRunning ? (native.discordVisible ? "Running · visible" : "Running · parked") : "Not running", native.discordRunning ? "good" : "neutral");

    const settingsRows =
        diagnosticsRow("Settings loaded", settings.loaded ? "Yes" : "No", diagnosticsStatusClass(settings.loaded)) +
        diagnosticsRow("Settings keys", settings.keys ?? 0, "neutral") +
        diagnosticsRow("Changed from defaults", settings.modifiedFromDefaults ?? 0, "neutral") +
        diagnosticsRow("Sleep timer", sleep.active ? `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(sleep.provider) || sleep.provider} · ${sleep.mode}` : "Off", sleep.active ? "good" : "neutral");

    const manifestRows =
        diagnosticsRow("Manifest", manifest.manifestVersion ? `MV${manifest.manifestVersion}` : "Unknown", manifest.manifestVersion ? "good" : "neutral") +
        diagnosticsRow("Permissions", Array.isArray(manifest.permissions) ? manifest.permissions.length : 0, "neutral") +
        diagnosticsRow("Host permissions", Array.isArray(manifest.hostPermissions) ? manifest.hostPermissions.length : 0, "neutral");

    const generatedAt = snapshot.generatedAt
        ? new Date(snapshot.generatedAt).toLocaleString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
        : "—";
    const rawRows =
        diagnosticsRow("Format", snapshot.format || "stream-shell-diagnostics", "neutral") +
        diagnosticsRow("Schema", `v${snapshot.version || "?"}`, "neutral") +
        diagnosticsRow("Snapshot mode", snapshot.mode === "full" ? "Deep · live probes" : "Panel · cached health", "neutral") +
        diagnosticsRow("Generated", generatedAt, "neutral") +
        diagnosticsRow("Flight events", `${Number(flightRecorder.count) || 0}/${Number(flightRecorder.maxEvents) || 200}`, "neutral") +
        diagnosticsRow("Performance black box", "Daily JSONL · native titlebar helper", "neutral") +
        diagnosticsRow("Performance log folder", "%LOCALAPPDATA%\\StreamShell\\Logs", "neutral") +
        diagnosticsRow("Export", "Runtime (fast) / Deep (optional)", "good");

    settingsDiagnosticsContent.innerHTML =
        diagnosticsSection(
            "01",
            "Overview",
            "Cached runtime health and native claims: no expensive browser-wide probes when opening this panel.",
            diagnosticsCard("Runtime", runtimeRows) +
            diagnosticsCard("Windows", windowRows) +
            diagnosticsCard("Twitch A–D runtime", twitchRows + nativeClusterRow, "Native claims are real cached acknowledgements. Renderer heartbeat and join metrics require a Deep export.") +
            diagnosticsCard("Provider health", providerRows) +
            diagnosticsCard("Self-test", selfTestRows) +
            diagnosticsCard("IPC / Startup", snapshot.runtimeCounters ?
                diagnosticsRow('Focus events', snapshot.runtimeCounters.focusEvents ?? 0, 'good') +
                diagnosticsRow('Focus state cache', snapshot.runtimeCounters.focusCacheReady ? 'Ready' : 'Warming', snapshot.runtimeCounters.focusCacheReady ? 'good' : 'neutral') +
                diagnosticsRow('Window event queue', `${snapshot.runtimeCounters.eventQueuePending ?? 0} pending · ${snapshot.runtimeCounters.eventQueueRunning ? 'running' : 'idle'}`, 'neutral') +
                diagnosticsRow('Transitions', `${snapshot.runtimeCounters.transitionWaiters ?? 0} waiting · ${snapshot.runtimeCounters.transitionActive || 'idle'}`, 'neutral') +
                diagnosticsRow('Renderer handoff', snapshot.runtimeCounters.rendererLaunchKind || 'none', 'neutral') +
                diagnosticsRow('Native recovery audit', snapshot.runtimeCounters.nativeSlowAuditDeferred ? 'Idle · paused' : 'Enabled', snapshot.runtimeCounters.nativeSlowAuditDeferred ? 'neutral' : 'good') +
                diagnosticsRow('Skipped idle audits', snapshot.runtimeCounters.nativeSlowAuditSkippedUnmanaged ?? 0, 'neutral') :
                diagnosticsRow('IPC counters', 'Not sampled', 'neutral')),
            "overview"
        ) +
        diagnosticsSection(
            "02",
            "Active provider",
            activeProviderName ? `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(activeProviderName) || activeProviderName} content/runtime state and targeted recovery.` : "No provider is currently active.",
            diagnosticsCard("Provider state", activeRows, "", "settings-diagnostics-provider-state-card") +
            diagnosticsSafeModeCard(activeProviderName, activeProviderPage) +
            diagnosticsRepairCard(activeProviderName, activeProviderPage),
            "active"
        ) +
        diagnosticsSection(
            "03",
            "Playback / Resume",
            "Current media state, provider resume path and audio processing are kept together.",
            diagnosticsCard("Playback", mediaRows) +
            diagnosticsCard("Resume", resumeRows) +
            diagnosticsCard("Audio chain", audioRows),
            "playback"
        ) +
        diagnosticsSection(
            "04",
            "Provider features",
            "Provider-specific feature state plus the shared Provider API capability contract.",
            diagnosticsCard("Active provider features", featureRows, "", "settings-diagnostics-feature-card") +
            diagnosticsCapabilityMatrix(providerStates, selfTest),
            "features"
        ) +
        diagnosticsSection(
            "05",
            "Event timeline",
            "Session timeline plus permanent performance incidents (when the native titlebar helper is updated). Files: %LOCALAPPDATA%\\StreamShell\\Logs.",
            diagnosticsTimelineCard(flightRecorder),
            "timeline"
        ) +
        diagnosticsSection(
            "06",
            "Environment / Helpers",
            "Browser environment, native helpers, manifest surface and settings state.",
            diagnosticsCard("Environment", environmentRows) +
            diagnosticsCard("Native integrations", helperRows) +
            diagnosticsCard("Manifest", manifestRows) +
            diagnosticsCard("Settings", settingsRows),
            "system"
        ) +
        diagnosticsSection(
            "07",
            "Raw / Export",
            "Snapshot metadata only. The complete structured payload remains in the JSON export.",
            diagnosticsCard("Raw snapshot", rawRows, "Use the download action in the Diagnostics header for the complete JSON payload.", "settings-diagnostics-raw-card"),
            "raw"
        );
}

function setDiagnosticsStatus(text) {
    if (!settingsDiagnosticsStatus) return;
    settingsDiagnosticsStatus.textContent = text || "";
}

// Diagnostics panel hydration is an EXPLICIT user action. Cache is painted
// first; only the selected provider gets one direct content-script request.
// No window enumeration, script injection or native IPC. Never poll.
let settingsDiagnosticsPanelEpoch = 0;
let settingsDiagnosticsSnapshot = null;
let settingsDiagnosticsCloseTimer = null;
let settingsDiagnosticsPanelProbePending = false;
function settingsDiagnosticsBounded(promise, ms) {
    return Promise.race([
        promise,
        new Promise(resolve => setTimeout(() => resolve(null), ms))
    ]);
}
async function hydrateActiveProviderDiagnostics(snapshot, epoch) {
    if (settingsDiagnosticsPanelProbePending || !diagnosticsIsOpen()) return;
    const provider = snapshot?.shell?.activeProvider;
    const windowId = snapshot?.shell?.providerWindows?.[provider]?.windowId;
    if (!provider || !Number.isInteger(windowId)) return;
    // Never add renderer diagnostics pressure during a startup handoff.
    if (snapshot.runtimeCounters?.transitionActive ||
        (snapshot.runtimeCounters?.transitionWaiters || 0) > 0) return;
    settingsDiagnosticsPanelProbePending = true;
    try {
        const tabs = await settingsDiagnosticsBounded(
            chrome.tabs.query({ windowId, active: true }), 1100);
        const tabId = tabs?.find(tab => Number.isInteger(tab?.id))?.id;
        if (!Number.isInteger(tabId)) return;
        const page = await settingsDiagnosticsBounded(
            chrome.tabs.sendMessage(tabId, { type: 'stream-shell-provider-diagnostics' }),
            1600);
        if (page?.ok !== true || epoch !== settingsDiagnosticsPanelEpoch ||
            !diagnosticsIsOpen()) return;
        const entry = snapshot.shell.providerWindows[provider];
        if (!entry || entry.windowId !== windowId) return;
        entry.page = page;
        entry.alive = true;
        entry.liveProbe = true;
        entry.tab = { id: tabId };
        settingsDiagnosticsSnapshot = snapshot;
        renderSettingsDiagnostics(snapshot);
        setDiagnosticsStatus('Cached health + live ' +
            ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider) + ' probe · ' +
            new Date().toLocaleTimeString());
    } catch {
        // A timeout or inaccessible content script is "not probed", not a
        // failed provider. The previously rendered cache stays on screen.
    } finally {
        settingsDiagnosticsPanelProbePending = false;
        if (epoch === settingsDiagnosticsPanelEpoch && diagnosticsIsOpen() &&
            !snapshot.shell.providerWindows[provider]?.liveProbe) {
            setDiagnosticsStatus('Cached health · provider live probe not available');
        }
    }
}

async function refreshSettingsDiagnostics() {
    const epoch = ++settingsDiagnosticsPanelEpoch;
    setDiagnosticsStatus("Refreshing cached health…");
    renderSettingsDiagnostics(null);
    const startedAt = performance.now();

    try {
        const snapshot = await collectSettingsDiagnostics({ full: false });
        if (epoch !== settingsDiagnosticsPanelEpoch) return;
        settingsDiagnosticsSnapshot = snapshot;
        renderSettingsDiagnostics(settingsDiagnosticsSnapshot);
        const elapsedMs = Math.max(0, Math.round(performance.now() - startedAt));
        setDiagnosticsStatus(`Cached health · ${elapsedMs}ms · active provider probe pending`);
        // Render first. Probe the active provider once, separately, *after*
        // the panel is already usable. Do not block the open/refresh action.
        void hydrateActiveProviderDiagnostics(settingsDiagnosticsSnapshot, epoch);
    } catch {
        if (epoch !== settingsDiagnosticsPanelEpoch) return;
        settingsDiagnosticsSnapshot = null;
        settingsDiagnosticsContent.innerHTML = `
            <div class="settings-diagnostics-loading settings-diagnostics-error">
                <strong>Diagnostics could not be collected.</strong>
            </div>
        `;
        setDiagnosticsStatus("Failed");
    }
}

function diagnosticsIsOpen() {
    return Boolean(
        settingsDiagnosticsOverlay &&
        !settingsDiagnosticsOverlay.hidden &&
        settingsDiagnosticsOverlay.classList.contains("visible")
    );
}

function openSettingsDiagnostics() {
    if (!settingsDiagnosticsOverlay) return;

    if (settingsDiagnosticsCloseTimer) {
        clearTimeout(settingsDiagnosticsCloseTimer);
        settingsDiagnosticsCloseTimer = null;
    }

    settingsDiagnosticsOverlay.hidden = false;
    settingsCenter?.classList.add("diagnostics-open");
    requestAnimationFrame(() => {
        if (!settingsDiagnosticsOverlay.hidden && settingsDiagnosticsCloseTimer === null) {
            settingsDiagnosticsOverlay.classList.add("visible");
        }
    });

    refreshSettingsDiagnostics();
}

function closeSettingsDiagnostics() {
    ++settingsDiagnosticsPanelEpoch;
    if (!settingsDiagnosticsOverlay) return;

    settingsDiagnosticsOverlay.classList.remove("visible");

    if (settingsDiagnosticsCloseTimer) {
        clearTimeout(settingsDiagnosticsCloseTimer);
    }

    settingsDiagnosticsCloseTimer = setTimeout(() => {
        if (!settingsDiagnosticsOverlay.classList.contains("visible")) {
            settingsDiagnosticsOverlay.hidden = true;
            settingsCenter?.classList.remove("diagnostics-open");
        }
        settingsDiagnosticsCloseTimer = null;
    }, 220);
}

async function exportSettingsDiagnostics(deep = false) {
    setDiagnosticsStatus(deep ? "Collecting deep export…" : "Exporting lightweight runtime log…");
    const snapshot = await collectSettingsDiagnostics({ full: deep });
    const payload = {
        ...snapshot
    };

    const blob = new Blob(
        [JSON.stringify(payload, null, 2)],
        { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `StreamShell-${deep ? 'deep' : 'runtime'}-${snapshot.extensionVersion}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setDiagnosticsStatus(deep ? "Deep export completed" : "Runtime log exported");
}

function renderYouTubeSettings(section) {
    if (section === "appearance") {
        return settingsPage(
            "Appearance",
            settingsSubgroup(
                "Dashboard",
                settingSwitch(
                    "streamShellYoutubeThemeEnabled",
                    "Stream Shell background",
                    "Use the custom YouTube wallpaper and transparent shell surfaces."
                )
            )
        );
    }

    if (section === "player") {
        return settingsPage(
            "Player",
            settingsSubgroup(
                "Display-specific player",
                renderDisplayTargetScopeRow(
                    "Windowed fullscreen and its quick actions are stored separately for 32:9, 16:9 and 16:10."
                ) +
                settingSwitch(
                    "streamShellWindowedPlayer_youtube",
                    "Windowed fullscreen",
                    "Fill the Stream Shell provider pane with the YouTube player."
                ) +
                settingSwitch(
                    "streamShellYoutubeExtrasEnabled",
                    "Fullscreen quick actions",
                    "Show YouTube's Like, Dislike, Share and More actions in windowed fullscreen."
                )
            )
        );
    }

    if (section === "playback") {
        return settingsPage(
            "Playback",
            settingsSubgroup(
                "Speed",
                settingSelect(
                    playbackSpeedKey("youtube"),
                    "Default playback speed",
                    "Keep the provider at this speed while a video is playing.",
                    [
                        ["0.5", "0.5x"],
                        ["0.75", "0.75x"],
                        ["1", "1.0x"],
                        ["1.25", "1.25x"],
                        ["1.5", "1.5x"],
                        ["1.75", "1.75x"],
                        ["2", "2.0x"]
                    ]
                )
            ) +
            settingsSubgroup(
                "Windowed fullscreen",
                renderDisplayTargetScopeRow(
                    "The double-click gesture is stored separately for 32:9, 16:9 and 16:10."
                ) +
                settingSwitch(
                    "streamShellDoubleClickWindowed_youtube",
                    "Double-click windowed fullscreen",
                    "Double-click the player to toggle Stream Shell's windowed fullscreen mode."
                )
            ) +
            settingsSubgroup(
                "Loop",
                settingSwitch(
                    "streamShellYoutubeLoopEnabled",
                    "Override loop behavior",
                    "Control looping separately for regular videos and Shorts. Turn this off to use YouTube's normal behavior."
                ) +
                settingDependentSwitch(
                    "streamShellYoutubeLoopVideos",
                    "Regular videos",
                    "Loop regular YouTube videos when the override is enabled.",
                    settingValue("streamShellYoutubeLoopEnabled") === true
                ) +
                settingDependentSwitch(
                    "streamShellYoutubeLoopShorts",
                    "Shorts",
                    "Loop Shorts when the override is enabled.",
                    settingValue("streamShellYoutubeLoopEnabled") === true
                )
            ),
            "Playback speed and loop behavior remain provider-wide; only the Windowed Fullscreen gesture is target-specific.",
            "three"
        );
    }

    if (section === "automation") {
        return settingsPage(
            "Automation",
            settingsSubgroup(
                "Continuous playback",
                settingSwitch(
                    "streamShellYoutubeKeepPlaying",
                    "Keep Playing",
                    "Dismiss YouTube's inactivity confirmation and resume the video."
                )
            ) +
            renderSleepTimerSubgroup("youtube"),
            "Ordinary user pauses are left alone.",
            "two"
        );
    }

    if (section === "subtitles") {
        return renderSubtitleSettings("youtube");
    }

    if (section === "audio") {
        return renderVolumeSettings("youtube");
    }

    if (section === "quality") {
        return settingsPage(
            "Automatic quality",
            settingsSubgroup(
                "Playback quality",
                settingSwitch(
                    "streamShellYoutubeQualityEnabled",
                    "Set video quality automatically",
                    "Apply the preferred quality after navigation and when a video loads."
                ) +
                settingSelect(
                    "streamShellYoutubeQuality",
                    "Preferred quality",
                    "1080p is the current default; lower qualities are used when the video does not offer it.",
                    [
                        ["auto", "Auto"],
                        ["highest", "Highest available"],
                        ["highres", "4320p · 8K"],
                        ["hd2160", "2160p · 4K"],
                        ["hd1440", "1440p"],
                        ["hd1080", "1080p · HD"],
                        ["hd720", "720p · HD"],
                        ["large", "480p"],
                        ["medium", "360p"],
                        ["small", "240p"],
                        ["tiny", "144p"]
                    ]
                ),
                "Used automatically whenever a YouTube video starts."
            )
        );
    }

    if (section === "upload-date") {
        return settingsPage(
            "Upload date",
            settingsSubgroup(
                "Display",
                settingSwitch(
                    "streamShellYoutubeUploadDateEnabled",
                    "Show exact upload date",
                    "Replace YouTube's vague date label when a timestamp is available."
                ) +
                settingSelect(
                    "streamShellYoutubeUploadDateFormat",
                    "Date style",
                    "All styles use a 12-hour clock when a time is available.",
                    [
                        ["friendly", "Aug 28, 2026 · 5:12 PM"],
                        ["numeric", "08/28/2026 · 5:12 PM"],
                        ["iso", "2026-08-28 · 5:12 PM"]
                    ]
                )
            ) +
            settingsSubgroup(
                "Fresh uploads",
                settingSwitch(
                    "streamShellYoutubeUploadDateRelativeEnabled",
                    "Keep relative wording",
                    "Very recent videos can stay as “x hours ago” before switching to the exact date."
                ) +
                settingNumber(
                    "streamShellYoutubeUploadDateRelativeDays",
                    "Relative window",
                    "Number of days before the exact date takes over.",
                    0,
                    30,
                    "days"
                )
            ),
            "",
            "two"
        );
    }

    if (section === "auto-like") {
        const trigger = String(
            settingValue("streamShellYoutubeAutoLikeTrigger")
        );

        const threshold = trigger === "seconds"
            ? settingNumber(
                "streamShellYoutubeAutoLikeSeconds",
                "Elapsed seconds",
                "Like after this many seconds of playback.",
                1,
                7200,
                "sec"
            )
            : settingNumber(
                "streamShellYoutubeAutoLikePercent",
                "Video watched",
                "Like after this percentage of the video has played.",
                1,
                100,
                "%"
            );

        return settingsPage(
            "Auto Like",
            settingsSubgroup(
                "Automatic likes",
                settingSwitch(
                    "streamShellYoutubeAutoLikeEnabled",
                    "Auto Like videos",
                    "Automatically like videos after the selected threshold."
                )
            ) +
            settingsSubgroup(
                "Like after",
                settingSegmented(
                    "streamShellYoutubeAutoLikeTrigger",
                    "Threshold type",
                    "Choose whether the threshold uses watch percentage or elapsed time.",
                    [
                        ["percent", "Percent"],
                        ["seconds", "Seconds"]
                    ]
                ) +
                threshold
            ) +
            settingsSubgroup(
                "Scope & behavior",
                settingSwitch(
                    "streamShellYoutubeAutoLikeShorts",
                    "Apply to Shorts",
                    "Use the same threshold for the active Shorts player."
                ) +
                settingSwitch(
                    "streamShellYoutubeAutoLikeSubscribedOnly",
                    "Subscribed channels only",
                    "Leave disabled to treat every channel the same."
                ) +
                settingSwitch(
                    "streamShellYoutubeAutoLikeWaitForAds",
                    "Wait for ads to finish",
                    "Never fire the Like action while YouTube reports an active ad."
                )
            ),
            "Configure when Auto Like runs and where it applies.",
            "three"
        );
    }

    if (section === "cleanup") {
        const cleanupGroup = (title, note, items) =>
            settingsSubgroup(
                title,
                items.map(
                    ([key, label, description]) =>
                        settingSwitch(key, label, description)
                ).join(""),
                note
            );

        return settingsPage(
            "YouTube cleanup",
            settingsColumn(
                cleanupGroup(
                    "Feeds & recommendations",
                    "Hide feeds, recommendations and end-screen suggestions.",
                    [
                        ["streamShellYoutubeCleanupHideHomeFeed", "Hide Home Feed", "Remove the homepage feed."],
                        ["streamShellYoutubeCleanupHideHomePromotions", "Hide Home Promotions", "Remove YouTube featured, statement and promotional hero banners from Home."],
                        ["streamShellYoutubeCleanupHidePlayables", "Hide Playables", "Remove YouTube Playables / instant-game shelves and navigation entries."],
                        ["streamShellYoutubeCleanupHideVideoSidebar", "Hide Video Sidebar", "Remove the entire watch-page secondary column."],
                        ["streamShellYoutubeCleanupHideRecommended", "Hide Recommended", "Hide recommendation items beside videos."],
                        ["streamShellYoutubeCleanupHideMixes", "Hide Mixes", "Hide YouTube Mix / radio items."],
                        ["streamShellYoutubeCleanupHideEndScreenFeed", "Hide End Screen Feed", "Remove the end-screen feed."],
                        ["streamShellYoutubeCleanupHideEndScreenCards", "Hide End Screen Cards", "Remove individual end-screen cards."]
                    ]
                ) +
                cleanupGroup(
                    "Search",
                    "Hide unrelated shelves mixed into search results.",
                    [
                        ["streamShellYoutubeCleanupHideInaptSearchResults", "Hide Inapt Search Results", "Remove shelf-style detours mixed into search results."]
                    ]
                )
            ) +
            settingsColumn(
                cleanupGroup(
                    "Watch page",
                    "Hide optional panels and extras on watch pages.",
                    [
                        ["streamShellYoutubeCleanupHideLiveChat", "Hide Live Chat", "Hide live chat frames."],
                        ["streamShellYoutubeCleanupHidePlaylist", "Hide Playlist", "Hide the watch-page playlist panel."],
                        ["streamShellYoutubeCleanupHideFundraiser", "Hide Fundraiser", "Hide donation and fundraiser shelves."],
                        ["streamShellYoutubeCleanupHideTranscriptChapters", "Hide Transcript / Chapters", "Hide transcript and chapter engagement panels."],
                        ["streamShellYoutubeCleanupHideComments", "Hide Comments", "Remove the comments section."],
                        ["streamShellYoutubeCleanupHideProfilePhotos", "Hide Profile Photos", "Hide channel/profile avatars in YouTube content."],
                        ["streamShellYoutubeCleanupHideMerch", "Hide Merch, Tickets, Offers", "Remove merch, ticket and product shelves."],
                        ["streamShellYoutubeCleanupHideVideoInfo", "Hide Video Info", "Hide description and lower metadata blocks."]
                    ]
                )
            ) +
            settingsColumn(
                cleanupGroup(
                    "Navigation & header",
                    "Hide items from YouTube’s header and navigation.",
                    [
                        ["streamShellYoutubeCleanupHideTopHeader", "Hide Top Header", "Remove YouTube's masthead."],
                        ["streamShellYoutubeCleanupHideNotifications", "Hide Notifications", "Remove the notification button."],
                        ["streamShellYoutubeCleanupHideExploreTrending", "Hide Explore / Trending", "Hide Explore and Trending navigation entries."],
                        ["streamShellYoutubeCleanupHideMoreFromYouTube", "Hide More from YouTube", "Remove the More from YouTube guide section."],
                        ["streamShellYoutubeCleanupHideShortsTab", "Hide Shorts Tab", "Hide Shorts navigation entries."],
                        ["streamShellYoutubeCleanupHideSubscriptions", "Hide Subscriptions", "Hide the Subscriptions navigation entry."]
                    ]
                ) +
                cleanupGroup(
                    "Playback",
                    "Control autoplay and legacy annotation elements.",
                    [
                        ["streamShellYoutubeCleanupDisableAutoplay", "Disable Autoplay", "Keep YouTube's player autoplay toggle off."],
                        ["streamShellYoutubeCleanupDisableAnnotations", "Disable Annotations", "Hide legacy annotation/card teaser surfaces."]
                    ]
                )
            ),
            "Choose which parts of YouTube to hide or disable.",
            "columns-three"
        );
    }

    return "";
}

function providerSafeModeSettingKey(provider) {
    return `streamShellProviderSafeMode_${provider}`;
}

function renderProviderSafeModeSettings(provider) {
    const label = (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider;

    return settingsPage(
        "Safe mode",
        settingsSubgroup(
            "Provider isolation",
            settingSwitch(
                providerSafeModeSettingKey(provider),
                `${label} Safe Mode`,
                "Temporarily suppress Stream Shell's provider-specific DOM/UI features while keeping Provider API, Continue/Resume, Now Playing and Diagnostics active."
            )
        ),
        "Your normal provider feature settings are preserved and restored when Safe Mode is disabled."
    );
}

function settingsSectionLabel(provider, section) {
    return (SETTINGS_SECTIONS[provider] || [])
        .find(([id]) => id === section)?.[1] ||
        section;
}

function renderSettingsSearchResults(provider, query) {
    const normalized = String(query || "").trim().toLowerCase();

    if (!normalized) {
        return `
            <div class="settings-search-empty">
                <strong>Search ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider}</strong>
                <span>Type a setting, behavior or feature name to jump straight to it.</span>
            </div>
        `;
    }

    const words = normalized.split(/\s+/).filter(Boolean);
    const matches = [
        ...(SETTINGS_SEARCH_ITEMS[provider] || [])
    ]
        .filter(([section, title, keywords]) => {
            const haystack = `${settingsSectionLabel(provider, section)} ${title} ${keywords}`.toLowerCase();
            return words.every(word => haystack.includes(word));
        })
        .slice(0, 30);

    if (!matches.length) {
        return `
            <div class="settings-search-empty">
                <strong>No matching settings</strong>
                <span>Try a broader term such as “volume”, “subtitle”, “skip”, “loop” or “quality”.</span>
            </div>
        `;
    }

    return matches.map(([section, title, keywords]) => {
        const label = settingsSectionLabel(provider, section);
        const hint = String(keywords || "")
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 7)
            .join(" ");

        return `
            <button
                type="button"
                class="settings-search-result"
                data-settings-search-section="${section}"
            >
                <span class="settings-search-result-copy">
                    <strong>${title}</strong>
                    <span>${label}${hint ? ` · ${hint}` : ""}</span>
                </span>
                <span class="settings-search-result-arrow" aria-hidden="true">›</span>
            </button>
        `;
    }).join("");
}

function renderSettingsSearch(provider) {
    return `
        <section class="settings-group settings-group-page settings-search-page">
            <div class="settings-group-heading">
                <h2>Search</h2>
                <p>Find settings for ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} without hunting through every section.</p>
            </div>

            <div class="settings-search-box">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5"></circle>
                    <path d="M16 16L21 21"></path>
                </svg>
                <input
                    id="settings-search-input"
                    class="settings-search-input"
                    type="search"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="Search ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} settings…"
                    aria-label="Search ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} settings"
                >
            </div>

            <div
                id="settings-search-results"
                class="settings-search-results"
            >${renderSettingsSearchResults(provider, settingsSearchQuery)}</div>
        </section>
    `;
}

function updateSettingsSearchResults() {
    const results = document.getElementById("settings-search-results");
    if (!results) return;
    results.innerHTML = renderSettingsSearchResults(settingsProvider, settingsSearchQuery);
}

function renderYoutubeBlocklistSettings() {
    return `<section class="settings-group settings-group-page ss-filter-page" data-youtube-blocklist>
        <div class="settings-group-heading ss-filter-heading"><h2>Filter lists</h2><div class="ss-filter-actions">
        <label class="ss-filter-enable">Enable lists<span class="settings-switch"><input type="checkbox" role="switch" data-blocklist-enabled><span aria-hidden="true"></span></span></label>
        <button type="button" class="settings-provider-registry-move" data-blocklist-import>Import JSON list</button></div></div>
        <p data-blocklist-status role="status"></p><div data-blocklist-lists></div>
        <p class="ss-filter-help">Each import adds a separate list. Remove takes priority when lists overlap; otherwise the first matching list supplies the blur text.</p>
        <div class="ss-filter-list-row">
        <label class="settings-switch"><input type="checkbox" role="switch" data-members-enabled aria-label="Enable members-only filter"><span aria-hidden="true"></span></label>
        <span class="ss-filter-title">Members-only content</span>
        <select data-members-mode aria-label="Members-only filter action"><option value="blur">Blur</option><option value="remove">Remove</option></select>
        <input type="text" data-members-text maxlength="80" placeholder="Members only" aria-label="Members-only blur label">
        <span aria-hidden="true"></span></div>
        <input type="file" accept=".json,application/json" data-blocklist-file hidden></section>`;
}
async function mountYoutubeBlocklistSettings(root) {
    const host=root.querySelector('[data-youtube-blocklist]'); if(!host)return;
    const status=host.querySelector('[data-blocklist-status]'), file=host.querySelector('[data-blocklist-file]'), enabled=host.querySelector('[data-blocklist-enabled]');
    let busy=false, lastState=null;
    async function api(action,payload={}) {
        if(busy)return; busy=true;
        host.querySelectorAll('button,input,select').forEach(el=>el.disabled=true);
        try {
            const result=await chrome.runtime.sendMessage({...payload,type:'youtube-blocklist-api',action});
            if(!result?.ok)throw Error(result?.error || 'Filter service unavailable.');
            render(result.state);status.textContent='';
        } catch(error){status.textContent=error.message;}
        finally {busy=false;host.querySelectorAll('button,input,select').forEach(el=>el.disabled=false);host.querySelector('[data-members-text]').disabled=lastState?.members?.mode==='remove';}
    }
    function render(state) {
        lastState=state;
        host.querySelector('[data-members-enabled]').checked=state.members.mode!=='off';
        host.querySelector('[data-members-mode]').value=state.members.mode==='remove'?'remove':'blur';
        host.querySelector('[data-members-text]').style.visibility=state.members.mode==='remove'?'hidden':'';
        host.querySelector('[data-members-text]').value=state.members.text;
        host.querySelector('[data-members-mode]').dispatchEvent(new Event('change'));
        enabled.checked=state.enabled;
        const list=host.querySelector('[data-blocklist-lists]');list.replaceChildren();
        for(const entry of state.lists){
            const row=document.createElement('div');row.className='ss-filter-list-row';
            const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=entry.enabled;toggle.setAttribute('aria-label','Enable '+entry.list.title);
            const toggleWrap=document.createElement('label');toggleWrap.className='settings-switch';toggle.setAttribute('role','switch');const track=document.createElement('span');track.setAttribute('aria-hidden','true');toggleWrap.append(toggle,track);
            const title=document.createElement('span');title.className='ss-filter-title';title.textContent=`${entry.list.title} · ${entry.list.channels.length} channels`;
            const mode=document.createElement('select');mode.setAttribute('aria-label','Filter action');
            for(const [value,label] of [['blur','Blur'],['remove','Remove']]){const option=document.createElement('option');option.value=value;option.textContent=label;mode.append(option);}mode.value=entry.mode;
            const text=document.createElement('input');text.type='text';text.maxLength=200;text.value=entry.text;text.placeholder='Blur label';text.setAttribute('aria-label','Blur label');text.disabled=entry.mode==='remove';text.style.visibility=entry.mode==='remove'?'hidden':'';
            const remove=document.createElement('button');remove.type='button';remove.className='settings-provider-registry-move ss-filter-delete';remove.setAttribute('aria-label','Delete '+entry.list.title);remove.textContent='×';remove.title='Delete list';
            toggle.onchange=()=>api('update',{listId:entry.id,enabled:toggle.checked});
            mode.onchange=()=>api('update',{listId:entry.id,mode:mode.value,text:text.value});
            text.onchange=()=>api('update',{listId:entry.id,text:text.value});
            remove.onclick=()=>api('remove',{listId:entry.id});
            row.append(toggleWrap,title,mode,text,remove);list.append(row);
        }
        if(!state.lists.length)list.textContent='No filter lists imported.';
    }
    host.querySelector('[data-blocklist-import]').onclick=()=>file.click();
    file.onchange=async()=>{const selected=file.files[0];if(!selected)return;try{if(selected.size>5*1024*1024)throw Error('Maximum JSON size is 5 MB.');await api('import',{data:JSON.parse(await selected.text())});}catch(e){status.textContent=e.message;}file.value='';};
    enabled.onchange=()=>api('enable',{enabled:enabled.checked});
    const membersMode=host.querySelector('[data-members-mode]'), membersText=host.querySelector('[data-members-text]');
    const saveMembers=()=>{if(!busy)api('members',{mode:host.querySelector('[data-members-enabled]').checked?membersMode.value:'off',text:membersText.value});};
    host.querySelector('[data-members-enabled]').onchange=saveMembers;
    membersMode.onchange=saveMembers;membersText.onchange=saveMembers;
    await api('get');
}
/* Personal notes belong to one provider/category, with no prefilled content. */
const settingsPageNoteDrafts = new Map();
function appendSettingsNoteText(container, value) {
    // Build DOM nodes, never interpret user notes as HTML.
    const pattern = /(?:https?:\/\/|www\.)[^\s<>]+|\b(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?:\/[^\s<>]*)?/gi;
    let offset = 0;
    for (const match of value.matchAll(pattern)) {
        container.append(document.createTextNode(value.slice(offset, match.index)));
        const text = match[0];
        const link = document.createElement("a");
        link.textContent = text;
        link.href = /^https?:\/\//i.test(text) ? text : "https://" + text;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        container.append(link);
        offset = match.index + text.length;
    }
    container.append(document.createTextNode(value.slice(offset)));
}
async function mountSettingsPageNote(root, provider, section) {
    const host = root.querySelector("[data-settings-page-note]");
    const edit = root.querySelector("[data-settings-note-edit]");
    const key = "streamShellSettingsPageNote:" + provider + ":" + section;
    let saved = "";
    let editing = false;
    let loading = true;
    edit.disabled = true;
    function preview() {
        editing = false;
        host.replaceChildren();
        host.hidden = !saved.trim();
        if (saved.trim()) appendSettingsNoteText(host, saved);
        edit.setAttribute("aria-expanded", "false");
    }
    function editor() {
        if (loading || editing) return;
        editing = true;
        host.hidden = false;
        host.replaceChildren();
        edit.setAttribute("aria-expanded", "true");
        const field = document.createElement("textarea");
        field.rows = 3;
        field.maxLength = 12000;
        field.setAttribute("aria-label", "Page note");
        field.placeholder = "Your notes and links…";
        field.value = settingsPageNoteDrafts.get(key) ?? saved;
        field.addEventListener("input", () => settingsPageNoteDrafts.set(key, field.value));
        const actions = document.createElement("div");
        actions.className = "settings-note-actions";
        const status = document.createElement("span");
        status.setAttribute("role", "status");
        const save = document.createElement("button");
        save.type = "button"; save.textContent = "Save";
        const cancel = document.createElement("button");
        cancel.type = "button"; cancel.textContent = "Cancel";
        save.addEventListener("click", async () => {
            save.disabled = cancel.disabled = true;
            try {
                const value = field.value;
                await chrome.storage.local.set({[key]: value});
                saved = value;
                settingsPageNoteDrafts.delete(key);
                preview();
            } catch {
                status.textContent = "Could not save. Please try again.";
                save.disabled = cancel.disabled = false;
            }
        });
        cancel.addEventListener("click", () => { settingsPageNoteDrafts.delete(key); preview(); });
        field.addEventListener("keydown", event => {
            if (event.key === "Escape") { event.stopPropagation(); cancel.click(); }
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); save.click(); }
        });
        actions.append(status, cancel, save);
        host.append(field, actions);
        field.focus();
    }
    edit.addEventListener("click", editor);
    try {
        const stored = await chrome.storage.local.get(key);
        if (!host.isConnected) return;
        saved = typeof stored[key] === "string" ? stored[key] : "";
        loading = false; edit.disabled = false;
        preview();
        if (settingsPageNoteDrafts.has(key)) editor();
    } catch {
        edit.title = "Could not load page note. Reopen this category to retry.";
    }
}

let openingSubscriptionSettings = false;

async function openRequestedSubscriptionSettings() {
    if (openingSubscriptionSettings) return;
    const stored = await chrome.storage.local.get("streamShellOpenSubscriptionSettings");
    if (openingSubscriptionSettings || !stored.streamShellOpenSubscriptionSettings) return;

    openingSubscriptionSettings = true;
    try {
        await openSettingsCenter("general");
        selectSettingsSection("subscriptions");
        await chrome.storage.local.remove("streamShellOpenSubscriptionSettings");
    } finally {
        openingSubscriptionSettings = false;
    }
}

function showSubscriptionSaveError(error) {
    const feedback = document.querySelector("#subscription-settings-feedback");
    if (feedback) feedback.textContent = "Unable to save: " + error.message;
}

chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.streamShellOpenSubscriptionSettings?.newValue) {
        openRequestedSubscriptionSettings().catch(() => {});
    }
    if (!changes.streamShellSubscriptionFinance) return;

    cacheSubscriptionFinance(changes.streamShellSubscriptionFinance.newValue);
    if (!settingsCenterIsOpen() || settingsProvider !== "general" || settingsSection !== "subscriptions") return;

    for (const input of document.querySelectorAll("[data-subscription-finance]")) {
        if (document.activeElement === input) continue;
        const item = getCachedSubscriptionFinanceItem(input.dataset.subscriptionId) || {};
        input.value = input.dataset.subscriptionFinance === "cadence"
            ? (item.cadence || "monthly")
            : ((item.amountCents || 0) / 100).toFixed(2);
    }
});

document.addEventListener("change", event => {
    const input = event.target.closest?.("[data-subscription-field]");
    if (!input) return;

    const {subscriptionId: id, subscriptionField: field} = input.dataset;
    const value = field === "visible" ? input.checked : input.value;
    if (field === "url" && value && !(0, ssDashboardPorts.shared.streamShellValidatedCustomUrl)(value)) {
        input.setCustomValidity("Enter a valid HTTPS URL.");
        input.reportValidity();
        return;
    }

    input.setCustomValidity("");
    (0, ssDashboardPorts.subscriptions.saveSubscriptionConfigField)(id, field, value)
        .then(cacheSubscriptionConfig)
        .catch(showSubscriptionSaveError);
}, true);

document.addEventListener("change", event => {
    const input = event.target.closest?.("[data-subscription-finance]");
    if (!input) return;
    if (!input.checkValidity()) {
        input.reportValidity();
        return;
    }

    const {subscriptionId: id, subscriptionFinance: field} = input.dataset;
    const value = field === "amountCents" ? Number(input.value) * 100 : input.value;
    (0, ssDashboardPorts.shared.updateSubscriptionFinanceItem)(id, field, value)
        .catch(showSubscriptionSaveError);
}, true);
let settingsCategoryOrder = {};
function renderSettingsContent() {
    if (!settingsContent) {
        return;
    }

    if (settingsCenter) {
        settingsCenter.dataset.settingsSection = settingsSection;
    }

    let html = "";

    if (settingsSection === "search") {
        html = renderSettingsSearch(settingsProvider);
    }

    if (settingsSection === "display") {
        html = renderDisplaySettings();
    }

    if (settingsProvider === "general" && settingsSection === "subscriptions") {
        html = settingsSubgroup("Subscriptions", (0, ssDashboardPorts.subscriptions.renderSubscriptionSettingsPage)(
            (0, ssDashboardPorts.providers.getStreamShellProviderRegistry)(),
            getCachedSubscriptionConfig(),
            cloneSettingsCacheValue(settingsValues.streamShellSubscriptionFinance?.items) || {},
            escapeSettingsHtml
        ));
    }

    if (settingsProvider === "general" && settingsSection === "providers") {
        html = renderProviderRegistrySettings();
    }

    if (settingsProvider === "general" && settingsSection === "seven-seas") {
        html = settingsPage("The Seven Seas", settingsSubgroup("Optional third-party integrations",
            settingSwitch("streamShellSevenSeasAcknowledged",
                "I acknowledge the existence of the seven seas",
                "Unlock optional FMHY discovery and Mangayomi integration. Future integrations such as Stremio can use this same gate.") +
            `<p class="ss-seven-seas-disclaimer">Third-party tools and sources may contain material shared without permission. Stream Shell neither verifies nor endorses such content. By enabling this option you acknowledge that you are responsible for the sources and content you choose to access, and for complying with applicable rules. This switch does not itself grant permission to use any content.</p>` +
            `<p class="ss-seven-seas-status">${settingValue("streamShellSevenSeasAcknowledged") === true
                ? "Unlocked: FMHY and Mangayomi can be enabled in their respective controls."
                : "Locked: FMHY searches and Mangayomi actions are disabled, even if previously configured."}</p>`));
    }

    if (settingsProvider === "general" && settingsSection === "twitch") {
        html = renderTwitchUtilitySettings();
    }

    if (settingsSection === "audio") {
        html = renderVolumeSettings(settingsProvider);
    }

    if (settingsProvider === "general" && settingsSection === "anarchy") {
        html = renderAnarchySettings();
    }

    if (settingsSection === "safe-mode") {
        html = renderProviderSafeModeSettings(settingsProvider);
    }

    if (settingsProvider === "youtube" && !["search", "display", "audio", "anarchy", "safe-mode"].includes(settingsSection)) {
        html = renderYouTubeSettings(settingsSection);
    }

    if (settingsProvider === "netflix" && !["search", "display", "audio", "anarchy", "safe-mode"].includes(settingsSection)) {
        if (settingsSection === "appearance") {
            html = settingsPage(
                "Appearance",
                settingsSubgroup(
                    "Dashboard",
                    settingSwitch(
                        "streamShellNetflixThemeEnabled",
                        "Stream Shell background",
                        "Use the custom Netflix wallpaper outside playback routes."
                    )
                )
            );
        }

        if (settingsSection === "playback") {
            html = renderPlaybackSettings("netflix");
        }

        if (settingsSection === "automation") {
            html = settingsPage(
                "Automation",
                settingsSubgroup(
                    "Skip segments",
                    settingSwitch(
                        "streamShellNetflixAutoSkipIntro",
                        "Skip intros",
                        "Press Netflix's Skip Intro action when it appears."
                    ) +
                    settingSwitch(
                        "streamShellNetflixAutoSkipRecap",
                        "Skip recaps",
                        "Press Netflix's Skip Recap action when it appears."
                    )
                ) +
                settingsSubgroup(
                    "Binge watching",
                    settingSwitch(
                        "streamShellNetflixAutoNextEpisode",
                        "Start next episode",
                        "Start the next episode as soon as Netflix exposes the action."
                    ) +
                    settingSwitch(
                        "streamShellNetflixContinueWatching",
                        "Dismiss still-watching prompt",
                        "Confirm Netflix's inactivity prompt automatically."
                    )
                ) +
                renderSleepTimerSubgroup("netflix"),
                "Each action only runs when Netflix exposes its matching player control.",
                "three"
            );
        }

        if (settingsSection === "subtitles") {
            html = renderSubtitleSettings("netflix");
        }
    }

    if (settingsProvider === "prime" && !["search", "display", "audio", "anarchy", "safe-mode"].includes(settingsSection)) {
        if (settingsSection === "player") {
            html = settingsPage(
                "Player",
                settingsSubgroup(
                    "Layout",
                    settingSwitch(
                        "streamShellPrimeUiFixEnabled",
                        "Ultrawide player UI fix",
                        "Keep Prime Video's controls aligned correctly in the Stream Shell pane."
                    )
                ) +
                settingsSubgroup(
                    "Clean player",
                    settingSwitch(
                        "streamShellPrimeHideXray",
                        "Hide X-Ray",
                        "Keep cast, trivia and scene information out of the player overlay."
                    ) +
                    settingSwitch(
                        "streamShellPrimeHideOverlay",
                        "Hide dark overlay",
                        "Keep the picture clear when Prime Video shows its player controls."
                    )
                ),
                "Player cleanup without removing the controls you still use.",
                "two"
            );
        }

        if (settingsSection === "playback") {
            html = renderPlaybackSettings("prime");
        }

        if (settingsSection === "automation") {
            html = settingsPage(
                "Automation",
                settingsSubgroup(
                    "Skip segments",
                    settingSwitch(
                        "streamShellPrimeAutoSkipIntro",
                        "Skip intros",
                        "Press Prime Video's Skip Intro action as soon as it appears."
                    ) +
                    settingSwitch(
                        "streamShellPrimeAutoSkipRecap",
                        "Skip recaps",
                        "Skip previously-on and recap segments automatically."
                    ) +
                    settingSwitch(
                        "streamShellPrimeAutoSkipPromos",
                        "Skip promos",
                        "Skip pre-roll trailers and promotional clips when Prime offers a skip button."
                    )
                ) +
                renderSleepTimerSubgroup("prime"),
                "Skip actions only run when Prime Video exposes a matching control.",
                "two"
            );
        }

        if (settingsSection === "subtitles") {
            html = settingsPage(
                "Subtitles",
                settingsSubgroup(
                    "Size",
                    settingSelect(
                        "streamShellPrimeSubtitleScale",
                        "Subtitle scale",
                        "Scale Prime Video subtitles relative to their normal size.",
                        [
                            ["0.5", "0.5x"],
                            ["0.8", "0.8x"],
                            ["1", "1.0x"],
                            ["1.25", "1.25x"],
                            ["1.5", "1.5x"],
                            ["2", "2.0x"]
                        ]
                    )
                ) +
                settingsSubgroup(
                    "Color",
                    settingSelect(
                        "streamShellPrimeSubtitleColor",
                        "Text color",
                        "Choose a readable subtitle color.",
                        [
                            ["#ffffff", "White"],
                            ["#e8e8e8", "Soft white"],
                            ["#fff0b3", "Warm"],
                            ["#c7e6ff", "Light blue"],
                            ["#d2efd8", "Light green"]
                        ]
                    )
                ) +
                settingsSubgroup(
                    "Font",
                    settingSelect(
                        "streamShellPrimeSubtitleFont",
                        "Font family",
                        "Use Prime Video's font or override it locally.",
                        [
                            ["default", "Default"],
                            ["Arial", "Arial"],
                            ["Helvetica", "Helvetica"],
                            ["Georgia", "Georgia"],
                            ["Times New Roman", "Times New Roman"],
                            ["Courier New", "Courier New"],
                            ["Verdana", "Verdana"],
                            ["Roboto", "Roboto"]
                        ]
                    )
                ),
                "Subtitle styling is applied locally and updates without reloading the stream.",
                "three"
            );
        }
    }

    if (settingsProvider === "disney" && !["search", "display", "audio", "anarchy", "safe-mode"].includes(settingsSection)) {
        if (settingsSection === "playback") {
            html = renderPlaybackSettings("disney");
        }

        if (settingsSection === "automation") {
            html = settingsPage(
                "Automation",
                renderSleepTimerSubgroup("disney")
            );
        }

        if (settingsSection === "subtitles") {
            html = renderSubtitleSettings("disney");
        }
    }

    if (settingsProvider === "crunchyroll" && !["search", "display", "audio", "anarchy", "safe-mode"].includes(settingsSection)) {
        if (settingsSection === "appearance") {
            html = settingsPage(
                "Appearance",
                settingsSubgroup(
                    "Spoiler protection",
                    settingSwitch(
                        "streamShellCrunchyrollBlurEpisodeThumbnails",
                        "Blur episode thumbnails",
                        "Blur artwork on links that open Crunchyroll episodes."
                    )
                )
            );
        }

        if (settingsSection === "player") {
            html = settingsPage(
                "Player",
                settingsSubgroup(
                    "Display-specific player",
                    renderDisplayTargetScopeRow(
                        "Windowed fullscreen is stored separately for 32:9, 16:9 and 16:10."
                    ) +
                    settingSwitch(
                        "streamShellWindowedPlayer_crunchyroll",
                        "Windowed fullscreen",
                        "Fill the Stream Shell provider pane with the Crunchyroll player."
                    )
                ),
                "Keep the player focused on the video while retaining normal controls."
            );
        }

        if (settingsSection === "playback") {
            html = settingsPage(
                "Playback",
                settingsSubgroup(
                    "Speed",
                    settingSelect(
                        playbackSpeedKey("crunchyroll"),
                        "Default playback speed",
                        "Keep the provider at this speed while a video is playing.",
                        [
                            ["0.5", "0.5x"],
                            ["0.75", "0.75x"],
                            ["1", "1.0x"],
                            ["1.25", "1.25x"],
                            ["1.5", "1.5x"],
                            ["1.75", "1.75x"],
                            ["2", "2.0x"]
                        ]
                    )
                ) +
                settingsSubgroup(
                    "Windowed fullscreen",
                    renderDisplayTargetScopeRow(
                        "The double-click gesture is stored separately for 32:9, 16:9 and 16:10."
                    ) +
                    settingSwitch(
                        "streamShellDoubleClickWindowed_crunchyroll",
                        "Double-click windowed fullscreen",
                        "Double-click the player to toggle Stream Shell's windowed fullscreen mode."
                    )
                ),
                "Playback speed remains provider-wide; only the Windowed Fullscreen gesture is target-specific.",
                "two"
            );
        }

        if (settingsSection === "automation") {
            html = settingsPage(
                "Automation",
                settingsSubgroup(
                    "Skip segments",
                    settingSwitch(
                        "streamShellCrunchyrollAutoSkipIntro",
                        "Skip intros",
                        "Seek past Crunchyroll's published intro segment automatically."
                    ) +
                    settingSwitch(
                        "streamShellCrunchyrollAutoSkipRecap",
                        "Skip recaps",
                        "Seek past Crunchyroll's published recap segment automatically."
                    ) +
                    settingSwitch(
                        "streamShellCrunchyrollAutoSkipCredits",
                        "Skip credits",
                        "Seek past Crunchyroll's published credits segment automatically."
                    )
                ) +
                renderSleepTimerSubgroup("crunchyroll"),
                "Uses Crunchyroll's own per-episode skip timings when they are available.",
                "two"
            );
        }

    }

    if (settingsProvider === "youtube" && settingsSection === "blocklist") html = renderYoutubeBlocklistSettings();

    const contextName = settingsProvider === "general" ? "General" : ((0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(settingsProvider) || settingsProvider);
    settingsContent.innerHTML = `<div class="settings-workspace-bar">
        <span class="settings-workspace-context">${escapeSettingsHtml(contextName)} <span aria-hidden="true">/</span> ${escapeSettingsHtml(settingsSectionLabel(settingsProvider, settingsSection))}</span>
        <button type="button" class="settings-note-edit settings-help-toggle" data-settings-note-edit aria-label="Edit page note" title="Edit page note">✎</button>
        <button type="button" class="settings-help-toggle" data-settings-help aria-pressed="${settingsExplanationsVisible}">${settingsExplanationsVisible ? "Hide explanations" : "Show explanations"}</button>
        </div><div class="settings-page-note" data-settings-page-note hidden></div>` + html;
    mountSettingsPageNote(settingsContent, settingsProvider, settingsSection);
    mountYoutubeBlocklistSettings(settingsContent);
    settingsContent.classList.toggle("settings-explanations-visible", settingsExplanationsVisible);

    if (settingsSection === "search") {
        const searchInput = document.getElementById("settings-search-input");
        if (searchInput) {
            searchInput.value = settingsSearchQuery;
        }
    }

    if (typeof syncSettingsTitlebarPreview === "function") syncSettingsTitlebarPreview();
    syncAnarchySettingsVisuals();
}

function renderSettingsSidebar() {
    if (!settingsSidebar) {
        return;
    }

    const sourceSections = SETTINGS_SECTIONS[settingsProvider] || [];
    const order = settingsCategoryOrder[settingsProvider] || [];
    const sections = [...sourceSections].sort((a,b) => {
        const rank = id => order.includes(id) ? order.indexOf(id) : order.length + sourceSections.findIndex(row => row[0] === id);
        return rank(a[0])-rank(b[0]);
    });

    if (!sections.some(([id]) => id === settingsSection)) {
        settingsSection = defaultSettingsSection(settingsProvider);
    }

    settingsSidebar.innerHTML = sections.map(
        ([id, label]) => `
            <button
                type="button"
                class="settings-section-button ${id === "search" ? "settings-section-search " : ""}${id === settingsSection ? "active" : ""}"
                draggable="true" title="Drag to reorder categories" data-settings-section="${id}" aria-current="${id === settingsSection ? "page" : "false"}"
            >
                ${settingsSectionIcon(id)}<span>${label}</span>
            </button>
        `
    ).join("");
    let dragged = null;
    for (const button of settingsSidebar.querySelectorAll('[data-settings-section]')) {
        button.addEventListener('dragstart', event => {dragged = button.dataset.settingsSection;event.dataTransfer.setData('text/plain',dragged);event.dataTransfer.effectAllowed='move';});
        button.addEventListener('dragover', event => {if(dragged)event.preventDefault();});
        button.addEventListener('drop', async event => {
            event.preventDefault();const target=button.dataset.settingsSection;
            if(!dragged || dragged===target)return;
            const ids=sections.map(row=>row[0]);ids.splice(ids.indexOf(dragged),1);ids.splice(ids.indexOf(target),0,dragged);
            settingsCategoryOrder[settingsProvider]=ids;
            renderSettingsSidebar();
            await chrome.storage.local.set({streamShellSettingsCategoryOrder:settingsCategoryOrder});
        });
        button.addEventListener('dragend',()=>{dragged=null;});
    }
}

function renderSettingsTabs() {
    settingsProviderTabs
        ?.querySelectorAll("[data-settings-provider]")
        .forEach(
            button => {
                button.classList.toggle(
                    "active",
                    button.dataset.settingsProvider === settingsProvider
                );
            }
        );

    if (settingsCenter) {
        settingsCenter.dataset.settingsProvider = settingsProvider;
        settingsCenter.dataset.settingsSection = settingsSection;
    }
}

function renderSettingsCenter() {
    renderSettingsTabs();
    renderSettingsSidebar();
    renderSettingsContent();
}

function syncProviderLayoutConfiguration() {
    (0, ssDashboardPorts.providers.cacheDashboardProviderConfiguration)(getCachedProviderRegistry(), isSevenSeasAcknowledged());
    (0, ssDashboardPorts.providerIdentity.syncDashboardProviderIdentities)((0, ssDashboardPorts.providers.getStreamShellProviderRegistry)());
    (0, ssDashboardPorts.providers.renderProviderSelector)();
}

async function loadSettingsValues() {
    try {
        const stored = await chrome.storage.local.get(
            [...SETTINGS_STORAGE_KEYS, "streamShellSubscriptionFinance"]
        );

        settingsValues = streamShellHydrateSettings(stored);
        settingsValues.streamShellSubscriptionFinance = stored.streamShellSubscriptionFinance;
    } catch {
        settingsValues = {
            ...SETTINGS_DEFAULTS
        };
    }

    settingsLoaded = true;
    syncProviderLayoutConfiguration();
}

async function openSettingsCenter(provider) {
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    if (
        provider &&
        SETTINGS_SECTIONS[provider]
    ) {
        settingsProvider = provider;
    } else if ((0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(leftMode) && SETTINGS_SECTIONS[leftMode]) {
        settingsProvider = leftMode;
    } else if ((0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(leftMode)) {
        // Basic custom sites have no per-provider adapters/settings pages yet.
        settingsProvider = "general";
    }

    settingsSection = defaultSettingsSection(settingsProvider);
    settingsDisplayTarget = activeShellDisplayTarget();

    if (!settingsLoaded) {
        await loadSettingsValues();
    }

    const categoryState = await chrome.storage.local.get("streamShellSettingsCategoryOrder");
    settingsCategoryOrder = categoryState.streamShellSettingsCategoryOrder || {};
    await refreshSleepTimerState();

    if (settingsCloseTimer) {
        clearTimeout(settingsCloseTimer);
        settingsCloseTimer = null;
    }

    settingsCenter.hidden = false;
    renderSettingsCenter();

    requestAnimationFrame(
        () => {
            document.body.classList.add("settings-open");
            settingsCenter.classList.add("visible");
            notifySettingsVisibility(true);
        }
    );
}

function closeSettingsCenter() {
    closeSettingsDiagnostics();
    stopAnarchySettingsColors();
    settingsCenter.classList.remove("visible");
    document.body.classList.remove("settings-open");
    notifySettingsVisibility(false);

    if (settingsCloseTimer) {
        clearTimeout(settingsCloseTimer);
    }

    settingsCloseTimer = setTimeout(
        () => {
            if (!settingsCenter.classList.contains("visible")) {
                settingsCenter.hidden = true;
            }

            settingsCloseTimer = null;
        },
        260
    );
}

function settingsPageIsOpen(provider, section) {
    return settingsCenterIsOpen() && settingsProvider === provider && settingsSection === section;
}

function settingsCenterIsOpen() {
    return Boolean(
        settingsCenter &&
        !settingsCenter.hidden &&
        settingsCenter.classList.contains("visible")
    );
}

async function toggleSettingsCenter(provider) {
    if (settingsCenterIsOpen()) {
        closeSettingsCenter();
        return;
    }

    await openSettingsCenter(provider);
}

function selectSettingsProvider(provider) {
    if (!SETTINGS_SECTIONS[provider]) {
        return;
    }

    settingsProvider = provider;
    settingsSection = defaultSettingsSection(provider);
    renderSettingsCenter();
}

function selectSettingsSection(section) {
    const sections = SETTINGS_SECTIONS[settingsProvider] || [];

    if (!sections.some(([id]) => id === section)) {
        return;
    }

    settingsSection = section;
    renderSettingsSidebar();
    renderSettingsContent();
}

function handleSettingsClick(event) {
    const button = event.target.closest("button");

    if (!button) {
        return false;
    }

    if (button.hasAttribute("data-settings-help")) {
        settingsExplanationsVisible = !settingsExplanationsVisible;
        settingsContent.classList.toggle("settings-explanations-visible", settingsExplanationsVisible);
        button.setAttribute("aria-pressed", String(settingsExplanationsVisible));
        button.textContent = settingsExplanationsVisible ? "Hide explanations" : "Show explanations";
        return true;
    }

    if (button.id === "now-playing-settings") {
        event.preventDefault();
        event.stopPropagation();

        toggleSettingsCenter(
            (0, ssDashboardPorts.nowPlaying.readDashboardNowPlayingProvider)() || (0, ssDashboardPorts.state.readDashboardLeftMode)()
        );
        return true;
    }

    if (button.id === "settings-diagnostics") {
        event.preventDefault();
        if (diagnosticsIsOpen()) {
            closeSettingsDiagnostics();
        } else {
            openSettingsDiagnostics();
        }
        return true;
    }

    if (button.id === "settings-diagnostics-close") {
        event.preventDefault();
        closeSettingsDiagnostics();
        return true;
    }

    if (button.id === "settings-diagnostics-refresh") {
        event.preventDefault();
        refreshSettingsDiagnostics();
        return true;
    }

    if (button.id === "settings-diagnostics-export-deep") {
        event.preventDefault();
        exportSettingsDiagnostics(true)
            .catch(() => setDiagnosticsStatus("Deep export failed"));
        return true;
    }

    if (button.id === "settings-diagnostics-export") {
        event.preventDefault();
        exportSettingsDiagnostics()
            .catch(() => setDiagnosticsStatus("Export failed"));
        return true;
    }

    if (button.dataset.diagnosticsSafeMode) {
        event.preventDefault();
        runSettingsDiagnosticsSafeMode(
            button.dataset.diagnosticsProvider,
            button.dataset.diagnosticsSafeMode === "true",
            button
        );
        return true;
    }

    if (button.dataset.diagnosticsRepair) {
        event.preventDefault();
        runSettingsDiagnosticsRepair(
            button.dataset.diagnosticsProvider,
            button.dataset.diagnosticsRepair,
            button
        );
        return true;
    }

    if (button.id === "settings-mangayomi-kill") {
        event.preventDefault();
        if (!window.confirm("Force-kill Mangayomi and its child processes? Unsaved changes in Mangayomi will be lost.")) return true;
        const status = document.getElementById("settings-mangayomi-status");
        if (status) status.textContent = "Terminating Mangayomi process...";
        chrome.runtime.sendMessage({type:"dashboard-kill-mangayomi"}).then(reply => {
            if (status) status.textContent = reply?.ok ? "Mangayomi process stopped (not hidden)." : (reply?.error || "Kill failed.");
        }).catch(error => { if (status) status.textContent = String(error?.message || error); });
        return true;
    }
    if (button.id === "settings-mangayomi-save") {
        event.preventDefault();
        const path = document.getElementById("settings-mangayomi-path")?.value.trim() || "";
        const status = document.getElementById("settings-mangayomi-status");
        if (path && (!/^[a-z]:\\/i.test(path) || !/\\mangayomi\.exe$/i.test(path))) {
            if (status) status.textContent = "Choose a full Windows path ending in Mangayomi.exe.";
            return true;
        }
        chrome.storage.local.set({ streamShellMangayomiExecutable: path }).then(() => {
            settingsValues.streamShellMangayomiExecutable = path;
            if (status) status.textContent = "Path saved locally.";
        }).catch(error => { if (status) status.textContent = String(error); });
        return true;
    }
    if (button.id === "settings-custom-provider-save") {
        event.preventDefault();
        saveStreamShellCustomProvider();
        return true;
    }
    if (button.id === "settings-custom-provider-cancel") {
        event.preventDefault();
        cancelCustomProviderEdit();
        renderSettingsContent();
        return true;
    }
    if (button.dataset.registryEdit) {
        event.preventDefault();
        beginCustomProviderEdit(button.dataset.registryEdit);
        renderSettingsContent();
        return true;
    }
    if (button.dataset.registryRemove) {
        event.preventDefault();
        const id = button.dataset.registryRemove;
        removeCustomProvider(id).then(() => {
            renderSettingsContent();
        }).catch(error => console.error("Provider removal failed", error));
        return true;
    }

    if (button.id === "settings-close") {
        event.preventDefault();
        closeSettingsCenter();
        return true;
    }

    if (button.id === "settings-export") {
        event.preventDefault();
        exportStreamShellSettings().catch(() => showSettingsIoStatus("Export failed"));
        return true;
    }

    if (button.id === "settings-import") {
        event.preventDefault();
        settingsImportFile?.click();
        return true;
    }

    const searchSection = button.dataset.settingsSearchSection;
    if (searchSection) {
        event.preventDefault();
        selectSettingsSection(searchSection);
        return true;
    }

    const sleepMode = button.dataset.sleepMode;
    const sleepProvider = button.dataset.sleepProvider;
    if (sleepMode && sleepProvider) {
        event.preventDefault();
        setSleepTimerFromSettings(sleepProvider, sleepMode).catch(() => {});
        return true;
    }

    const provider = button.dataset.settingsProvider;
    if (provider) {
        event.preventDefault();
        if (diagnosticsIsOpen()) {
            closeSettingsDiagnostics();
        }
        selectSettingsProvider(provider);
        return true;
    }

    const section = button.dataset.settingsSection;
    if (section) {
        event.preventDefault();
        selectSettingsSection(section);
        return true;
    }

    return false;
}

function normalizeSettingInput(input) {
    const key = input.dataset.settingKey;
    if (!key) return null;
    const value = streamShellNormalizeSettingValue(
        key,
        input.type === "checkbox" ? input.checked : input.value
    );
    if (input.dataset.settingNumber === "true") input.value = String(value);
    return { key, value };
}

async function persistSettingInput(input) {
    let normalized;
    try {
        normalized = normalizeSettingInput(input);
    } catch {
        showSettingsIoStatus("Invalid setting value");
        if (settingsCenter && !settingsCenter.hidden) renderSettingsContent();
        return;
    }
    if (!normalized) return;

    try {
        await streamShellWriteSetting(normalized.key, normalized.value);
    } catch {
        // Do not pretend that a failed chrome.storage write was successful.
        // The cached settingsValues remains the last committed value.
        showSettingsIoStatus("Save failed");
        if (!settingsCenter.hidden) renderSettingsContent();
        return;
    }

    settingsValues[normalized.key] = normalized.value;
    if (normalized.key === "streamShellSevenSeasAcknowledged") {
        // Repaint actual provider controls immediately; runtime gating lives in
        // background + search handlers, not just in these checkboxes.
        syncProviderLayoutConfiguration();
        if (!settingsCenter.hidden) renderSettingsContent();
    }
    // Flight Recorder failure must not turn a successful settings save into an error.
    try {
        chrome.runtime.sendMessage({
            type: "dashboard-flight-event",
            event: {
                category: "settings",
                action: "changed",
                detail: { key: normalized.key }
            }
        }).catch(() => {});
    } catch {
        // Telemetry must not break a committed setting.
    }

    if (normalized.key === "streamShellSleepTimerAction" && sleepTimerState) {
        try {
            const response = await chrome.runtime.sendMessage({
                type: "sleep-timer-action",
                action: normalized.value
            });
            sleepTimerState = response?.session || sleepTimerState;
        } catch {
            showSettingsIoStatus("Sleep timer update failed");
        }
    }
}

document.addEventListener(
    "input",
    event => {
        const searchInput = event.target.closest?.("#settings-search-input");
        if (searchInput) {
            settingsSearchQuery = searchInput.value || "";
            updateSettingsSearchResults();
            return;
        }

        const artworkKeyInput = event.target.closest?.("#settings-custom-provider-art-key");
        if (artworkKeyInput) {
            updateStreamShellLocalArtworkHints(artworkKeyInput.value);
            return;
        }

        const input = event.target.closest?.(".settings-range[data-setting-key]");
        if (!input) {
            return;
        }

        const key = input.dataset.settingKey;
        const output = settingsContent?.querySelector(
            `[data-setting-output="${key}"]`
        );

        if (output) {
            output.textContent = `${input.value}%`;
        }
    },
    true
);

document.addEventListener(
    "change",
    event => {
        const enableInput = event.target.closest?.("[data-registry-enabled]");
        if (enableInput) {
            const id = enableInput.dataset.registryEnabled;
            const requested = enableInput.checked;
            applyProviderRegistryUpdate((0, ssDashboardPorts.providers.setProviderEnabled)(id, requested)).catch(error => console.error("Provider enable failed", error));
            return;
        }

        const titlebarColorPicker = event.target.closest?.("[data-registry-titlebar-color-picker]");
        const titlebarColorHex = event.target.closest?.("[data-registry-titlebar-color-hex]");
        if (titlebarColorPicker || titlebarColorHex) {
            const input = titlebarColorPicker || titlebarColorHex;
            const id = titlebarColorPicker ? input.dataset.registryTitlebarColorPicker : input.dataset.registryTitlebarColorHex;
            const raw = input.value.trim();
            const color = (0, ssDashboardPorts.shared.streamShellValidatedTitlebarColor)(raw);
            if (!color && raw) {
                input.setCustomValidity?.("Use #RRGGBB or leave the field empty for the default titlebar theme.");
                input.reportValidity?.();
                return;
            }
            input.setCustomValidity?.("");
            applyProviderRegistryUpdate((0, ssDashboardPorts.providers.setProviderTitlebarColor)(id, color)).catch(error => console.error("Titlebar color update failed", error));
            return;
        }

        const titlebarInput = event.target.closest?.("[data-registry-titlebar-visible]");
        if (titlebarInput) {
            const id = titlebarInput.dataset.registryTitlebarVisible;
            const requested = titlebarInput.checked;
            applyProviderRegistryUpdate((0, ssDashboardPorts.providers.setProviderVisibility)("titlebar", id, requested)).catch(error => {
                titlebarInput.checked = !requested;
                console.error("Titlebar visibility failed", error);
            });
            return;
        }

        const pinInput = event.target.closest?.("[data-registry-visibility]");
        if (pinInput) {
            const id = pinInput.dataset.registryVisibility;
            const requested = pinInput.checked;
            applyProviderRegistryUpdate((0, ssDashboardPorts.providers.setProviderVisibility)("dashboard", id, requested)).catch(error => {
                pinInput.checked = !requested;
                console.error("Provider pinning failed", error);
            });
            return;
        }

        const targetInput = event.target.closest?.("[data-settings-display-target]");
        if (targetInput) {
            const target = targetInput.dataset.settingsDisplayTarget;
            if (DISPLAY_SETTING_TARGETS.includes(target)) {
                settingsDisplayTarget = target;
                renderSettingsContent();
            }
            return;
        }

        const input = event.target.closest?.("[data-setting-key]");
        if (!input) {
            return;
        }

        persistSettingInput(input);
    },
    true
);

settingsImportFile?.addEventListener(
    "change",
    () => {
        const file = settingsImportFile.files?.[0];
        settingsImportFile.value = "";
        if (!file) return;
        importStreamShellSettings(file)
            .catch(() => showSettingsIoStatus("Import failed"));
    }
);

chrome.runtime.onMessage.addListener(message => {
    if (message?.type === "dashboard-toggle-settings") {
        toggleSettingsCenter(message.provider).catch(() => {});
        return;
    }
    if (message?.type !== "sleep-timer-state") return;
    sleepTimerState = message.session || null;
    if (!settingsCenter.hidden && settingsSection === "automation") {
        renderSettingsContent();
    }
});

document.addEventListener(
    "keydown",
    event => {
        if (event.key !== "Escape") {
            return;
        }

        if (diagnosticsIsOpen()) {
            event.preventDefault();
            closeSettingsDiagnostics();
            return;
        }

        if (!settingsCenter.hidden) {
            event.preventDefault();
            closeSettingsCenter();
        }
    },
    true
);

chrome.storage.onChanged.addListener(
    (changes, areaName) => {
        if (areaName !== "local") {
            return;
        }

        let relevant = false;
        for (const [key, change] of Object.entries(changes)) {
            if (!SETTINGS_STORAGE_KEY_SET.has(key)) {
                continue;
            }

            if (change.newValue === undefined) {
                if (baseSettingKeyForStorageKey(key) !== key) {
                    delete settingsValues[key];
                } else {
                    settingsValues[key] = SETTINGS_DEFAULTS[key];
                }
            } else {
                settingsValues[key] = change.newValue;
            }
            relevant = true;
        }

        if (changes[ssDashboardPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY] || changes.streamShellSevenSeasAcknowledged) {
            syncProviderLayoutConfiguration();
            // Apply newly selected custom art to the currently visible backdrop
            // without navigating or recreating a provider window.
            chrome.runtime.sendMessage({ type: "get-state" })
                .then(ssDashboardPorts.shell.renderState).catch(() => {});
        }
        if (relevant && !settingsCenter.hidden) {
            renderSettingsContent();
        }
    }
);

notifySettingsVisibility(false);
(0, ssDashboardPorts.providers.renderProviderSelector)();
loadSettingsValues().then(openRequestedSubscriptionSettings).catch(() => {});
/*
 * ============================================================
 * CLICK ROUTER
 * ============================================================
 */

document.addEventListener(
    "click",
    event => {
        if (event.target.closest?.(".ss-choice-menu")) return;
        if (
            document.body.dataset.layoutProfile === "compact" &&
            event.target.closest?.("#compact-home-runtime-root")
        ) {
            return;
        }

        const insideSettings =
            event.target.closest?.(
                "#settings-center"
            );


        if (
            insideSettings
        ) {
            if (
                (0, ssDashboardPorts.settings.handleSettingsClick)(
                    event
                )
            ) {
                event.stopImmediatePropagation();
            }


            return;
        }


        if (
            (0, ssDashboardPorts.settings.handleSettingsClick)(
                event
            )
        ) {
            event.stopImmediatePropagation();
            return;
        }


        event.stopImmediatePropagation();


        const nowPlayingTarget =
            event.target.closest(
                "#now-playing"
            );


        if (nowPlayingTarget && (0, ssDashboardPorts.nowPlaying.activateDashboardNowPlaying)(event)) {
            return;
        }

        const button =
            event.target.closest(
                "button"
            );


        if (
            !button
        ) {
            return;
        }


        event.preventDefault();


        const provider =
            button.dataset.provider;


        if (
            provider &&
            (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
                provider
            )
        ) {
            (0, ssDashboardPorts.discovery.openProvider)(
                provider
            );


            return;
        }


        if (
            button.id ===
            "reload-left"
        ) {
            chrome.runtime.sendMessage({
                type:
                    "dashboard-reload-left"
            });


            return;
        }


        if (
            button.id ===
            "kill-shell"
        ) {
            chrome.runtime.sendMessage({
                type:
                    "dashboard-kill-stream-shell"
            });
        }
    },

    true
);
/*
 * ============================================================
 * COMPACT HOME LAZY LOADER
 * ============================================================
 * Wide must keep the pre-0.14 dashboard runtime surface. The much larger
 * Landing-derived Watchlist/Search/Subscriptions runtime is therefore parsed
 * only after the session has positively identified itself as Compact.
 */
let compactHomeRuntimeLoadPromise = null;

function ensureCompactHomeRuntimeLoaded(layoutProfile) {
    if (layoutProfile !== "compact") {
        return Promise.resolve(false);
    }

    if (compactHomeRuntimeLoadPromise) {
        return compactHomeRuntimeLoadPromise;
    }

    compactHomeRuntimeLoadPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-stream-shell-compact-home]');
        if (existing) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = chrome.runtime.getURL("dashboard/compact-home.js");
        script.async = false;
        script.dataset.streamShellCompactHome = "true";
        script.addEventListener("load", () => resolve(true), { once: true });
        script.addEventListener("error", () => reject(new Error("compact-home-runtime-load-failed")), { once: true });
        document.head.appendChild(script);
    }).catch(error => {
        compactHomeRuntimeLoadPromise = null;
        console.error("Compact Home runtime failed:", error);
        return false;
    });

    return compactHomeRuntimeLoadPromise;
}
const WORDMARKS = Object.freeze({
    "youtube-music": "assets/providers/wordmarks/youtube-music.svg",
    youtube:
        "assets/providers/wordmarks/youtube.svg",

    netflix:
        "assets/providers/wordmarks/netflix.svg",

    prime:
        "assets/providers/wordmarks/prime.svg",

    disney:
        "assets/providers/wordmarks/disney.svg",

    crunchyroll:
        "assets/providers/wordmarks/crunchyroll.svg",

    mangayomi:
        "assets/providers/wordmarks/mangayomi.svg"
});
const RIGHT_MODE_NAMES = Object.freeze({
    dashboard:
        "Dashboard",

    discord:
        "Discord",

    twitch:
        "Twitch Workspace"
});
const brandArea = document.getElementById("brand-area");
const leftStatus = document.getElementById("left-status");
const rightStatus = document.getElementById("right-status");
const reloadLeftSlot = document.getElementById("reload-left-slot");
const reloadLeftButton = document.getElementById("reload-left");
const panorama = document.getElementById("panorama-background");
const providerWordmark = document.getElementById("provider-wordmark");
const providerCustomWordmark = document.getElementById("provider-custom-wordmark");


let twitchWorkspaceBackdrop = null;

function ensureTwitchWorkspaceBackdrop() {
    if (twitchWorkspaceBackdrop?.isConnected) return twitchWorkspaceBackdrop;

    twitchWorkspaceBackdrop = document.createElement("section");
    twitchWorkspaceBackdrop.id = "twitch-workspace-backdrop";
    twitchWorkspaceBackdrop.className = "twitch-workspace-backdrop";
    twitchWorkspaceBackdrop.hidden = true;
    twitchWorkspaceBackdrop.setAttribute("aria-label", "Twitch Workspace");

    twitchWorkspaceBackdrop.addEventListener("click", async event => {
        const button = event.target?.closest?.("button[data-workspace-action]");
        if (!button) return;
        const cell = button.closest(".twitch-workspace-cell");
        const slotId = cell?.dataset?.slotId;
        const input = cell?.querySelector("input[data-workspace-input]");
        const error = cell?.querySelector(".twitch-workspace-empty-error");
        if (!slotId || !input) return;

        const value = String(input.value || "").trim();
        if (!value) {
            if (error) error.textContent = "Channel or Twitch URL required.";
            input.focus();
            return;
        }

        if (error) error.textContent = "";
        button.disabled = true;
        try {
            const response = await chrome.runtime.sendMessage({
                type: "twitch-workspace-v2-assign-slot",
                slotId,
                input: value,
                kind: button.dataset.workspaceAction === "page" ? "page" : "stream"
            });
            if (!response?.ok) throw new Error(response?.error || "Could not create Twitch slot.");
        } catch (e) {
            if (error) error.textContent = String(e?.message || e || "Could not create Twitch slot.");
        } finally {
            button.disabled = false;
        }
    });

    document.querySelector(".dashboard")?.appendChild(twitchWorkspaceBackdrop);
    return twitchWorkspaceBackdrop;
}

function renderTwitchWorkspaceBackdrop(state, rightMode) {
    const host = ensureTwitchWorkspaceBackdrop();

    /*
     * 0.19.1 moved empty-cell controls into their own top-level slot windows.
     * Dashboard is now only a cover surface and must never become a second,
     * competing Twitch workspace UI underneath/above the real compositor.
     */
    host.hidden = true;
    host.replaceChildren();
}



/*
 * ============================================================
 * STREAM SHELL STATE
 * ============================================================
 */

/* Twitch cold-launch placeholder. This listens only to explicit transitions;
 * there is no timer-driven polling and no browser/window/native diagnostics. */
let streamShellTwitchSkeletonId = 0;
let streamShellTwitchSkeletonTimer = null;
function ensureStreamShellTwitchSkeleton() {
    let surface = document.getElementById('stream-shell-twitch-skeleton');
    if (surface) return surface;
    surface = document.createElement('section');
    surface.id = 'stream-shell-twitch-skeleton';
    surface.className = 'stream-shell-twitch-skeleton';
    surface.hidden = true;
    surface.setAttribute('role','status');
    surface.setAttribute('aria-live','polite');
    /* Each placeholder owns its own header. The dashboard lives *behind*
     * four separate native Opera windows, so one shared header/grid gap gets
     * cut in half as A and B appear. Keep all visuals within their respective
     * 50% x 50% viewport cells instead. No window/Storage/native probes. */
    surface.innerHTML = `<span class="ss-ts-accessible-status ss-ts-stage">Preparing browser windows…</span>
    <div class="ss-ts-grid" aria-hidden="true">${['A','B','C','D'].map(letter => `<div class="ss-ts-card ss-ts-card-${letter.toLowerCase()}" data-slot="${letter.toLowerCase()}">
      <div class="ss-ts-head"><span class="ss-ts-dot"></span><div><strong>Twitch ${letter}</strong><p>Preparing workspace window…</p></div></div>
      <div class="ss-ts-shimmer ss-ts-video"></div>
      <div class="ss-ts-footer"><span class="ss-ts-shimmer ss-ts-avatar"></span><div class="ss-ts-lines"><span class="ss-ts-shimmer"></span><span class="ss-ts-shimmer"></span></div><span class="ss-ts-label">${letter}</span></div>
    </div>`).join('')}</div>`;
    document.querySelector('.dashboard')?.appendChild(surface);
    return surface;
}
function renderStreamShellTwitchSkeleton(message) {
    if (message?.surface !== 'twitch') return;
    const stage = message.stage;
    const id = Number(message.id) || 0;
    if (stage === 'done' || stage === 'failed') {
        if (id !== streamShellTwitchSkeletonId) return;
        clearTimeout(streamShellTwitchSkeletonTimer);
        const surface = document.getElementById('stream-shell-twitch-skeleton');
        if (surface) surface.hidden = true;
        return;
    }
    if (id < streamShellTwitchSkeletonId) return;
    streamShellTwitchSkeletonId = id;
    const surface = ensureStreamShellTwitchSkeleton();
    const text = surface.querySelector('.ss-ts-stage');
    if (text) text.textContent = stage === 'creating'
        ? 'Starting Twitch A–D, one window at a time…'
        : 'Waiting for the previous provider to settle…';
    clearTimeout(streamShellTwitchSkeletonTimer);
    // Skip a flash for warm sub-200ms transitions; cold launches always show.
    if (stage === 'waiting') {
        streamShellTwitchSkeletonTimer = setTimeout(() => {
            if (streamShellTwitchSkeletonId === id) surface.hidden = false;
        }, 180);
    } else surface.hidden = false;
}
chrome.runtime.onMessage.addListener(message => {
    if (message?.type === 'stream-shell-transition-visual') {
        renderStreamShellTwitchSkeleton(message);
    }
});

chrome.runtime.sendMessage({
    type:
        "get-state"
})
    .then(
        renderState
    )
    .catch(
        () => {}
    );


chrome.runtime.onMessage.addListener(
    message => {
        if (
            message.type ===
            "state-changed"
        ) {
            renderState(
                message
            );
            return;
        }
    }
);


function renderState(
    state
) {
    if (
        !state
    ) {
        return;
    }


    const provider = (0, ssDashboardPorts.shared.streamShellPersistentBackgroundProvider)(
        state, (0, ssDashboardPorts.providers.getStreamShellProviderRegistry)()
    );

    const reportedLayoutProfile =
        state.layoutProfile === "compact"
            ? "compact"
            : (state.layoutProfile === "wide" ? "wide" : null);

    const reportedDisplayTarget =
        state.displayTarget === "16:9" || state.displayTarget === "16:10"
            ? state.displayTarget
            : null;

    /*
     * layoutProfile is session-stable for now (live dock reflow is explicitly
     * deferred). Only the initial get-state / explicit profile-bearing message
     * may touch this high-impact body attribute; ordinary state broadcasts no
     * longer trigger a full dashboard style invalidation.
     */
    if (reportedLayoutProfile) {
        document.body.dataset.layoutProfile = reportedLayoutProfile;

        if (reportedLayoutProfile === "compact" && reportedDisplayTarget) {
            document.body.dataset.compactTarget = reportedDisplayTarget;
        } else {
            delete document.body.dataset.compactTarget;
        }

        ensureCompactHomeRuntimeLoaded(reportedLayoutProfile).catch(() => {});
    }

    const layoutProfile =
        document.body.dataset.layoutProfile === "compact"
            ? "compact"
            : "wide";

    const leftMode =
        state.leftMode ||
        (layoutProfile === "compact" ? "dashboard" : "landing");


    const rightMode =
        state.rightMode ||
        "dashboard";


    renderTwitchWorkspaceBackdrop(state, rightMode);


    (0, ssDashboardPorts.state.updateDashboardLeftMode)(leftMode);


    if (
        reloadLeftButton
    ) {
        (0, ssDashboardPorts.presentation.setContextualControlVisible)(
            reloadLeftSlot,
            reloadLeftButton,
            (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
                leftMode
            )
        );
    }


    const landingExposed =
        layoutProfile === "wide" &&
        state.landingExposed === true;


    brandArea.classList.toggle(
        "landing-exposed",
        landingExposed
    );


    document.body.dataset.provider =
        provider;


    const backgroundVariant =
        layoutProfile === "compact"
            ? "compact"
            : "wide";


    const customProvider = (0, ssDashboardPorts.providers.getStreamShellProviderRegistry)().providers.find(
        entry => entry.id === provider && (entry.kind === "custom" || entry.id === "youtube-music")
    );
    const neutralBackground = "radial-gradient(ellipse at 77% 20%, rgba(70, 79, 104, .21), transparent 62%), linear-gradient(135deg, #0b0e17, #03050a)";
    const backgroundPaths = (0, ssDashboardPorts.shared.streamShellProviderBackgroundPaths)(provider, backgroundVariant, (0, ssDashboardPorts.providers.getStreamShellProviderRegistry)());
    panorama.style.backgroundImage = [
        ...backgroundPaths.map(path => `url("${chrome.runtime.getURL(path)}")`),
        neutralBackground
    ].join(", ");

    const wordmark = WORDMARKS[provider] ||
        (customProvider ? (0, ssDashboardPorts.shared.streamShellCustomArtworkPath)(customProvider.artKey, "wordmark") : null);
    providerWordmark.onload = () => {
        if (document.body.dataset.provider !== provider) return;
        providerWordmark.hidden = false;
        providerCustomWordmark.hidden = true;
    };
    providerWordmark.onerror = () => {
        if (document.body.dataset.provider !== provider) return;
        providerWordmark.hidden = true;
        providerCustomWordmark.hidden = !customProvider;
    };
    providerCustomWordmark.textContent = customProvider?.name || "";
    providerCustomWordmark.hidden = !customProvider || Boolean(wordmark);
    providerWordmark.hidden = !wordmark;
    if (wordmark) {
        const nextSrc = chrome.runtime.getURL(wordmark);
        if (providerWordmark.src !== nextSrc) providerWordmark.src = nextSrc;
        else if (providerWordmark.complete && providerWordmark.naturalWidth > 0) {
            providerWordmark.hidden = false;
            providerCustomWordmark.hidden = true;
        } else if (providerWordmark.complete) {
            providerWordmark.hidden = true;
            providerCustomWordmark.hidden = !customProvider;
        }
    } else {
        providerWordmark.removeAttribute("src");
    }


    leftStatus.textContent =
        leftMode ===
            "landing"
            ? "Landing"
            : (
                (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(leftMode) ||
                leftMode
            );


    rightStatus.textContent =
        RIGHT_MODE_NAMES[
            rightMode
        ] ||
        rightMode;


    requestAnimationFrame(
        () => {
            (0, ssDashboardPorts.nowPlaying.syncNowPlayingWidth)();
            (0, ssDashboardPorts.nowPlaying.renderNowPlaying)();
        }
    );


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                button.classList.toggle(
                    "active",
                    button.dataset.provider ===
                        (leftMode === "mangayomi" ? "mangayomi" : provider)
                );
            }
        );
}