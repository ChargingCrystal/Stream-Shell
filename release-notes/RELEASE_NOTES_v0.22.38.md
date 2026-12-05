# Stream Shell 0.22.38

- Hardened Settings dropdown selection: mouse selection commits on primary pointer press, before focus/scroll can dismiss the menu. Touch and keyboard selection remain supported.
- Hover no longer scrolls the page. Keyboard navigation scrolls only the option list.
- Excluded dropdown popovers from generic dashboard click routing.
- Preserved accent styling and native input/change events for Settings persistence.

Validation: syntax, regression tests and dropdown scroll/commit tests. Full Opera interaction verification remains pending.
