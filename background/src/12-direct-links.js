const DIRECT_LINK_STORAGE_KEY =
    "streamShellDirectLinks";


function normalizeDirectLinkUrl(
    value
) {
    try {
        const url =
            new URL(
                String(
                    value ||
                    ""
                ).trim()
            );

        if (
            url.protocol !== "http:" &&
            url.protocol !== "https:"
        ) {
            return "";
        }

        return url.href;

    } catch {
        return "";
    }
}


let directLinkQueue = Promise.resolve();

function normalizedDirectLinks(items) {
    const seen = new Set();
    const result = [];
    for (const item of Array.isArray(items) ? items : []) {
        const url = normalizeDirectLinkUrl(item?.url);
        if (!url || seen.has(url)) continue;
        seen.add(url);
        const host = new URL(url).hostname.replace(/^www\./i, "");
        const title = String(item.title || host || url).trim() || url;
        const savedAt = Number(item.savedAt ?? Date.now()) || Date.now();
        result.push({ url, title, host, savedAt });
    }
    return result;
}

function requestDirectLinks(action, payload) {
    const operation = directLinkQueue.then(async () => {
        const stored = await chrome.storage.local.get(DIRECT_LINK_STORAGE_KEY);
        if (action === "has") {
            const url = normalizeDirectLinkUrl(payload);
            const rows = stored[DIRECT_LINK_STORAGE_KEY];
            return Boolean(url && Array.isArray(rows) && rows.some(item => normalizeDirectLinkUrl(item?.url) === url));
        }
        const current = normalizedDirectLinks(stored[DIRECT_LINK_STORAGE_KEY])
            .sort((left, right) => right.savedAt - left.savedAt);
        let items;
        if (action === "get") return current;
        if (action === "remove") {
            const url = normalizeDirectLinkUrl(payload);
            if (!url) return current;
            items = current.filter(item => item.url !== url);
        } else if (action === "merge" || action === "import") {
            items = normalizedDirectLinks([...normalizedDirectLinks(payload), ...current]);
        } else {
            throw new Error("Unknown Direct Links action");
        }
        await chrome.storage.local.set({ [DIRECT_LINK_STORAGE_KEY]: items });
        return action === "import" ? { added: items.length - current.length } : items;
    });
    directLinkQueue = operation.catch(() => {});
    return operation;
}

async function saveDirectLinkFromBrowser(rawUrl, title) {
    const url = normalizeDirectLinkUrl(rawUrl);
    if (!url) return false;
    await requestDirectLinks("merge", [{ url, title, savedAt: Date.now() }]);
    return true;
}

function removeLegacyDirectLinkContextMenu() {
    if (
        !chrome.contextMenus
    ) {
        return;
    }


    chrome.contextMenus.remove(
        "stream-shell-save-direct-link",
        () => {
            void chrome.runtime.lastError;
        }
    );
}


removeLegacyDirectLinkContextMenu();


async function openDirectLinkInBrowser(
    rawUrl
) {
    const url =
        normalizeDirectLinkUrl(
            rawUrl
        );


    if (
        !url
    ) {
        throw new Error(
            "Invalid direct link."
        );
    }


    const normalWindows =
        await chrome.windows.getAll({
            populate:
                false,

            windowTypes: [
                "normal"
            ]
        });


    const target =
        normalWindows.find(
            window =>
                window.focused
        ) ||
        normalWindows[0] ||
        null;


    if (
        target?.id
    ) {
        await chrome.tabs.create({
            windowId:
                target.id,

            url,

            active:
                true
        });


        await chrome.windows.update(
            target.id,
            {
                focused:
                    true
            }
        );


        return;
    }


    await chrome.windows.create({
        type:
            "normal",

        url,

        focused:
            true
    });
}
