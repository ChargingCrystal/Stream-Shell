import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "acorn";
import { analyze } from "eslint-scope";
export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
export const contracts = JSON.parse(
  fs.readFileSync(path.join(root, "tools/architecture/contracts.json"), "utf8"),
);
for (const bundle of Object.values(contracts.bundles)) {
  for (const [domain, reference] of Object.entries(bundle.modules || {})) {
    bundle.modules[domain] = JSON.parse(fs.readFileSync(path.join(root, reference.$ref), "utf8"));
  }
}
const compact = contracts.bundles.compact;
const landingFiles = contracts.bundles[compact.reuse].files;
for (const file of compact.exclude) {
  if (!landingFiles.includes(file)) throw new Error(`Compact excludes an unknown Landing module: ${file}`);
}
compact.files = [
  compact.prefix,
  ...landingFiles.filter(file => !compact.exclude.includes(file)),
  compact.suffix,
];
export const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
export function walk(node, visit, parent = null) {
  if (!node || typeof node !== "object") return;
  if (node.type) visit(node, parent);
  for (const [key, value] of Object.entries(node)) {
    if (["range", "start", "end"].includes(key)) continue;
    if (Array.isArray(value)) value.forEach((n) => walk(n, visit, node));
    else if (value && typeof value === "object") walk(value, visit, node);
  }
}
export function inspect(id, overrides = {}) {
  const b = contracts.bundles[id],
    base = contracts.bundles[b.reuse || id];
  let source = "",
    ranges = [];
  for (const file of b.files) {
    const text = overrides[file] ?? read(file);
    const owner =
      Object.entries(base.modules).find(([, m]) =>
        m.files.includes(file),
      )?.[0] || "bootstrap";
    ranges.push({
      file,
      owner,
      start: source.length,
      end: source.length + text.length,
    });
    source += text;
  }
  const ast = parse(source, {
    ecmaVersion: 2022,
    ranges: true,
    sourceType: "script",
  });
  const scopes = analyze(ast, {
    ecmaVersion: 2022,
    sourceType: "script",
    optimistic: true,
    ignoreEval: true,
  });
  // Common and Compact each own their existing outer IIFE scope.
  const top = b.wrapped
    ? scopes.scopes.find((s) => s.type === "function")
    : scopes.globalScope;
  return {
    b,
    base,
    source,
    ast,
    scopes,
    top,
    ranges,
    at: (pos) => ranges.find((r) => pos >= r.start && pos < r.end),
  };
}
export function facade(id) {
  const b = contracts.bundles[id],
    base = contracts.bundles[b.reuse || id];
  const available = new Set(b.files);
  const domains = Object.entries(base.modules).map(([name, m]) => {
    const present = m.files.some((f) => available.has(f)) || name === "shared";
    const props = Object.keys(m.exports).map(
      (symbol) => `${JSON.stringify(symbol)}: {get: () => ${present ? symbol : "undefined"}}`,
    );
    return `${JSON.stringify(name)}: Object.freeze(Object.defineProperties(Object.create(null), {\n${props.join(",\n")}\n}))`;
  });
  return `\n/* Generated internal ports. Edit tools/architecture/contracts.json, not this output. */\nconst ${b.root} = Object.freeze({\n${domains.join(",\n")}\n});\n`;
}
export function build(id) {
  const b = contracts.bundles[id],
    parts = b.files.map(read),
    ports = facade(id);
  if (id === "common") {
    const offset = parts[0].indexOf("(() => {") + "(() => {".length;
    parts[0] = parts[0].slice(0, offset) + ports + parts[0].slice(offset);
  } else if (id === "compact") parts.splice(1, 0, ports);
  else parts.unshift(ports);
  return parts.join("");
}
export function check(id, overrides = {}) {
  const info = inspect(id, overrides),
    { b, base, ast, top, at, scopes } = info;
  const errors = [];
  for (const file of b.files) {
    const owners = Object.values(base.modules).filter(m=>m.files.includes(file));
    const wrapper = b.reuse && /^dashboard\/src\/compact-home-(prefix|suffix)\.js$/.test(file);
    if (!wrapper && owners.length !== 1) errors.push(`${id}: ${file} must have exactly one domain owner`);
  }
  for (const [domain, module] of Object.entries(base.modules)) {
    for (const [member, definition] of Object.entries(module.exports)) {
      if (definition.writable) errors.push(`${id}: writable export ${domain}.${member} is forbidden`);
    }
    for (const [owner, members] of Object.entries(module.imports)) {
      for (const [member, definition] of Object.entries(members)) {
        if (definition.write) errors.push(`${id}: writable import ${domain} -> ${owner}.${member} is forbidden`);
      }
    }
  }
  const fail = (node, msg) => errors.push(`${at(node.start)?.file}: ${msg}`);
  for (const variable of top.variables) {
    if (!variable.defs.length) continue;
    const owner = at(variable.defs[0].name.start)?.owner;
    for (const reference of variable.references) {
      const consumer = at(reference.identifier.start)?.owner;
      if (consumer && owner && consumer !== owner)
        fail(
          reference.identifier,
          `private access to ${owner}.${variable.name}; use ${b.root}.${owner}.${variable.name} through a declared import`,
        );
    }
  }
  const parents = new Map();
  walk(ast, (n, p) => parents.set(n, p));
  walk(ast, (n, p) => {
    if (n.type !== "Identifier" || n.name !== b.root) return;
    if (p?.type !== "MemberExpression" || p.object !== n || p.computed) {
      fail(n, "port registry must use a literal domain and member");
      return;
    }
    const access = parents.get(p);
    if (
      access?.type !== "MemberExpression" ||
      access.object !== p ||
      access.computed
    ) {
      fail(n, "whole-domain access is forbidden; import a named capability");
      return;
    }
    const domain = p.property.name,
      symbol = access.property.name,
      consumer = at(n.start)?.owner;
    const imported = base.modules[consumer]?.imports[domain]?.[symbol];
    const exported = base.modules[domain]?.exports[symbol];
    if (!imported || !exported) {
      fail(n, `undeclared port ${consumer} -> ${domain}.${symbol}`);
      return;
    }
    const isTarget = (target) =>
      target === access ||
      (target?.type === "MemberExpression" && isTarget(target.object)) ||
      (target?.type === "ArrayPattern" && target.elements.some(isTarget)) ||
      (target?.type === "ObjectPattern" &&
        target.properties.some((prop) =>
          isTarget(prop.value || prop.argument),
        )) ||
      (target?.type === "AssignmentPattern" && isTarget(target.left)) ||
      (target?.type === "RestElement" && isTarget(target.argument));
    let ancestor = parents.get(access),
      write = false;
    while (
      ancestor &&
      ancestor.type !== "ExpressionStatement" &&
      ancestor.type !== "Program"
    ) {
      if (ancestor.type === "AssignmentExpression" && isTarget(ancestor.left))
        write = true;
      if (ancestor.type === "UpdateExpression" && isTarget(ancestor.argument))
        write = true;
      if (ancestor.type === "UnaryExpression" && ancestor.operator === "delete" && isTarget(ancestor.argument))
        write = true;
      if ((ancestor.type === "ForInStatement" || ancestor.type === "ForOfStatement") && isTarget(ancestor.left))
        write = true;
      ancestor = parents.get(ancestor);
    }
    if (write)
      fail(n, `read-only port ${domain}.${symbol}`);
  });
  for (const [domain, m] of Object.entries(base.modules))
    for (const symbol of Object.keys(m.exports)) {
      if (b.reuse && !m.files.some((f) => b.files.includes(f))) continue;
      const v = top.variables.find((v) => v.name === symbol);
      if (!v || at(v.defs[0]?.name.start)?.owner !== domain)
        errors.push(
          `${id}: export ${domain}.${symbol} has no matching owner declaration`,
        );
    }
  const ambient = new Set(base.ambient || []);
  if (base.ambient)
    for (const ref of scopes.globalScope.through) {
      const name = ref.identifier.name;
      if (name !== b.root && !ambient.has(name))
        fail(ref.identifier, `undeclared external capability ${name}`);
    }
  return errors;
}
