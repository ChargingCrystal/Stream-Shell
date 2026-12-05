import { parse } from "acorn";
import { read, walk } from "./lib.mjs";
import { browserSources } from "./runtime-protocols.mjs";

export const browserApiPath = "docs/BROWSER-APIS.md";

export function readBrowserApiContracts() {
    return JSON.parse(read("tools/architecture/browser-apis.json"));
}

const projectGlobal = /^(?:StreamShell|__streamShell)[A-Z]\w*$/;

export function inspectBrowserApis(sources, definitions) {
    const errors = [];
    const exports = new Map();
    const imports = new Map();

    for (const [file, source] of sources) {
        if (!/\b(?:window|globalThis|self)\s*(?:\?\.\s*|\.\s*|\[\s*["'])(?:StreamShell|__streamShell)[A-Z]/.test(source) &&
            !Object.keys(definitions).some(name => source.includes(name))) continue;
        const ast = parse(source, { ecmaVersion: "latest", locations: true });
        const parents = new Map();
        walk(ast, (node, parent) => {
            parents.set(node, parent);
            if (node.type !== "MemberExpression" || !["window", "globalThis", "self"].includes(node.object.name)) return;
            const name = node.computed ? node.property.value : node.property.name;
            const fail = message => errors.push(`${file}:${node.loc.start.line}: ${message}`);
            if (!Object.hasOwn(definitions, name)) {
                if (typeof name === "string" && projectGlobal.test(name)) fail(`Undeclared browser global ${name}`);
                return;
            }
            if (definitions[name].ownerFlag) {
                if (file !== definitions[name].source || node.computed) {
                    fail(`Only the owner may access lifecycle flag ${name}`);
                } else if (parent?.type === "AssignmentExpression" && parent.left === node) {
                    if (parent.operator !== "=" || parent.right.value !== true) fail(`Invalid lifecycle flag write for ${name}`);
                    else exports.set(name, new Set());
                }
                return;
            }
            if (parent?.type === "AssignmentExpression" && parent.left === node) {
                const right = parent.right;
                const value = right.type === "CallExpression" && right.callee.object?.name === "Object" &&
                    right.callee.property?.name === "freeze" ? right.arguments[0] : right;
                if (node.computed || file !== definitions[name].source || exports.has(name) ||
                    parent.operator !== "=" || value?.type !== "ObjectExpression" ||
                    value.properties.some(property => property.type !== "Property" || property.computed)) {
                    fail(`Invalid owner declaration for ${name}`);
                    return;
                }
                exports.set(name, new Set(value.properties.map(property => property.key.name ?? property.key.value)));
                return;
            }
            if (file === definitions[name].source && definitions[name].ownerLifecycle &&
                !node.computed && ((parent?.type === "UnaryExpression" && parent.operator === "delete") ||
                (parent?.type === "BinaryExpression" && parent.operator === "==="))) return;
            if (node.computed || parent?.type !== "MemberExpression" || parent.object !== node || parent.computed) {
                fail(`Use ${name} through a named member`);
                return;
            }
            const operation = parents.get(parent);
            if (operation?.left === parent || operation?.type === "UpdateExpression" ||
                (operation?.type === "UnaryExpression" && operation.operator === "delete")) {
                fail(`Cannot write browser API ${name}.${parent.property.name}`);
                return;
            }
            if (!imports.has(name)) imports.set(name, new Map());
            const consumers = imports.get(name);
            if (!consumers.has(file)) consumers.set(file, new Set());
            consumers.get(file).add(parent.property.name);
        });
    }
    return { errors, exports, imports };
}

export function checkBrowserApiPermissions(definitions, exports, imports) {
    const errors = [];
    for (const [name, { source, consumers }] of Object.entries(definitions)) {
        const members = exports.get(name);
        if (!members) errors.push(`Missing owner declaration for ${name} in ${source}`);
        const usedBy = imports.get(name) || new Map();
        for (const [file, used] of usedBy) {
            for (const member of used) {
                if (!members?.has(member)) errors.push(`${file}: ${name} does not export ${member}`);
                if (!consumers[file]?.includes(member)) errors.push(`${file}: undeclared browser API ${name}.${member}`);
            }
        }
        for (const [file, allowed] of Object.entries(consumers)) {
            for (const member of allowed) {
                if (!usedBy.get(file)?.has(member)) errors.push(`${file}: stale permission for ${name}.${member}`);
            }
        }
    }
    return errors;
}

export function renderBrowserApis() {
    const definitions = readBrowserApiContracts();
    const sources = browserSources().map(file => [file, read(file)]);
    const { errors, exports, imports } = inspectBrowserApis(sources, definitions);
    errors.push(...checkBrowserApiPermissions(definitions, exports, imports));
    const sections = [];
    const link = file => `[${file}](../${file})`;
    for (const [name, { source, attachments, consumers, ownerFlag }] of Object.entries(definitions)) {
        for (const file of attachments) {
            const reference = file.endsWith(".html") ? `src="../${source}"` : `"${source}"`;
            if (!read(file).includes(reference)) errors.push(`${file} no longer loads ${source}`);
        }
        const ownership = `Owner and loader files are ${[source, ...attachments].map(link).join(", ")}.`;
        if (ownerFlag) {
            sections.push([`## ${name}`, "", ownership, "", "Owner-only lifecycle flag."].join("\n"));
            continue;
        }
        sections.push([`## ${name}`, "", ownership, "",
            "| Consumer | Members |", "| --- | --- |",
            ...Object.entries(consumers).map(([file, members]) => `| ${link(file)} | ${members.join(", ")} |`)].join("\n"));
    }
    if (errors.length) throw new Error(errors.join("\n"));
    return ["# Browser APIs", "",
        "Generated from the checked browser contracts. Find the API here to locate its owner, loaders and callers.",
        "", sections.join("\n\n"), ""].join("\n");
}
