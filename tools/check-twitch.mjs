#!/usr/bin/env node
// Keep the existing entrypoint backed by the common task catalog.
process.argv.splice(2, Infinity, 'check', 'twitch-automation');
await import('./task.mjs');
