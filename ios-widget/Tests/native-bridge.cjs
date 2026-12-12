const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = fs.readFileSync('App/NativeBridge.js', 'utf8');
function boot(host='chnbcc1.github.io') {
  const received = [];
  const loc = {protocol:'https:',hostname:host,pathname:'/orctkp/'};
  const status={pending:0,dirty:0,failed:false};
  const sandbox = {location:loc, Date, JSON,
    webkit:{messageHandlers:{mualliMate:{postMessage: m=>received.push(m)}}},
    addEventListener(){},document:{addEventListener(){}},setInterval(){},
    MualliMateStorage300:{ready:true,inspect:()=>status},
    settings:{schedule:{entries:[{course:'MAT'}]},dutySchedule:{}},
    normalizeSchedule:x=>x,
    widgetProgramExportData: s=>({format:'muallimate-widget-v1', exportedAt:new Date().toISOString(),lessons:s.entries,duties:[],boarding:null})
  };
  sandbox.window=sandbox;
  vm.createContext(sandbox);vm.runInContext(code,sandbox);
  return {sandbox,received,status};
}
const other=boot('example.com');assert.equal(other.sandbox.mualliMateNativeSync,undefined);
const t=boot();
t.status.pending=1;t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,0);
t.status.pending=0;t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,1);
assert.equal(JSON.parse(t.received[0].payload).lessons[0].course,'MAT');
t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,1);
t.sandbox.settings.schedule.entries=[{course:'FEN'}];t.sandbox.mualliMateNativeSync();assert.equal(t.received.length,2);
t.sandbox.print();assert.equal(t.received[2].type,'print');
console.log('Native bridge tests passed: origin guard, persistence gate, deduplication, changes, print');