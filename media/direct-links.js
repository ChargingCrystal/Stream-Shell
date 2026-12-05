(() => {
    "use strict";

    async function request(action, payload) {
        const reply = await chrome.runtime.sendMessage({ type: "direct-links", action, payload });
        if (!reply?.ok) throw new Error(reply?.error || "Direct Links request failed");
        return reply.result;
    }

    window.StreamShellDirectLinks = {
        STORAGE_KEY: "streamShellDirectLinks",
        getAll: () => request("get"),
        remove: url => request("remove", url),
        importEntries: items => request("import", items),
        merge: items => request("merge", items)
    };
})();
