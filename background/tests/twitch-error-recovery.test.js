require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../../providers/player/twitch-error-recovery.js'),'utf8');
let now=100000,text='There was a network error. (Error #2000)',clicks=0,reloads=0,opens=[];
const saved=new Map(),video={paused:true,ended:false,readyState:0,currentTime:0,error:null};
const button={disabled:false,textContent:'Reload Player',getClientRects:()=>[{}],click:()=>clicks++};
const overlay={get textContent(){return text},getClientRects:()=>text?[{}]:[],querySelectorAll:()=>[button]};
const player={querySelector:s=>s==='video'?video:overlay};
const ctx={window:{},Date:{now:()=>now},navigator:{onLine:true},location:{pathname:'/example',reload:()=>reloads++,assign:url=>opens.push(url)},document:{querySelector:()=>player},sessionStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}};
vm.createContext(ctx);vm.runInContext(source,ctx);
let recovery=ctx.window.__streamShellTwitchErrorRecovery.create();
function tick(ms=10000){now+=ms;recovery.tick();}
recovery.tick();tick(30000);tick(20000);assert.equal(clicks,1);
tick(60000);assert.equal(reloads,1);
recovery=ctx.window.__streamShellTwitchErrorRecovery.create();recovery.tick();tick(30000);tick(30000);assert.equal(opens.length,1);assert.equal(opens[0],'https://www.twitch.tv/example');
for(let i=0;i<80;i++)tick();assert.equal(opens.length,1);assert.equal(reloads,1,'budget survives navigation');
text='This channel is offline';tick(900000);assert.equal(clicks,1);
text='Please sign in (Error #2000)';tick();tick(30000);assert.equal(clicks,1);
text='';video.paused=false;video.readyState=4;
for(let i=0;i<9;i++){video.currentTime+=10;tick();}
assert.equal(recovery.getDiagnostics().attempt,0,'stable advancing playback resets budget');
text='Fehler bei der Wiedergabe (Fehlercode: 3000)';video.paused=true;tick();tick(20000);assert.equal(clicks,2);
ctx.navigator.onLine=false;tick(60000);assert.equal(reloads,1,'offline network waits');ctx.navigator.onLine=true;
ctx.location.pathname='/other';tick();tick(30000);tick(20000);assert.equal(clicks,3,'new channel has its own episode');
recovery.dispose();tick(900000);assert.equal(reloads,1);
console.log('PASS Twitch error recovery: retry/reload/reopen, persistent budget, offline/access guards, playback reset, channel switch and disposal');
