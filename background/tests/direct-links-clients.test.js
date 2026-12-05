const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.resolve(__dirname, "../..", file), "utf8");

(async () => {
    let handler;
    let stored = {};
    const page = file => "chrome-extension://shell/" + file;
    const workspace = {
        POPUP_URL: page("popup/popup.html"),
        LANDING_URL: page("landing/landing.html"),
        DASHBOARD_URL: page("dashboard/dashboard.html")
    };
    const worker = vm.createContext({ URL, chrome: {
        runtime: { onMessage: { addListener: listener => { handler = listener; } } },
        storage: { local: { get: async () => structuredClone(stored), set: async value => { stored = structuredClone(value); } } }
    } });
    vm.runInContext(read("background/src/12-direct-links.js"), worker);
    worker.ssBackgroundPorts = { config: workspace, links: worker };
    vm.runInContext(read("background/src/09-message-helpers.js") + "\n" + read("background/src/09-message-router.js"), worker);
    const send = (url, message) => new Promise(resolve => handler(message, {url}, resolve));
    const url = "https://example.com/";
    const lookup = { type: "popup-has-direct-link", url };
    assert.equal((await send(workspace.LANDING_URL, lookup)).ok, false);
    for (const home of [workspace.LANDING_URL, workspace.DASHBOARD_URL]) {
        const client = { window: {}, chrome: {runtime: {sendMessage: message => send(home, message)}} };
        vm.runInNewContext(read("media/direct-links.js"), client);
        const api = client.window.StreamShellDirectLinks;
        assert.equal((await send(workspace.POPUP_URL, lookup)).exists, false);
        assert.equal((await send(workspace.POPUP_URL, {type: "popup-save-direct-link", url, title: "Test"})).ok, true);
        assert.deepEqual({...await send(workspace.POPUP_URL, lookup)}, {ok: true, exists: true});
        assert.equal((await api.getAll())[0].title, "Test");
        await api.remove(url);
        assert.equal((await api.importEntries([{url, title: "Imported"}])).added, 1);
        assert.equal((await api.importEntries([{url, title: "Imported"}])).added, 0);
        assert.equal((await api.getAll())[0].title, "Imported");
        await api.remove(url);
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
