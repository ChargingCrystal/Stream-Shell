# Stream Shell 0.23.28

- Windowed Player owns the display-specific settings write for the double-click gesture. Rapid gestures on the same page use the preceding write before calculating the next toggle.
- The YouTube adapter owns its extras settings. A display override wins over the base setting, and deleting the override immediately restores the latest base value.
- Regression tests cover ordered toggles, storage failures and YouTube extras fallback without follow-up storage reads.

Apply this patch over 0.23.27 and reload the extension.
