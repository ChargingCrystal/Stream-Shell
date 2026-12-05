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
