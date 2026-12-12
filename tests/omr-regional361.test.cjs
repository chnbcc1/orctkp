// Synthetic full pipeline regression: no real student records or photos.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const section=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
const globals="const OMR_SAFE_MARK187={marginX:98,marginY:98,size:56,quiet:75};const OMR_NUMBER_DIGITS795=5,OMR_CHOICES795=['A','B','C','D','E'];function validateOpticalSafe187(){};";
const core=section('function solve795','function bubbleScore795')+section('function opticalMarkers795','function kindObj795')+section('function omrV7Layout361','function fillPersonalOptic320')+section('function omrOutlineScore169','function omrShiftH169')+section('function markerPointsSafe188','function markerPoints795')+section('function v4182HCoef(','async function scanOneV4182(');
const fixture=`function matchStudent795(c,n){return {id:'test',number:n}}
function synthetic(version=9,damage=false,n=1,q=20,rotate=false){
 const cfg={layoutVersion:version,choices:5,subjects:Array.from({length:n},(_,i)=>({name:'Mat'+i,questions:q,key:'A'.repeat(q)}))};
 const L=layoutOptical795(cfg),w=1050,h=1485,sx=w/L.w,sy=h/L.h,marks=L.markers.map(m=>({x:m.x*sx,y:m.y*sy,fill:1,size:m.size*sx}));marks.markerSimilarity=1;
 const H=homography795(L.markers,marks),data=new Uint8ClampedArray(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,g=Math.round(232-22*y/h+7*Math.sin(x/w*4));data[i]=data[i+1]=data[i+2]=g;data[i+3]=255}
 const set=(x,y,g)=>{if(x<0||x>=w||y<0||y>=h)return;const i=(y*w+x)*4;data[i]=data[i+1]=data[i+2]=g};
 function rect(x,y,ww,hh,g){for(let yy=Math.round(y*sy);yy<Math.round((y+hh)*sy);yy++)for(let xx=Math.round(x*sx);xx<Math.round((x+ww)*sx);xx++)set(xx,yy,g)}
 function square(m,dx=0,dy=0){rect(m.x+dx-m.size/2,m.y+dy-m.size/2,m.size,m.size,35)}
 function circle(b,dx,dy,fill){let o=mapP795(H,{x:b.x+dx,y:b.y+dy}),rx=b.r*sx,ry=b.r*sy;for(let y=Math.floor(o.y-ry*1.2);y<=o.y+ry*1.2;y++)for(let x=Math.floor(o.x-rx*1.2);x<=o.x+rx*1.2;x++){const r=Math.hypot((x-o.x)/rx,(y-o.y)/ry);if(r>=.88&&r<=1.1)set(x,y,60);else if(fill&&r<.88)set(x,y,fill===2?150:70);}}
 L.markers.forEach(m=>square(m));
 rect(L.headerMeta.x,L.headerMeta.y,L.headerMeta.w,L.headerMeta.h,70);
 if(version===9){
  L.signature361.forEach(m=>square(m,3,-2));
  const expected=Array.from({length:q},(_,i)=>i%5===2?[]:i%7===4?[1,3]:[i%5]);
  const digits=[0,0,4,2,6];
  L.localZones361.forEach((z,zi)=>{
   const dx=zi===0?7:zi===1?-8:10,dy=zi===0?-6:zi===1?5:-8;
   z.pairs.forEach((p,pi)=>p.forEach((m,mi)=>{if(!(damage&&zi===2&&pi===0&&mi===0))square(m,dx,dy)}));
   z.rows.forEach((rr,ri)=>rr.forEach((b,bi)=>{const selected=z.name==='number'?digits[bi]===ri:z.name==='booklet'?bi===1:expected[(L.subjects[Number(z.name.split(' ')[1])-1].rows.find(r=>r.bubbles.includes(b)).q)-1].includes(bi);circle(b,dx,dy,selected?1:0)}));
  });
 }else{L.number.forEach(c=>c.forEach(b=>circle(b,0,0,0)));L.subjects.forEach(s=>s.rows.forEach(r=>r.bubbles.forEach(b=>circle(b,0,0,0))));L.booklet.forEach(b=>circle(b,0,0,0));}
 const img={data},sigLayout=version===9?L:{...L,signature361:[{x:1460,y:446,size:24},{x:1530,y:446,size:24},{x:1460,y:516,size:24}]},raw=markerPointsSafe188(img,w,h),sig=omrV7Signature361(img,w,h,sigLayout,raw);
 if(version!==9)return {legacy:!sig.match&&!sig.partial};
 if(damage){try{omrV7Register361(img,w,h,L,raw,sig);return {rejected:false}}catch(e){return {rejected:true,message:e.message}}}
 const reg=omrV7Register361(img,w,h,L,raw,sig);
 omrApplyRecoveredGrid357(L,reg.layoutRecovery);
 const warp=v4182WarpGray(img,w,h,L,reg.marks,.72),bin=v4182AdaptiveBinary(warp.gray,warp.w,warp.h),cleaned=v4182RemoveLongLines(bin,warp.w,warp.h,36),can={...warp,clean:cleaned.clean,regional361:true},cal=v4185PaperCalibration(can,L),number=v4182ReadNumber(can,L,{},cal),reads=L.subjects.map(s=>v4182ReadSubject(can,s,cal));
 return {num:number.num,amb:number.amb,states:reads.map(r=>r.rows.map(x=>({type:x.ch.type,indices:x.ch.indices,reason:x.ch.reason}))),corrections:reg.layoutRecovery.corrections.map(z=>({name:z.name,shift:z.shift360})),diameter:L.subjects[0].rows[0].bubbles[0].r*2*210/1754};
}
function geom(){
 const out=[];for(const [n,q] of [[1,20],[1,50],[2,20],[4,20],[6,10],[6,20],[6,50]]){try{const L=layoutOptical795({layoutVersion:9,choices:5,subjects:Array.from({length:n},(_,i)=>({name:'S'+i,questions:q}))});out.push({n,q,nrows:L.subjects.map(s=>s.rows.length),blocks:L.printSubjects361.length,r:L.subjects[0].rows[0].bubbles[0].r})}catch(e){out.push({n,q,error:e.message})}}return out
}
function decision(){const cal={reliable:true,blankMedian:2,markThreshold:18,rowGap:10,blankCoreMedian:.02,blankInnerMedian:.03,blankQuadMedian:0},clean={grayDiff:3,coreFrac:.02,innerFrac:.02,qmin:0},mark={grayDiff:26,coreFrac:.55,innerFrac:.55,qmin:.18},review={type:'review',index:0,indices:[0],reason:'Balon doluluğu kesin değil'};return [omrV7Single361([mark,clean,clean,clean,clean],cal,review,[]).type,omrV7Single361([mark,{...clean,grayDiff:20,coreFrac:.4},clean,clean,clean],cal,review,[]).type,omrV7Single361([mark,clean,clean,clean,clean],cal,review,[{index:1}]).type,omrV7Single361([mark,mark,clean,clean,clean],cal,{type:'double',indices:[0,1]},[]).type]}`;
const out=new Function(globals+core+fixture+"return {clear:synthetic(9),legacy:synthetic(8),damaged:synthetic(9,true),multi:synthetic(9,false,2,50),geom:geom(),decision:decision()};")();
console.log(JSON.stringify({num:out.clear.num,decisions:out.clear.states[0].map(x=>x.type),diameter:out.clear.diameter,legacy:out.legacy,damaged:out.damaged,geometry:out.geom,decision:out.decision}));
assert.equal(out.clear.num,'426');assert.deepEqual(out.clear.amb,[]);
for(let i=0;i<20;i++){const expected=i%5===2?[]:i%7===4?[1,3]:[i%5],actual=out.clear.states[0][i];assert.deepEqual([...actual.indices].sort((a,b)=>a-b),expected);assert.equal(actual.type,expected.length===0?'blank':expected.length===1?'answer':'double')}
assert.equal(out.multi.num,'426');assert.deepEqual(out.multi.amb,[]);for(const subject of out.multi.states){assert.equal(subject.length,50);for(let i=0;i<subject.length;i++){const expected=i%5===2?[]:i%7===4?[1,3]:[i%5],actual=subject[i];assert.deepEqual([...actual.indices].sort((a,b)=>a-b),expected);assert.equal(actual.type,expected.length===0?'blank':expected.length===1?'answer':'double')}}
assert.equal(out.legacy.legacy,true);assert.equal(out.damaged.rejected,true);
assert.deepEqual(out.decision,['answer','review','review','double']);
assert.ok(out.clear.diameter>=3.9);
assert.ok(out.geom.slice(0,6).every(g=>g.nrows?.every(q=>q===g.q)));
console.log('V7 regional registration, layout, decisions and V6 negative signature checks passed.');