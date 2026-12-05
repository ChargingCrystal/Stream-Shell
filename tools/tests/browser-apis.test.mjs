import test from "node:test";
import assert from "node:assert/strict";
import { inspectBrowserApis, checkBrowserApiPermissions } from "../architecture/browser-apis.mjs";

const definitions = {
    StreamShellMedia: { source: "owner.js", consumers: { "home.js": ["get"] } }
};
const owner = ["owner.js", "window.StreamShellMedia = Object.freeze({get() {}, set() {}})"];

test("named access is checked against ownership and the caller's member permissions", () => {
    const { errors, exports, imports } = inspectBrowserApis([
        owner, ["home.js", "window.StreamShellMedia?.get()"],
        ["other.js", "window.StreamShellMedia.set()"]
    ], definitions);
    assert.deepEqual(errors, []);
    assert.deepEqual(checkBrowserApiPermissions(definitions, exports, imports), [
        "other.js: undeclared browser API StreamShellMedia.set"
    ]);
});

test("whole API aliases, computed access and replacing methods are rejected", () => {
    for (const access of [
        "const api = window.StreamShellMedia",
        "window.StreamShellMedia[method]()",
        "window.StreamShellMedia.get = replacement",
        "window.StreamShellMedia = {}"
    ]) {
        assert.equal(inspectBrowserApis([owner, ["home.js", access]], definitions).errors.length, 1, access);
    }
});

test("project globals need a contract and private flags reject other callers", () => {
    const flags = {
        __streamShellLoaded: { source: "owner.js", ownerFlag: true, consumers: {} }
    };
    const { errors, exports } = inspectBrowserApis([
        ["owner.js", "globalThis.__streamShellLoaded = true"],
        ["foreign.js", "window.__streamShellLoaded"],
        ["missing.js", "self['StreamShellUndeclared'] = {}"]
    ], flags);
    assert.ok(exports.has("__streamShellLoaded"));
    assert.match(errors[0], /Only the owner/);
    assert.match(errors[1], /Undeclared browser global/);
});
