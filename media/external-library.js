(() => {
    "use strict";

    async function request(action, ...args) {
        const reply = await chrome.runtime.sendMessage({ type: "library-storage", store: "external-library", action, args });
        if (!reply?.ok) throw new Error(reply?.error || "Library storage request failed");
        return reply.result;
    }

    window.StreamShellExternalLibrary = Object.freeze({
        KEY: "streamShellExternalLibrary",
        getAll: (...args) => request("getAll", ...args),
        add: (...args) => request("add", ...args),
        upsertAniList: (...args) => request("upsertAniList", ...args),
        remove: (...args) => request("remove", ...args),
        merge: (...args) => request("merge", ...args)
    });
})();
