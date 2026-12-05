# Stream Shell quality and CI

The primary **Stream Shell quality** workflow checks pushes, pull requests and manual runs. Run the same offline suite locally from the extension root:

```powershell
npm ci --ignore-scripts
npm run build
npm run check
```

**Requirements:** Node 22+, Python 3. Install the locked build-only dependencies once with `npm ci --ignore-scripts`; the extension itself has no npm runtime dependency.

For an asset-free source ZIP, copy in the existing `assets/` folder before
running this suite. Manifest icons and some runtime resources live there.

The suite verifies:

- Exact generated bundle/source parity across active background, Landing, Dashboard, Compact and shared scripts.
- Manifest/HTML-referenced files, JS syntax, repository-root/layout constraints and per-area `tests/` placement.
- The current JavaScript regression suite, including provider registry/window state, Wide/Compact search, FMHY/Seven Seas runtime blocks, native Mangayomi dispatch contracts and Anarchy behavior.
- No cycles in the JavaScript port graph. Literal message sender, transport and
  top-level fields must match the reviewed shapes. Computed envelopes need an
  explicit contract. IPC runtime validation stays with the receiving owner.
- Exact C# cross-file dependencies and native field isolation, plus Python
  checks of the assembled titlebar source. Windows compilation and Opera GX
  runtime checks remain separate.

A passing suite does **not** demonstrate that external APIs are reachable, that the native Flutter fork works on Windows or that intermittent browser freezes are resolved.

## Native Windows compilation

The **native Windows build** workflow runs the host checks listed below. Run the relevant local compiler check without installing binaries:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\native\tests\compile-titlebar-host.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\integrations\mangayomi\tests\compile-mangayomi-host.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\integrations\discord\tests\compile-discord-host.ps1
```

Run the relevant check(s) for files you change. After a successful compile, real process launch, Native Messaging identity, window placement, search bridge readiness and explicit process-kill behavior still need testing on Windows/Opera GX.

## High-risk manual checks

- Seven Seas **default off**: blocked FMHY network access and Mangayomi start/search/open. On enable, expected paths work; switching off cancels new gated actions; cleanup kill remains available.
- Wide right-pane isolation and Twitch/Discord window ownership; Compact 16:9 **and** 16:10 CSS and native titlebar.
- Mangayomi cold search without a running process, delayed HWND readiness after result opening, Shift-click clipboard transfer and explicit configured-process kill.
- Visual Anarchy at least once for each effect, combinations, fullscreen VHS and exact restore/teardown of video CSS.
- Performance logs after long sessions; time-gap records may be Windows sleep or throttling, not a definitive freeze cause.

## Failure diagnosis

- **Bundle mismatch:** run `npm run build`, then include source and generated output.
- **Missing/failing regression:** repair the behavior and the test contract; do not remove tests merely for CI green.
- **Native C# compiler failure:** do not reinstall the host until the source compiles. The Mangayomi installer stages new binaries before replacing old ones.
- **Personal assets in Git:** remove their tracked index entries without deleting the local files; ignore rules alone are insufficient once tracked.

## GitHub Actions

| Workflow | Scope |
| --- | --- |
| `project-quality.yml` | Push, PR and manual. Ubuntu, Node 22 and Python 3.12. Installs the locked build tools, then checks the committed artifacts. |
| `native-windows.yml` | Relevant Windows source changes and manual. Compiles Titlebar, Mangayomi and Discord and exercises the hang recorder without installing the helpers. |

`npm test` runs tooling tests. `npm run check` verifies bundle parity, browser
API and runtime protocol maps and offline regressions. Run
`npm run test:browser` separately with Playwright and Chromium
(`CHROMIUM_PATH` selects the binary). Keep browser tests, Windows compilation
and live Opera GX results distinct in release notes.

See [Project structure](PROJECT-STRUCTURE.md) for layout and runtime rules.
