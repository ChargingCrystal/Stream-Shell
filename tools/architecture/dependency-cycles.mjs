import { inspect, walk } from "./lib.mjs";

function findDependencies(id) {
    const { ast, at, b, base } = inspect(id);
    const dependencies = new Map(Object.keys(base.modules).map(name => [name, new Set()]));
    walk(ast, node => {
        if (node.type !== "MemberExpression" || node.computed) return;
        const port = node.object;
        if (port?.type !== "MemberExpression" || port.computed || port.object.name !== b.root) return;
        const consumer = at(node.start)?.owner;
        const producer = port.property.name;
        if (consumer !== producer && dependencies.has(producer)) dependencies.get(consumer)?.add(producer);
    });

    return dependencies;
}

export function findDependencyCycles(id) {
    return groupCycles(findDependencies(id));
}

function groupCycles(dependencies) {
    function reachable(origin) {
        const visited = new Set([origin]);
        for (const owner of visited) {
            for (const dependency of dependencies.get(owner)) visited.add(dependency);
        }
        return visited;
    }

    const remaining = new Set(dependencies.keys());
    const cycles = [];
    for (const owner of remaining) {
        const group = [...reachable(owner)].filter(other => reachable(other).has(owner));
        for (const member of group) remaining.delete(member);
        if (group.length > 1) cycles.push(group.sort());
    }
    return cycles;
}

export function findCyclicEdges(id) {
    const dependencies = findDependencies(id);
    return groupCycles(dependencies).flatMap(group => group.flatMap(consumer =>
        [...dependencies.get(consumer)].sort().filter(owner => group.includes(owner))
            .map(owner => `${consumer} -> ${owner}`))).sort();
}

export function checkCyclicEdges(id, actual, reviewed) {
    const current = new Set(actual);
    const allowed = new Set(reviewed);
    return [
        ...actual.filter(edge => !allowed.has(edge)).map(edge => `${id}: new cyclic dependency ${edge}`),
        ...reviewed.filter(edge => !current.has(edge)).map(edge => `${id}: remove stale cyclic dependency ${edge}`)
    ];
}
