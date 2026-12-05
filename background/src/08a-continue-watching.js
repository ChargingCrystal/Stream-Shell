const CONTINUE_LIST_KEY = "streamShellContinueWatching";
const CONTINUE_LIMIT_KEY = "streamShellContinueWatchingCompletePercent";
const CONTINUE_POLICY_KEY = "streamShellContinueWatchingPolicy";
let continueListWriteQueue = Promise.resolve();

function writeContinueWatchingList(action, payload) {
    const pending = continueListWriteQueue.catch(() => {}).then(async () => {
        if (action === "clear") {
            await chrome.storage.local.remove(CONTINUE_LIST_KEY);
            return;
        }
        const stored = await chrome.storage.local.get([CONTINUE_LIST_KEY, CONTINUE_LIMIT_KEY, CONTINUE_POLICY_KEY]);
        const threshold = (0, ssBackgroundPorts.shared.normalizeContinueWatchingCompletePercent)(stored[CONTINUE_LIMIT_KEY]);
        const sanitize = list => (0, ssBackgroundPorts.shared.sanitizeContinueWatchingEntries)(list, threshold);
        const current = sanitize(stored[CONTINUE_LIST_KEY]);
        let items = current;
        if (action === "progress") {
            const item = (0, ssBackgroundPorts.shared.normalizeContinueWatchingEntry)(payload);
            const identity = ssBackgroundPorts.shared.getProviderMediaIdentity;
            item.id = String(payload?.id || identity(item.provider, item.url));
            item.updatedAt = Date.now();
            const policy = stored[CONTINUE_POLICY_KEY];
            const minimum = (0, ssBackgroundPorts.shared.getContinueWatchingMinimumPercent)(policy?.minPercent, threshold);
            if (!(0, ssBackgroundPorts.shared.isValidContinueWatchingEntry)(item) ||
                (Array.isArray(policy?.disabledProviders) && policy.disabledProviders.includes(item.provider)) ||
                item.progressPercent < minimum) return;
            items = items.filter(other => other.id !== item.id && identity(other.provider, other.url) !== item.id);
            if (item.progressPercent < threshold) items.unshift(item);
        } else if (action === "remove") {
            items = items.filter(item => item.id !== payload);
        } else if (action === "replace") {
            items = payload;
        } else if (action === "merge" || action === "import") {
            const byId = new Map(items.map(item => [item.id, item]));
            for (const item of sanitize(payload)) {
                const previous = byId.get(item.id);
                if (!previous || item.updatedAt > previous.updatedAt) byId.set(item.id, item);
            }
            items = [...byId.values()];
        }
        const next = sanitize(items);
        await chrome.storage.local.set({ [CONTINUE_LIST_KEY]: next });
        if (action === "import") {
            const existingIds = new Set(current.map(item => item.id));
            return { added: next.filter(item => !existingIds.has(item.id)).length };
        }
        return action === "progress" ? undefined : next;
    });
    continueListWriteQueue = pending;
    return pending;
}
