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

