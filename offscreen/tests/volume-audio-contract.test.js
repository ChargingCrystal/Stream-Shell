const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

async function test() {
    let receiver;
    let captureToken;
    let ended;
    let gain;
    let stopped = 0;
    let closed = 0;
    const outgoing = [];
    const port = { connect() {}, disconnect() {} };
    const track = { stop() { stopped++; }, addEventListener(_type, callback) { ended = callback; } };
    const stream = { getTracks: () => [track], getAudioTracks: () => [track] };
    class AudioContext {
        createMediaStreamSource() { return port; }
        createGain() { return { ...port, gain: gain = {} }; }
        async close() { closed++; }
    }
    const runtime = {
        onMessage: { addListener: listener => { receiver = listener; } },
        async sendMessage(message) { outgoing.push(message); }
    };
    const context = vm.createContext({
        chrome: { runtime },
        window: { AudioContext },
        navigator: { mediaDevices: { async getUserMedia(constraints) {
            captureToken = constraints.audio.mandatory.chromeMediaSourceId;
            return stream;
        } } }
    });
    vm.runInContext(fs.readFileSync(path.join(__dirname, "../volume-audio.js"), "utf8"), context);
    const send = (type, payload) => new Promise(resolve => {
        const keepOpen = receiver({ target: "stream-shell-volume-offscreen", type, ...payload }, {}, resolve);
        assert.equal(keepOpen, ["volume-capture-start", "volume-capture-stop"].includes(type) ? true : undefined);
    });

    assert.equal(receiver({ target: "other", type: "volume-capture-start" }, {}, assert.fail), undefined);
    assert.equal((await send("volume-capture-set-gain", { percent: 160 })).ok, false);
    const start = { streamId: "tab-token", tabId: 7, provider: "youtube", percent: 175, profile: "normal" };
    assert.equal((await send("volume-capture-start", start)).ok, true);
    assert.equal(captureToken, "tab-token");
    assert.equal(gain.value, 1.75);
    assert.equal((await send("volume-capture-set-gain", { percent: 220 })).ok, true);
    assert.equal(gain.value, 2.2);
    assert.equal((await send("volume-capture-set-profile", { profile: "normal" })).ok, true);
    assert.equal((await send("volume-capture-stop")).ok, true);
    assert.equal(stopped, 1);
    assert.equal(closed, 1);

    await send("volume-capture-start", start);
    ended();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual({ ...outgoing[0] }, {
        type: "volume-capture-ended", source: "stream-shell-volume-offscreen", tabId: 7
    });
}

test().then(() => console.log("Offscreen audio messages and capture cleanup: PASS"))
    .catch(error => { console.error(error); process.exitCode = 1; });
