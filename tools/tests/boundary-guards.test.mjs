import assert from "node:assert/strict";
import { test } from "node:test";
import { checkNativeFieldAccess, checkNativeHostEdges, nativeHostEdges, nativeHostStateWriters } from "../architecture/native-host.mjs";
import { checkDynamicMessages, checkLiteralMessageContracts } from "../architecture/message-senders.mjs";
import { checkCyclicEdges, findDependencyCycles } from "../architecture/dependency-cycles.mjs";

test("cross-file native access requires an exact owner and caller", () => {
    const sources = [
        ["claims.cs", "    private static int heartbeat;\n    private static int ReadHeartbeat() { return heartbeat; }"],
        ["status.cs", '    private static int Report() { Log("heartbeat"); /* heartbeat */ return ReadHeartbeat(); }'],
    ];
    const approved = nativeHostEdges(sources);
    assert.deepEqual(approved, { "status.cs": { ReadHeartbeat: "claims.cs" } });
    sources[1][1] = "    private static int Report() { return heartbeat; }";
    assert.deepEqual(checkNativeFieldAccess(sources), [
        "status.cs: use an owner operation for native field heartbeat (claims.cs)",
    ]);
    sources[1][1] = "    private static int Report() { return heartbeat++; }";
    assert.deepEqual(nativeHostStateWriters(sources), { "status.cs": { heartbeat: "claims.cs" } });
    assert.deepEqual(checkNativeHostEdges(nativeHostEdges(sources), approved), [
        "status.cs: undeclared native dependency heartbeat (claims.cs)",
        "status.cs: stale native dependency ReadHeartbeat",
    ]);
});

test("computed runtime envelopes need a current, explicit contract", () => {
    const site = { file: "worker.js", transport: "runtime", expression: "queued.message", types: null };
    assert.deepEqual(checkDynamicMessages([site], []), [
        "worker.js: undeclared dynamic runtime message queued.message",
    ]);
    const review = [{ ...site, contract: "Worker owns the queue. Dashboard consumes snapshots." }];
    assert.deepEqual(checkDynamicMessages([site], review), []);
    assert.deepEqual(checkDynamicMessages([], review), [
        "worker.js: stale dynamic message contract queued.message",
    ]);
});

test("new cyclic edges fail and detached owners stay outside cyclic groups", () => {
    assert.deepEqual(checkCyclicEdges("test", ["view -> query"], ["query -> view"]), [
        "test: new cyclic dependency view -> query",
        "test: remove stale cyclic dependency query -> view",
    ]);
    assert.ok(findDependencyCycles("background").every(group => !group.includes("display")));
    assert.ok(findDependencyCycles("common").every(group => !group.includes("bootstrap") && !group.includes("startup")));
    for (const bundle of ["landing", "compact"]) {
        assert.ok(findDependencyCycles(bundle).every(group => !group.includes("selection")));
    }
});

test("a literal route rejects newly added payload fields or an unapproved sender", () => {
    const sender = { file: "worker.js", transport: "runtime", fields: ["id"] };
    const approved = { "state-changed": [sender] };
    assert.deepEqual(checkLiteralMessageContracts(approved, approved), []);
    const changed = { "state-changed": [{ ...sender, fields: ["id", "status"] }] };
    assert.equal(checkLiteralMessageContracts(changed, approved).length, 2);
    const unknownSender = { "state-changed": [{ ...sender, file: "other.js" }] };
    assert.equal(checkLiteralMessageContracts(unknownSender, approved).length, 2);
});
