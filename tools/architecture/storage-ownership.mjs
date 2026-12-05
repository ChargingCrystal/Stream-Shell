import { parse } from "acorn";
import { contracts, inspect, read, walk } from "./lib.mjs";
import { browserSources } from "./runtime-protocols.mjs";

const writerByKey = new Map([
    ["streamShellWatchlist", "background/src/library-watchlist.js"],
    ["streamShellExternalLibrary", "background/src/library-external-library.js"],
    ["streamShellRecentMedia", "background/src/library-history.js"],
    ["streamShellDirectLinks", "background/src/12-direct-links.js"],
    ["streamShellTwitchWorkspaceV2", "background/src/05aa-twitch-workspace-v2.js"],
    ["providerWindows", "background/src/02-providers.js"],
    ["streamShellContinueWatching", "background/src/08a-continue-watching.js"]
]);

function memberName(node) {
    return node.type === "MemberExpression" && (node.computed ? node.property.value : node.property.name);
}

export function checkOwnedStorageWrites(ast, fileForPosition) {
    const definitions = new Map();
    walk(ast, node => {
        if (node.type !== "VariableDeclarator" || node.id.type !== "Identifier") return;
        const file = fileForPosition(node.start);
        const binding = file + ":" + node.id.name;
        definitions.set(binding, definitions.has(binding) ? null : node.init);
    });

    function staticValue(node, file) {
        if (node?.type !== "Identifier") return node;
        return definitions.get(file + ":" + node.name);
    }

    function storageKey(node, file) {
        const value = staticValue(node, file);
        if (value && memberName(value) === "TWITCH_WORKSPACE_V2_STORAGE_KEY" &&
            ["config", "workspace"].includes(memberName(value.object)) && value.object.object.name === "ssBackgroundPorts") {
            return "streamShellTwitchWorkspaceV2";
        }
        return value?.value;
    }

    function keys(node, file, isSet) {
        const value = staticValue(node, file);
        if (!isSet) {
            if (value?.type === "ArrayExpression") {
                return value.elements.map(item => storageKey(item, file));
            }
            return [storageKey(value, file)];
        }
        if (value?.type !== "ObjectExpression") return [];
        return value.properties.filter(prop => prop.type === "Property").map(prop => {
            if (prop.computed) return storageKey(prop.key, file);
            return prop.key.name ?? prop.key.value;
        });
    }

    const errors = [];
    walk(ast, node => {
        if (node.type !== "CallExpression" || node.callee.type !== "MemberExpression") return;
        const method = memberName(node.callee);
        if (!["set", "remove", "clear"].includes(method)) return;
        const area = node.callee.object;
        if (memberName(area) !== "local" || memberName(area.object) !== "storage" ||
            !["chrome", "browser"].includes(area.object.object.name)) return;

        const file = fileForPosition(node.start);
        const touched = method === "clear" ? [...writerByKey.keys()] : keys(node.arguments[0], file, method === "set");
        for (const key of touched) {
            const owner = writerByKey.get(key);
            if (owner && owner !== file) errors.push(`${file}: ${key} writes belong to ${owner}`);
        }
    });
    return errors;
}

export function checkStorageOwners() {
    // Parse composed bundles first to preserve the scope of source fragments.
    const bundleFiles = new Set();
    const errors = new Set();
    for (const id of Object.keys(contracts.bundles)) {
        const { b, ast, at } = inspect(id);
        b.files.forEach(file => bundleFiles.add(file));
        for (const error of checkOwnedStorageWrites(ast, offset => at(offset)?.file)) errors.add(error);
    }
    for (const file of browserSources()) {
        if (bundleFiles.has(file)) continue;
        const ast = parse(read(file), { ecmaVersion: "latest", sourceType: "module" });
        for (const error of checkOwnedStorageWrites(ast, () => file)) errors.add(error);
    }
    return [...errors];
}
