/* Shared progress bounds for provider writes and the Continue Watching view. */
function normalizeContinueWatchingCompletePercent(value, fallback = 95) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return fallback;
    return Math.max(1, Math.min(100, Math.round(numeric)));
}

function getContinueWatchingMinimumPercent(value, completePercent) {
    const minimum = Number.isFinite(value) ? value : 5;
    return Math.max(0, Math.min(completePercent - 1, minimum));
}

const CONTINUE_WATCHING_LIST_LIMIT = 50;
const CONTINUE_WATCHING_PROVIDERS = new Set(["youtube", "netflix", "prime", "disney", "crunchyroll"]);

function normalizeContinueWatchingEntry(item) {
    const provider = String(item?.provider || "").trim();
    const title = String(item?.title || "").trim();
    const url = String(item?.url || "").trim();
    const currentTime = Number(item?.currentTime);
    const duration = Number(item?.duration);
    const storedProgress = Number(item?.progressPercent);
    const progressPercent = Number.isFinite(duration) && duration > 0 && Number.isFinite(currentTime)
        ? Math.max(0, Math.min(100, currentTime / duration * 100))
        : (Number.isFinite(storedProgress) ? Math.max(0, Math.min(100, storedProgress)) : null);

    return {
        id: String(item?.id || `${provider}:${url}`).trim(),
        provider,
        title,
        image: String(item?.image || "").trim(),
        url,
        currentTime: Number.isFinite(currentTime) ? Math.max(0, currentTime) : 0,
        duration: Number.isFinite(duration) && duration > 0 ? duration : null,
        progressPercent,
        updatedAt: Number(item?.updatedAt) || Date.now()
    };
}

function isValidContinueWatchingEntry(item) {
    return Boolean(
        item &&
        CONTINUE_WATCHING_PROVIDERS.has(String(item.provider || "")) &&
        String(item.id || "").trim() &&
        String(item.title || "").trim() &&
        /^https?:\/\//i.test(String(item.url || "")) &&
        Number(item.currentTime) >= 1 &&
        Number(item.duration) > 0
    );
}

function sanitizeContinueWatchingEntries(rawItems, threshold) {
    const result = [];
    const seen = new Set();

    for (const raw of Array.isArray(rawItems) ? rawItems : []) {
        const item = normalizeContinueWatchingEntry(raw);
        if (!isValidContinueWatchingEntry(item) || Number(item.progressPercent) >= threshold || seen.has(item.id)) continue;
        seen.add(item.id);
        result.push(item);
    }

    return result
        .sort((left, right) => right.updatedAt - left.updatedAt)
        .slice(0, CONTINUE_WATCHING_LIST_LIMIT);
}
