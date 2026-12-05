(() => {
    "use strict";

    const STORAGE_KEY = "streamShellContinueWatching";
    const COMPLETE_PERCENT_STORAGE_KEY = "streamShellContinueWatchingCompletePercent";
    const DEFAULT_COMPLETE_PERCENT = 95;
    const MAX_ITEMS = CONTINUE_WATCHING_LIST_LIMIT;
    let completePercent = DEFAULT_COMPLETE_PERCENT;
    let completePercentLoaded = false;
    let completePercentLoadPromise = null;
    const PROVIDERS = CONTINUE_WATCHING_PROVIDERS;


    const POLICY_KEY = "streamShellContinueWatchingPolicy";
    let policyWriteQueue = Promise.resolve();

    function normalizePolicy(policy = {}) {
        return {
            minPercent: getContinueWatchingMinimumPercent(policy?.minPercent, 100),
            disabledProviders: Array.isArray(policy?.disabledProviders)
                ? policy.disabledProviders.filter(provider => PROVIDERS.has(provider))
                : []
        };
    }

    async function getPolicy() {
        const stored = await chrome.storage.local.get(POLICY_KEY);
        return normalizePolicy(stored[POLICY_KEY]);
    }

    function queuePolicyWrite(write) {
        const pending = policyWriteQueue.catch(() => {}).then(() =>
            globalThis.navigator?.locks
                ? globalThis.navigator.locks.request("stream-shell-continue-policy", write)
                : write());
        policyWriteQueue = pending;
        return pending;
    }

    function updatePolicy(edit) {
        return queuePolicyWrite(async () => {
            const stored = await chrome.storage.local.get([POLICY_KEY, COMPLETE_PERCENT_STORAGE_KEY]);
            const policy = edit(normalizePolicy(stored[POLICY_KEY]));
            const upperBound = normalizeContinueWatchingCompletePercent(stored[COMPLETE_PERCENT_STORAGE_KEY]);
            policy.minPercent = getContinueWatchingMinimumPercent(Number(policy.minPercent) || 0, upperBound);
            policy.disabledProviders = policy.disabledProviders.filter(provider => PROVIDERS.has(provider));
            await chrome.storage.local.set({ [POLICY_KEY]: policy });
            return policy;
        });
    }

    function setPolicy(value) {
        return updatePolicy(policy => ({ ...policy, ...value }));
    }

    function setProviderEnabled(provider, enabled) {
        if (!PROVIDERS.has(provider)) return Promise.reject(new Error("Unsupported Continue provider."));
        return updatePolicy(policy => {
            const disabled = new Set(policy.disabledProviders);
            if (enabled) disabled.delete(provider);
            else disabled.add(provider);
            return { ...policy, disabledProviders: [...disabled] };
        });
    }

    async function loadCompletePercent() {
        if (completePercentLoaded) return completePercent;
        if (completePercentLoadPromise) return completePercentLoadPromise;

        completePercentLoadPromise = chrome.storage.local
            .get(COMPLETE_PERCENT_STORAGE_KEY)
            .then(stored => {
                completePercent = normalizeContinueWatchingCompletePercent(
                    stored[COMPLETE_PERCENT_STORAGE_KEY],
                    DEFAULT_COMPLETE_PERCENT
                );
                completePercentLoaded = true;
                return completePercent;
            })
            .catch(() => {
                completePercent = DEFAULT_COMPLETE_PERCENT;
                completePercentLoaded = true;
                return completePercent;
            })
            .finally(() => {
                completePercentLoadPromise = null;
            });

        return completePercentLoadPromise;
    }

    async function getCompletePercent() {
        return loadCompletePercent();
    }

    function setCompletePercent(value) {
        return queuePolicyWrite(async () => {
            const stored = await chrome.storage.local.get([POLICY_KEY, COMPLETE_PERCENT_STORAGE_KEY]);
            const threshold = normalizeContinueWatchingCompletePercent(value, normalizeContinueWatchingCompletePercent(stored[COMPLETE_PERCENT_STORAGE_KEY]));
            const policy = normalizePolicy(stored[POLICY_KEY]);
            const changes = { [COMPLETE_PERCENT_STORAGE_KEY]: threshold };
            if (policy.minPercent >= threshold) {
                changes[POLICY_KEY] = { ...policy, minPercent: threshold - 1 };
            }
            await chrome.storage.local.set(changes);
            completePercent = threshold;
            completePercentLoaded = true;
            await requestContinueListWrite("prune");
            return threshold;
        });
    }

    async function getSnapshot() {
        const stored = await chrome.storage.local.get([STORAGE_KEY, POLICY_KEY, COMPLETE_PERCENT_STORAGE_KEY]);
        const threshold = normalizeContinueWatchingCompletePercent(stored[COMPLETE_PERCENT_STORAGE_KEY]);
        const policy = normalizePolicy(stored[POLICY_KEY]);
        const minimum = getContinueWatchingMinimumPercent(policy.minPercent, threshold);
        const items = sanitizeContinueWatchingEntries(stored[STORAGE_KEY], threshold)
            .filter(item => item.progressPercent >= minimum);
        return { completePercent: threshold, policy: { ...policy, minPercent: minimum }, items };
    }

    async function getAll() {
        return (await getSnapshot()).items;
    }

    async function requestContinueListWrite(action, payload) {
        const response = await chrome.runtime.sendMessage({ type: "continue-watching-write", action, payload });
        if (!response?.ok) throw new Error(response?.error || "Unable to update Continue Watching.");
        return response.result;
    }

    const saveAll = items => requestContinueListWrite("replace", items);
    const removeById = id => requestContinueListWrite("remove", id);
    const merge = items => requestContinueListWrite("merge", items);
    const clear = () => requestContinueListWrite("clear");

    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local") return;
        if (!Object.prototype.hasOwnProperty.call(changes, COMPLETE_PERCENT_STORAGE_KEY)) return;

        completePercent = normalizeContinueWatchingCompletePercent(
            changes[COMPLETE_PERCENT_STORAGE_KEY]?.newValue,
            DEFAULT_COMPLETE_PERCENT
        );
        completePercentLoaded = true;
    });

    window.StreamShellContinueWatching = {
        STORAGE_KEY,
        COMPLETE_PERCENT_STORAGE_KEY,
        DEFAULT_COMPLETE_PERCENT,
        get COMPLETE_PERCENT() {
            return completePercent;
        },
        getPolicy,
        setPolicy,
        setProviderEnabled,
        getSnapshot,
        getCompletePercent,
        setCompletePercent,
        MAX_ITEMS,
        getAll,
        saveAll,
        removeById,
        merge,
        importEntries: items => requestContinueListWrite("import", items),
        clear
    };
})();
