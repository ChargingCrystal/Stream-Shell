const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

(async () => {
    const key = "streamShellDirectLinks";
    let rows = [{ url: "https://old.example/", savedAt: 1 }];
    let fail = false;
    const context = vm.createContext({ URL, chrome: { storage: { local: {
        get: async () => ({ [key]: structuredClone(rows) }),
        set: async data => {
            if (fail) throw new Error("storage failure");
            rows = structuredClone(data[key]);
        }
    } } } });
    vm.runInContext(fs.readFileSync(path.join(__dirname, "../src/12-direct-links.js"), "utf8"), context);
    const { requestDirectLinks, saveDirectLinkFromBrowser } = context;
    await Promise.all([
        saveDirectLinkFromBrowser("https://new.example", "New"),
        requestDirectLinks("remove", rows[0].url),
        requestDirectLinks("merge", [{ url: "https://import.example" }, { url: "javascript:void(0)" }])
    ]);
    assert.deepEqual(rows.map(row => row.url), ["https://import.example/", "https://new.example/"]);
    fail = true;
    await assert.rejects(requestDirectLinks("remove", rows[0].url), /storage failure/);
    fail = false;
    await requestDirectLinks("remove", rows[0].url);
    assert.deepEqual(rows.map(row => row.title), ["New"]);
})().catch(error => { console.error(error); process.exitCode = 1; });
