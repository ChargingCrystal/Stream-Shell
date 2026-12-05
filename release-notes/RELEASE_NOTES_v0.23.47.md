# Stream Shell 0.23.47

- Twitch slot assignment, clearing, fullscreen, browser navigation and workspace startup now write against the current workspace record.
- Explicit slot changes share the window transition queue. Popup replacement keeps newer selection and slot preferences and discards a popup if its expected slot has changed.
- Legacy workspace schema migration remains a separate write path.

Apply over 0.23.46 and reload the extension.
