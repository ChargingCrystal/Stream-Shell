## 0.22.36 — Themed dropdowns and number controls
- Add shared dark dropdown menus across extension-owned Dashboard, Landing, popup and Twitch workspace pages, including dynamically rendered controls.
- Use the surrounding accent for dropdown arrows, selected/active options, focus indicators and number step buttons.
- Replace native number spinners with compact minus/plus buttons that use the input's existing step and bounds. Direct number entry remains available.
- Preserve native select values and existing input/change handlers. Include keyboard navigation, type-ahead, disabled options, option groups, Escape/outside-click dismissal and viewport-aware menu placement.
- No extra polling timer. Existing provider websites are not restyled by this extension-page component.

Validation: JavaScript syntax and existing bundle, merged-search and Continue regression tests passed. A new browser interaction test is included, but could not run here because Chromium socket creation is restricted. Live Opera visual and interaction verification remains outstanding.
