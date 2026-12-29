const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('index.html','utf8'),u=fs.readFileSync('update363.js','utf8');
let n=0;
for(const m of src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
 if(m[2].trim()&&!/json|template/.test(m[1])){new vm.Script(m[2]);n++}
}
console.log('Inline scripts:',n);
const java=fs.readFileSync('android/app/src/main/java/tr/muallimate/androidtest/FileUploadController.java','utf8');
assert(java.includes('captures.add(cameraUri)')&&java.includes('finish(captures.toArray(new Uri[0]))'));
assert(!fs.readFileSync('android/app/src/main/AndroidManifest.xml','utf8').includes('android.permission.INTERNET'));
const state={classes:[]},ctx={console,state,settings:{},currentPeriod:'1',document:{getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],body:{}},MutationObserver:class{observe(){}},alert(){},confirm:()=>true};
ctx.window=ctx;vm.createContext(ctx);
const first=src.indexOf('function getGradeRecord('),last=src.indexOf('function parseGrade(',first);
assert(first>=0&&last>first);vm.runInContext(src.slice(first,last),ctx);
vm.runInContext(u.replace('window.openProjects363=', 'window.test366={summary,updateGrade366,review366};window.openProjects363='),ctx);
const c={id:'c',students:[{id:'s'}],grades:{}},g1=ctx.getGradeRecord(c,'s','1'),g2=ctx.getGradeRecord(c,'s','2');
assert.notEqual(g1,g2);
const review={points:[5,10,10,15,15,15,10,5,10,5],notes:[],topic:'Test'};
assert.equal(ctx.test366.summary(review).sum,100);
console.log('Independent term records, current rubric and native capture source checked');
