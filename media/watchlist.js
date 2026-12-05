(() => {
    "use strict";

    async function request(action, ...args) {
        const reply = await chrome.runtime.sendMessage({ type: "library-storage", store: "watchlist", action, args });
        if (!reply?.ok) throw new Error(reply?.error || "Library storage request failed");
        return reply.result;
    }

    window.StreamShellWatchlist = Object.freeze({
        STORAGE_KEY: "streamShellWatchlist",
        getKey: media => `${media.mediaType}:${media.id}`,
        getAll: (...args) => request("getAll", ...args),
        saveAll: (...args) => request("saveAll", ...args),
        contains: (...args) => request("contains", ...args),
        add: (...args) => request("add", ...args),
        mergeTitles: (watchlist, external) => request("mergeTitles", watchlist, external),
        removeLinked: (media, externalId) => request("removeLinked", media, externalId),
        remove: (...args) => request("remove", ...args),
        toggle: (...args) => request("toggle", ...args),
        merge: (...args) => request("merge", ...args)
    });
})();
