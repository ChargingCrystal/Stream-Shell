# Stream Shell 0.23.64

- The internal JavaScript ports use getter-only live bindings. Architecture checks reject writable permissions and direct mutations through a port.
- Landing keeps its remaining page-level DOM controls private. Dashboard drops stale write permissions.
- Cached Player adapters and their configuration are immutable after initialization. Player operations still update the provider's runtime state.

Apply over 0.23.63 and reload the extension.
