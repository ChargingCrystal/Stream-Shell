require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..', '..');
const finance = fs.readFileSync(path.join(root, 'landing/src/finance.js'), 'utf8');
const financeStore = fs.readFileSync(path.join(root, 'shared/subscription-finance-store.js'), 'utf8');
const landing = fs.readFileSync(path.join(root, 'landing/landing.js'), 'utf8');
const compact = fs.readFileSync(path.join(root, 'dashboard/compact-home.js'), 'utf8');

class Element {
  constructor(tag) {
    this.tag = tag;
    this.dataset = {};
    this.children = [];
    this.handlers = new Map();
    this.attributes = {};
    this.value = '';
  }
  contains(node) { return this.children.some(child => child === node || child.contains(node)); }
  append(...children) { this.children.push(...children); }
  appendChild(node) { this.append(node); }
  remove() { this.removed = true; }
  addEventListener(event, fn) { this.handlers.set(event, fn); }
  setAttribute(key, val) { this.attributes[key] = val; }
  removeAttribute(key) { delete this.attributes[key]; }
  focus() { this.focused = true; }
  querySelector(selector) {
    const predicate = node => {
      if (selector === 'input') return node.tag === 'input';
      if (selector.startsWith('#')) return node.id === selector.slice(1);
      const dataset = /^\[data-finance-(amount|cadence|monthly)="([^"]+)"\]$/.exec(selector);
      if (dataset) return node.dataset[`finance${dataset[1][0].toUpperCase()}${dataset[1].slice(1)}`] === dataset[2];
      return false;
    };
    const stack = [...this.children];
    while (stack.length) {
      const el = stack.shift();
      if (predicate(el)) return el;
      stack.unshift(...el.children);
    }
    return null;
  }
}

const settle = () => new Promise(resolve => setImmediate(resolve));

test('Wide bundle contains the original COBOL Finance module, Compact intentionally does not', () => {
  assert.ok(landing.includes(finance), 'shipped Landing bundle must include full Finance source');
  assert.ok(landing.includes('com.streamshell.finance'));
  assert.ok(!compact.includes('com.streamshell.finance'), 'Compact must remain finance-free');
  const { bundles } = require('../../tools/architecture/contracts.json');
  assert.ok(bundles.landing.files.includes('landing/src/finance.js'));
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8')).permissions.includes('nativeMessaging'), true);
});

test('five Subscriptions heading clicks open the Wide finance overlay and RECONCILE reaches native COBOL host', async () => {
  const title = new Element('div');
  const body = new Element('body');
  const head = new Element('head');
  let calls = 0;
  let lastHost = null;
  let lastPayload = null;
  const report = [
    'STATUS=OK', 'ACTIVE=0000', 'ENDING=0000', 'MONTHLY_CENTS=000000000000',
    'ANNUAL_CENTS=000000000000', 'DIRECT_CENTS=000000000000',
    'GOOGLE_CENTS=000000000000', 'OTHER_CENTS=000000000000',
    'PRINT_REPORT_BEGIN', 'STREAM SHELL FINANCE TEST', 'PRINT_REPORT_END'
  ].join('\n');
  let stylesheet = null;
  const consoleMessages = [];
  const changeHandlers = [];
  const storageHandlers = [];
  const stored = {streamShellSubscriptions:{items:{}}};
  let writes = 0;
  let lockQueue = Promise.resolve();
  const navigator = {locks:{request(name, write) {
    assert.equal(name, 'stream-shell-subscription-finance');
    const pending = lockQueue.then(write);
    lockQueue = pending.catch(() => {});
    return pending;
  }}};
  const document = {
    body, head: { append(node) { stylesheet = node; head.append(node); } },
    querySelector(selector) { return selector === '.subscription-panel-title' ? title : null; },
    createElement(tag) { return new Element(tag); },
    addEventListener(type, fn) { if(type === "change") changeHandlers.push(fn); }
  };
  const chrome = {
    runtime: {
      getURL: path => `chrome-extension://test/${path}`,
      async sendNativeMessage(host, payload) {
        calls++;
        lastHost = host;
        lastPayload = payload;
        return { ok: true, reportBase64: Buffer.from(report).toString('base64') };
      }
    },
    storage: { local: {
      async get() { return structuredClone(stored); },
      async set(values) { writes++; Object.assign(stored, values); for(const fn of storageHandlers) fn(Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{newValue:value}])), "local"); }
    }, onChanged: {addListener(fn) {storageHandlers.push(fn);}}}
  };
  const context = vm.createContext({
    document, chrome, navigator, TextEncoder, TextDecoder, Intl, atob,
    btoa, setTimeout: () => 1, clearTimeout() {},
    console: { error(...args) { consoleMessages.push(args); } },
    window: { print() {} }
  });
  vm.runInContext(financeStore, context);
  vm.runInContext(finance, context, { filename: 'finance.js' });
  assert.ok(stylesheet?.href.endsWith('/landing/finance.css'));
  assert.equal(typeof title.handlers.get('click'), 'function');
  for (let index = 0; index < 4; index++) title.handlers.get('click')();
  await settle();
  assert.equal(body.children.length, 0, 'the report must remain hidden before the fifth click');
  title.handlers.get('click')();
  await settle();
  assert.equal(body.children.length, 1, 'finance overlay should appear after the fifth click');
  assert.equal(body.children[0].className, 'finance-operations-overlay');
  assert.equal(calls, 0, 'opening empty Finance UI should not need native bridge');
  const reconcile = body.children[0].querySelector('#finance-reconcile');
  assert.ok(reconcile, 'Reconcile action available');
  reconcile.handlers.get('click')();
  await settle();
  assert.equal(calls, 1, 'reconcile must invoke native bridge exactly once');
  assert.equal(writes, 0, 'reconciliation only reads committed prices');
  assert.equal(lastHost, 'com.streamshell.finance');
  assert.equal(lastPayload.action, 'reconcile');
  assert.ok(typeof lastPayload.recordsBase64 === 'string' && lastPayload.recordsBase64.length > 0);
  assert.equal(consoleMessages.length, 0, 'no finance UI errors');
  const print = body.children[0].querySelector('#finance-print');
  assert.equal(print.disabled, false, 'COBOL-generated report becomes printable');

  // Settings and Finance share storage, while custom-provider records survive reconciliation.
  const settingsListeners = [];
  const settingsInputs = [];
  const settingsContext = vm.createContext({chrome, navigator, settingsValues:{},
    document:{addEventListener(type,fn){if(type === 'change') settingsListeners.push(fn);},
      querySelectorAll(){return settingsInputs;},querySelector(){return null;}},
    settingsCenterIsOpen:()=>true,settingsProvider:'general',settingsSection:'subscriptions'});
