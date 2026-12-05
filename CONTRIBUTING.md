# Contributing to Stream Shell

Stream Shell targets Windows and Opera GX. Start with the [README](README.md),
[owner lookup and source rules](AGENTS.md), and
[layout and runtime invariants](docs/PROJECT-STRUCTURE.md).

## Development and validation

Use the relevant task plan and tests in the owning area's `tests/` directory.
Rebuild affected bundles and follow the [CI and Windows validation guide](docs/CI-QUALITY.md)
before submitting changes. User-facing behavior changes belong in the README
or relevant feature guide.

## Issues and pull requests

Report the exact version or commit, browser and OS, Wide or Compact layout,
active providers, reproduction steps and expected and actual behavior. For
native issues include the installed helper version and restart status. Review
diagnostic exports for account details, paths, URLs and tokens before sharing.

Include test results with the change. Functional releases update
`manifest.json`, the package version, `CHANGELOG.md` and the matching file
under `release-notes/`. Documentation-only edits can keep the current version.
Keep user artwork, diagnostics, credentials and compiled helpers out of Git.
Ignore rules do not remove files already in the Git index.

Contributions are covered by the [PolyForm Noncommercial License 1.0.0](LICENSE.md).
