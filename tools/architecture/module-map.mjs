import { contracts } from "./lib.mjs";
import { findDependencyCycles } from "./dependency-cycles.mjs";

export const moduleMapPath = "docs/ARCHITECTURE-MODULES.md";

export function renderModuleMap() {
    const lines = [
        "# Internal module map",
        "",
        "Generated from the architecture contracts. Refresh with `node tools/architecture.mjs docs`.",
        "",
        "Build-time ports apply within each bundle. The table shows source ownership and declared dependency domains.",
    ];
    for (const [name, bundle] of Object.entries(contracts.bundles)) {
        lines.push("", `## ${name}`, "", `Facade: \`${bundle.root}\`. Output: \`${bundle.output}\`.`, "");
        if (bundle.reuse) {
            lines.push(`Reuses ${bundle.reuse} contracts. These files are loaded in this order:`, "",
                ...bundle.files.map(file => `- \`${file}\``));
            continue;
        }
        lines.push("| Domain | Source files | Declared dependencies |", "| --- | --- | --- |");
        for (const [domain, owner] of Object.entries(bundle.modules)) {
            const files = owner.files.map(file => `\`${file}\``).join("<br>");
            lines.push(`| [${domain}](../${name}/contracts/${domain}.json) | ${files} | ${Object.keys(owner.imports || {}).join(", ")} |`);
        }
    }
    lines.push("", "## Actual dependency cycles", "",
        "Groups use actual named port references in the source, including Compact's subset.",
        "Each domain in a group can reach the others through at least one path. A group does not imply synchronous recursion.", "",
        "| Bundle | Mutually reachable domains |",
        "| --- | --- |");
    for (const bundle of Object.keys(contracts.bundles)) {
        const groups = findDependencyCycles(bundle);
        if (!groups.length) lines.push(`| ${bundle} | None |`);
        for (const group of groups) lines.push(`| ${bundle} | ${group.join(", ")} |`);
    }
    lines.push("", "## Other runtime boundaries", "",
        "The bundle map does not cover every IPC, Storage, page bridge or native protocol.",
        "Start at [AGENTS.md](../AGENTS.md) or use `npm run task -- find <symptom>`.",
        "See [runtime protocol inventory](RUNTIME-PROTOCOLS.md), [IPC conventions](IPC-CONVENTIONS.md) and [maintenance progress](TODO_RULED_OUT.txt).", "");
    return lines.join("\n");
}
