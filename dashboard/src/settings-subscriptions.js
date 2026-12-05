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
