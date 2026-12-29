/* MualliMate+ 7.8.366 — dönem ve öğrenci bazlı proje değerlendirmesi */
(()=>{
'use strict';
const lock=document.getElementById('lockScreen');
if(lock)new MutationObserver(()=>{
 if(!lock.classList.contains('hidden')){
  document.getElementById('camera363')?.close();
  document.getElementById('projects363')?.close();
 }
}).observe(lock,{attributes:true,attributeFilter:['class']});
// Project tracking 7.8.366: school-year class data, second-term assessment only.
const rubric=[
 ['Kapak, özet ve proje planı',5],['Araştırma sorusu, hipotez ve değişkenler',10],
 ['Kuramsal çerçeve ve kaynak kullanımı',10],['Yöntem ve uygulama',15],
 ['Veri toplama ve ölçüm',15],['Veri işleme, grafik ve hesaplar',15],
 ['Analiz, yorum ve hata değerlendirmesi',10],['Sonuç, günlük hayat ve kariyer bağlantısı',5],
 ['Özgünlük, süreç günlüğü ve sözlü doğrulama',10],['Biçim, dil, kaynakça ve zamanında teslim',5]
];
const defaults366=['Türk Dili ve Edebiyatı','Matematik','Fizik','Kimya','Biyoloji','Tarih','Coğrafya','İngilizce','Din Kültürü ve Ahlak Bilgisi','Felsefe','Beden Eğitimi ve Spor','Görsel Sanatlar','Müzik','Bilişim Teknolojileri','Kur’an-ı Kerim','Arapça','Temel Dini Bilgiler','Siyer'];
const aliases366={'mat':'Matematik','matematik':'Matematik','tde':'Türk Dili ve Edebiyatı','edebiyat':'Türk Dili ve Edebiyatı','fiz':'Fizik','kim':'Kimya','biy':'Biyoloji','tar':'Tarih','coğ':'Coğrafya','cog':'Coğrafya','ing':'İngilizce','ingilizce':'İngilizce','dkab':'Din Kültürü ve Ahlak Bilgisi','beden':'Beden Eğitimi ve Spor'};
const rawKey366=v=>String(v??'').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr-TR');
function course366(v){
 const text=String(v??'').trim().replace(/\s+(öğretmeni|ogretmeni|öğretmenliği|ogretmenligi)$/iu,'').replace(/\s+/g,' ').slice(0,100);
 if(!text||/^(öğretmen|ogretmen|ders|branş)$/i.test(text))return '';
 const k=rawKey366(text);
 return Object.hasOwn(aliases366,k)?aliases366[k]:(defaults366.find(s=>rawKey366(s)===k)||text);
}
const key366=v=>rawKey366(course366(v));
function unique366(values){
 const out=new Map();
 for(const v of values||[]){const s=course366(v);if(s&&!out.has(key366(s)))out.set(key366(s),s)}
 return [...out.values()].sort((a,b)=>a.localeCompare(b,'tr-TR'));
}
function ownCourse366(c){
 let lesson='';
 try{if(typeof window.classLessonCourse==='function')lesson=window.classLessonCourse(c.name)}catch(_){}
 return course366(lesson||c.lessonCourse247||settings.profile?.branch||'');
}
const review366=(c,s)=>c.grades?.['2']?.[s.id]?.projectReview363;
function summary(r){
 let sum=0,count=0;
 rubric.forEach(([,max],i)=>{const v=r?.points?.[i];if(Number.isInteger(v)&&v>=0&&v<=max){sum+=v;count++}});
 return {sum,count,done:count===rubric.length};
}
function reviewCourse366(c,s){return course366(review366(c,s)?.subject366)||ownCourse366(c)}
function subjects366(c,s){
 const stored=Array.isArray(c.projectAssignments366?.[s.id])?c.projectAssignments366[s.id]:[];
 const r=review366(c,s);
 return unique366([...stored,...(r?[reviewCourse366(c,s)]:[])]);
}
function catalog366(c){
 const configured=Array.isArray(c.projectSubjects366)?c.projectSubjects366:defaults366;
 const scheduled=(settings.schedule?.entries||[]).filter(e=>rawKey366(e.className)===rawKey366(c.name)).map(e=>e.course);
 return unique366([...configured,...scheduled,ownCourse366(c),...c.students.flatMap(s=>subjects366(c,s))]);
}
function sorted366(c){return [...c.students].sort((a,b)=>String(a.number||'').localeCompare(String(b.number||''),'tr',{numeric:true})||String(a.name).localeCompare(String(b.name),'tr'))}
const activeGuide366=()=>state.classes.find(c=>String(c.id)===String(settings.profile?.guideClassId));
function setReview366(c,s,topic=''){
 const g=getGradeRecord(c,s.id,'2');
 if(!g.projectReview363)g.projectReview363={topic:String(topic||'').trim().slice(0,250),points:[],notes:[],subject366:ownCourse366(c)};
 return g.projectReview363;
}
function setSubjects366(c,s,values){
 const next=unique366(values),own=ownCourse366(c),r=review366(c,s),rCourse=reviewCourse366(c,s);
 c.projectAssignments366??={};
 if(next.length)c.projectAssignments366[s.id]=next;else delete c.projectAssignments366[s.id];
 if(r&&rCourse&&!next.some(v=>key366(v)===key366(rCourse)))delete c.grades['2'][s.id].projectReview363;
 if(own&&next.some(v=>key366(v)===key366(own))&&!review366(c,s))setReview366(c,s);
}
function removeReview366(c,s){
 const course=reviewCourse366(c,s);
 if(c.projectAssignments366?.[s.id]){
  const remaining=subjects366(c,s).filter(v=>key366(v)!==key366(course));
  if(remaining.length)c.projectAssignments366[s.id]=remaining;else delete c.projectAssignments366[s.id];
 }
 if(review366(c,s))delete c.grades['2'][s.id].projectReview363;
}
// Existing first-term records never participate in first-term grading.
// Only the actual second-term record is supplied to this function.
function updateGrade366(c,s,r){
 const g=getGradeRecord(c,s.id,'2'),{sum,done}=summary(r);
 if(g.projectReview363!==r||!done)return false;
 const old=String(g.project??'');
 if(old!==''&&old!==String(r.posted)&&old!==String(sum)&&!confirm('2. dönem Notlar bölümündeki '+old+' puan, proje toplamı olan '+sum+' ile değiştirilsin mi?'))return false;
 g.project=String(sum);r.posted=sum;return true;
}
function commit366(classes,action){
 const props=['grades','projectAssignments366','projectSubjects366'];
 const backups=[...new Set(classes)].map(c=>[c,props.map(k=>[k,Object.hasOwn(c,k),JSON.parse(JSON.stringify(c[k]??null))])]);
 try{pushUndo();action();if(save()!==false)return true}
 catch(e){console.error(e);alert('Proje kaydı kaydedilemedi. Önceki kayıtlar korundu.')}
 for(const [c,fields] of backups)for(const [k,had,v] of fields){if(had)c[k]=v;else delete c[k]}
 return false;
}
const year366=()=>settings.currentSchoolYear||defaultSchoolYearLabel();
function reportModel366(kind,guide,classId='',subject=''){
 const sec=(title,columns,widths,rows)=>({title,columns,widths,rows});
 const info=year366()+' Eğitim Öğretim Yılı · 2. Dönem';
 if(kind.startsWith('guide')){
  if(!guide)throw Error('Rehberlik sınıfını seçin.');
  const students=sorted366(guide),data=students.map(s=>({s,subjects:subjects366(guide,s)})),used=unique366(data.flatMap(a=>a.subjects)),missing=data.filter(a=>!a.subjects.length);
  const cols=['No','Öğrenci','Proje alınan dersler'],widths=[.13,.36,.51];
  let title,sections;
  if(kind==='guideStudents'){
   title='Öğrenci Bazlı Proje Dağılımı';sections=[sec('Öğrenci listesi',cols,widths,data.map(({s,subjects})=>[s.number,s.name,subjects.join(', ')||'Henüz girilmedi']))];
  }else if(kind==='guideMissing'){
   title='Proje Dersi Girilmeyen Öğrenciler';sections=[sec('Eksik kayıtlar',['No','Öğrenci'],[.18,.82],missing.map(({s})=>[s.number,s.name]))];
  }else{
   title='Ders Bazlı Proje Dağılımı';const chosen=subject?used.filter(v=>key366(v)===key366(subject)):used;
   sections=[sec('Derslere göre öğrenci sayıları',['Ders','Öğrenci sayısı'],[.72,.28],chosen.map(v=>[v,data.filter(a=>a.subjects.some(x=>key366(x)===key366(v))).length]))];
   for(const v of chosen){const rows=data.filter(a=>a.subjects.some(x=>key366(x)===key366(v)));sections.push(sec(v+' ('+rows.length+' öğrenci)',['No','Öğrenci'],[.18,.82],rows.map(({s})=>[s.number,s.name])))}
  }
  return {title,subtitle:guide.name+' · '+info,summary:students.length+' öğrenci · '+(students.length-missing.length)+' proje kaydı girildi · '+missing.length+' eksik',sections};
 }
 const selected=state.classes.filter(c=>!classId||String(c.id)===String(classId));
 const data=selected.flatMap(c=>sorted366(c).filter(s=>review366(c,s)).map(s=>({c,s,r:review366(c,s)})));
 const scope=classId?(selected[0]?.name||'Seçili sınıf'):'Tüm sınıflar';
 if(kind==='ownScores'){
  const sections=[sec('Değerlendirme özeti',['Sınıf','No','Öğrenci','Ders','Ölçüt','Puan'],[.12,.1,.29,.23,.13,.13],data.map(({c,s,r})=>{const a=summary(r);return [c.name,s.number,s.name,reviewCourse366(c,s)||'—',a.count+'/10',a.done?a.sum:'Tamamlanmadı']}))];
  for(const {c,s,r} of data)sections.push(sec(c.name+' · '+s.name+' · '+(r.topic||'Konu girilmedi'),['Ölçüt','Puan','Not'],[.48,.14,.38],rubric.map(([t,max],i)=>[t,r.points?.[i]==null?'—':r.points[i]+'/'+max,r.notes?.[i]||'—'])));
  return {title:'Proje Değerlendirme Raporu',subtitle:scope+' · '+info,summary:data.length+' öğrenci · '+data.filter(a=>summary(a.r).done).length+' tamamlanan değerlendirme',sections};
 }
 return {title:'Proje Konu Listesi',subtitle:scope+' · '+info,summary:data.length+' öğrenci · '+data.filter(a=>String(a.r.topic||'').trim()).length+' konu girildi',sections:[sec('Dersimden proje alan öğrenciler',['Sınıf','No','Öğrenci','Ders','Proje konusu'],[.11,.1,.27,.2,.32],data.map(({c,s,r})=>[c.name,s.number,s.name,reviewCourse366(c,s)||'—',r.topic||'Henüz yazılmadı']))]};
}
window.openProjects363=function(){
 closeMobileDrawer();
 if(document.getElementById('projects363'))return;
 const d=document.createElement('dialog');
 d.id='projects363';d.setAttribute('aria-labelledby','title363');document.body.append(d);
 let filter='',search='',chosen=cls()||state.classes[0],guide=activeGuide366(),reportKind='ownTopics',reportClass='',reportSubject='';
 d.innerHTML='<header><button id="back363" hidden>‹ Geri</button><strong id="title363">Proje Takibi</strong><button id="close363">Kapat</button></header><section></section>';
 const $=s=>d.querySelector(s),body=$('section');
 const option=(v,t,selected=false)=>'<option value="'+esc(v)+'" '+(selected?'selected':'')+'>'+esc(t)+'</option>';
 const classes=(sel,all)=> (all?option('','Tüm sınıflar',sel===''):'')+state.classes.map(c=>option(c.id,c.name,String(c.id)===String(sel))).join('');
 const label=(c,s)=>c.name+' · '+(s.number?s.number+' · ':'')+s.name;
 const studentLabel=s=>(s.number?s.number+' · ':'')+s.name;
 function page(title,back){$('#title363').textContent=title;$('#back363').hidden=!back;$('#back363').onclick=back||null;body.scrollTop=0}
 function hub(){
  page('Proje Takibi');
  const n=state.classes.reduce((sum,c)=>sum+c.students.filter(s=>review366(c,s)).length,0);
  body.innerHTML='<p class="projectMeta366">'+esc(year366())+' · Proje puanı yalnızca 2. döneme işlenir.</p>'+
   '<button class="hub366" id="guide366"><b>Rehberlik Sınıfım</b><small>'+esc(guide?.name||'Sınıf seçin')+' · Proje dersi dağılımı</small></button>'+
   '<button class="hub366" id="own366"><b>Dersimden Proje Alanlar</b><small>'+n+' öğrenci · Konu ve değerlendirme</small></button>'+
   '<button class="hub366" id="reports366"><b>Proje Raporları</b><small>PDF ve Excel çıktıları</small></button>';
  $('#guide366').onclick=guideList;$('#own366').onclick=list;$('#reports366').onclick=()=>reports();
 }
 function guideList(){
  page('Rehberlik Sınıfım',hub);
  if(!guide){
   body.innerHTML='<p>Profilinizde rehberlik sınıfı seçili değil. Bu işlem için sınıf seçin.</p><label>Sınıf<select id="guideChoice366">'+option('','Sınıf seçin',true)+classes('',false)+'</select></label>';
   $('#guideChoice366').onchange=e=>{guide=state.classes.find(c=>String(c.id)===e.target.value);guideList()};return;
  }
  const students=sorted366(guide),assigned=students.filter(s=>subjects366(guide,s).length).length;
  body.innerHTML='<h3>'+esc(guide.name)+' · '+esc(year366())+'</h3><p class="projectMeta366">'+assigned+'/'+students.length+' öğrenciye proje dersi girildi</p>'+
   '<div class="line363"><button class="ok363" id="byCourse366">Derse Göre Toplu Seç</button><button id="catalog366">Dersleri Düzenle</button></div>'+
   '<button class="rosterOpen364" id="guideReport366">Proje Dağılım Raporları</button>'+
   '<input type="search" id="guideSearch366" placeholder="Öğrenci ara" aria-label="Öğrenci ara"><div id="guideRows366"></div>';
  function rows(){
   const q=rawKey366($('#guideSearch366').value),box=$('#guideRows366');box.replaceChildren();
   for(const s of students.filter(s=>rawKey366(studentLabel(s)).includes(q))){
    const b=document.createElement('button'),sub=subjects366(guide,s);b.className='pRow363';
    b.innerHTML='<span><b>'+esc(studentLabel(s))+'</b><small>'+esc(sub.join(', ')||'Proje dersi girilmedi')+'</small></span><strong>'+sub.length+' ders ›</strong>';
    b.onclick=()=>studentSubjects(s);box.append(b);
   }
   if(!box.children.length)box.textContent='Öğrenci bulunamadı.';
  }
  $('#guideSearch366').oninput=rows;$('#byCourse366').onclick=byCourse;$('#catalog366').onclick=catalog;$('#guideReport366').onclick=()=>reports('guideStudents');rows();
 }
 function confirmChanges(changes){
  const removed=changes.filter(({s,values})=>{const r=review366(guide,s),course=reviewCourse366(guide,s);return r&&course&&!values.some(v=>key366(v)===key366(course))});
  return !removed.length||confirm(removed.length+' öğrencinin kendi dersinizdeki proje değerlendirme kaydı da takipten çıkarılacak. 2. dönem notları korunacak. Devam edilsin mi?');
 }
 function studentSubjects(s){
  page('Proje Dersleri',guideList);
  const selected=new Set(subjects366(guide,s).map(key366)),lessons=catalog366(guide);
  body.innerHTML='<h3>'+esc(label(guide,s))+'</h3><p>Bu öğrencinin proje aldığı tüm dersleri seçin.</p>'+
   '<div class="subjectList366">'+lessons.map((v,i)=>'<label class="rosterLabel364"><input type="checkbox" data-subject366="'+i+'" '+(selected.has(key366(v))?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div><button class="ok363 rosterOpen364" id="studentSave366">Kaydet</button>';
  $('#studentSave366').onclick=()=>{
   const values=[...body.querySelectorAll('[data-subject366]:checked')].map(i=>lessons[+i.dataset.subject366]);
   if(confirmChanges([{s,values}])&&commit366([guide],()=>setSubjects366(guide,s,values)))guideList();
  };
 }
 function byCourse(){
  page('Derse Göre Seçim',guideList);
  const lessons=catalog366(guide),students=sorted366(guide);
  body.innerHTML='<label>Ders<select id="course366">'+option('','Ders seçin',true)+lessons.map((v,i)=>option(i,v)).join('')+'</select></label><div id="courseRoster366"></div><button class="ok363 rosterOpen364" id="courseSave366" disabled>Seçimi Kaydet</button>';
  $('#course366').onchange=()=>{
   const val=$('#course366').value,box=$('#courseRoster366');$('#courseSave366').disabled=val==='';box.replaceChildren();if(val==='')return;
   const v=lessons[+val];
   for(const s of students){const item=document.createElement('label');item.className='rosterLabel364 choice366';const input=document.createElement('input');input.type='checkbox';input.checked=subjects366(guide,s).some(x=>key366(x)===key366(v));input.dataset.sid366=s.id;const span=document.createElement('span');span.textContent=studentLabel(s);item.append(input,span);box.append(item)}
  };
  $('#courseSave366').onclick=()=>{
   const v=lessons[+$('#course366').value];if(!v)return;
   const checks=[...body.querySelectorAll('[data-sid366]')],changes=students.map((s,i)=>{const old=subjects366(guide,s),set=old.filter(x=>key366(x)!==key366(v));if(checks[i]?.checked)set.push(v);return {s,values:unique366(set)}}).filter(({s,values})=>JSON.stringify(values)!==JSON.stringify(subjects366(guide,s)));
   if(!changes.length){guideList();return}
   if(confirmChanges(changes)&&commit366([guide],()=>changes.forEach(({s,values})=>setSubjects366(guide,s,values))))guideList();
  };
 }
 function catalog(){
  page('Ders Listesi',guideList);
  const lessons=catalog366(guide);
  body.innerHTML='<p>Dersleri bu eğitim yılına göre düzenleyebilirsiniz. Atanmış veya programdaki dersler korunur.</p><div class="line363"><input id="newCourse366" maxlength="100" placeholder="Ders adı"><button class="ok363" id="addCourse366">Ekle</button></div><div id="courseCatalog366"></div>';
  const used=new Set(guide.students.flatMap(s=>subjects366(guide,s)).map(key366));
  const protectedKeys=new Set([ownCourse366(guide),...(settings.schedule?.entries||[]).filter(e=>rawKey366(e.className)===rawKey366(guide.name)).map(e=>e.course)].map(key366));
  for(const v of lessons){const row=document.createElement('div');row.className='catalogRow366';const span=document.createElement('span');span.textContent=v;const b=document.createElement('button');b.textContent='Kaldır';b.disabled=used.has(key366(v))||protectedKeys.has(key366(v));b.onclick=()=>{if(commit366([guide],()=>guide.projectSubjects366=lessons.filter(x=>key366(x)!==key366(v))))catalog()};row.append(span,b);$('#courseCatalog366').append(row)}
  $('#addCourse366').onclick=()=>{const v=course366($('#newCourse366').value);if(!v)return alert('Ders adı yazın.');if(lessons.some(x=>key366(x)===key366(v)))return alert('Bu ders zaten listede.');if(commit366([guide],()=>guide.projectSubjects366=unique366([...lessons,v])))catalog()};
 }
 function list(){
  page('Dersimden Proje Alanlar',hub);
  body.innerHTML='<p class="projectMeta366">Proje notları yalnızca 2. dönem notlarına aktarılır.</p><label>Sınıf<select id="filter363">'+classes(filter,true)+'</select></label><button class="ok363 rosterOpen364" id="add366">+ Sınıftan Öğrenci Seç</button><button class="rosterOpen364" id="ownReport366">Proje Konu Listesi / Rapor</button><input type="search" id="search366" placeholder="Kayıtlı projelerde ara" aria-label="Öğrenci ara" value="'+esc(search)+'"><p id="sum363"></p><div id="rows363"></div>';
  function rows(){
   const data=state.classes.filter(c=>!filter||String(c.id)===filter).flatMap(c=>sorted366(c).filter(s=>review366(c,s)&&rawKey366(label(c,s)+' '+review366(c,s).topic).includes(rawKey366(search))).map(s=>({c,s,r:review366(c,s),...summary(review366(c,s))})));
   $('#sum363').textContent=data.length+' öğrenci · '+data.filter(a=>a.done).length+' değerlendirme tamamlandı';
   const box=$('#rows363');box.replaceChildren();if(!data.length)box.textContent='Proje kaydı bulunamadı.';
   for(const {c,s,r,sum,count,done} of data){const b=document.createElement('button');b.className='pRow363';b.innerHTML='<span><b>'+esc(s.name)+'</b><small>'+esc(c.name+' · '+(s.number||'—')+' · '+(reviewCourse366(c,s)||'Ders belirtilmedi'))+'</small><small>'+esc(r.topic||'Konu yazılmadı')+'</small></span><strong>'+(done?sum+' / 100':count+' / 10 ölçüt')+'</strong>';b.onclick=()=>edit(c,s);box.append(b)}
  }
  $('#filter363').onchange=e=>{filter=e.target.value;rows()};$('#search366').oninput=e=>{search=e.target.value;rows()};
  $('#add366').onclick=()=>{if(filter)chosen=state.classes.find(c=>String(c.id)===filter);add()};$('#ownReport366').onclick=()=>{reportClass=filter;reports('ownTopics')};rows();
 }
 function add(){
  page('Öğrenci Seçimi',list);const selection=new Map();
  body.innerHTML='<label>Sınıf<select id="class364">'+classes(chosen?.id||'',false)+'</select></label><p id="selected364" aria-live="polite"></p><button id="saveSelected364" class="ok363 rosterOpen364" disabled>Seçilenleri Kaydet</button><div id="roster363"></div>';
  function count(){$('#selected364').textContent=selection.size+' öğrenci seçildi';$('#saveSelected364').disabled=!selection.size}
  function roster(){
   const box=$('#roster363');box.replaceChildren();if(!chosen?.students.length){box.textContent='Bu sınıfta henüz öğrenci yok.';return}
   for(const student of sorted366(chosen)){
    const c=chosen,key=JSON.stringify([c.id,student.id]),existing=review366(c,student),row=document.createElement('div');row.className='rosterRow364';
    const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=!!existing||selection.has(key);toggle.disabled=!!existing;
    const lab=document.createElement('label');lab.className='rosterLabel364';const span=document.createElement('span');span.textContent=studentLabel(student);lab.append(toggle,span);row.append(lab);
    const input=document.createElement('input');input.type='text';input.maxLength=250;input.placeholder='Proje konusunu yazın';input.setAttribute('aria-label',student.name+' proje konusu');input.value=existing?.topic||selection.get(key)?.topic||'';input.hidden=!toggle.checked;input.readOnly=!!existing;
    if(existing){const note=document.createElement('small');note.textContent='Takipte';row.append(note)}row.append(input);
    toggle.onchange=()=>{input.hidden=!toggle.checked;if(toggle.checked)selection.set(key,{c,student,topic:input.value.trim()});else selection.delete(key);count()};input.oninput=()=>{if(selection.has(key))selection.get(key).topic=input.value.trim()};box.append(row);
   }
  }
  $('#class364').onchange=e=>{chosen=state.classes.find(c=>String(c.id)===e.target.value);roster()};
  $('#saveSelected364').onclick=()=>{const items=[...selection.values()];if(commit366(items.map(a=>a.c),()=>items.forEach(({c,student,topic})=>setReview366(c,student,topic)))){filter='';search='';list()}};
  count();roster();
 }
 function edit(c,s){
  page('Değerlendirme',list);
  const g=getGradeRecord(c,s.id,'2'),r=g.projectReview363;if(!r){list();return}
  body.innerHTML='<h3>'+esc(label(c,s))+'</h3><div id="score363" role="status"></div><label>Proje konusu<input id="topicText364" maxlength="250" placeholder="Proje konusunu yazın" value="'+esc(r.topic||'')+'"></label>'+
   rubric.map(([title,max],i)=>'<fieldset><label><span>'+(i+1)+'. '+esc(title)+'</span><select data-point="'+i+'">'+option('','—',r.points?.[i]==null)+Array.from({length:max+1},(_,v)=>option(v,v+' / '+max,r.points?.[i]===v)).join('')+'</select></label><input maxlength="500" aria-label="'+(i+1)+'. ölçüt notu" placeholder="Not (isteğe bağlı)" data-note="'+i+'" value="'+esc(r.notes?.[i]||'')+'"></fieldset>').join('')+'<button id="remove363">Takipten çıkar</button>';
  function status(){const {sum,count,done}=summary(r),match=done&&String(g.project)===String(sum);$('#score363').textContent='2. dönem · '+count+'/10 ölçüt · '+sum+'/100'+(match?' · Notlara işlendi':g.project!==''?' · Kayıtlı not '+g.project:'');
   if(done&&!match){const b=document.createElement('button');b.textContent='2. dönem notuna aktar';b.onclick=()=>change(()=>{},true);$('#score363').append(b)}
  }
  function change(fn,score=false){if(!commit366([c],()=>{fn();if(score)updateGrade366(c,s,r)})){edit(c,s);return}status()}
  const topic=$('#topicText364');topic.onchange=()=>change(()=>r.topic=topic.value.trim());
  body.querySelectorAll('[data-point]').forEach(b=>b.onchange=()=>change(()=>{r.points??=[];r.points[+b.dataset.point]=b.value===''?null:Number(b.value)},true));
  body.querySelectorAll('[data-note]').forEach(b=>b.onchange=()=>change(()=>{r.notes??=[];r.notes[+b.dataset.note]=b.value}));
  $('#remove363').onclick=()=>{if(confirm('Proje değerlendirmesi takipten çıkarılsın mı? Rehberlik listesindeki kendi dersiniz kaldırılır; kayıtlı 2. dönem notu korunur.')&&commit366([c],()=>removeReview366(c,s)))list()};
  status();
 }
 function reports(kind){
  if(kind){reportKind=kind;reportSubject=''}
  page('Proje Raporları',hub);
  const types=[['ownTopics','Dersimden Alanlar — Konu Listesi'],['ownScores','Dersimden Alanlar — Değerlendirme'],['guideStudents','Rehberlik — Öğrenci Bazlı'],['guideSubjects','Rehberlik — Ders Bazlı'],['guideMissing','Rehberlik — Proje Dersi Girilmeyenler']];
  const guided=reportKind.startsWith('guide');
  body.innerHTML='<label>Rapor türü<select id="reportKind366">'+types.map(([v,t])=>option(v,t,v===reportKind)).join('')+'</select></label>'+
   (guided?'<label>Rehberlik sınıfı<select id="reportGuide366">'+(guide?option(guide.id,guide.name,true):option('','Sınıf seçin',true)+classes('',false))+'</select></label>':'<label>Sınıf<select id="reportClass366">'+classes(reportClass,true)+'</select></label>')+
   (reportKind==='guideSubjects'&&guide?'<label>Ders<select id="reportSubject366">'+option('','Tüm dersler',!reportSubject)+unique366(guide.students.flatMap(s=>subjects366(guide,s))).map(v=>option(v,v,key366(v)===key366(reportSubject))).join('')+'</select></label>':'')+
   '<div id="reportPreview366"></div><div class="line363"><button class="ok363" id="pdf366">PDF Oluştur</button><button id="excel366">Excel Oluştur</button></div><p id="reportStatus366" role="status"></p>';
  $('#reportKind366').onchange=e=>{reportKind=e.target.value;reportSubject='';reports()};
  if($('#reportClass366'))$('#reportClass366').onchange=e=>{reportClass=e.target.value;reports()};
  if($('#reportGuide366'))$('#reportGuide366').onchange=e=>{guide=state.classes.find(c=>String(c.id)===e.target.value);reportSubject='';reports()};
  if($('#reportSubject366'))$('#reportSubject366').onchange=e=>{reportSubject=e.target.value;reports()};
  let model;try{model=reportModel366(reportKind,guide,reportClass,reportSubject);$('#reportPreview366').innerHTML='<div class="projectMeta366"><b>'+esc(model.title)+'</b><small>'+esc(model.subtitle)+'</small><small>'+esc(model.summary)+'</small></div>'}catch(e){$('#reportPreview366').textContent=e.message;$('#pdf366').disabled=$('#excel366').disabled=true;return}
  async function output(type){
   const pdf=$('#pdf366'),excel=$('#excel366'),status=$('#reportStatus366');pdf.disabled=excel.disabled=true;status.textContent='Çıktı hazırlanıyor…';
   try{
    const fileName=safe(model.title+'_'+(guided?guide.name:reportClass?state.classes.find(c=>String(c.id)===reportClass)?.name:'Tum_Siniflar')+'_'+year366());
    if(type==='pdf'){
     if(!window.MualliMateReports288?.render||!window._mm206RankingTestAPI?.pdf)throw Error('PDF bileşeni yüklenemedi.');
     const pages=window.MualliMateReports288.render(model);
     try{await window._mm206RankingTestAPI.pdf(pages,fileName+'.pdf')}finally{pages.forEach(p=>{p.width=1;p.height=1})}
    }else{
     const api=window.MualliMateExcel263;if(!api?.save)throw Error('Excel bileşeni yüklenemedi.');
     await api.save({filename:fileName,sheets:model.sections.map(s=>api.sheet(s.title,model.title,s.columns,s.rows,model.subtitle,model.summary))});
    }
    status.textContent='Çıktı hazır.';
   }catch(e){status.textContent='Çıktı oluşturulamadı: '+(e.message||e)}finally{pdf.disabled=excel.disabled=false}
  }
  $('#pdf366').onclick=()=>output('pdf');$('#excel366').onclick=()=>output('excel');
 }
 $('#close363').onclick=()=>d.close();d.onclose=()=>{d.remove();if(cls()){renderGrades();renderSmartAlerts();renderStats()}};
 hub();d.showModal();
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
