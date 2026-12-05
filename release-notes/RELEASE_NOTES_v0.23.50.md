# Stream Shell 0.23.50

- Workspace owns the renderer warm-up deadline and its duration. Twitch calls a workspace operation when it creates new popups.
- The Background contracts expose zero writable bindings. The startup regression covers cold handoff after Twitch creation and warm handoff after the deadline expires.

Apply over 0.23.49 and reload the extension.
