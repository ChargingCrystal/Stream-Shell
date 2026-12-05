# offscreen ownership

Owns browser DOM/audio operations unavailable in the service worker, including capture and titlebar SVG rendering. Enter through existing extension messages; background owns window/lifecycle decisions. Do not access background private state. Preserve offscreen document reasons and cleanup. Tests: offscreen/tests.
