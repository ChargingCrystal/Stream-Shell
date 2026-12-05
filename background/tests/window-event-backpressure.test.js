require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/* v0.20.8 emergency: Wide event path never awaits Opera storage/window IPC. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname,'../src/11-playback-state-events.js'),'utf8');
const resourceSource = fs.readFileSync(path.join(__dirname, '../src/10a-resource-governor.js'), 'utf8');
const resourceSync = resourceSource.slice(resourceSource.indexOf('async function syncManagedProviderResources()'));
const compactFocus = source.slice(0,source.indexOf('async function reconcileProviderPlaybackWindows('));
const start = source.indexOf('/* v0.20.8 EMERGENCY:');
const end = source.indexOf('chrome.windows.onRemoved.addListener(\n    async removedWindowId',start);
assert.ok(start > 0 && end > start);
const timers = new Map(); let nextId=0, focusedListener, boundsListener, changeListener;
let releaseStorage;
let tabUpdateListener, tabActivatedListener;
let tabSendGate;
const record = {slots:{a:{windowId:41},b:{windowId:42},c:{windowId:43},d:{windowId:44}},selectedSlot:'a'};
let storageReads = 0;
let registryReads = 0;
const calls = {native:[],claims:[],focus:[],broadcast:0,messages:[],resources:0,providerMessages:[],raise:[],slotFocus:[]};
const initial = {providerWindows:{youtube:22},landingWindowId:21,dashboardWindowId:23,
  twitchWindow:11,'tw-v2':record,rightMode:'dashboard',activeProvider:'youtube',leftMode:'youtube',twitchTarget:'resume'};
const ctx = vm.createContext({Date,Promise,console,shuttingDown:false,
  TWITCH_WINDOW_STORAGE_KEY:'twitchWindow',TWITCH_WORKSPACE_V2_STORAGE_KEY:'tw-v2',
  cachedDisplayMode:'wide',
    getCachedStreamShellDisplayMode: () => ctx.cachedDisplayMode,
  setTimeout:(fn,ms)=>{const id=++nextId;timers.set(id,{fn,ms});return id;},
  getTwitchWorkspaceV2SlotByWindowId:(r,id)=>Object.keys(r?.slots||{}).find(k=>r.slots[k].windowId===id)||null,
  twitchWorkspaceV2SummaryFromRecord:r=>({active:!!r,slots:Object.keys(r?.slots||{})}),
  cancelTitlebarClaimRetries:()=>{},
  sendTitlebarState:(...args)=>calls.native.push(args),
  getProviderWindows:async()=>{registryReads++;return initial.providerWindows;},
  broadcastProviderResourceWindowStates:async ids=>{calls.resources++;assert.deepEqual([...ids],[22]);},
  rememberTwitchWorkspaceV2Focus:(...args)=>calls.slotFocus.push(args),
  raiseTwitchWorkspaceV2NativeCluster:slot=>calls.raise.push(slot),
  LEFT:{},
  getProviderTarget: name => name === 'youtube' ? {} : null,
  restoreWindow:async id=>{calls.focus.push(id);},
  clearCompactProviderActivation:id=>{calls.focus.push(id);},
  reconcileProviderPlaybackWindows:async()=>{},
  claimFocusedTitlebarSurface:async id=>{calls.claims.push(id);},
  syncDiscordVisibilityState:async()=>{},
  broadcastState:async()=>{calls.broadcast++;},
  recordFlightEvent:async()=>{},
  chrome:{windows:{WINDOW_ID_NONE:-1,onFocusChanged:{addListener:f=>focusedListener=f},onBoundsChanged:{addListener:f=>boundsListener=f},onRemoved:{addListener:()=>{}}},
    tabs:{onUpdated:{addListener:f=>tabUpdateListener=f},onActivated:{addListener:f=>tabActivatedListener=f},sendMessage:async (id,message)=>{
        calls.providerMessages.push({id,message});
        if (tabSendGate) await tabSendGate;
    }},
    runtime:{sendMessage:async message=>calls.messages.push(message)},
    storage:{onChanged:{addListener:f=>changeListener=f},local:{get:async()=>{storageReads++;return new Promise(resolve=>{releaseStorage=()=>resolve(initial);});},set:async()=>{}}}}
});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/focus-cache.js'), 'utf8') + compactFocus + resourceSync + source.slice(start,end),ctx);
const flush = async()=>{for(let i=0;i<50;i++) await Promise.resolve();};
async function nextTimer(){const t=timers.entries().next().value;assert.ok(t);timers.delete(t[0]);t[1].fn();await flush();}
(async()=>{
  // Opera storage never responds: 100s of focus/geometry messages still produce no further IPC.
  for(let i=0;i<150;i++)focusedListener(i%2 ? 22 : 100+i);
  for(let i=0;i<150;i++)boundsListener({id:22});
  assert.equal(storageReads,1,'only startup cache hydration is in flight');
  assert.equal(timers.size,0,'no Wide debounce to fill');
  assert.equal(calls.claims.length,0);
  assert.equal(calls.native.length,0,'uninitialized cache never sends incorrect native state');
  releaseStorage();await flush();
  tabUpdateListener(222,{}, {windowId:22,active:true});
  focusedListener(22);
  await flush();
  assert.equal(calls.native.at(-1)[2],'shell');
  assert.equal(calls.providerMessages.at(-1).message.state.focused,true);
  focusedListener(100);
  assert.equal(calls.native.at(-1)[2],'none');
  focusedListener(42);
  await flush();
  assert.equal(calls.native.at(-1)[2],'shell');
  assert.equal(calls.raise.at(-1),'b','direct focus must restore Twitch B cluster');
  assert.deepEqual(calls.slotFocus, [['b', 42]]);
  assert.equal(record.selectedSlot, 'a', 'Events does not change the cached Twitch record');
  assert.equal(calls.providerMessages.at(-1).message.state.focused,false,
    'lost provider focus must reach governor without window query');
  for(let i=0;i<70;i++)focusedListener(42);
  assert.equal(calls.native.length,3,'unchanged visibility is deduplicated');
  assert.deepEqual(calls.slotFocus, [['b', 42]], 'repeated focus events do not reschedule writes');
  assert.equal(storageReads,1,'no storage reads owned by Events on the hot path');
  assert.equal(calls.claims.length,0,'no native claims on hot path');
  assert.equal(calls.messages.length,0,'no UI broadcasts on hot path');
  changeListener({rightMode:{newValue:'discord'}},'local');
  focusedListener(-1);
  assert.equal(calls.native.at(-1)[2],'discord');
  const resourceCalls = calls.resources;
  const before = registryReads;
  vm.runInContext('scheduleShellUnmanagedResourceSync();scheduleShellUnmanagedResourceSync();',ctx);
  await flush();
  assert.equal(registryReads,before+1,'unmanaged resource requests share one registry read');
  assert.equal(calls.resources,resourceCalls+1,'only the registered IDs reach the resource port');
  ctx.shuttingDown = true;
  await vm.runInContext('syncManagedProviderResources()',ctx);
  assert.equal(registryReads,before+1,'shutdown skips registry reads and resource notifications');
  ctx.shuttingDown = false;
  const tabDelivery = Promise.withResolvers();
  tabSendGate = tabDelivery.promise;
  focusedListener(22);
  await flush();
  assert.equal(calls.providerMessages.at(-1).message.state.focused,true);
  focusedListener(21);
  focusedListener(900);
  tabSendGate = null;
  tabDelivery.resolve();
  await flush();
  assert.equal(calls.providerMessages.at(-1).message.state.focused,false,
    'coalescing skips intermediate focus without losing the previous dispatched tab');

  // A stale Compact storage reply must not apply focus from an older event.
  ctx.cachedDisplayMode='compact';
  focusedListener(22);
  assert.equal(timers.size,1);
  await nextTimer();
  focusedListener(900);
  releaseStorage();
  await flush();
  assert.deepEqual(calls.focus,[]);
  assert.deepEqual(calls.claims,[]);
  assert.equal(calls.broadcast,0);
  assert.equal(timers.size,1,'only the latest focus awaits reconciliation');
  await nextTimer();
  releaseStorage();
  await flush();
  assert.equal(calls.native.at(-1)[2],'none');

  focusedListener(22);
  await nextTimer();
  releaseStorage();
  await flush();
  // Compact managed focus has a second read for the provider intent.
  releaseStorage();
  await flush();
  assert.deepEqual(calls.focus,[22]);
  assert.deepEqual(calls.claims,[22]);
  assert.equal(calls.broadcast,1,'a current managed event still publishes state');
  focusedListener(23);
  await nextTimer();
  releaseStorage();
  await flush();
  focusedListener(900);
  releaseStorage();
  await flush();
  assert.deepEqual(calls.focus,[22],'new focus during Compact intent lookup prevents a restore');
  assert.deepEqual(calls.claims,[22]);
  assert.equal(calls.broadcast,1);
  await nextTimer();
  releaseStorage();
  await flush();
  focusedListener(42);
  await nextTimer();
  releaseStorage();
  await flush();
  assert.deepEqual(calls.slotFocus.at(-1), ['b', 42], 'Compact sends slot identity to the Twitch owner');
  assert.equal(calls.native.at(-1)[2], 'shell');
  console.log('Wide focus coalescing, Twitch slot focus and stale Compact focus: PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});
