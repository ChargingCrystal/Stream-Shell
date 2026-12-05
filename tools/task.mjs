#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root, contracts, check, build } from './architecture/lib.mjs';
import { entries, planTask } from './architecture/task-plan.mjs';
try {
  const [mode, name, format] = process.argv.slice(2);
  if (mode === 'find') {
    const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
    const terms = process.argv.slice(3).flatMap(word => word.split(/\s+/)).map(normalize).filter(Boolean);
    if (!terms.length) throw new Error('Usage: npm run task -- find <keyword>');
    const matches = Object.entries(entries).filter(([task, entry]) => {
      const words = [task, ...entry.keywords].map(normalize);
      return terms.every(term => words.some(word => word.includes(term)));
    });
    if (!matches.length) throw new Error('No catalog match. Try node tools/architecture.mjs locate <symbol>.');
    for (const [task, entry] of matches) {
      console.log([task, ...entry.files, entry.connection].join('\n  '));
      if (entry.checks) console.log('  npm run task -- plan ' + task);
    }
    process.exit(0);
  }
  if (!['plan', 'check'].includes(mode) || (format && format !== '--json')) throw new Error('Usage: node tools/task.mjs plan|check <task> [--json]');
  const plan = planTask(name);
  if (mode === 'plan') {
    if (format === '--json') console.log(JSON.stringify(plan, null, 2));
    else {
      console.log(`${name}\nSources:\n  ${plan.files.join('\n  ')}\nConnection: ${plan.connection}`);
      for (const owner of plan.owners) {
        console.log(`Contract: ${owner.bundle}/contracts/${owner.domain}.json`);
        if (owner.consumers.length) console.log(`  Consumers: ${owner.consumers.map(consumer => consumer.domain).join(', ')}`);
      }
      console.log(`Build/check bundles: ${plan.bundles.join(', ')}\nFocused check: node tools/task.mjs check ${name}\nRegression files: ${plan.tests.length} (use --json for paths and imported symbols)\nManual checks:\n  ${plan.manual.join('\n  ')}`);
      console.log('Consumers above are declared direct dependencies, not a complete runtime call graph. Read the nearest AGENTS.md before editing.');
    }
  } else {
    const errors = [];
    for (const bundle of plan.bundles) {
      errors.push(...check(bundle));
      if (fs.readFileSync(path.join(root, contracts.bundles[bundle].output), 'utf8') !== build(bundle)) errors.push(`Stale ${bundle}: node tools/architecture.mjs build ${bundle}`);
    }
    // Fail before running tests when source boundaries or generated outputs are invalid.
    if (errors.length) throw new Error(errors.join('\n'));
    for (const test of plan.tests) {
      const result = spawnSync(process.execPath, [path.join(root, test)], { cwd: root, encoding: 'utf8', timeout: 30000 });
      if (result.status !== 0) errors.push(`${test}: ${result.stderr || result.stdout || result.error || result.status}`);
    }
    if (errors.length) throw new Error(errors.join('\n'));
    console.log(`PASS ${name}: architecture + bundle parity + ${plan.tests.length} regression files. Live browser/Windows checks remain manual.`);
  }
} catch (error) { console.error(error.message); process.exitCode = 1; }
