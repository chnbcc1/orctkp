/* MualliMate+ 7.8.363 — dönem ve öğrenci bazlı proje değerlendirmesi */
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
const topics=['Doğrusal fonksiyonlar ve günlük yaşam','Algoritma ve akış şeması','Şifreleme ve şifre çözme algoritmaları','Üçgenlerde eşlik ve benzerlik','Tales ve Öklid teoremleri','Deneysel ve teorik olasılık','Günlük yaşamda olasılık'];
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
  body.innerHTML='<div class="line363"><select aria-label="Dönem" id="term363">'+['1','2'].map(t=>option(t,t+'. dönem',period===t)).join('')+'</select><select id="filter363" aria-label="Sınıf">'+classes(filter,true)+'</select></div><div class="line363"><input type="search" placeholder="Ad veya numara ara" aria-label="Öğrenci ara" value="'+esc(search)+'"><button class="ok363">+ Öğrenci</button></div><p id="sum363"></p><div id="rows363"></div>';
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
    b.innerHTML='<span><b>'+esc(s.name)+'</b><small>'+esc(c.name)+' · '+esc(s.number||'—')+'</small><small>'+esc(r.topic||'Konu seçilmedi')+'</small></span><strong>'+(done?sum+' / 100':count+' / 10 ölçüt')+'</strong>';
    b.onclick=()=>edit(c,s);box.append(b);
   }
  }
  $('#term363').onchange=e=>{period=e.target.value;rows()};
  $('#filter363').onchange=e=>{filter=e.target.value;rows()};
  $('input').oninput=e=>{search=e.target.value;rows()};
  $('.ok363').onclick=()=>{if(filter!=='')chosen=state.classes[filter];add()};rows();
 }
 function add(){
  page('Öğrenci Ekle',list);
  body.innerHTML='<h3>'+period+'. dönem</h3><label>Sınıf<select>'+classes(String(state.classes.indexOf(chosen)),false)+'</select></label><div id="roster363"></div>';
  function roster(){
   const box=$('#roster363');box.replaceChildren();
   const available=chosen?.students.filter(s=>!record(chosen,s))||[];
   if(!available.length){box.textContent=chosen?'Bu sınıfta eklenebilecek öğrenci yok.':'Önce Sınıflarım bölümüne sınıf ve öğrenci ekleyin.';return}
   for(const s of available){
    const b=document.createElement('button');b.className='pRow363';b.textContent=(s.number||'')+' · '+s.name;
    b.onclick=()=>{
     pushUndo();
     const g=getGradeRecord(chosen,s.id,period);
     g.projectReview363={topic:'',points:[],notes:[]};
     if(save()===false){delete g.projectReview363;return}
     search='';edit(chosen,s);
    };box.append(b);
   }
  }
  $('select').onchange=e=>{chosen=state.classes[e.target.value];roster()};roster();
 }
 function edit(c,s){
  page('Değerlendirme',list);
  const g=getGradeRecord(c,s.id,period),r=g.projectReview363;
  body.innerHTML='<h3>'+esc(label(c,s))+'</h3><div id="score363" role="status"></div>'+
   '<label>Proje konusu<select id="topic363">'+option('','Konu seçin',!r.topic)+topics.map((t,i)=>option(t,(i+1)+'. '+t,t===r.topic)).join('')+option('*','Diğer konu',!!r.topic&&!topics.includes(r.topic))+'</select></label>'+
   '<input id="other363" placeholder="Proje konusunu yazın" aria-label="Diğer proje konusu" maxlength="250">'+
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
  const other=$('#other363'),topic=$('#topic363');
  other.hidden=topic.value!=='*';other.value=other.hidden?'':r.topic;
  topic.onchange=()=>{other.hidden=topic.value!=='*';if(!other.hidden)other.focus();change(()=>r.topic=other.hidden?topic.value:other.value.trim())};
  other.onchange=()=>change(()=>r.topic=other.value.trim());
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
