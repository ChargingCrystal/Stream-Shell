require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

async function test() {
    const calls = [];
    let reply = {ok: true, running: true, visible: true};
    let nativeFailure = false;
    const RIGHT = {left: 1920, top: 0, width: 1920, height: 1080};
    const landing = {id: 11, left: 0, top: 0, width: 1920, height: 1080, state: "normal"};
    const provider = {...landing, id: 12};
    const state = {landingWindowId: landing.id, leftMode: "landing", providerWindows: {youtube: provider.id}};
    let activeWindow;
    const context = vm.createContext({
        RIGHT,
        chrome: {
            runtime: {async sendNativeMessage(host, request) {
                calls.push([host, {...request}]);
                if (nativeFailure) throw new Error("helper unavailable");
                return reply;
            }},
            storage: {local: {get: async () => ({...state})}},
            windows: {
                get: async id => id === landing.id ? landing : provider,
                getAll: async () => activeWindow ? [activeWindow] : []
            }
        }
    });
    for (const file of ["05-discord-native.js", "05-discord.js", "10-window-visibility.js"]) {
        vm.runInContext(fs.readFileSync(path.join(__dirname, "../src", file), "utf8"), context);
    }
    const run = text => vm.runInContext(text, context);
    const status = await run("getDiscordNativeStatus()");
    assert.deepEqual({...status}, {ok: true, running: true, visible: true});
    assert.deepEqual(calls[0], ["com.streamshell.discord", {action: "status", executablePath: "", ...RIGHT}]);
    reply = {ok: false, error: "host unavailable"};
    await assert.rejects(run('sendDiscordWindowAction("show", RIGHT)'), /host unavailable/);
    await run("hideDiscordForDashboard()");
    assert.equal(calls.at(-1)[1].action, "hide");

    reply = {ok: true, hasWindow: true, ...RIGHT};
    assert.equal(await run("isLandingExposed()"), true, "foreground native window on the right leaves Landing exposed");
    assert.deepEqual(calls.at(-1), ["com.streamshell.discord", {action: "foreground"}]);
    reply = {ok: true, hasWindow: true, ...RIGHT, left: 100};
    assert.equal(await run("isLandingExposed()"), false, "overlap covers Landing");
    reply = {ok: true, hasWindow: true, ...RIGHT, width: "1920"};
    assert.equal(await run("isLandingExposed()"), false, "invalid geometry cannot prove exposure");
    nativeFailure = true;
    assert.equal(await run("isLandingExposed()"), false, "unavailable helper leaves exposure unproven");

    const nativeCalls = calls.length;
    activeWindow = {...RIGHT, id: 13, focused: true};
    state.leftMode = "youtube";
    assert.equal(await run("isLandingExposed()"), false, "selected provider covers Landing");
    provider.state = "minimized";
    assert.equal(await run("isLandingExposed()"), true, "minimized provider leaves Landing exposed");
    activeWindow = {...landing, focused: true};
    assert.equal(await run("isLandingExposed()"), true, "focused Landing is exposed");
    assert.equal(calls.length, nativeCalls, "focused browser windows need no native foreground probe");
}

test().then(() => console.log("Discord native contract and Landing visibility: PASS"))
    .catch(error => { console.error(error); process.exitCode = 1; });
