const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function fixture({ rejectTitles = false, rejectLinks = false } = {}) {
    const calls = [];
    const importEntries = (name, reject) => async items => {
        calls.push(name);
        if (reject) throw new Error(`${name} write failed`);
        return { added: items.length };
    };
    const context = vm.createContext({
        window: {
            StreamShellWatchlist: { mergeTitles: async (titles, external) => {
                calls.push("titles");
                if (rejectTitles) throw new Error("titles write failed");
                return { watchlistAdded: titles.length, externalAdded: external.length };
            } },
            StreamShellDirectLinks: { importEntries: importEntries("links", rejectLinks) },
            StreamShellContinueWatching: { importEntries: importEntries("progress", false) }
        },
        refreshDirectLinkCache: async () => {},
        refreshContinueWatchingCache: async () => {},
        showWatchlist: async summary => calls.push(summary)
    });
    vm.runInContext(fs.readFileSync(path.join(__dirname, "../src/watchlist-transfer.js"), "utf8"), context);
    return { calls, importFile: data => context.importWatchlistFile({ text: async () => JSON.stringify(data) }) };
}

(async () => {
    const legacy = fixture();
    await legacy.importFile([{ id: 1 }]);
    assert.deepEqual(legacy.calls, ["titles", "Imported 1 Watchlist · 0 External Library · 0 direct links · 0 continue"]);

    const partial = fixture({ rejectLinks: true });
    await partial.importFile({ items: [{ id: 1 }], directLinks: [{}], continueWatching: [{}] });
    assert.deepEqual(partial.calls, ["titles", "links", "progress", "Imported 1 Watchlist · 0 External Library · 0 direct links · 1 continue. Import failed for Direct Links."]);

    const externalOnly = fixture();
    await externalOnly.importFile({ externalMedia: [{ id: 2 }] });
    assert.deepEqual(externalOnly.calls, ["titles", "Imported 0 Watchlist · 1 External Library · 0 direct links · 0 continue"]);

    const linksOnly = fixture();
    await linksOnly.importFile({ directLinks: [{}] });
    assert.deepEqual(linksOnly.calls, ["links", "Imported 0 Watchlist · 0 External Library · 1 direct link · 0 continue"]);

    const rejected = fixture({ rejectTitles: true });
    await assert.rejects(rejected.importFile({ items: [{ id: 1 }], directLinks: [{}] }), /titles write failed/);
    assert.deepEqual(rejected.calls, ["titles"]);
})().catch(error => { console.error(error); process.exitCode = 1; });
