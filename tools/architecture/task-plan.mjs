// Task-local maintenance plans; contract metadata is the ownership authority.
import fs from 'node:fs';
import path from 'node:path';
import { root, contracts } from './lib.mjs';
export const entries = JSON.parse(fs.readFileSync(path.join(root, 'tools/architecture/entrypoints.json'), 'utf8'));
export function planTask(name) {
  const entry = entries[name];
  if (!entry?.checks) throw new Error(`Unknown task: ${name}. Available: ${Object.keys(entries).filter(k => entries[k].checks).join(', ')}`);
  const owners = [];
  for (const [bundle, definition] of Object.entries(contracts.bundles)) {
    if (definition.reuse) continue;
    for (const [domain, module] of Object.entries(definition.modules)) {
      if (!module.files.some(file => entry.files.includes(file))) continue;
      const consumers = Object.entries(definition.modules)
        .filter(([, consumer]) => Object.keys(consumer.imports?.[domain] || {}).length)
        .map(([consumer, spec]) => ({ domain: consumer, symbols: Object.keys(spec.imports[domain]) }));
      owners.push({ bundle, domain, consumers });
    }
  }
  const generated = Object.entries(contracts.bundles)
    .filter(([, definition]) => definition.files.some(file => entry.files.includes(file)))
    .map(([bundle, definition]) => ({ bundle, output: definition.output }));
  const tests = new Set();
  for (const pattern of entry.checks.tests) {
    const folder = path.dirname(pattern), filename = path.basename(pattern);
    const regex = new RegExp('^' + filename.split('*').map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
    const matches = fs.readdirSync(path.join(root, folder)).filter(file => regex.test(file));
    if (!matches.length) throw new Error(`Empty test selection: ${pattern}`);
    for (const file of matches) tests.add(`${folder}/${file}`);
  }
  for (const file of entry.files) if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing source: ${file}`);
  const bundles = [...new Set([...entry.checks.bundles, ...generated.map(item => item.bundle)])];
  for (const bundle of bundles) if (!contracts.bundles[bundle]) throw new Error(`Unknown bundle: ${bundle}`);
  return { name, files: entry.files, connection: entry.connection, owners, generated, bundles, tests: [...tests].sort(), manual: entry.checks.manual };
}
