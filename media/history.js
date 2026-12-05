(() => {
    "use strict";

    async function request(action, ...args) {
        const reply = await chrome.runtime.sendMessage({ type: "library-storage", store: "history", action, args });
        if (!reply?.ok) throw new Error(reply?.error || "Library storage request failed");
        return reply.result;
    }

    window.StreamShellHistory = Object.freeze({
        STORAGE_KEY: "streamShellRecentMedia",
        MAX_ITEMS: 10,
        getKey: media => `${media.mediaType}:${media.id}`,
        getAll: (...args) => request("getAll", ...args),
        add: (...args) => request("add", ...args),
        clear: (...args) => request("clear", ...args)
    });
})();
