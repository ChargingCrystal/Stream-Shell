const assert = require('node:assert/strict');
const src = require('./native-titlebar-source')();
const section=src.slice(src.indexOf('List<string> duplicateMembers ='), src.indexOf('WideTwitchClusterWindows[claim.Member]'));
assert.match(section,/WideTwitchClaimBrowserWindowIds\.Remove\(duplicate\)/);
const get = src.match(/^    private static IntPtr GetWideTwitchClusterHandle\([\s\S]*?^    }/m)?.[0] ?? '';
assert.match(get,/WideTwitchClaimBrowserWindowIds\.Remove\(member\)/);
console.log('Native browser-window ID and HWND lifecycle cleanup: PASS (static)');
