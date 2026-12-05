/* Prevent later refactors from accidentally broadening optional script injection. */
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const router=fs.readFileSync(path.join(root,'background/src/09-message-router.js'),'utf8');
const core=fs.readFileSync(path.join(root,'providers/player/twitch-utility.js'),'utf8');
const late=fs.readFileSync(path.join(root,'providers/player/twitch-automation.js'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const vm = require('node:vm');
const workspace = fs.readFileSync(path.join(root, 'background/src/05aa-twitch-workspace-v2.js'), 'utf8');
const start = workspace.indexOf('async function loadTwitchWorkspaceV2Content(');
const end = workspace.indexOf('async function getTwitchWorkspaceV2Context(', start);
assert.ok(start >= 0 && end > start);
assert.match(router, /ssBackgroundPorts\.twitch\.loadTwitchWorkspaceV2Content/);

assert.match(core,/twitch-workspace-v2-load-automation/);
assert.match(core,/if \(!automationDocumentAlive \|\| automationClient/);
assert.match(core,/registerAutomation\(callbacks\)/);
assert.match(late,/__streamShellTwitchAutomationLoaded === true/);
assert.match(late,/if \(!window\.__streamShellTwitchCoreV1\.registerAutomation/);
assert.doesNotMatch(late,/stream-shell-twitch-workspace-wake/);
assert.doesNotMatch(core,/MutationObserver|for \(const line of lines\)/);
assert.ok(!manifest.content_scripts.some(c=>(c.js||[]).includes('providers/player/twitch-automation.js')));
(async () => {
    const requests = [];
    let slot = { managed: true, role: 'slot', slotId: 'b' };
    const context = vm.createContext({
        isTwitchUrl: url => url === 'https://www.twitch.tv/example',
        getTwitchWorkspaceV2Context: async id => { assert.equal(id, 7); return slot; },
        TWITCH_WORKSPACE_V2_SLOT_IDS: ['a', 'b', 'c', 'd'],
        chrome: { scripting: { executeScript: async request => requests.push(JSON.parse(JSON.stringify(request))) } }
    });
    vm.runInContext(workspace.slice(start, end), context);
    const sender = { tab: { id: 8, windowId: 7, url: 'https://www.twitch.tv/example' }, frameId: 0, documentId: 'doc' };
    const load = (kind, from = sender) => context.loadTwitchWorkspaceV2Content(from, kind);
    for (const kind of ['automation', 'hud']) {
        assert.equal((await load(kind, { ...sender, frameId: 1 })).ok, false);
        assert.equal((await load(kind, { ...sender, tab: { ...sender.tab, url: 'https://example.com' } })).ok, false);
        for (const denied of [{ ...slot, managed: false }, { ...slot, role: 'other' }, { ...slot, slotId: 'x' }]) {
            const allowed = slot;
            slot = denied;
            assert.equal((await load(kind)).ok, false);
            slot = allowed;
        }
    }
    assert.equal((await load('automation', { ...sender, documentId: undefined })).ok, false);
    assert.equal((await load('unknown')).ok, false);
    assert.deepEqual(requests, []);
    assert.equal((await load('automation')).ok, true);
    assert.equal((await load('hud')).ok, true);
    assert.equal((await load('hud', { ...sender, documentId: undefined })).ok, true);
    assert.deepEqual(requests, [
        { target: { tabId: 8, documentIds: ['doc'] }, files: ['providers/player/twitch-error-recovery.js', 'providers/player/twitch-automation.js'] },
        { target: { tabId: 8, documentIds: ['doc'] }, files: ['providers/player/twitch-workspace-v2.js'] },
        { target: { tabId: 8, frameIds: [0] }, files: ['providers/player/twitch-workspace-v2.js'] }
    ]);
    console.log('Twitch optional automation and HUD sender, slot and document admission: PASS');
})().catch(error => { console.error(error); process.exitCode = 1; });
