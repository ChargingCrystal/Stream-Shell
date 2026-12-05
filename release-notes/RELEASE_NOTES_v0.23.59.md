# Stream Shell 0.23.59

- The Windows titlebar host uses one shutdown path for the native command and a closed or faulted browser connection. Its UI thread handles cleanup, including initialization failures.
- One native module owns writes to the pending and accepted HWND claim maps. The titlebar task points to the owners and checks.
- Added a portable source check and a Windows process test for explicit shutdown and input EOF.

Apply over 0.23.58. Rebuild and reinstall the Windows helper with `native/install-titlebar-helper.cmd`, then reload the extension.
