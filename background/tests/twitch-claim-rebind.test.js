require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/* v0.20.6: Replacement popup must receive a NEW HWND, not a renewed stale native mapping. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
const src = fs.readFileSync(path.join(root,'background/src/05aa-twitch-workspace-v2.js'),'utf8');
const native = require('./native-titlebar-source')();
const events = fs.readFileSync(path.join(root,'background/src/11-playback-state-events.js'),'utf8');
const cut = (start,end) => {const a=src.indexOf(start);const b=src.indexOf(end,a);assert.ok(a>=0&&b>a,start);return src.slice(a,b);};
const code = cut('async function ensureTwitchWorkspaceV2Slot(', '/* A native claim is NOT') + '\n' +
  cut('const twitchWorkspaceV2ClaimStates = new Map();','function scheduleTwitchWorkspaceV2Claims(');
const titlebar = fs.readFileSync(path.join(root,'background/src/06-titlebar.js'),'utf8');
const commands = titlebar.slice(titlebar.indexOf('function isTitlebarConnected()'),
  titlebar.indexOf('function getTitlebarTwitchClusterDiagnostics()'));
const splitLab = fs.readFileSync(path.join(root,'background/src/05a-twitch.js'),'utf8');
const legacyClaim = splitLab.slice(splitLab.indexOf('async function claimTwitchSplitLabNativeWindow('),
  splitLab.indexOf('function scheduleTwitchSplitLabNativeClaims('));
const recordWrites = cut('async function readTwitchWorkspaceV2Record(', 'let twitchWorkspaceV2PendingFocus');
const calls=[]; const store=[]; const removed=[];
let currentRecord;
let nextWindow = 142;
const port = {postMessage: message => calls.push({...message})};
let now = 1000;
let reconnects = 0;
let helperAvailable = false;
const ctx=vm.createContext({
 Date:{now:()=>now},Map,Set,Number,String,Promise,console,shuttingDown:false,
 TWITCH_WORKSPACE_V2_SLOT_IDS:['a','b','c','d'],TITLEBAR_PROTOCOL_VERSION:9,
 TWITCH_WORKSPACE_V2_STORAGE_KEY:'twitch', TWITCH_WORKSPACE_V2_VERSION:7, TWITCH_WORKSPACE_V2_LIFECYCLE:'test',
 safelyRemoveWindow:async id=>{removed.push(id);},
 titlebarPort:port, titlebarProtocolReady:false,
 getTwitchWorkspaceV2Window:async id=>null,
 createTwitchWorkspaceV2Popup:async()=>({id:nextWindow++,tabs:[{id:143,title:'Pondy_WLRUS - Twitch'}]}),
 getTwitchWorkspaceV2Rects:()=>({d:{left:2880,top:520,width:960,height:560}}),
 twitchWorkspaceV2ControllerUrl:id=>`slot-${id}`,
 isTwitchUrl:u=>!!u,
 ensureTitlebarNative:async()=>{
   reconnects++;
   if (helperAvailable) {
     ctx.titlebarPort = port;
     ctx.titlebarProtocolReady = true;
   }
 },
 chrome:{storage:{local:{get:async()=>({twitch:currentRecord}),set:async ({twitch})=>{store.push(twitch);currentRecord=twitch;}}},
   windows:{get:async id=>({id,tabs:[{id:143,title:'Pondy_WLRUS - Twitch'}],state:'normal'})},
   tabs:{update:async()=>{}}}
});
vm.runInContext(commands + legacyClaim + recordWrites + code +
  cut('function raiseTwitchWorkspaceV2NativeCluster(', 'async function applyTwitchWorkspaceV2PaneFullscreenGeometry('),ctx);
const run = source => vm.runInContext(source,ctx);
(async()=>{
  const record={slots:{d:{id:'d',kind:'stream',url:'https://www.twitch.tv/pondy_wlrus',audioMuted:true,windowId:42,tabId:43}}};
  ctx.record=record;
  currentRecord={...record, version:7, selectedSlot:'b', slots:{...record.slots,
    d:{...record.slots.d, raidProtectionEnabled:true}}};
  const result=await run('ensureTwitchWorkspaceV2Slot(record,"d",false)');
  assert.equal(result.record.slots.d.windowId,142);
  assert.equal(result.record.selectedSlot,'b','late popup attachment preserves newer focus');
  assert.equal(result.record.slots.d.raidProtectionEnabled,true,'late attachment preserves slot preferences');
  const stale=await run('ensureTwitchWorkspaceV2Slot(record,"d",false)');
  assert.equal(stale.window,null,'old record cannot replace the attached window');
  assert.deepEqual(removed,[143],'uncommitted popup is discarded');
  assert.equal(store.length,1);

  assert.equal(run('twitchWorkspaceV2ForceRebindIds.has(142)'),true);
  const claim = () => run('claimTwitchWorkspaceV2Window(142,"d",getTwitchWorkspaceV2Rects().d)');
  assert.equal(await claim(),false,'connected helper without handshake cannot receive claims');
  assert.equal(reconnects,0,'wait for an in-progress handshake');
  run('raiseTwitchWorkspaceV2NativeCluster("b")');
  assert.equal(calls.length,0);
  ctx.titlebarPort = null;
  assert.equal(await claim(),false,'unavailable helper leaves the claim untracked');
  assert.equal(run('getTwitchWorkspaceV2ClaimSnapshot(142)'),null);
  helperAvailable = true;
  assert.equal(await claim(),true);
  assert.equal(reconnects,2);
  assert.equal(calls.length,1);
  assert.equal(calls[0].forceRebind,true);
  assert.equal(calls[0].browserWindowId,142);
  assert.equal(await claim(),false,'pending claim stays throttled without an acknowledgement');
  now += run('TWITCH_WORKSPACE_V2_CLAIM_RETRY_MS') + 1;
  assert.equal(await claim(),true,'missing acknowledgement permits a retry after the interval');
  assert.equal(calls.length,2);
  assert.equal(run('getTwitchWorkspaceV2ClaimSnapshot(142).attempts'),2);
  run('acknowledgeTwitchWorkspaceV2Claim({layoutProfile:"wide",side:"right",mode:"twitch",member:"d",renewed:true,browserWindowId:42})');
  assert.equal(run('twitchWorkspaceV2ClaimStates.get(142).phase'),'pending','old popup ack ignored');
  run('acknowledgeTwitchWorkspaceV2Claim({layoutProfile:"wide",side:"right",mode:"twitch",member:"d",browserWindowId:142,renewed:true})');
  assert.equal(run('twitchWorkspaceV2ClaimStates.get(142).phase'),'pending','unverified renewal ignored');
  run('acknowledgeTwitchWorkspaceV2Claim({layoutProfile:"wide",side:"right",mode:"twitch",member:"d",browserWindowId:142,rebound:true})');
  assert.equal(run('twitchWorkspaceV2ClaimStates.get(142).phase'),'confirmed');
  assert.equal(run('twitchWorkspaceV2ForceRebindIds.has(142)'),false);
  assert.equal(await run('claimTwitchWorkspaceV2Window(142,"d",getTwitchWorkspaceV2Rects().d)'),true);
  assert.equal(calls.length,2,'confirmed stable claim does not re-send');

  ctx.titlebarPort = {postMessage() { throw new Error('disconnected'); }};
  assert.equal(await run('claimTwitchWorkspaceV2Window(143,"b",getTwitchWorkspaceV2Rects().d)'),false);
  assert.equal(run('getTwitchWorkspaceV2ClaimSnapshot(143)'),null,'failed send creates no pending claim');
  run('resetTwitchWorkspaceV2ClaimCache()');
  ctx.titlebarPort = null;
  assert.equal(await claim(),true,'claim can be reissued on a new connection');
  assert.equal(await run('claimTwitchSplitLabNativeWindow(142,"a",getTwitchWorkspaceV2Rects().d)'),true);
  assert.equal(Object.hasOwn(calls.at(-1),'browserWindowId'),false);
  assert.equal(Object.hasOwn(calls.at(-1),'forceRebind'),false);
  run('raiseTwitchWorkspaceV2NativeCluster("invalid")');
  assert.deepEqual(calls.at(-1),{type:'raise-twitch-cluster',selectedMember:'a',protocolVersion:9});
  assert.equal(await run('setTwitchWorkspaceV2NativePaneFullscreen("d",true,getTwitchWorkspaceV2Rects().d)'),true);
  assert.deepEqual(calls.at(-1),{type:'set-twitch-pane-fullscreen',member:'d',enabled:true,
    left:2880,top:520,width:960,height:560,protocolVersion:9});
  ctx.shuttingDown = true;
  const beforeShutdown = calls.length;
  run('raiseTwitchWorkspaceV2NativeCluster("d")');
  assert.equal(await run('setTwitchWorkspaceV2NativePaneFullscreen("d",false,getTwitchWorkspaceV2Rects().d)'),false);
  assert.equal(calls.length,beforeShutdown);
  assert.ok(events.includes('(0, ssBackgroundPorts.titlebar.cancelTitlebarClaimRetries)(false);'),'unmanaged focus must not cancel Twitch native claims');
  assert.ok(native.includes('WideTwitchClaimBrowserWindowIds'),'native must correlate HWND with browser ID');
  assert.ok(native.includes('claim.ForceRebind || browserIdentityChanged'),'native must detect old-window mapping');
  assert.ok(native.includes('forceRebind && !alreadyRebound ? mapped : IntPtr.Zero'),'new claim cannot select the old HWND');
  assert.ok(native.includes('forceRebind && alreadyRebound ?'),'retry of already rebound HWND remains idempotent');
  assert.ok(native.includes('GetJsonInt(json, "browserWindowId", 0)'),'native uses browser ID from claim');
  console.log('Twitch native commands, handshake, retry, reconnect and HWND rebind: PASS');
})().catch(e=>{console.error(e);process.exitCode=1;});
