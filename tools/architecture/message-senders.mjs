import { parse } from "acorn";
import { contracts, inspect, read, walk } from "./lib.mjs";
import { browserSources } from "./runtime-protocols.mjs";

export const literalMessagesPath = "tools/architecture/message-shapes.json";
export const dynamicMessagesPath = "tools/architecture/dynamic-messages.json";

function propertyName(node) {
    if (!node.computed && node.property?.type === "Identifier") return node.property.name;
    return node.property?.type === "Literal" ? node.property.value : null;
}

function readTypes(node) {
    if (node?.type === "ConditionalExpression") {
        const yes = readTypes(node.consequent), no = readTypes(node.alternate);
        return yes && no ? [...yes, ...no] : null;
    }
    if (node?.type === "Literal" && typeof node.value === "string") return [node.value];
    if (node?.type !== "ObjectExpression") return null;
    // A spread after the discriminator could replace it.
    for (const prop of node.properties.slice().reverse()) {
        if (prop.type === "SpreadElement" || prop.computed) return null;
        if ((prop.key.name ?? prop.key.value) === "type") return readTypes(prop.value);
    }
    return null;
}

function messagePayloads(node) {
    if (node?.type === "ConditionalExpression") {
        return [...messagePayloads(node.consequent), ...messagePayloads(node.alternate)];
    }
    const types = readTypes(node);
    if (!types) return [];
    const fields = node.type === "ObjectExpression" ? [...new Set(node.properties.map(prop =>
        prop.type === "SpreadElement" || prop.computed ? "..." : prop.key.name ?? prop.key.value
    ).filter(name => name !== "type"))].sort() : [];
    return types.map(type => ({ type, fields }));
}

export function messageSites() {
    const sites = new Map();
    const bundled = new Set();
    function collect(ast, source, owner) {
        walk(ast, call => {
            if (call.type !== "CallExpression") return;
            const target = call.callee;
            if (propertyName(target) !== "sendMessage") return;
            const transport = propertyName(target.object ?? {});
            if (!["runtime", "tabs"].includes(transport) || target.object.object?.name !== "chrome") return;
            const message = call.arguments[transport === "tabs" ? 1 : 0];
            const file = owner(call.start);
            if (!file) return;
            const types = readTypes(message);
            const payloads = types ? messagePayloads(message) : [];
            const expression = types ? null : message
                ? source.slice(message.start, message.end).replace(/\s+/g, " ").trim()
                : "(missing message)";
            const key = JSON.stringify([file, transport, payloads, expression]);
            sites.set(key, { file, transport, types, payloads, expression });
        });
    }
    for (const id of Object.keys(contracts.bundles)) {
        const { b, ast, source, at } = inspect(id);
        collect(ast, source, offset => at(offset)?.file);
        for (const file of b.files) bundled.add(file);
    }
    for (const file of browserSources()) {
        if (bundled.has(file)) continue;
        const source = read(file);
        collect(parse(source, { ecmaVersion: "latest" }), source, () => file);
    }
    return [...sites.values()];
}

export function checkDynamicMessages(sites, declared) {
    const errors = [];
    const key = ({ file, transport, expression }) => JSON.stringify([file, transport, expression]);
    const remaining = new Map(declared.map(site => [key(site), site]));
    for (const site of sites) {
        if (site.types) continue;
        const contract = remaining.get(key(site));
        if (!contract?.contract?.trim()) errors.push(`${site.file}: undeclared dynamic ${site.transport} message ${site.expression}`);
        remaining.delete(key(site));
    }
    for (const site of remaining.values()) errors.push(`${site.file}: stale dynamic message contract ${site.expression}`);
    return errors;
}

export function readDynamicMessages() {
    return JSON.parse(read(dynamicMessagesPath));
}


export function literalMessageContracts(sites) {
    const byType = new Map();
    for (const {file, transport, payloads} of sites) {
        for (const {type, fields} of payloads) {
            const shape = { file, transport, fields };
            if (!byType.has(type)) byType.set(type, new Map());
            byType.get(type).set(JSON.stringify(shape), shape);
        }
    }
    return Object.fromEntries([...byType].sort(([a],[b]) => a.localeCompare(b, "en"))
        .map(([type, shapes]) => [type, [...shapes].sort(([a],[b]) => a.localeCompare(b, "en")).map(([, shape]) => shape)]));
}

export function checkLiteralMessageContracts(actual, declared) {
    const errors = [];
    for (const name of new Set([...Object.keys(actual), ...Object.keys(declared)])) {
        const observed = new Set((actual[name] ?? []).map(shape => JSON.stringify(shape)));
        const approved = new Set((declared[name] ?? []).map(shape => JSON.stringify(shape)));
        for (const shape of observed) {
            if (!approved.has(shape)) errors.push(`Undeclared message shape ${name} ${shape}`);
        }
        for (const shape of approved) {
            if (!observed.has(shape)) errors.push(`Stale message shape ${name} ${shape}`);
        }
    }
    return errors;
}
