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
