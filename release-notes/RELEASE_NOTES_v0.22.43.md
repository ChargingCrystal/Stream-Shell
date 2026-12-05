# Stream Shell 0.22.43

- Added a root AGENTS.md, area-specific ownership guides and an internal module map to make feature owners, entrypoints and attachment paths discoverable.
- Replaced cross-domain lexical accesses in Background, Dashboard, Landing and the shared player runtime with named internal ports. Compact Home gets its own Landing port instance.
- Added 54 small domain contracts declaring exports, allowed imports and writable live bindings. Frozen generated facades preserve initialization order, function-call semantics and live state.
- Added architecture checks for direct private accesses, undeclared ports/globals, dynamic registry access, read-only binding writes and stale bundles. PowerShell and CI now use the same Node builder.
- Added `node tools/architecture.mjs locate <feature-or-symbol>` for targeted code discovery. Build dependencies are locked and development-only; the extension remains one unpacked MV3 application.
- Restored the already-shipped Continue Watching admission policy to its canonical player source so rebuilding cannot lose progress-range/provider filtering.
- Updated regression fixtures to supply declared ports, and separated browser integration tests from offline checks.

Validation: offline quality gate 104/104 regression files; seven architecture tests; all five bundle parity checks. See docs/ARCHITECTURE-VALIDATION-v0.22.43.md for coverage and limits.

This is build-enforced architecture, not process isolation. Existing object-valued state keeps its reference semantics, and the native C# host remains a single documented partial-class module. External runtime-message protocols and storage keys are unchanged.

Install: replace extension files with the included tree, reload the extension and reopen Stream Shell/provider windows. No npm installation is needed to use the included built extension. For development, run `npm ci --ignore-scripts`, `npm run build`, `npm run check`. If you have not installed the 0.22.42 native fix, also rerun native/install-titlebar-helper.cmd.
