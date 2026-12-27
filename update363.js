/* MualliMate+ 7.8.365 — dönem ve öğrenci bazlı proje değerlendirmesi */
(()=>{
'use strict';
const lock=document.getElementById('lockScreen');
if(lock)new MutationObserver(()=>{
 if(!lock.classList.contains('hidden')){
  document.getElementById('camera363')?.close();
  document.getElementById('projects363')?.close();
 }
}).observe(lock,{attributes:true,attributeFilter:['class']});
const rubric=[
 ['Kapak, özet ve proje planı',5],
 ['Araştırma sorusu, hipotez ve değişkenler',10],
 ['Kuramsal çerçeve ve kaynak kullanımı',10],
 ['Yöntem ve uygulama',15],
 ['Veri toplama ve ölçüm',15],
 ['Veri işleme, grafik ve hesaplar',15],
 ['Analiz, yorum ve hata değerlendirmesi',10],
 ['Sonuç, günlük hayat ve kariyer bağlantısı',5],
 ['Özgünlük, süreç günlüğü ve sözlü doğrulama',10],
 ['Biçim, dil, kaynakça ve zamanında teslim',5]
];
function summary(r){
 let sum=0,count=0;
 rubric.forEach(([,max],i)=>{
  const v=r?.points?.[i];
  if(Number.isInteger(v)&&v>=0&&v<=max){sum+=v;count++}
 });
 return {sum,count,done:count===rubric.length};
}
function updateGrade(g,r){
 const {sum,done}=summary(r);
 if(!done)return false;
 const old=String(g.project??'');
 if(old!=='' && old!==String(r.posted) && old!==String(sum) &&
    !confirm('Notlar bölümündeki '+old+' puan, proje toplamı olan '+sum+' ile değiştirilsin mi?'))return false;
 g.project=String(sum);r.posted=sum;
 return true;
}
window.openProjects363=function(){
 closeMobileDrawer();
 if(document.getElementById('projects363'))return;
 const d=document.createElement('dialog');
 d.id='projects363';d.setAttribute('aria-labelledby','title363');
 document.body.append(d);
 let period=String(currentPeriod),filter='',search='',chosen=cls()||state.classes[0];
 d.innerHTML='<header><button id="back363" hidden>‹ Liste</button><strong id="title363">Proje Takibi</strong><button id="close363">Kapat</button></header><section></section>';
 const $=s=>d.querySelector(s),body=$('section');
 const option=(v,t,selected=false)=>'<option value="'+esc(v)+'" '+(selected?'selected':'')+'>'+esc(t)+'</option>';
 const classes=(sel,all)=> (all?option('','Tüm sınıflar',sel===''):'')+state.classes.map((c,i)=>option(i,c.name,String(i)===sel)).join('');
 const record=(c,s)=>c.grades?.[period]?.[s.id]?.projectReview363;
 const label=(c,s)=>c.name+' · '+(s.number?s.number+' · ':'')+s.name;
 function page(title,back){
  $('#title363').textContent=title;$('#back363').hidden=!back;$('#back363').onclick=back||null;
  body.scrollTop=0;
 }
 function list(){
  page('Proje Takibi');
  body.innerHTML='<div class="line363"><select aria-label="Dönem" id="term363">'+['1','2'].map(t=>option(t,t+'. dönem',period===t)).join('')+'</select><select id="filter363" aria-label="Sınıf">'+classes(filter,true)+'</select></div><button class="ok363 rosterOpen364">+ Sınıftan Öğrenci Seç</button><input type="search" placeholder="Kayıtlı projelerde ara" aria-label="Öğrenci ara" value="'+esc(search)+'"><p id="sum363"></p><div id="rows363"></div>';
  function rows(){
   const data=[];
   state.classes.forEach((c,i)=>{
    if(filter!==''&&String(i)!==filter)return;
    c.students.forEach(s=>{
     const r=record(c,s);
     if(r&&label(c,s).toLocaleLowerCase('tr').includes(search.trim().toLocaleLowerCase('tr')))data.push({c,s,r,...summary(r)});
    });
   });
   $('#sum363').textContent=data.length+' öğrenci · '+data.filter(a=>a.done).length+' değerlendirme tamamlandı';
   const box=$('#rows363');box.replaceChildren();
   if(!data.length)box.textContent=search?'Aramayla eşleşen öğrenci yok.':'Bu dönem ve sınıf için henüz proje kaydı yok.';
   for(const a of data){
    const {c,s,r,sum,count,done}=a,b=document.createElement('button');
    b.className='pRow363';
    b.innerHTML='<span><b>'+esc(s.name)+'</b><small>'+esc(c.name)+' · '+esc(s.number||'—')+'</small><small>'+esc(r.topic||'Konu yazılmadı')+'</small></span><strong>'+(done?sum+' / 100':count+' / 10 ölçüt')+'</strong>';
    b.onclick=()=>edit(c,s);box.append(b);
   }
  }
  $('#term363').onchange=e=>{period=e.target.value;rows()};
  $('#filter363').onchange=e=>{filter=e.target.value;rows()};
  $('input').oninput=e=>{search=e.target.value;rows()};
  $('.ok363').onclick=()=>{if(filter!=='')chosen=state.classes[filter];add()};rows();
 }
 function add(){
  page('Öğrenci Seçimi',list);
  const selection=new Map();
  body.innerHTML='<label>Sınıf · '+period+'. dönem<select id="class364">'+classes(String(state.classes.indexOf(chosen)),false)+'</select></label><p id="selected364" aria-live="polite"></p><button id="saveSelected364" class="ok363 rosterOpen364" disabled>Seçilenleri Kaydet</button><div id="roster363"></div>';
  function updateCount(){
   $('#selected364').textContent=selection.size+' öğrenci seçildi';
   $('#saveSelected364').disabled=!selection.size;
  }
  function roster(){
   const box=$('#roster363');box.replaceChildren();
   if(!chosen?.students.length){box.textContent='Bu sınıfta henüz öğrenci yok.';return}
   for(const student of chosen.students){
    const c=chosen,key=JSON.stringify([c.id,student.id]),existing=record(c,student);
    const row=document.createElement('div');row.className='rosterRow364';
    const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=!!existing||selection.has(key);toggle.disabled=!!existing;
    const label=document.createElement('label');label.className='rosterLabel364';
    const text=document.createElement('span');text.textContent=(student.number?student.number+' · ':'')+student.name;
    label.append(toggle,text);row.append(label);
    const input=document.createElement('input');input.type='text';input.maxLength=250;input.placeholder='Proje konusunu yazın';input.setAttribute('aria-label',student.name+' proje konusu');
    input.value=existing?.topic||selection.get(key)?.topic||'';input.hidden=!toggle.checked;input.readOnly=!!existing;
    if(existing){const note=document.createElement('small');note.textContent='Takipte';row.append(note)}
    row.append(input);
    toggle.onchange=()=>{
     input.hidden=!toggle.checked;
     if(toggle.checked)selection.set(key,{c,student,topic:input.value.trim()});else selection.delete(key);
     updateCount();
    };
    input.oninput=()=>{const selected=selection.get(key);if(selected)selected.topic=input.value.trim()};
    box.append(row);
   }
  }
  $('#class364').onchange=e=>{chosen=state.classes[e.target.value];roster()};
  $('#saveSelected364').onclick=()=>{
   const added=[];
   pushUndo();
   for(const {c,student,topic} of selection.values()){
    if(record(c,student))continue;
    const g=getGradeRecord(c,student.id,period);
    g.projectReview363={topic,points:[],notes:[]};added.push(g);
   }
   if(save()===false){added.forEach(g=>delete g.projectReview363);return}
   filter='';search='';list();
  };
  updateCount();roster();
 }
 function edit(c,s){
  page('Değerlendirme',list);
  const g=getGradeRecord(c,s.id,period),r=g.projectReview363;
  body.innerHTML='<h3>'+esc(label(c,s))+'</h3><div id="score363" role="status"></div>'+
   '<label>Proje konusu<input id="topicText364" maxlength="250" placeholder="Proje konusunu yazın" value="'+esc(r.topic||'')+'"></label>'+
   rubric.map(([title,max],i)=>'<fieldset><label><span>'+(i+1)+'. '+esc(title)+'</span><select data-point="'+i+'">'+option('','—',r.points[i]==null)+Array.from({length:max+1},(_,v)=>option(v,v+' / '+max,r.points[i]===v)).join('')+'</select></label><input maxlength="500" aria-label="'+(i+1)+'. ölçüt notu" placeholder="Not (isteğe bağlı)" data-note="'+i+'" value="'+esc(r.notes[i]||'')+'"></fieldset>').join('')+
   '<button id="remove363">Takipten çıkar</button>';
  function status(){
   const {sum,count,done}=summary(r);
   const match=done&&String(g.project)===String(sum);
   $('#score363').textContent=period+'. dönem · '+count+'/10 ölçüt · '+sum+'/100'+(match?' · Notlara işlendi':g.project!==''?' · Kayıtlı not '+g.project:'');
   if(done&&!match){const b=document.createElement('button');b.textContent='Notlara aktar';b.onclick=()=>change(()=>{},true);$('#score363').append(b)}
  }
  function change(fn,score=false){
   const before=JSON.stringify(r),grade=g.project;
   pushUndo();fn();
   if(score)updateGrade(g,r);
   if(save()===false){g.projectReview363=JSON.parse(before);g.project=grade;edit(c,s);return}
   status();
  }
  const topicText=$('#topicText364');
  topicText.onchange=()=>change(()=>r.topic=topicText.value.trim());
  body.querySelectorAll('[data-point]').forEach(b=>b.onchange=()=>change(()=>r.points[+b.dataset.point]=b.value===''?null:Number(b.value),true));
  body.querySelectorAll('[data-note]').forEach(b=>b.onchange=()=>change(()=>r.notes[+b.dataset.note]=b.value));
  $('#remove363').onclick=()=>{
   if(!confirm('Bu öğrencinin proje değerlendirmesi silinsin mi? Notlar bölümündeki mevcut puan korunur.'))return;
   pushUndo();delete g.projectReview363;
   if(save()===false){g.projectReview363=r;return}
   list();
  };
  status();
 }
 $('#close363').onclick=()=>d.close();
 d.onclose=()=>{d.remove();if(cls()){renderGrades();renderSmartAlerts();renderStats()}};
 list();d.showModal();
};

// A separate capture session leaves imported files and the scan layout intact.
window.shoot363=async function(){
 if(typeof window.mualliMateNativeOpticalCapture==='function'){window.mualliMateNativeOpticalCapture();return}
 if(window.webkit?.messageHandlers?.mualliMate){alert('Seri çekim için TestFlight üzerinden MualliMate+ 1.5.1 veya daha yeni sürümü yükleyin.');return}
 const nav=window._omrNav362;
 if(!nav||document.getElementById('camera363'))return;
 const run=nav.run,shots=[],d=document.createElement('dialog');
 d.id='camera363';d.setAttribute('aria-label','Seri optik çekimi');
 d.innerHTML='<header><button id="cancel363">Vazgeç</button><strong aria-live="polite">0 fotoğraf</strong><button id="done363" disabled>Bitti</button></header><video muted autoplay playsinline></video><p role="status">Kamera açılıyor…</p><footer><button id="undo363" disabled>Sonuncuyu sil</button><button id="snap363" aria-label="Fotoğraf çek" disabled></button><img alt="Son çekim" hidden></footer>';
 document.body.append(d);
 const $=s=>d.querySelector(s),v=$('video'),snap=$('#snap363'),done=$('#done363'),undo=$('#undo363'),msg=$('p'),img=$('img');
 let stream,preview,busy=false,serial=0;
 const valid=()=>d.open&&window._omrNav362===nav&&nav.run===run&&window.omrNavActive362();
 function stop(){stream?.getTracks().forEach(t=>t.stop());v.srcObject=null}
 function cleanup(){stop();if(preview)URL.revokeObjectURL(preview);d.remove();document.removeEventListener('visibilitychange',suspend);window.removeEventListener('pagehide',suspend)}
 function finish(){
  if(valid()&&shots.length)window.omrAddSelectedFiles795({target:{files:shots}},'camera');
  d.close();
 }
 function suspend(e){if((document.hidden||e.type==='pagehide')&&d.open)finish()}
 function refresh(){
  $('strong').textContent=shots.length+' fotoğraf';
  done.disabled=undo.disabled=busy||!shots.length;
  snap.disabled=busy||!stream||v.readyState<2;
  if(preview)URL.revokeObjectURL(preview);preview=null;
  img.hidden=!shots.length;
  if(shots.length){preview=URL.createObjectURL(shots[shots.length-1]);img.src=preview}
 }
 function cancel(){if(!shots.length||confirm('Bu serideki çekimler silinsin mi?'))d.close()}
 d.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
 d.oncancel=e=>{e.preventDefault();cancel()};
 d.onclose=cleanup;d.showModal();
 document.addEventListener('visibilitychange',suspend);window.addEventListener('pagehide',suspend);
 $('#cancel363').onclick=cancel;done.onclick=finish;
 undo.onclick=()=>{shots.pop();refresh();msg.textContent='Son çekim silindi.'};
 snap.onclick=async()=>{
  if(busy||!valid()||!v.videoWidth||!v.videoHeight)return;
  busy=true;snap.disabled=done.disabled=undo.disabled=true;
  const cv=document.createElement('canvas');
  try{
   cv.width=v.videoWidth;cv.height=v.videoHeight;
   cv.getContext('2d').drawImage(v,0,0);
   const blob=await new Promise(resolve=>cv.toBlob(resolve,'image/jpeg',.97));
   if(!blob)throw Error();
   if(!valid())return;
   shots.push(new File([blob],'Optik-'+Date.now()+'-'+(++serial)+'.jpg',{type:'image/jpeg'}));
   msg.textContent='Çekildi. Sıradaki formu yerleştirin.';
  }catch{msg.textContent='Çekim kaydedilemedi. Tekrar deneyin.'}
  finally{cv.width=cv.height=1;busy=false;if(d.open)refresh()}
 };
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:3264},height:{ideal:2448}}});
  if(!valid()){stop();return}
  v.muted=true;v.srcObject=stream;
  v.onplaying=()=>{refresh();msg.textContent='Optik formun tamamı fotoğrafta görünsün.'};
  await v.play();
 }catch{
  stop();if(!d.open)return;
  msg.textContent='Kamera açılamadı. Kamera iznini kontrol edin veya kayıtlı fotoğrafları seçin.';
  $('#cancel363').textContent='Geri';
  done.disabled=false;done.textContent='Görsel seç';done.onclick=()=>{d.close();document.getElementById('omrPicker795')?.click()};
 }
};
})();

