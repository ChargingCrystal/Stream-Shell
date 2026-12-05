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
