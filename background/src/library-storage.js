const libraryStores = new Map([
    ["watchlist", watchlistStore],
    ["external-library", externalLibraryStore],
    ["history", historyStore]
]);
const libraryStorageQueues = new Map();

async function removeLinkedLibraryItem(media, externalId) {
    if (!media || media.id == null || typeof externalId !== "string" || !externalId) {
        throw new Error("Invalid linked library item.");
    }

    const [watchlist, external] = await Promise.all([
        watchlistStore.getAll(),
        externalLibraryStore.getAll()
    ]);
    const key = watchlistStore.getKey(media);
    await chrome.storage.local.set({
        [watchlistStore.storageKey]: watchlist.filter(item => watchlistStore.getKey(item) !== key),
        [externalLibraryStore.storageKey]: external.filter(item => item.id !== externalId)
    });
}

async function mergeLibraryTitles(importedWatchlist, importedExternal) {
    const [watchlist, external] = await Promise.all([
        watchlistStore.getAll(),
        externalLibraryStore.getAll()
    ]);
    const nextWatchlist = watchlistStore.mergeItems(watchlist, importedWatchlist);
    const nextExternal = externalLibraryStore.mergeItems(external, importedExternal);
    await chrome.storage.local.set({
        [watchlistStore.storageKey]: nextWatchlist,
        [externalLibraryStore.storageKey]: nextExternal
    });
    const existingExternalIds = new Set(external.map(item => item.id));
    return {
        watchlistAdded: nextWatchlist.length - watchlist.length,
        externalAdded: nextExternal.filter(item => !existingExternalIds.has(item.id)).length
    };
}

const savedTitleOperations = new Map([
    ["removeLinked", removeLinkedLibraryItem],
    ["mergeTitles", mergeLibraryTitles]
]);

function requestLibraryStorage(store, action, args) {
    const operations = libraryStores.get(store);
    const titleOperation = store === "watchlist" && savedTitleOperations.get(action);
    if (!operations || typeof action !== "string" || !Array.isArray(args) ||
        (!titleOperation && (!Object.hasOwn(operations, action) || ["storageKey", "getKey", "mergeItems"].includes(action)))) {
        throw new Error("Invalid library storage request.");
    }

    // Watchlist and External Library share a queue for changes spanning both keys.
    const queue = store === "history" ? "history" : "saved-titles";
    const previous = libraryStorageQueues.get(queue) || Promise.resolve();
    const operation = previous.then(() => (titleOperation || operations[action])(...args));
    libraryStorageQueues.set(queue, operation.catch(() => {}));
    return operation;
}
