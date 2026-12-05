const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const file=p=>fs.readFileSync(path.join(root,p),'utf8');
for(const p of ['landing/landing.html','dashboard/dashboard.html']) {
 const h=file(p);
 assert.match(h,/id="media-search-input"/);
 assert.match(h,/id="media-search-clear"/);
 assert.match(h,/aria-label="Clear search"/);
 assert.ok(h.indexOf('id="media-search-clear"')>h.indexOf('id="media-search-input"'));
 const group=h.split('id="search-control"')[1].split('id="media-search-clear"')[0];
 assert.doesNotMatch(group,/media-search-tmdb-tab|media-search-fmhy-tab/);
}
const css=file('landing/landing.css');
assert.match(css,/:has\(\.media-search-input:not\(:placeholder-shown\)\) \.media-search-clear/);
assert.match(css,/:has\(\.media-search-input:placeholder-shown\) \.media-search-clear/);

const vm = require('node:vm');
require('../../tools/architecture/test-ports.cjs').install(vm);
const elements = new Map();
const keyboard = {};
function element(id) {
    if (!elements.has(id)) elements.set(id, {
        value: '', hidden: true, dataset: {}, attributes: {},
        classList: { toggle() {} },
        addEventListener(type, handler) { this[type] = handler; },
        setAttribute(name, value) { this.attributes[name] = value; }
    });
    return elements.get(id);
}

const ctx = vm.createContext({ document: {
    getElementById: element,
    addEventListener(type, handler) { keyboard[type] = handler; }
} });
for (const name of ['state', 'media-ui']) {
    vm.runInContext(file(`landing/src/${name}.js`), ctx);
}

const { view, state } = ctx.ssLandingPorts;
const events = [];
view.bindLandingNavigation({
    openLibraryPanel: mode => { events.push(mode); view.openPanel(mode); },
    onSearchFocus: () => { events.push('focus'); view.openPanel('search'); },
    onSearchInput: () => { events.push('input'); view.syncLandingSearchClear(); },
    onClearSearch: () => { events.push('clear'); view.writeLandingSearchQuery(''); }
});

const input = element('media-search-input');
const clear = element('media-search-clear');
element('watchlist-toggle').click();
for (const mode of ['watchlist', 'continue', 'recent', 'direct']) element(`${mode}-tab`).click();
assert.deepEqual(events, ['watchlist', 'watchlist', 'continue', 'recent', 'direct']);
element('watchlist-toggle').click();
assert.equal(view.isLandingPanelVisible(), false);
input.focus();
input.focus();
assert.equal(events.filter(event => event === 'focus').length, 1);
input.value = '  library search  ';
input.input();
assert.equal(view.readLandingSearchQuery(), 'library search');
assert.equal(clear.hidden, false);
assert.equal(clear.attributes['aria-hidden'], 'false');
let prevented = false;
let stopped = false;
clear.click({ preventDefault() { prevented = true; }, stopPropagation() { stopped = true; } });
assert.equal(prevented && stopped, true);
assert.equal(view.readLandingSearchQuery(), '');
assert.equal(clear.hidden, true);
assert.equal(clear.attributes['aria-hidden'], 'true');
view.setLandingSearchPrompt('Search resources...');
assert.equal(input.placeholder, input.attributes['aria-label']);
keyboard.keydown({ key: 'Enter' });
assert.equal(view.isLandingPanelVisible(), true);
keyboard.keydown({ key: 'Escape' });
assert.equal(view.isLandingPanelVisible(), false);
element('watchlist-toggle').click();
assert.equal(view.readLandingPanelMode(), 'direct', 'returns to the last Library tab after search');
element('media-panel-close').click();
assert.equal(view.isLandingPanelVisible(), false);
view.updateLandingWatchlistCount(5);
assert.equal(element('watchlist-count').textContent, '5');
for (const member of ['mediaSearchInput', 'mediaSearchClear', 'watchlistTab', 'recentTab']) {
    assert.equal(Object.hasOwn(state, member), false);
}
console.log('PASS Wide/Compact search controls, clear behavior, Library navigation and Escape');
