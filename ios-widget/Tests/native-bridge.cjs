const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = fs.readFileSync('App/NativeBridge.js', 'utf8');
function boot(host='chnbcc1.github.io') {
  const received = [];
  const loc = {protocol:'https:',hostname:host,pathname:'/orctkp/'};
  const status={pending:0,dirty:0,failed:false};
  let button = null, observer = null, showHealth = false;
  const anchor = {insertAdjacentElement: (_, b) => { button=b; }};
  const modal = {querySelector: selector => selector.includes("exportWidgetProgram") ? (showHealth?anchor:null) : button};
  const sandbox = {location:loc, Date, JSON, File:require("node:buffer").File, atob, setTimeout:fn=>fn(),
    webkit:{messageHandlers:{mualliMate:{postMessage: m=>received.push(m)}}},
    addEventListener(){},document:{body:{},documentElement:{classList:{add:c=>sandbox.nativeClass=c}},querySelector:s=>s===sandbox.surfaceSelector,head:{appendChild(node){sandbox.layoutStyle=node;}},addEventListener(){},getElementById:()=>modal,createElement:()=>({style:{},addEventListener:(_, fn)=>{sandbox.clickTools=fn;}})},setInterval(){},
    MutationObserver: class {constructor(fn){observer=fn;} observe(node){if(node===sandbox.document.body)sandbox.surfaceObserver=observer;}},
    MualliMateStorage300:{ready:true,inspect:()=>status},
    settings:{schedule:{entries:[{course:'MAT'}]},dutySchedule:{}},
    normalizeSchedule:x=>x,
    widgetProgramExportData: s=>({format:'muallimate-widget-v1', exportedAt:new Date().toISOString(),lessons:s.entries,duties:[],boarding:null})
  };
  sandbox.window=sandbox;
  vm.createContext(sandbox);vm.runInContext(code,sandbox);
  return {sandbox,received,status,showHealth:()=>{showHealth=true;observer();},getButton:()=>button};
}
const other=boot('example.com');assert.equal(other.sandbox.mualliMateNativeSync,undefined);
const view=boot();
assert.equal(view.sandbox.nativeClass,'mm-native363');
view.sandbox.surfaceSelector='#camera363[open]';
view.sandbox.surfaceObserver();view.sandbox.surfaceObserver();
assert.equal(view.received.length,1);
assert.equal(view.received[0].payload,'camera');
view.sandbox.surfaceSelector='';view.sandbox.surfaceObserver();
assert.equal(view.received[1].payload,'page');
const t=boot();
assert.equal(t.sandbox.layoutStyle.id,'mmNativeHomeScroll140');
assert.match(t.sandbox.layoutStyle.textContent,/orientation:portrait/);
assert.match(t.sandbox.layoutStyle.textContent,/height:auto!important/);
t.status.pending=1;t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,0);
t.status.pending=0;t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,1);
assert.equal(JSON.parse(t.received[0].payload).lessons[0].course,'MAT');
t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,1);
t.sandbox.settings.schedule.entries=[{course:'FEN'}];t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,2);
t.sandbox.print();assert.equal(t.received[2].type,'print');
assert.equal(t.getButton(),null);t.showHealth();const button=t.getButton();assert.equal(button.id,'mmNativeWidgetTools');t.showHealth();assert.equal(t.getButton(),button);t.sandbox.clickTools();assert.equal(t.received[3].type,'tools');
console.log('Native bridge tests passed: origin guard, persistence gate, deduplication, changes, print, System Health tools button');
const camera = boot();
const w = camera.sandbox;
let processCalls = 0;
w._omrNav362 = {kind:'trial',id:'trial1',run:1};
w.omrNavActive362 = ()=>true;
w._omrPendingFiles795 = [{name:'already-imported.jpg'}];
w.omrAddSelectedFiles795 = event=>w._omrPendingFiles795.push(...event.target.files);
w.processOpticalFiles795 = (files,kind,id)=>{
  processCalls++;
  assert.equal(files.length, 3);
  assert.equal(kind,'trial');assert.equal(id,'trial1');
};
w.mualliMateNativeOpticalCapture();
w.mualliMateNativeOpticalCapture();
assert.equal(camera.received.length,1);
const token = camera.received[0].payload;
assert.equal(camera.received[0].type,'opticalCapture');
assert.equal(w.mmNativeOpticalStage364('wrong','first.jpg','AQID'),false);
assert.equal(w.mmNativeOpticalStage364(token,'first.jpg','AQID'),true);
assert.equal(w.mmNativeOpticalStage364(token,'first.jpg','AQID'),true);
assert.equal(w.mmNativeOpticalCommit364(token,['first.jpg','missing.jpg']),false);
assert.equal(w.mmNativeOpticalStage364(token,'second.jpg','BAUG'),true);
assert.equal(w.mmNativeOpticalCommit364(token,['first.jpg','second.jpg']),true);
assert.equal(w.mmNativeOpticalCommit364(token,['first.jpg','second.jpg']),false);
assert.equal(processCalls,1);
w.mualliMateNativeOpticalCapture();
const next = camera.received.at(-1).payload;
w._omrNav362.run++;
assert.equal(w.mmNativeOpticalStage364(next,'stale.jpg','AQID'),false);
w.mmNativeOpticalCancel364(next);
console.log('Native camera bridge tests passed: two photos, existing selection preserved, retry, single analysis, stale token rejection');
