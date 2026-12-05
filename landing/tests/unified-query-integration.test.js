require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
/* Both catalogues searched in one operation; missing TMDB token doesn't block AniList. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../src/search.js'),'utf8');
class Node {constructor(tag,cls='',content=''){this.tag=tag;this.className=cls;this.textContent=content;this.children=[];this.hidden=false;this.listeners={};this.classList={toggle:()=>{}};}
 append(...els){this.children.push(...els)} appendChild(el){this.children.push(el)} replaceChildren(...els){this.children=els}
 setAttribute(){} addEventListener(n,cb){this.listeners[n]=cb}}
(async()=>{
let tmdbCalls=0,anilistCalls=0,token=true;
let selected, selectedAvailability, selectionClears=0;
const nodes={'media-search-source':{value:'tmdb'},'media-search-tmdb-tab':new Node('button'),'media-search-fmhy-tab':new Node('button')};
const context=vm.createContext({console,chrome:{storage:{local:{get:async()=>({})}}},document:{createTextNode:t=>new Node('#text','',t),createElement:t=>new Node(t),getElementById:id=>nodes[id]},
 createElement:(...a)=>new Node(...a),structuredClone,getMediaKey: item => item.title,
 clearTimeout, CSS:{escape:key=>key}, mediaSearchClear:new Node("button"),
 mediaSearchInput:{focus(){}, value:'mirai nikki',setAttribute:()=>{}},mediaPanelSubtitle:new Node('div'),mediaPanelBody:new Node('div'),
 window:{StreamShellAvailability:{
   selectMedia:async (media, availability)=>{selected=media;selectedAvailability=availability;},
   clearSelectedMedia:async()=>{selected=null;selectionClears++;}
 },StreamShellMediaApi:{hasToken:async()=>token,searchMedia:async()=>{tmdbCalls++;return [{title:'Future Diary',mediaType:'tv'}]}},
 StreamShellAniList:{search:async()=>{anilistCalls++;return [{title:'Mirai Nikki',mediaType:'anime',anilistId:1}]}} ,
 StreamShellExternalLibrary:{getAll:async()=>[]}},
 isSaved:()=>false,createMediaItem:i=>new Node('article','',i.mediaType),streamShellAniListResultCard:i=>new Node('article','',i.mediaType),
 refreshWatchlistCache:async()=>{},renderPanelMessage:()=>{},openPanel:()=>{}});
context.readLandingSearchQuery = () => context.mediaSearchInput.value.trim();
context.writeLandingSearchQuery = query => { context.mediaSearchInput.value = query; };
context.focusLandingSearchInput = () => context.mediaSearchInput.focus();
context.replaceMediaPanelBody = (...content) => context.mediaPanelBody.replaceChildren(...content);
context.replaceMediaPanelSubtitle = (...content) => context.mediaPanelSubtitle.replaceChildren(...content);
context.findMediaPanelRow = () => context.mediaPanelBody.querySelector();
context.syncMediaPanelSelection = () => {};
vm.runInContext(source,context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/selection.js'),'utf8'),context);
context.findVisibleMedia = key => context.findSearchMedia(key);
vm.runInContext('searchGeneration = 5', context);
await vm.runInContext('runSearch("mirai nikki",5)',context);
assert.equal(tmdbCalls,1);assert.equal(anilistCalls,1);
assert.equal(context.mediaPanelBody.children[0].children.length,4,'both sources grouped into one panel');
const media = vm.runInContext('ssLandingPorts.discovery.findSearchMedia("Future Diary")', context);
media.title = 'changed';
assert.equal(vm.runInContext('ssLandingPorts.discovery.findSearchMedia("Future Diary").title', context), 'Future Diary');
assert.equal(vm.runInContext('ssLandingPorts.discovery.getSearchGeneration()', context), 5);
context.mediaPanelBody.querySelector = () => ({__streamShellAvailability:{}});
context.mediaPanelBody.querySelectorAll = () => [];
await context.selectLandingMedia('Future Diary', context.findSearchMedia('Future Diary'));
assert.equal(context.isLandingMediaSelected('Future Diary'), true);
assert.equal(selected.title, 'Future Diary');
const refreshed = {providers: ['test']};
await context.refreshLandingSelectedAvailability(media, refreshed);
assert.notEqual(selectedAvailability, refreshed, 'Refresh for a different title leaves the selection alone');
await context.refreshLandingSelectedAvailability(selected, refreshed);
assert.equal(selectedAvailability, refreshed);
await context.clearSearch();
assert.equal(context.isLandingMediaSelected('Future Diary'), false);
assert.equal(selected, null);
assert.equal(selectionClears, 1);
token=false;
vm.runInContext('searchGeneration=6',context);
await vm.runInContext('runSearch("mirai nikki",6)',context);
assert.equal(tmdbCalls,1,'no TMDB request without token');assert.equal(anilistCalls,2,'AniList still searched');
assert.equal(context.mediaPanelBody.children[0].children.length,2,'AniList results remain accessible');
console.log('Unified TMDB + AniList query and missing-token degradation: PASS');
})().catch(error=>{console.error(error);process.exitCode=1});
