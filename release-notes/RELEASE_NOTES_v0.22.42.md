# Stream Shell 0.22.42

- Guard delayed native Twitch cluster raises with the current Win32 foreground window. Foreign applications and unknown foreground states cancel the raise; the guard also checks between cluster members.
- Preserve browser owner Z-order during titlebar placement and demotion. Passive right-side chrome updates no longer promote helper windows above unrelated applications.
- Intended to prevent Stream Shell resurfacing over ordinary browser windows and screenshot tools after switching away.

Installation: close Stream Shell, copy the cumulative update over the extension directory, run native/install-titlebar-helper.cmd again, then reload the extension and reopen Stream Shell. The native helper must be rebuilt/reinstalled for these changes to take effect.

Validation: native source-contract and focus/Z-order guard tests, existing Mangayomi ownership/titlebar tests and native timing regressions passed. Windows compilation and live Alt-Tab/Snipping Tool validation remain pending.
