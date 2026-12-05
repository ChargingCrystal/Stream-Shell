import test from 'node:test';
import assert from 'node:assert/strict';
import { planTask, entries } from '../architecture/task-plan.mjs';
test('filter task spans settings, background and directly loaded rules', () => {
  const plan = planTask('youtube-filters');
  assert.ok(plan.files.includes('shared/youtube-blocklist-core.js'));
  assert.ok(plan.tests.includes('shared/tests/youtube-members.test.cjs'));
  assert.ok(plan.bundles.includes('background'));
  assert.ok(plan.bundles.includes('dashboard'));
  assert.ok(plan.owners.some(owner => owner.consumers.length));
  assert.ok(!plan.tests.some(file => file.endsWith('.browser.cjs')));
});
test('library task includes both generated surfaces and persistence tests', () => {
  const plan = planTask('media-library');
  assert.ok(plan.generated.some(item => item.bundle === 'compact'));
  assert.ok(plan.generated.some(item => item.bundle === 'landing'));
  assert.ok(plan.tests.includes('media/tests/continue-policy.test.js'));
  assert.ok(plan.tests.includes('landing/tests/merged-search-watchlist.test.js'));
  assert.equal(new Set(plan.tests).size, plan.tests.length);
});
test('unknown tasks fail instead of silently succeeding with no tests', () => {
  assert.throws(() => planTask('typo'), /Unknown task/);
});

test('stale test patterns are rejected', () => {
  const patterns = entries['youtube-filters'].checks.tests;
  try {
    entries['youtube-filters'].checks.tests = ['background/tests/no-such-regression-*.test.js'];
    assert.throws(() => planTask('youtube-filters'), /Empty test selection/);
  } finally { entries['youtube-filters'].checks.tests = patterns; }
});
