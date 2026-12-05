// Preserve the historical target order used by diagnostics and audio.
const providerTargets = new Map([
    ["youtube-music", Object.freeze({ label: "YouTube Music", url: "https://music.youtube.com/" })],
    ["youtube", Object.freeze({ label: "YouTube", url: "https://www.youtube.com/" })],
    ["netflix", Object.freeze({ label: "Netflix", url: "https://www.netflix.com/browse" })],
    ["prime", Object.freeze({ label: "Prime Video", url: "https://www.primevideo.com/" })],
    ["disney", Object.freeze({ label: "Disney+", url: "https://www.disneyplus.com/" })],
    ["crunchyroll", Object.freeze({ label: "Crunchyroll", url: "https://www.crunchyroll.com/" })]
]);

// Custom providers are basic HTTPS targets; they never register content scripts.
async function refreshStreamShellProviderTargets() {
    const stored = await chrome.storage.local.get(ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY);
    const registry = (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(stored[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]);
    const valid = new Set(registry.providers.filter(item => item.enabled).map(item => item.id));
    for (const id of providerTargets.keys()) {
        if (!ssBackgroundPorts.shared.isStreamShellBuiltinProvider(id) && !valid.has(id)) providerTargets.delete(id);
    }
    for (const provider of registry.providers) {
        if (provider.kind === "custom" && provider.enabled) {
            providerTargets.set(provider.id, Object.freeze({ label: provider.name, url: provider.url, kind: "custom" }));
        }
    }
    return registry;
}

function getProviderTarget(id) {
    return providerTargets.get(id);
}

function listProviderTargetIds() {
    return [...providerTargets.keys()];
}