/* One fixed home screen; measure the natural content after every schedule/profile change.
   Existing native 1.5.1 clients may still inject the obsolete scroll override. */
(()=>{
 'use strict';
 if(!document.querySelector||!window.matchMedia)return;
 const media=matchMedia('(max-width:700px) and (orientation:portrait)');
 let frame=0;
 const home=document.getElementById('mobileHomeDashboard');
 if(!home)return;
 function schedule(){if(!frame)frame=requestAnimationFrame(fit)}
 function fit(){
  frame=0;
  document.getElementById('mmNativeHomeScroll140')?.remove();
  const body=document.body;
  const on=media.matches&&!home.hidden&&getComputedStyle(home).display!=='none'&&
   !['mm-class-open','mm-all-classes-open','mm-modal-open','modal-page-locked','mm-optic-diag-active198'].some(c=>body.classList.contains(c))&&
   !document.querySelector('#modal.open,#classModuleOverlay.open,#projects363[open],#camera363[open]');
  if(body.classList.contains('mm-home-fit365')!==on)body.classList.toggle('mm-home-fit365',on);
  if(!on){home.style.removeProperty('--mm-home-zoom365');return}
  const viewport=window.visualViewport?.height||window.innerHeight;
  const safe=Math.max(0,parseFloat(getComputedStyle(home).getPropertyValue('--mm-safe365'))||0);
  // Compact cards preserve natural height. Only reduce the dashboard scale when
  // all cards together exceed the safe visible height, rather than crop a card.
  let scale=1;
  home.style.setProperty('--mm-home-zoom365','1');
  for(let i=0;i<5;i++){
   const rect=home.getBoundingClientRect();
   const available=Math.max(1,viewport-rect.top-safe-6);
   const required=Math.max(rect.height,home.scrollHeight*scale);
   if(required<=available||!required)break;
   scale=Math.min(scale,scale*available/required*.997);
   home.style.setProperty('--mm-home-zoom365',String(scale));
  }
  if(window.scrollY)window.scrollTo(0,0);
 }
 new MutationObserver(schedule).observe(home,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden']});
 new MutationObserver(schedule).observe(document.body,{childList:true,attributes:true,attributeFilter:['class']});
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['style']});
 for(const id of ['modal','classModuleOverlay','lockScreen']){
  const node=document.getElementById(id);
  if(node)new MutationObserver(schedule).observe(node,{attributes:true,attributeFilter:['class','open','hidden']});
 }
 if(window.ResizeObserver){
  const h=document.querySelector('body>header');if(h)new ResizeObserver(schedule).observe(h);
 }
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('orientationchange',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 schedule();
})();
