> Historical record. For current ownership, validation and status, see [AGENTS.md](../AGENTS.md).

# Architecture refactor validation — 0.22.43

Author: Sven Rieseler

- Offline quality gate: 104/104 regression test files passed; 249/249 JavaScript syntax checks passed.
- All five generated bundles match the checked source/contract builder.
- Seven architecture tests passed, including rejection of private cross-domain references, dynamic registry access, undeclared capabilities and writes to read-only ports; live binding setters and frozen facades were exercised in a VM.
- Structural AST comparison against the shipped 0.22.42 Background, Dashboard, Landing and common player bundles matched after resolving port-member expressions back to their original bindings. This checks that the refactor did not reorder or change feature statements; it does not prove browser behavior.
- The comparison found a pre-existing source/build mismatch in common/src/provider-api-resume.js. The already-shipped Continue Watching admission policy was restored to source, then the comparison passed.
- Existing VM regression fixtures now supply their stubs through declared ports. Structural assertions were updated for qualified calls. Older search DOM/storage mocks were updated for the already-shipped merged-search UI.
- Native source-contract checks passed. No additional C# behavior changes were made in 0.22.43.

Not validated here: live Opera GX, Windows native compilation, Alt-Tab/Snipping Tool behavior and long-running Twitch sessions. The available Chromium browser test failed to launch in this environment; browser integration is a separate `npm run test:browser` suite, not included in the offline pass count.

Architecture limits: boundaries are enforced at build time over the existing classic-script deployment. Shared object-valued state retains reference semantics. The native C# partial class is one host module; this refactor does not introduce process isolation or new external protocols.
