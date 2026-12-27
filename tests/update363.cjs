// Run with node tests/update363.cjs from the repository root (Node 22+).
const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const src=fs.readFileSync('index.html','utf8'),u=fs.readFileSync('update363.js','utf8'),rep=fs.readFileSync('trial-report262.js','utf8');
let checked=0;
for(const m of src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
 if(!m[2].trim()||/json|template/.test(m[1]))continue;
 new vm.Script(m[2]);checked++
}
console.log('Scripts OK',checked);
global.document={getElementById:()=>null};global.window=global;global.currentPeriod='1';global.confirm=()=>false;
eval(src.slice(src.indexOf('function getGradeRecord('),src.indexOf('function parseGrade(')));
eval(u.replace('window.openProjects363=', 'window.logic={summary,updateGrade,rubric};window.openProjects363='));
let a={},b={},g=getGradeRecord(a,'s','2'),review=g.projectReview363={points:[5,10,10,15,15,15,10,5,10]};
assert.equal(logic.updateGrade(g,review),false);assert.equal(g.project,'');
review.points.push(0);logic.updateGrade(g,review);assert.equal(g.project,'95');
review.points[9]=5;logic.updateGrade(g,review);assert.equal(g.project,'100');
review.points.fill(0);logic.updateGrade(g,review);assert.equal(g.project,'0');
review.points[0]=6;assert(!logic.summary(review).done);review.points[0]=null;assert(!logic.summary(review).done);
g.project='84';review.points[0]=5;logic.updateGrade(g,review);assert.equal(g.project,'84');global.confirm=()=>true;logic.updateGrade(g,review);assert.equal(g.project,'5');
assert.equal(getGradeRecord(a,'s').project,'');assert.equal(getGradeRecord(b,'s','2').project,'');
assert.equal(getGradeRecord(JSON.parse(JSON.stringify(a)),'s','2').project,'5');
console.log('Rubric and grade OK');
eval(rep.slice(rep.indexOf('function subjects('),rep.indexOf('function signature('))+rep.slice(rep.indexOf('function questionCount363'),rep.indexOf('function rankingPages(')));
let t={subjects:['Mat','Fen'],opticalQuestionCounts:{Mat:15,Fen:20}},x={kind:'trial',subject:'total'};
assert.equal(questionCount363(t,x,[]),35);assert.equal(questionCount363(t,{...x,subject:'Mat'},[]),15);assert.equal(questionCount363({},x,[{d:7,w:5,b:3}]),15);assert.equal(questionCount363({},x,[{d:7,w:5,b:3},{d:6,w:5,b:3}]),'—');
console.log('Question counts OK');
const nodes={},noop=()=>{},nav={run:1};let closed=0;
const stream={getTracks:()=>[{stop:()=>closed++}]};
const video={videoWidth:1700,videoHeight:2300,readyState:4,play:async()=>video.onplaying()};
const dialog={addEventListener:noop,setAttribute:noop,querySelector:s=>s==='video'?video:(nodes[s]??={}),showModal(){this.open=true},close(){this.open=false;this.onclose()},remove:noop};
global.document={createElement:n=>n==='dialog'?dialog:{getContext:()=>({drawImage:noop}),toBlob:cb=>cb(new Blob(['test']))},body:{append:noop},getElementById:()=>null,addEventListener:noop,removeEventListener:noop};
global.addEventListener=global.removeEventListener=noop;
global._omrNav362=nav;global.omrNavActive362=()=>true;
Object.defineProperty(global,'navigator',{value:{mediaDevices:{getUserMedia:async()=>stream}}});
global.File=require('buffer').File;
eval(src.slice(src.indexOf('window._omrPendingFiles795=[];\nfunction omrFileKey795'),src.indexOf('function omrRenderSelectedFiles795'))+'function omrRenderSelectedFiles795(){}');
(async()=>{await shoot363();for(let i=0;i<3;i++)await nodes['#snap363'].onclick();assert.equal(nodes.strong.textContent,'3 fotoğraf');nodes['#undo363'].onclick();assert.equal(_omrPendingFiles795.length,0);nodes['#done363'].onclick();assert.equal(_omrPendingFiles795.length,2);assert.equal(closed,1);await shoot363();await nodes['#snap363'].onclick();nodes['#cancel363'].onclick();assert.equal(_omrPendingFiles795.length,2);assert.equal(closed,2);console.log('Simulated camera queue OK')})();
