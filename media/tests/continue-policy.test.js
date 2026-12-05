require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const db={streamShellContinueWatchingCompletePercent:80};
const chrome={storage:{local:{get:async keys=>Object.fromEntries((Array.isArray(keys)?keys:[keys]).map(k=>[k,db[k]])),set:async values=>Object.assign(db,values),remove:async key=>delete db[key]},onChanged:{addListener(){}}}};
const c=vm.createContext({chrome,window:{},console,URL});
vm.runInContext(fs.readFileSync(path.join(root,'shared/continue-progress-rules.js'),'utf8'),c);
vm.runInContext(fs.readFileSync(path.join(root,'media/continue-watching.js'),'utf8'),c);
vm.runInContext(fs.readFileSync(path.join(root,'shared/resume-utils.js'),'utf8'),c);
vm.runInContext(fs.readFileSync(path.join(root,'background/src/08a-continue-watching.js'),'utf8'),c);
chrome.runtime = {sendMessage: async message => ({ok:true,
    result:await c.writeContinueWatchingList(message.action,message.payload)})};
const shell=fs.readFileSync(path.join(root,'common/src/provider-api-resume.js'),'utf8');
vm.runInContext(shell.slice(shell.indexOf('    async function updateContinueWatching(media)'),shell.indexOf('    async function cancelPendingProviderResume')),c);
(async()=>{
const api=c.window.StreamShellContinueWatching;
assert.equal((await api.getPolicy()).minPercent,5);
assert.equal(c.getContinueWatchingMinimumPercent(undefined, 1),0);
assert.equal(c.getContinueWatchingMinimumPercent(90, 80),79);
assert.equal(c.normalizeContinueWatchingCompletePercent(105),100);
const media={provider:'youtube',title:'Test',url:'https://youtube.com/watch?v=test',duration:1000,currentTime:10};
await c.updateContinueWatching(media);assert.equal(db.streamShellContinueWatching,undefined,'brief progress is not written');
await c.updateContinueWatching({...media,currentTime:100});assert.equal(db.streamShellContinueWatching.length,1);
await api.setPolicy({disabledProviders:['youtube']});await c.updateContinueWatching({...media,url:media.url+'2',currentTime:100});assert.equal(db.streamShellContinueWatching.length,1,'disabled provider cannot add');
await api.setPolicy({disabledProviders:[]});await c.updateContinueWatching({...media,currentTime:800});assert.equal(db.streamShellContinueWatching.length,0,'completion removes entry');
await api.setPolicy({minPercent:99});assert.equal((await api.getPolicy()).minPercent,79,'bounds ordered');
await api.setPolicy({minPercent:20});
await Promise.all([api.setProviderEnabled('youtube',false),api.setProviderEnabled('prime',false)]);
const hidden={...media,id:'hidden',currentTime:100,updatedAt:1};
const visible={...media,id:'visible',currentTime:300,updatedAt:2};
await api.saveAll([hidden,visible]);
const snapshot=await api.getSnapshot();
assert.equal(snapshot.completePercent,80);
assert.deepEqual(Array.from(snapshot.policy.disabledProviders),['youtube','prime']);
assert.deepEqual(Array.from(snapshot.items,item=>item.id),['visible']);
assert.equal((await api.importEntries([{...visible,id:'imported'}, {...visible,id:'complete',currentTime:900}])).added,1);
assert.equal((await api.importEntries([{...visible,id:'imported'}])).added,0);
await api.removeById('visible');
await api.setPolicy({minPercent:5});
assert.deepEqual(Array.from(await api.getAll(),item=>item.id),['imported','hidden']);
await Promise.all([api.setCompletePercent(4),api.setProviderEnabled('netflix',false)]);
const lowered=await api.getSnapshot();
assert.equal(lowered.completePercent,4);
assert.equal(lowered.policy.minPercent,3);
assert.deepEqual(Array.from(lowered.policy.disabledProviders),['youtube','prime','netflix']);
await api.setCompletePercent(80);
await api.setPolicy({minPercent:5,disabledProviders:[]});
await Promise.all([
    c.updateContinueWatching({...media,url:media.url+'A',currentTime:100}),
    c.updateContinueWatching({...media,url:media.url+'B',currentTime:200})
]);
assert.equal((await api.getAll()).length,2,'queued progress preserves concurrent writes');
await api.clear();
assert.equal((await api.getAll()).length,0);
console.log('Continue policy: admission, disabled providers, completion and bounds PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
