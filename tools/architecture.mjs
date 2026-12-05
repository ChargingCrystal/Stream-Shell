#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { root, contracts, build, check, inspect } from "./architecture/lib.mjs";
import { moduleMapPath, renderModuleMap } from "./architecture/module-map.mjs";
import { browserApiPath, readBrowserApiContracts, renderBrowserApis } from "./architecture/browser-apis.mjs";
import { runtimeProtocolPath, renderRuntimeProtocols, boundaries } from "./architecture/runtime-protocols.mjs";
import { readNativeHostEdges } from "./architecture/native-host.mjs";
import { messageSites, readDynamicMessages } from "./architecture/message-senders.mjs";
import { checkCyclicEdges, findCyclicEdges } from "./architecture/dependency-cycles.mjs";
const mode = process.argv[2] || "check";
if (mode === "docs") {
  fs.writeFileSync(path.join(root, moduleMapPath), renderModuleMap());
  fs.writeFileSync(path.join(root, runtimeProtocolPath), renderRuntimeProtocols());
  fs.writeFileSync(path.join(root, browserApiPath), renderBrowserApis());
} else if (mode === "boundary") {
  const query = (process.argv[3] || "").toLowerCase();
  const matches = text => !!query && text.toLowerCase().includes(query);
  let count = 0;
  for (const [file, members] of Object.entries(readNativeHostEdges())) {
    for (const [member, owner] of Object.entries(members)) {
      if (!matches(member) && !matches(file) && !matches(owner)) continue;
      console.log(`Native ${member}: ${file} -> ${owner}`);
      count++;
    }
  }
  for (const {file, transport, payloads} of messageSites()) {
    for (const {type, fields} of payloads) {
      if (!matches(type) && !matches(file)) continue;
      console.log(`${transport} ${type}: ${file} [${fields.join(", ")}]`);
      count++;
    }
  }
  for (const entry of readDynamicMessages()) {
    if (!matches(entry.file + " " + entry.expression + " " + entry.contract)) continue;
    console.log(`${entry.transport} ${entry.expression}: ${entry.file}
  ${entry.contract}`);
    count++;
  }
  for (const {name, request, reply, sources, tests} of boundaries) {
    if (![name, request, reply, ...Object.values(sources).flat()].some(matches)) continue;
    console.log(`Protocol ${name}
  ${request}
  ${reply}
  Owners: ${Object.keys(sources).join(", ")}
  Tests: ${tests.join(", ")}`);
    count++;
  }
  if (!count) {
    console.error(`No native dependency or runtime send site matches "${query}".`);
    process.exitCode = 1;
  }
} else if (mode === "browser-api") {
  const query = (process.argv[3] || "").toLowerCase();
  const matches = Object.entries(readBrowserApiContracts()).filter(([name, entry]) =>
    [name, entry.source, ...Object.keys(entry.consumers)].some(value => value.toLowerCase().includes(query)));
  for (const [name, { source, attachments, consumers }] of matches) {
    console.log(`${name}
  Owner: ${source}
  Loaders: ${attachments.join(", ")}`);
    for (const [file, members] of Object.entries(consumers)) console.log(`  ${file}: ${members.join(", ")}`);
  }
  if (!matches.length) {
    console.error(`No browser API contract matches "${query}".`);
    process.exitCode = 1;
  }
} else if (mode === "locate") {
  const query = (process.argv[3] || "").toLowerCase();
  for (const [bundle, b] of Object.entries(contracts.bundles)) {
    if (b.reuse) continue;
    const info = inspect(bundle);
    for (const [domain, m] of Object.entries(b.modules)) {
      const matches = info.top.variables.filter(v => v.defs.length &&
        info.at(v.defs[0].name.start)?.owner === domain && v.name.toLowerCase().includes(query))
        .map(v => v.name);
      if (domain.toLowerCase().includes(query) || matches.length || m.files.some(f=>f.toLowerCase().includes(query))) {
        console.log(`${bundle}/${domain} — ${bundle}/contracts/${domain}.json\n  ${m.files.join("\n  ")}\n  Symbols: ${matches.join(", ")}`);
      }
    }
  }
  const entries=JSON.parse(fs.readFileSync(path.join(root,"tools/architecture/entrypoints.json"),"utf8"));
  for (const [name,entry] of Object.entries(entries)) {
    if (name.includes(query) || entry.keywords.some(k=>k.toLowerCase().includes(query)))
      console.log(`${name}\n  ${entry.files.join("\n  ")}\n  ${entry.connection}`);
  }

} else {
  const selected = process.argv[3]
    ? [process.argv[3]]
    : Object.keys(contracts.bundles);
  const errors = selected.flatMap(id => [...check(id), ...checkCyclicEdges(id, findCyclicEdges(id), [])]);
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  for (const id of selected) {
    const b = contracts.bundles[id],
      bytes = build(id),
      target = path.join(root, b.output);
    if (mode === "build") fs.writeFileSync(target, bytes);
    else if (fs.readFileSync(target, "utf8") !== bytes) {
      console.error(`${b.output}: stale output; run npm run build`);
      process.exitCode = 1;
    }
    console.log(
      `${id}: declared ports verified${mode === "build" ? ", built " + b.output : ""}`,
    );
  }
}
