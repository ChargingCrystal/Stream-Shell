# Stream Shell 0.23.60

- Native display commands, focus requests and the protocol lease use operations in their owning modules. Native status and Control Bridge read display snapshots.
- Taskbar registration, Alt-Tab state and Windows chrome colors use named queries and operations. Source checks detect direct access across these boundaries.
- The Windows harness checks that partial display updates retain omitted values and that snapshots stay independent.

Apply over 0.23.59. Rebuild and reinstall the Windows helper with `native/install-titlebar-helper.cmd`, then reload the extension.
