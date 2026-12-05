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