vm.runInContext(fs.readFileSync(path.join(root, 'dashboard/src/settings-storage.js'), 'utf8'), settingsContext);
  vm.runInContext(financeStore, settingsContext);
  vm.runInContext(fs.readFileSync(path.join(root,'dashboard/src/subscription-settings.js'),'utf8'),settingsContext);
  vm.runInContext(fs.readFileSync(path.join(root,'dashboard/src/settings-subscriptions.js'),'utf8'),settingsContext);
  const settingsInput = {dataset:{subscriptionId:'netflix',subscriptionFinance:'amountCents'},value:'12.99',
    closest(selector){return selector === '[data-subscription-finance]' ? this : null;},checkValidity:()=>true};
  settingsInputs.push(settingsInput);
  for(const fn of settingsListeners) fn({target:settingsInput});
  await settle();
  const amount = body.children[0].querySelector('[data-finance-amount="netflix"]');
  assert.equal(amount.value,'12.99','Settings edits update the open Finance form');
  amount.value='15.49';
  for(const fn of changeHandlers) fn({target:amount});
  await settle();
  assert.equal(settingsInput.value,'15.49','Finance edits update open Settings');
  // Simultaneous edits to different fields must merge across extension pages.
  settingsInput.value = '17.25';
  const cadence = body.children[0].querySelector('[data-finance-cadence="netflix"]');
  cadence.value = 'yearly';
  for (const fn of settingsListeners) fn({target:settingsInput});
  for (const fn of changeHandlers) fn({target:cadence});
  await settle();
  assert.deepEqual(JSON.parse(JSON.stringify(stored.streamShellSubscriptionFinance.items.netflix)),
    {amountCents:1725,cadence:'yearly'});
  stored.streamShellSubscriptionFinance.items.custom_demo={amountCents:987,cadence:'yearly'};
  reconcile.handlers.get('click')();
  await settle();
  assert.equal(stored.streamShellSubscriptionFinance.items.custom_demo.amountCents,987);
  assert.equal(writes, 4, 'only field edits write to storage');

  const originalHost = chrome.runtime.sendNativeMessage;
  chrome.runtime.sendNativeMessage = async () => { throw new Error('Native host disconnected'); };
  reconcile.handlers.get('click')();
  await settle();
  assert.equal(print.disabled, true, 'previous report must not remain printable after a failed reconciliation');
  assert.equal(reconcile.disabled, false, 'a failed COBOL call must restore the retry button');
  assert.equal(reconcile.textContent, 'RECONCILE', 'retry button label restored after failure');
  assert.equal(consoleMessages.length, 1, 'native failure is recorded without escaping the UI handler');
  assert.match(String(consoleMessages[0][1]), /Native host disconnected/);

  chrome.runtime.sendNativeMessage = originalHost;
  reconcile.handlers.get('click')();
  await settle();
  assert.equal(print.disabled, false, 'after Native host recovery, printing is enabled again');
  assert.equal(reconcile.disabled, false, 'recovery leaves the form interactive');
});

test('subscription settings consumes an open request once and merges queued config edits', async () => {
  const calls = [];
  const opening = Promise.withResolvers();
  let config = {netflix:{visible:true}};
  const context = vm.createContext({
    STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY:'streamShellSubscriptionConfig',
    chrome:{storage:{
      onChanged:{addListener(){}},
      local:{
        get:async () => ({streamShellOpenSubscriptionSettings:true,streamShellSubscriptionConfig:config}),
        remove:async key => {calls.push(key);},
        set:async value => {config = value.streamShellSubscriptionConfig;}
      }
    }},
    document:{addEventListener(){}},
    openSettingsCenter:async section => {calls.push(section); await opening.promise;},
    selectSettingsSection:section => {calls.push(section);}
  });
  for (const file of ['subscription-settings.js','settings-subscriptions.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,'dashboard/src',file),'utf8'),context);
  }

  const requests = Promise.all([context.openRequestedSubscriptionSettings(),context.openRequestedSubscriptionSettings()]);
  await Promise.resolve();
  opening.resolve();
  await requests;
  assert.deepEqual(calls,['general','subscriptions','streamShellOpenSubscriptionSettings']);

  await Promise.all([
    context.saveSubscriptionConfigField('netflix','plan','Basic'),
    context.saveSubscriptionConfigField('netflix','status','active')
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(config)),{netflix:{visible:true,plan:'Basic',status:'active'}});
});
