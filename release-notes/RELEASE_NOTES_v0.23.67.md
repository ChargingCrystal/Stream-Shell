# Stream Shell 0.23.67

- Removed cycles from the five JavaScript bundle port graphs. The build and quality gate reject new cycles.
- Separated window creation, admission, focus cache and publication from Background navigation. Native titlebar actions and Twitch claim acknowledgements have named startup bindings.
- Separated dashboard provider settings from the registry, Library cards from search, and player metadata and Safe Mode state from their controllers.
- Added exact native cross-file dependency checks and removed direct cross-file state field access. Runtime message contracts identify senders, transports and observed payload fields.
- Windows validation for this modified native helper remains pending. Compile and reinstall it before testing the native changes.

The full source ZIP omits assets/. See README for replacing the source tree while retaining local artwork.
