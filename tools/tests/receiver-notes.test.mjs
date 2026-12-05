import test from "node:test";
import assert from "node:assert/strict";
import { checkDomEventEndpoints, checkReceiverNotes, collectDomEventEndpoints } from "../architecture/runtime-protocols.mjs";

test("receiver notes cover only unmatched routes and expire when the sender returns", () => {
    const receivers = new Set(["current", "older"]);
    const senders = new Set(["current"]);
    assert.deepEqual(checkReceiverNotes(receivers, senders, {older: "Reviewed"}), []);
    assert.match(checkReceiverNotes(receivers, senders, {})[0], /older/);
    senders.add("older");
    assert.match(checkReceiverNotes(receivers, senders, {older: "Reviewed"})[0], /Stale/);
    assert.match(checkReceiverNotes(receivers, senders, {removed: "Reviewed"})[0], /removed/);
});

test("named DOM events pair across files and report unmatched endpoints", () => {
    const publisher = ["main.js", `
        const REQUEST = "stream-shell-probe";
        document.dispatchEvent(new CustomEvent(REQUEST, {}));
        document.dispatchEvent(new CustomEvent("stream-shell-unhandled"));
        document.addEventListener("fullscreenchange", refresh);
    `];
    const listener = ["isolated.js", `
        document.addEventListener("stream-shell-probe", respond);
        const OTHER = 'stream-shell-unpublished';
        document.addEventListener(OTHER, respond);
    `];
    const endpoints = collectDomEventEndpoints([publisher, listener]);
    assert.deepEqual(endpoints.publishers.get("stream-shell-probe"), new Set(["main.js"]));
    assert.deepEqual(endpoints.listeners.get("stream-shell-probe"), new Set(["isolated.js"]));
    assert.equal(endpoints.listeners.has("fullscreenchange"), false);
    assert.deepEqual(checkDomEventEndpoints(endpoints), [
        "DOM event stream-shell-unpublished has no CustomEvent publisher.",
        "DOM event stream-shell-unhandled has no listener.",
    ]);
});
