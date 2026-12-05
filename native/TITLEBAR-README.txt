Stream Shell Native Titlebar

The Windows helper draws the native titlebar and manages the shell's window
chrome and grouping. Load the extension in opera://extensions, run
native\install-titlebar-helper.cmd, then reload the extension. Reinstall when
the release notes identify a helper source or protocol change.

Configure Native Titlebar buttons independently of Dashboard pins under
General > Providers. When space runs out, the titlebar shows an overflow menu.
Custom icons load from native/titlebar-icons/custom/custom_<key>.png, then
assets/providers/custom/custom_<key>_icon.svg, then provider initials.
Reload the extension after changing artwork.

Installer logs are in %LOCALAPPDATA%\StreamShell\TitlebarHost\install.log
and install-error.txt. Runtime logs in that directory use titlebar.log.
For hang records, see ../docs/HANG-DIAGNOSTICS.md. Uninstall with
native\uninstall-titlebar-helper.ps1.

For source ownership and focused tests, see native/AGENTS.md.
For historical changes, see release-notes/NATIVE_TITLEBAR_HISTORY.txt.
