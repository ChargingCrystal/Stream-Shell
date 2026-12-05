require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'../..');
// Small DOM fixture adapter; exercises production badge detection and card cleanup.
class Element {
 constructor(tag,cls='',text=''){this.tag=tag;this.classes=new Set(cls.split(' ').filter(Boolean));this.textContent=text;this.children=[];this.attrs={};this.classList={add:(...xs)=>xs.forEach(x=>this.classes.add(x)),remove:(...xs)=>xs.forEach(x=>this.classes.delete(x))};}
 matches(selector){return selector.split(',').some(s=>{s=s.trim();return s.startsWith('.')?this.classes.has(s.slice(1)):s===this.tag;});}
 closest(selector){return this.matches(selector)?this:this.parentElement?.closest(selector)||null;}
 append(child){child.parentElement=this;this.children.push(child);}
 querySelectorAll(selector){if(selector.startsWith(':scope > '))return this.children.filter(x=>x.matches(selector.slice(9)));return this.children.flatMap(x=>[...(x.matches(selector)?[x]:[]),...x.querySelectorAll(selector)]);}
 getAttribute(key){return this.attrs[key]||null;}
 remove(){this.parentElement.children=this.parentElement.children.filter(x=>x!==this);}
 set className(value){this.classes=new Set(value.split(' '));}
}
const c={document:{createElement:tag=>new Element(tag)},getComputedStyle:()=>({position:'static'}),memberCards:new Set(),membersMode:'mark',membersText:'Paywall'};vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(root,'shared/youtube-blocklist-core.js'),'utf8'),c);
const card=new Element('ytd-rich-item-renderer'),inner=new Element('yt-lockup-view-model'),badge=new Element('yt-badge-view-model','','Nur für Mitglieder');card.append(inner);inner.append(badge);
assert.equal(c.youtubeIsMembersOnlyCard(card),true);assert.equal(c.youtubeIsMembersOnlyCard(inner),false);
badge.textContent='Public';assert(!c.youtubeIsMembersOnlyCard(card));
badge.classList.add('ytBadgeShapeMembership');assert(c.youtubeIsMembersOnlyCard(card));
const memberRule={mode:'blur',text:'Members only'}, channelRule={mode:'blur',text:'on blocklist'};
assert.equal(c.youtubeResolveContentRule(null,memberRule),memberRule);
assert.equal(c.youtubeResolveContentRule(channelRule,memberRule),channelRule);
assert.equal(c.youtubeResolveContentRule(channelRule,{mode:'remove'}).mode,'remove');
assert.equal(c.youtubeResolveContentRule({mode:'remove'},memberRule).mode,'remove');
assert.equal(c.youtubeResolveContentRule(null,null),null);
assert.equal(c.normalizeYoutubeFilterState({members:{mode:'mark',text:'Paid'}}).members.mode,'blur','old Mark migrates to shared Blur');
badge.classList.remove('ytBadgeShapeMembership');inner.append(new Element('h3','','Members only'));assert(!c.youtubeIsMembersOnlyCard(card),'title is not evidence');
const comment=new Element('ytd-comment-renderer');inner.append(comment);comment.append(new Element('yt-badge-view-model','','Members only'));assert(!c.youtubeIsMembersOnlyCard(card),'comment member badge is not video access');
const base=c.normalizeYoutubeFilterState({enabled:false,lists:[],members:{mode:'mark',text:'Hello'}});assert.equal(base.members.mode,'blur');assert.equal(base.enabled,false);assert.equal(c.normalizeYoutubeFilterState({}).members.mode,'off');
let listener,stored={streamShellYoutubeBlocklistV1:base};Object.assign(c,{isDashboardSender:s=>s.url==='dashboard',crypto:{randomUUID:()=> 'test'},chrome:{runtime:{id:'extension',onMessage:{addListener:f=>listener=f}},storage:{local:{get:async()=>stored,set:async v=>stored=v}}}});
vm.runInContext(fs.readFileSync(path.join(root,'background/src/09a-youtube-blocklist-api.js'),'utf8'),c);
const call=(data,sender={id:'extension',url:'dashboard'})=>new Promise(resolve=>listener({type:'youtube-blocklist-api',...data},sender,resolve));
(async()=>{assert((await call({action:'members',mode:'remove',text:'Paid'})).ok);assert.equal(stored.streamShellYoutubeBlocklistV1.members.mode,'remove');assert.equal(stored.streamShellYoutubeBlocklistV1.enabled,false);assert(!(await call({action:'members',mode:'bad'})).ok);assert(!(await call({action:'members',mode:'off'},{id:'foreign',url:'dashboard'})).ok);console.log('PASS: membership badges, title/comment exclusion, shared blur/remove precedence, migration, independent persistence and API validation');})().catch(e=>{console.error(e);process.exitCode=1;});
