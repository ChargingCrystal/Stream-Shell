const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load(context, file) {
    return vm.runInContext(fs.readFileSync(path.join(__dirname, "../..", file), "utf8"), context, { filename: file });
}

async function netflix() {
    const target = new EventTarget();
    const messages = [];
    const seeks = [];
    const player = { seek: milliseconds => { seeks.push(milliseconds); } };
    const window = {
        addEventListener: target.addEventListener.bind(target),
        removeEventListener: target.removeEventListener.bind(target),
        netflix: {
            appContext: { state: { playerApp: { getAPI: () => ({ videoPlayer: {
                getAllPlayerSessionIds: () => ["watch"],
                getVideoPlayerBySessionId: () => player
            } }) } } }
        }
    };
    // Match the source identity a real same-window MessageEvent exposes.
    window.postMessage = data => {
        messages.push(data);
        const event = new Event("message");
        Object.assign(event, { data, source: window });
        target.dispatchEvent(event);
    };
    const context = vm.createContext({
        window, setTimeout, clearTimeout, location: { href: "https://www.netflix.com/watch/1" },
        ssPlayerPorts: {
            bootstrap: { recordProviderFlightEvent() {} },
            providerApi: { registerProviderAdapter() {} }
        }
    });
    load(context, "common/src/provider-adapter-netflix.js");
    load(context, "providers/player/netflix-bridge.js");
    assert.equal(await vm.runInContext("probeNetflixPlayerBridge()", context), true);
    load(context, "providers/player/netflix-bridge.js");
    const reply = await vm.runInContext('sendNetflixPlayerBridgeCommand("seek", {milliseconds: 42000})', context);
    assert.equal(reply.ok, true);
    assert.deepEqual(seeks, [42000], "reinjecting the bridge must replace its command listener");
    assert.equal(messages.at(-1).id, messages.at(-2).id);
    const rejected = await vm.runInContext('sendNetflixPlayerBridgeCommand("seek", {milliseconds: -1})', context);
    assert.equal(rejected.ok, false);
    assert.equal(rejected.error, "seek-unavailable");
}

async function fullscreen() {
    const document = new EventTarget();
    const window = {};
    window.top = window;
    const operations = [];
    class Element {
        requestFullscreen() { operations.push("original"); return "fullscreen"; }
    }
    const requestEvent = "stream-shell-volume-fullscreen-request";
    const responseEvent = "stream-shell-volume-fullscreen-response";
    const requestIds = [];
    const responseIds = [];
    document.addEventListener(requestEvent, event => {
        requestIds.push(event.detail.requestId);
        if (event.detail.action === "suspend") {
            document.dispatchEvent(new CustomEvent(responseEvent, {
                detail: { requestId: "unrelated", response: { suspended: false } }
            }));
        }
    });
    document.addEventListener(responseEvent, event => responseIds.push(event.detail.requestId));

    const isolated = vm.createContext({
        document, window, CustomEvent,
        chrome: { runtime: { async sendMessage(message) {
            assert.equal(message.type, "provider-volume-fullscreen-bridge");
            operations.push(message.action);
            return { ok: true, suspended: message.action === "suspend" };
        } } }
    });
    const main = vm.createContext({ document, Element, CustomEvent, setTimeout, clearTimeout });
    load(isolated, "providers/player/fullscreen-volume-client.js");
    load(main, "providers/player/fullscreen-volume-main.js");

    assert.equal(await new Element().requestFullscreen(), "fullscreen");
    assert.deepEqual(operations, ["suspend", "original", "resume"]);
    assert.equal(requestIds.length, 2);
    assert.notEqual(requestIds[0], requestIds[1]);
    assert.deepEqual(responseIds, ["unrelated", ...requestIds]);

    document.dispatchEvent(new CustomEvent(requestEvent, {
        detail: { requestId: "invalid-action", action: "other" }
    }));
    assert.deepEqual(operations, ["suspend", "original", "resume"]);
    assert.deepEqual(responseIds, ["unrelated", ...requestIds.slice(0, 2)]);
}

(async () => {
    await netflix();
    await fullscreen();
    console.log("Netflix and fullscreen page bridge request/reply: PASS");
})().catch(error => { console.error(error); process.exitCode = 1; });
