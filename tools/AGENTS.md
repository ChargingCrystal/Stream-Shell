# tools ownership

Build and architecture tooling only; nothing here is loaded by the extension. architecture/contracts.json is the reviewed ownership/export/import contract. architecture/lib.mjs parses sources with Acorn/eslint-scope, validates boundaries and generates lazy frozen ports while preserving source order. architecture.mjs builds/checks/locates. check-project.mjs checks all artifacts and regressions.

Never weaken the checker or regenerate permissions to bypass a failure. Add negative tests when extending access rules. npm dependencies are locked development-only tools and must not be shipped as node_modules. Update PowerShell wrappers and CI when changing the build interface.

Task plans live in architecture/entrypoints.json alongside the existing locate
catalog. task-plan.mjs derives owners/consumers/build outputs from contracts;
do not duplicate that graph in documentation. Test patterns are explicit,
nonrecursive filename globs and must match at least one file. Browser-dependent
tests belong in manual checks, not the offline selector. tools/task.mjs provides
plan/check modes; check fails for invalid contracts or stale outputs before tests.

Run `node tools/architecture.mjs docs` after changing owners, named references
or runtime messages. The module map includes cycles derived from actual
references. The runtime index is generated from named messages and reviewed
boundary entries in `architecture/protocol-contracts.json`. Update both
endpoints, their relevant regressions and the boundary entry when changing a
reviewed protocol. Anchors are navigation/drift checks; protocol behavior is
verified by tests separately. The gate flags statically identifiable writes to
the Continue list and provider-window map outside their owners.

Bundle ports expose live, getter-only bindings. The architecture check rejects
write permissions and direct assignment, update or deletion through a port.
Keep mutable state behind owner operations and publish immutable data or
detached snapshots when exposing values.
