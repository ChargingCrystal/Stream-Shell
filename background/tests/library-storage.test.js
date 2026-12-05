const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { randomUUID } = require("node:crypto");

const read = file => fs.readFileSync(path.resolve(__dirname, "../..", file), "utf8");

(async () => {
    const saved = {};
    let listener;
    let rejectLinkedWrite = false;
    const workspace = {
        LANDING_URL: "chrome-extension://shell/landing/landing.html",
        DASHBOARD_URL: "chrome-extension://shell/dashboard/dashboard.html"
    };
    const worker = vm.createContext({ crypto: { randomUUID }, chrome: {
        runtime: { onMessage: { addListener: handler => { listener = handler; } } },
        storage: { local: {
            get: async key => ({ [key]: structuredClone(saved[key]) }),
            set: async entries => {
                if (rejectLinkedWrite && Object.keys(entries).length === 2) throw new Error("Write failed");
                Object.assign(saved, structuredClone(entries));
            },
            remove: async key => { delete saved[key]; }
        } }
    } });
    for (const name of ["watchlist", "external-library", "history", "storage"]) {
        vm.runInContext(read(`background/src/library-${name}.js`), worker);
    }
    worker.ssBackgroundPorts = { config: workspace, libraryStorage: worker };
    vm.runInContext(read("background/src/09-message-helpers.js") + "\n" + read("background/src/09-message-router.js"), worker);

    function connect(url) {
        const sendMessage = message => new Promise(resolve => listener(message, { url }, resolve));
        const client = vm.createContext({ window: {}, chrome: { runtime: { sendMessage } } });
        for (const name of ["watchlist", "external-library", "history"]) {
            vm.runInContext(read(`media/${name}.js`), client);
        }
        return client.window;
    }

    const wide = connect(workspace.LANDING_URL);
    const compact = connect(workspace.DASHBOARD_URL);
    const movie = { id: 1, title: "Movie", mediaType: "movie" };
    await Promise.all([wide.StreamShellWatchlist.add(movie), compact.StreamShellWatchlist.merge([{...movie, id: 2}])]);
    assert.equal((await wide.StreamShellWatchlist.getAll()).length, 2);
    assert.deepEqual(await Promise.all([wide.StreamShellWatchlist.toggle(movie), compact.StreamShellWatchlist.toggle(movie)]), [false, true]);
    await assert.rejects(wide.StreamShellExternalLibrary.upsertAniList({}), /Invalid AniList/);
    await Promise.all([wide.StreamShellExternalLibrary.add("One", "anime"), compact.StreamShellExternalLibrary.add("Two", "manga")]);
    assert.equal((await compact.StreamShellExternalLibrary.getAll()).length, 2);
    const external = (await compact.StreamShellExternalLibrary.getAll()).find(item => item.title === "One");
    rejectLinkedWrite = true;
    await assert.rejects(wide.StreamShellWatchlist.removeLinked(movie, external.id), /Write failed/);
    assert.equal(await wide.StreamShellWatchlist.contains(movie), true);
    assert.equal((await compact.StreamShellExternalLibrary.getAll()).length, 2);
    rejectLinkedWrite = false;
    await Promise.all([
        wide.StreamShellWatchlist.removeLinked(movie, external.id),
        compact.StreamShellExternalLibrary.add("Three", "anime")
    ]);
    assert.equal(await wide.StreamShellWatchlist.contains(movie), false);
    assert.deepEqual(Array.from(await wide.StreamShellExternalLibrary.getAll(), item => item.title).sort(), ["Three", "Two"]);
    const importedMovie = { ...movie, id: 3 };
    const importedExternal = { ...external, title: "Imported" };
    rejectLinkedWrite = true;
    await assert.rejects(wide.StreamShellWatchlist.mergeTitles([importedMovie], [importedExternal]), /Write failed/);
    assert.equal(await wide.StreamShellWatchlist.contains(importedMovie), false);
    assert.equal((await wide.StreamShellExternalLibrary.getAll()).some(item => item.id === external.id), false);
    rejectLinkedWrite = false;
    const imported = await compact.StreamShellWatchlist.mergeTitles([importedMovie], [importedExternal]);
    assert.deepEqual({ ...imported }, { watchlistAdded: 1, externalAdded: 1 });
    const repeated = await wide.StreamShellWatchlist.mergeTitles([importedMovie], [importedExternal]);
    assert.deepEqual({ ...repeated }, { watchlistAdded: 0, externalAdded: 0 });
    assert.equal(await wide.StreamShellWatchlist.contains(importedMovie), true);
    assert.equal((await wide.StreamShellExternalLibrary.getAll()).find(item => item.id === external.id).title, "Imported");
    await wide.StreamShellHistory.add(movie, "netflix");
    await Promise.all([compact.StreamShellHistory.clear(), wide.StreamShellHistory.add({...movie, id: 2}, "netflix")]);
    assert.deepEqual(Array.from(await wide.StreamShellHistory.getAll(), item => item.id), [2]);
    await assert.rejects(connect("https://example.com/").StreamShellWatchlist.getAll(), /Invalid library storage sender/);
})().catch(error => { console.error(error); process.exitCode = 1; });
