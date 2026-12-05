# integrations ownership

Owns per-app native bridges and installers (Discord, Mangayomi). Extension entrypoints are background/src/05-discord.js and 05-mangayomi.js. Use the existing Native Messaging protocol and authenticated local bridge; no direct UI access to app internals. Preserve staged installation/rollback and trusted process/window identity. Run each integration's tests and Windows compile smoke check when changing C#. Do not distribute local credentials or compiled user-specific binaries.
