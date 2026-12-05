require("../../tools/architecture/test-ports.cjs").install(require("node:vm"));
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../src/now-playing-render.js"), "utf8");
const owners = source.slice(0, source.indexOf("function renderNowPlaying()")) +
    source.slice(source.indexOf("function updateNowPlayingEntry"), source.indexOf("\nsyncNowPlayingWidth();"));
let resolveStorage;
let listener;
let renders = 0;
const context = vm.createContext({
    NOW_PLAYING_KEYS: { youtube: "youtube", netflix: "netflix", prime: "prime" },
    chrome: { storage: {
        local: { get: () => new Promise(resolve => { resolveStorage = resolve; }) },
        onChanged: { addListener: callback => { listener = callback; } }
    } },
    renderNowPlaying: () => { renders++; }
});

(async () => {
    vm.runInContext(owners, context);
    const loading = context.loadNowPlaying();
    listener({
        youtube: { newValue: { title: "New", currentTime: 42, duration: 100 } },
        netflix: { newValue: undefined }
    }, "local");
    resolveStorage({
        youtube: { title: "Old", currentTime: 1 },
        netflix: { title: "Removed", currentTime: 2 },
        prime: { title: "From startup", currentTime: 3 }
    });
    await loading;
    assert.equal(renders, 2, "one render per storage batch plus hydration");
    assert.equal(context.readDashboardNowPlaying("youtube").currentTime, 42);
    assert.equal(context.readDashboardNowPlaying("netflix"), null);
    assert.equal(context.readDashboardNowPlaying("prime").currentTime, 3);
    const snapshot = context.readDashboardNowPlaying("youtube");
    snapshot.currentTime = 0;
    assert.equal(context.readDashboardNowPlaying("youtube").currentTime, 42);
    listener({ youtube: { newValue: undefined } }, "sync");
    assert.equal(context.readDashboardNowPlaying("youtube").currentTime, 42);
    listener({ youtube: { newValue: undefined } }, "local");
    assert.equal(context.readDashboardNowPlaying("youtube"), null);
})().catch(error => { console.error(error); process.exitCode = 1; });
