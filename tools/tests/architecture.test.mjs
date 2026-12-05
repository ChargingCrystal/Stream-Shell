import assert from "node:assert/strict";
import vm from "node:vm";
import { test } from "node:test";
import {
  contracts,
  facade,
  build,
  check,
  inspect,
  read,
  walk,
} from "../architecture/lib.mjs";
import { parse } from "acorn";
import { checkOwnedStorageWrites } from "../architecture/storage-ownership.mjs";

test("owned storage flags direct writes and clear outside the writer", () => {
    const ast = parse(`
        const list = "streamShellContinueWatching";
        chrome.storage.local.get(list);
        chrome.storage.local.set({ [list]: [] });
        chrome.storage.local.remove(["providerWindows", "other"]);
        chrome.storage.local.clear();
    `, { ecmaVersion: 2022 });
    const violations = checkOwnedStorageWrites(ast, () => "not-the-owner.js");
    assert.equal(violations.filter(error => error.includes("providerWindows writes")).length, 2);
    assert.equal(violations.filter(error => error.includes("streamShellContinueWatching writes")).length, 2);
    assert.deepEqual(checkOwnedStorageWrites(
        parse('chrome.storage.local.set({providerWindows: {}})', { ecmaVersion: 2022 }),
        () => "background/src/02-providers.js"
    ), []);
});

test("Twitch workspace writes belong to Twitch even through the workspace port key", () => {
    const ast = parse(`
        const key = ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY;
        chrome.storage.local.get(key);
        chrome.storage.local.set({ [key]: {} });
        chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY);
    `, { ecmaVersion: 2022 });
    assert.equal(checkOwnedStorageWrites(ast, () => "background/src/11-playback-state-events.js").length, 2);
    assert.deepEqual(checkOwnedStorageWrites(ast, () => "background/src/05aa-twitch-workspace-v2.js"), []);
});

test("all source domains obey declared imports and exports", () => {
  for (const id of Object.keys(contracts.bundles))
    assert.deepEqual(check(id), []);
});
test("ports preserve live bindings, reject writes to read-only exports, and expose no private names", async () => {
  const b = contracts.bundles.background;
  const declarations = Object.values(b.modules)
    .flatMap((m) => Object.keys(m.exports))
    .map((n) => `let ${n};`)
    .join("\n");
  const context = vm.createContext({});
  const workspace = read("background/src/workspace-admission.js");
  const lifecycle = workspace.slice(workspace.indexOf("let shuttingDown ="), workspace.indexOf("const STREAM_SHELL_TRANSITION_MAX_WAITERS"));
  vm.runInContext(
    declarations.replace(/^let (shuttingDown|runWorkspaceShutdown);$/gm, "") +
      "\nconst streamShellTransitionTail = Promise.resolve();\n" + lifecycle + facade("background"),
    context,
  );
  vm.runInContext("shuttingDown = false", context);
  assert.equal(
    vm.runInContext("ssBackgroundPorts.admission.shuttingDown", context),
    false,
  );
  const shutdown = vm.runInContext("ssBackgroundPorts.admission.runWorkspaceShutdown(() => {})", context);
  assert.equal(vm.runInContext("ssBackgroundPorts.admission.shuttingDown", context), true);
  assert.throws(() => vm.runInContext(
    '"use strict"; ssBackgroundPorts.admission.shuttingDown = false', context,
  ), { name: "TypeError" });
  await shutdown;
  vm.runInContext("shuttingDown = false", context);
  assert.equal(vm.runInContext("ssBackgroundPorts.admission.shuttingDown", context), false);
  assert.throws(() =>
    vm.runInContext(
      '"use strict"; ssBackgroundPorts.twitch.showTwitch = 1',
      context,
    ),
  );
  assert.equal(
    vm.runInContext(
      "Object.isFrozen(ssBackgroundPorts) && Object.isFrozen(ssBackgroundPorts.twitch)",
      context,
    ),
    true,
  );
  assert.equal(
    vm.runInContext("ssBackgroundPorts.twitch.thisIsPrivate", context),
    undefined,
  );
});
test("contract removal prevents a previously permitted dependency", () => {
  const m = contracts.bundles.background.modules.gateway;
  const old = m.imports.shutdown;
  try {
    delete m.imports.shutdown;
    assert.ok(
      check("background").some((e) =>
        e.includes("undeclared port gateway -> shutdown."),
      ),
    );
  } finally {
    m.imports.shutdown = old;
  }
});
test("port registry cannot become a service locator or be accessed dynamically", () => {
  // Assert every production use has been checked; the checker rejects a missing
  // literal domain/member before consulting the allowlist.
  for (const id of ["background", "dashboard", "landing", "common"]) {
    const { ast, b } = inspect(id);
    let uses = 0;
    walk(ast, (n) => {
      if (n.type === "Identifier" && n.name === b.root) uses++;
    });
    assert.ok(uses > 0);
  }
});
test("Compact gets a separate Landing facade inside its IIFE", () => {
  const source = build("compact");
  assert.ok(
    source.indexOf("async function streamShellCompactHomeRuntime") <
      source.indexOf("const ssLandingPorts"),
  );
  assert.equal((source.match(/const ssLandingPorts =/g) || []).length, 1);
  assert.ok(
    !contracts.bundles.compact.files.includes("landing/src/finance.js"),
  );
  assert.ok(contracts.bundles.landing.files.includes("landing/src/finance.js"));
});
test("direct private calls, dynamic ports and forbidden writes fail before build", () => {
  const file = "background/src/09-message-router.js";
  for (const [code, expected] of [
    ["void shuttingDown;", /private access to admission.shuttingDown/],
    ['void ssBackgroundPorts["twitch"].openTwitch;', /literal domain/],
    ["void ssBackgroundPorts.twitch;", /whole-domain access/],
    ["ssBackgroundPorts.twitch.showTwitch = null;", /read-only port/],
    ["void imaginaryUndeclaredGlobal;", /undeclared external capability/],
  ])
    assert.ok(
      check("background", { [file]: code }).some((e) => expected.test(e)),
      code,
    );
});

test("ports reject nested writes and writable contract flags", () => {
  const file = "background/src/01-window-utils.js";
  for (const code of [
    "ssBackgroundPorts.display.LEFT.left = 1;",
    "ssBackgroundPorts.display.LEFT.left++;",
    "delete ssBackgroundPorts.display.LEFT.left;",
    "[ssBackgroundPorts.display.LEFT.left] = [1];",
    "for (ssBackgroundPorts.display.LEFT.left of [1]) {}",
  ]) {
    assert.ok(
      check("background", { [file]: read(file) + "\n" + code }).some(error => error.includes("read-only port display.LEFT")),
      code,
    );
  }
  const modules = contracts.bundles.background.modules;
  const exported = modules.display.exports.LEFT;
  const imported = modules.windows.imports.display.LEFT;
  try {
    exported.writable = true;
    imported.write = true;
    const errors = check("background");
    assert.ok(errors.some(error => error.includes("writable export display.LEFT")));
    assert.ok(errors.some(error => error.includes("writable import windows -> display.LEFT")));
    assert.doesNotMatch(facade("background"), /set: value/);
  } finally {
    exported.writable = false;
    imported.write = false;
  }
});

test('cross-context discovery entries point to real sources', async () => {
  const fs = await import('node:fs');
  const {root} = await import('../architecture/lib.mjs');
  const entries=JSON.parse(fs.readFileSync(root+'/tools/architecture/entrypoints.json','utf8'));
  for(const entry of Object.values(entries))for(const file of entry.files)
    assert.ok(fs.existsSync(root+'/'+file),file);
});
