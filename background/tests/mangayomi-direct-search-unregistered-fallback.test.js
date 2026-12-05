require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const code = read('background/src/mangayomi-native.js') + "\n" + read('background/src/05-mangayomi.js');
const landingUrl = 'chrome-extension://shell/landing/landing.html';
const dashboardUrl = 'chrome-extension://shell/dashboard/dashboard.html';

function harness(nativeResponse, mode = 'wide') {
  const commands = [], calls = [];
  let onMessage;
  const context = vm.createContext({
    console, Date,
    shuttingDown: false,
    chrome: {
      storage: {local: {get: async () => ({streamShellMangayomiExecutable: 'C:\\Apps\\Mangayomi.exe', streamShellSevenSeasAcknowledged:true})}},
      runtime: {
        onMessage: { addListener(listener) { onMessage = listener; } },
        async sendNativeMessage(name, command) {
          commands.push(command.action);
          return nativeResponse;
        }
      }
    },
    MANGAYOMI_PATH_KEY: 'streamShellMangayomiExecutable',
    MANGAYOMI_NATIVE_HOST: 'com.streamshell.mangayomi',
    LEFT: {left:0, top:0, width:1920, height:1080},
    LANDING_URL: landingUrl,
    DASHBOARD_URL: dashboardUrl,
    getStreamShellDisplayProfile: async () => ({mode}),
    switchBrowserProvider: async name => { calls.push(name); }
  });
  vm.runInContext(code, context);
  vm.runInContext(read('background/src/09-message-helpers.js'), context);
  vm.runInContext(read('background/src/09-message-router.js'), context);
  return {context, commands, calls, onMessage};
}

async function assertHomeLookup(mode, url, nativeResponse) {
  const worker = harness(nativeResponse, mode);
  const panels = [];
  const subtitles = [];
  const rendered = [];
  function createElement() {
    return { dataset: {}, children: [], append(...children) { this.children.push(...children); }, addEventListener() {} };
  }
  const home = vm.createContext({
    chrome: { runtime: { sendMessage: message => new Promise(resolve => {
      assert.equal(worker.onMessage(message, {url}, resolve), true, 'lookup keeps its reply channel open');
    }) } },
    document: { createElement },
    window: { alert() { throw new Error('lookup should render the reply'); } },
    openPanel: panel => panels.push(panel),
    replaceMediaPanelSubtitle: text => subtitles.push(text),
    replaceMediaPanelBody: node => rendered.push(node)
  });
  vm.runInContext(read('landing/src/mangayomi-search-handoff.js'), home);
  const result = await vm.runInContext('streamShellHandoffMangayomiSearch("Plastic Memories", "anime")', home);
  assert.equal(result.dispatched, true);
  assert.deepEqual(worker.commands, ['lookup']);
  assert.deepEqual(worker.calls, [], 'lookup does not launch a provider window through the browser');
  assert.deepEqual(panels, ['search']);
  assert.equal(subtitles.length, 1);
  assert.match(subtitles[0], /1\/1 Mangayomi sources/);
  assert.equal(rendered.length, 1);
  assert.equal(rendered[0].className, 'ss-mangayomi-results');
  assert.equal(rendered[0].children[0].children[0].textContent, 'Mangayomi · Plastic Memories');
  assert.match(rendered[0].children[1].children[0].textContent, /Demo/);

  let denied;
  const foreign = {url: 'https://example.test/'};
  const request = {type: 'landing-mangayomi-direct-search', query: 'Plastic Memories', itemType: 'anime'};
  assert.equal(worker.onMessage(request, foreign, reply => { denied = reply; }), false);
  assert.equal(denied.ok, false);
  assert.deepEqual(worker.commands, ['lookup'], 'foreign pages cannot trigger the native lookup');
}

(async () => {
  const stock = harness({ok:false, error:'MANGAYOMI_DIRECT_SEARCH_UNAVAILABLE: no registered compatible handler'});
  const fallback = await vm.runInContext('streamShellMangayomiDirectSearch("Plastic Memories", "anime")', stock.context);
  assert.equal(fallback.dispatched, false);
  assert.equal(fallback.fallback, true);
  assert.match(fallback.reason, /no registered compatible handler/);
  assert.deepEqual(stock.calls, [], 'lookup must not foreground Mangayomi');
  assert.deepEqual(stock.commands, ['lookup']);

  const nativeResponse = {ok:true, running:true, visible:false, searchResultsJson: JSON.stringify({
    ok:true, query:'Plastic Memories', sources:[{sourceId:1,name:'Demo',lang:'en',status:'empty',hits:[]}]
  })};
  await assertHomeLookup('wide', landingUrl, nativeResponse);
  await assertHomeLookup('compact', dashboardUrl, nativeResponse);

  const failed = harness({ok:false, error:'Native helper crashed'});
  await assert.rejects(() => vm.runInContext('streamShellMangayomiDirectSearch("Test", "anime")', failed.context), /Native helper crashed/);
  console.log('Mangayomi request/reply in Wide and Compact, stock fallback and error isolation: PASS');
})().catch(error => { console.error(error); process.exitCode=1; });
