# Stream Shell agent guide

Stream Shell is an unpacked Opera GX MV3 extension with optional Windows helpers.
Preserve Wide and Compact behavior, saved data, and existing native protocols.

## Start here

For a bug or feature, run `npm run task -- find <word>` and
`npm run task -- plan <name>`. Read the **owner**, its nearest `AGENTS.md`,
and the focused test listed in the plan. Follow only the listed dependencies
as needed. Use the maps below when the symptom is an API or symbol.

### Lookup

| Need | Start here |
| --- | --- |
| Bundle symbol or domain | `node tools/architecture.mjs locate <symbol>` or [module map](docs/ARCHITECTURE-MODULES.md) |
| Direct browser API or lifecycle flag | `node tools/architecture.mjs browser-api <term>` or [browser API map](docs/BROWSER-APIS.md) |
| IPC, DOM event or Native Messaging | `node tools/architecture.mjs boundary <message-or-symbol>`, [protocol inventory](docs/RUNTIME-PROTOCOLS.md) |
| Sender, request fields and dynamic envelopes | [Literal shapes](tools/architecture/message-shapes.json), [dynamic contracts](tools/architecture/dynamic-messages.json) |
| Native cross-file method or accessor | [Native dependency contract](native/titlebar-contract.json), [native owners](native/AGENTS.md) |
| Directory ownership and product invariants | [Project structure](docs/PROJECT-STRUCTURE.md) |
| Open work and Windows checks | [Current checkpoint](docs/TODO_RULED_OUT.txt) |
| Native titlebar and per-app bridges | [Titlebar](native/AGENTS.md) and [Integrations](integrations/AGENTS.md) |
| Settings persistence | [Settings storage](docs/SETTINGS-STORAGE-CONVENTIONS.md) |
| Freeze reports and recorder setup | [Hang diagnostics](docs/HANG-DIAGNOSTICS.md) |

Task plans list direct consumers and generated outputs. Append `--json` for
member-level dependencies. Search source fragments when tracing a bundle.

## Source and contracts

- Edit canonical `src/` or directly loaded scripts. Regenerate the five bundles
  with `npm run build`. The PowerShell wrappers use the same builder.
- `tools/architecture/contracts.json` is the build-order source and points to
  domain contracts. Compact derives its shared order from Landing.
- Use named `ssBackgroundPorts`, `ssDashboardPorts`, `ssLandingPorts` or
  `ssPlayerPorts` members for cross-domain access. Keep live bindings live.
- Put writes behind operations owned by the domain. Existing shared references
  retain their behavior until callers migrate. Declare new dependencies on both
  sides and test the boundary. Keep whole-domain objects and dynamic lookups private.
- Use named direct-script members from `tools/architecture/browser-apis.json`.
  Use runtime messages across extension contexts. The gateway authorizes,
  delegates and replies. Preserve message shapes, storage owners and timing.
- Regenerate the maps with `node tools/architecture.mjs docs` after contract changes.
  The build rejects cycles in the five JavaScript port graphs. Runtime
  callbacks for native commands, Twitch claims and state publication have
  named startup bindings and are documented in the protocol inventory.
- Native cross-file accesses must use the declared methods or read-only
  properties. Shared Win32 constants and the native state lock are explicit
  exceptions. The portable check supplements Windows compilation.

## Verify and package

Use Node 22+ and Python 3. Install locked build tools with
`npm ci --ignore-scripts`. Run `npm run task -- check <name>` for focused checks,
`npm test` for tooling tests and `npm run check` before packaging.
See [CI and platform validation](docs/CI-QUALITY.md) for what each check proves.

Preserve unrelated changes. Ship the changed source, generated outputs,
contracts, tests, docs and release notes together. Exclude credentials,
personal backgrounds/artwork, logs, native binaries and node_modules.
Use Sven Rieseler for artifact author metadata. Native changes require the
relevant installer after Windows compilation. Push only when requested.
