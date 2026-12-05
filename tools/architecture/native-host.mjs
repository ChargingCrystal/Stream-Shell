import fs from "node:fs";
import path from "node:path";
import { read, root } from "./lib.mjs";

export const nativeEdgesPath = "native/titlebar-contract.json";
const core = "native/StreamShellTitlebarHost.cs";
const parts = "native/titlebar-src";

function withoutLiterals(source) {
    return source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|@"(?:[^"]|"")*"|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,
        value => value.replace(/[^\n]/g, " "));
}

function inspectNativeHost(sources) {
    const declarations = new Map();
    const tokensByFile = new Map();
    const fields = new Set();
    const code = new Map();
    for (const [file, input] of sources) {
        const source = withoutLiterals(input);
        // The classic Add-Type sources use one declaration per line at the
        // host's four-space indentation. Exclude nested types and locals.
        const members = /^ {4}(?:private|internal|public) (static (?:readonly |extern |volatile )?|const )([\w.<>,\[\] ]+?) (\w+)\s*(?=\(|=|;|\{)/gm;
        for (const match of source.matchAll(members)) {
            const [, storage, , name] = match;
            if (declarations.has(name) && declarations.get(name) !== file) {
                throw new Error(`Native symbol ${name} has two source owners.`);
            }
            declarations.set(name, file);
            const next = source[match.index + match[0].length];
            if (storage !== "const " && (next === "=" || next === ";")) fields.add(name);
        }
        tokensByFile.set(file, new Set(source.match(/\b[A-Za-z_]\w*\b/g)));
        code.set(file, source);
    }
    const edges = {};
    for (const [file, tokens] of tokensByFile) {
        for (const name of [...tokens].sort()) {
            const owner = declarations.get(name);
            if (!owner || owner === file) continue;
            (edges[file] ??= {})[name] = owner;
        }
    }
    return { edges, fields, code };
}

export function nativeHostEdges(sources) {
    return inspectNativeHost(sources).edges;
}

export function nativeHostStateWriters(sources) {
    const { edges, fields, code } = inspectNativeHost(sources);
    const writes = {};
    for (const [file, symbols] of Object.entries(edges)) {
        const source = code.get(file);
        for (const [name, owner] of Object.entries(symbols)) {
            if (!fields.has(name)) continue;
            const write = new RegExp(
                String.raw`\b(?:ref|out)\s+${name}\b|(?:\+\+|--)\s*${name}\b|\b${name}(?:\s*\[[^\]\n]+\]|\.\w+)*\s*(?:=(?!=|>)|[+*/%&|^-]=|\+\+|--)|\b${name}\.(?:Add|Clear|Remove|RemoveAt|RemoveAll|Insert|Enqueue|Dequeue|Push|Pop|Set|Reset)\s*\(`
            );
            if (write.test(source)) (writes[file] ??= {})[name] = owner;
        }
    }
    return writes;
}

function readNativeHostSources() {
    const files = [core, ...fs.readdirSync(path.join(root, parts))
        .filter(name => name.endsWith(".cs")).sort().map(name => `${parts}/${name}`)];
    return files.map(file => [file, read(file)]);
}

export function readNativeHostEdges() {
    return nativeHostEdges(readNativeHostSources());
}

export function readNativeStateWriters() {
    return nativeHostStateWriters(readNativeHostSources());
}

export function checkNativeStateWriters() {
    return checkNativeHostEdges(readNativeStateWriters(), {}, "native state write");
}

export function checkNativeFieldAccess(sources = readNativeHostSources(), shared = new Set(["StateLock", "HWND_TOP"])) {
    const { edges, fields } = inspectNativeHost(sources);
    const errors = [];
    for (const [file, members] of Object.entries(edges)) {
        for (const [name, owner] of Object.entries(members)) {
            if (fields.has(name) && !shared.has(name)) {
                errors.push(`${file}: use an owner operation for native field ${name} (${owner})`);
            }
        }
    }
    return errors;
}

export function checkNativeHostEdges(actual = readNativeHostEdges(), declared = JSON.parse(read(nativeEdgesPath)), kind = "native dependency") {
    const errors = [];
    for (const consumer of new Set([...Object.keys(actual), ...Object.keys(declared)])) {
        const uses = actual[consumer] ?? {};
        const allowed = declared[consumer] ?? {};
        for (const [symbol, owner] of Object.entries(uses)) {
            if (allowed[symbol] !== owner) errors.push(`${consumer}: undeclared ${kind} ${symbol} (${owner})`);
        }
        for (const symbol of Object.keys(allowed)) {
            if (!uses[symbol]) errors.push(`${consumer}: stale ${kind} ${symbol}`);
        }
    }
    return errors;
}
