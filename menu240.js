/* MualliMate v7.8.240 — grouped portrait/landscape drawer only. */
(function(){
 'use strict';
 const drawer=document.getElementById('mmMobileDrawer'),nav=drawer?.querySelector('.mm-drawer-nav');
 if(!drawer||!nav||drawer.dataset.mmMenu240)return;
 const originals=new Map([...nav.querySelectorAll('button')].map(b=>[b.querySelector('span')?.textContent.trim(),b]));
 const paths={
  'Ana Ekran':'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',
  'Sınıflarım':'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  'Ödevler':'M4 3h12l4 4v14H4V3m12 0v5h4M8 12h8M8 16h6',
  'Denemeler':'M4 20h17M7 16v-5M12 16V6M17 16V9',
  'Ders Programı':'M4 5h16v16H4V5M4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 18h2',
  'Ek Ders':'M5 3h14v18H5zM8 8h8M8 12h2m4 0h2m-8 4h2m4 0h2',
  'Nöbet':'M12 3 3 7v6c0 5 9 9 9 9s9-4 9-9V7L12 3m-4 9 3 3 5-6',
  'Öğretmen Dosyası':'M3 7V4h7l2 3h9v14H3V7m5 5h8m-8 4h6',
  'Rehberlik Dosyası':'M3 7V4h7l2 3h9v14H3V7m11 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 7v-1a4 4 0 0 1 8 0v1',
  'Belge Asistanı':'M4 3h12l4 4v14H4V3m12 0v5h4M8 12h8M8 16h4',
  'Raporlar':'M4 3h16v18H4V3m4 14v-4m4 4V7m4 10v-7',
  'Eğitim Yılı ve Arşiv':'M3 4h18v5H3V4m2 5v12h14V9m-10 4h6',
  'Ayarlar':'M4 7h16M4 17h16M9 4v6M15 14v6',
  'Genel Arama':'M20 20l-5-5m2-6a7 7 0 1 1-14 0 7 7 0 0 1 14 0'
 };
 function icon(title){return '<span class="mm-nav-icon240" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[title]+'"/></svg></span>'}
 function button(title){
  const original=originals.get(title);if(!original)return null;
  const b=original.cloneNode(false);b.className='mm-nav-item240';b.dataset.menuItem240=title;b.innerHTML=icon(title)+'<span class="mm-nav-label240">'+title+'</span>';return b;
 }
 drawer.dataset.mmMenu240='true';nav.replaceChildren();nav.setAttribute('aria-label','Uygulama bölümleri');
 for(const [title,items]of[
  ['Başlangıç',['Ana Ekran','Sınıflarım']],
  ['Ders ve Takip',['Ödevler','Denemeler','Ders Programı','Nöbet','Ek Ders']],
  ['Belgeler',['Öğretmen Dosyası','Rehberlik Dosyası','Belge Asistanı','Raporlar']],
  ['Arşiv ve Yönetim',['Eğitim Yılı ve Arşiv','Ayarlar']]
 ]){
  const group=document.createElement('div');group.className='mm-nav-group240';
  const label=document.createElement('div');label.className='mm-nav-heading240';label.textContent=title;
  const list=document.createElement('div');list.className='mm-nav-grid240';
  for(const name of items){const b=button(name);if(b)list.appendChild(b)}
  group.append(label,list);nav.appendChild(group);
 }
 const search=button('Genel Arama');if(search){search.classList.add('mm-drawer-search240');drawer.querySelector('.mm-drawer-head').after(search)}
 const foot=drawer.querySelector('.mm-drawer-foot');if(foot)foot.textContent='Veri güvenliği ve sistem araçları Ayarlar içinde.';
 const oldSettings=window.openSettings;
 window.openSettings=function(){
  const result=oldSettings.apply(this,arguments),body=document.getElementById('modalBody');if(!body)return result;
  if(![...body.querySelectorAll('button')].some(b=>(b.getAttribute('onclick')||'').includes('openSystemHealth884'))){
   const box=document.createElement('div');box.className='mm-settings-system240';box.innerHTML='<h3>Veri ve Sistem</h3><p>Saklama alanını ve yedek durumunu kontrol edin.</p><button class="secondary" onclick="openSystemHealth884()">Sistem Sağlığı / Yedek Doğrulama</button>';body.appendChild(box);
  }
  return result;
 };
 const css=document.createElement('style');css.id='mm-drawer-style240';
 css.textContent=`
#mmMobileDrawer[data-mm-menu240] .mm-drawer-nav{display:block!important;grid-template-columns:none!important;gap:0!important;padding:0!important;min-height:0!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch;scrollbar-width:none}
#mmMobileDrawer[data-mm-menu240] .mm-drawer-nav::-webkit-scrollbar{display:none}
#mmMobileDrawer[data-mm-menu240] .mm-nav-group240{margin:0!important;padding:6px 0!important;border-bottom:1px solid #e6d5a51f!important}
#mmMobileDrawer[data-mm-menu240] .mm-nav-group240:last-child{border-bottom:0!important}
#mmMobileDrawer[data-mm-menu240] .mm-nav-heading240{font-size:10px!important;font-weight:800!important;letter-spacing:.08em!important;color:#cfbb8a!important;line-height:1.3!important;padding:1px 10px 4px!important}
#mmMobileDrawer[data-mm-menu240] .mm-nav-grid240{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:2px 8px!important}
#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240{box-sizing:border-box!important;display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center!important;gap:11px!important;width:100%!important;min-width:0!important;max-width:100%!important;min-height:44px!important;height:auto!important;padding:10px!important;margin:0!important;border:1px solid transparent!important;border-radius:10px!important;background:transparent!important;color:#fff5df!important;font-size:14px!important;font-weight:650!important;line-height:1.3!important;text-align:left!important;box-shadow:none!important;overflow:hidden!important;white-space:normal!important;touch-action:manipulation!important}
#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240:hover,#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240:active{background:#fff2ce12!important;border-color:#e1c17b30!important}
#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240:focus-visible{outline:2px solid #e7c36d!important;outline-offset:-2px!important}
#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240 .mm-nav-icon240{display:inline-flex!important;flex:0 0 24px!important;width:24px!important;min-width:24px!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:0!important;color:#e5c87e!important}
#mmMobileDrawer[data-mm-menu240] .mm-nav-icon240 svg{display:block;width:22px;height:22px;flex:none}
#mmMobileDrawer[data-mm-menu240] button.mm-nav-item240 .mm-nav-label240{display:block!important;flex:1 1 0!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:0!important;line-height:1.3!important;overflow-wrap:normal!important;word-break:normal!important;text-align:left!important}
#mmMobileDrawer[data-mm-menu240] button.mm-drawer-search240{flex:0 0 auto!important;background:#fff4d914!important;border-color:#e1c17b4d!important;margin:12px 0 4px!important;min-height:44px!important;color:#fff6e5!important}
#mmMobileDrawer[data-mm-menu240] .mm-drawer-foot{flex:0 0 auto!important;font-size:10px!important;line-height:1.4!important;padding:10px 8px 0!important;margin:0!important;color:#c7cfbf!important}
.mm-settings-system240{border-top:1px solid #d9d4c3;margin-top:18px;padding-top:16px}.mm-settings-system240 h3{margin:0 0 6px}.mm-settings-system240 p{font-size:12px;color:#607166;margin:0 0 10px}.mm-settings-system240 button{width:100%}
@media(max-width:700px), (orientation:landscape) and (max-height:600px) and (hover:none) and (pointer:coarse){
 #mmMobileDrawer.mm-mobile-drawer[data-mm-menu240]{display:flex!important;flex-direction:column!important;width:min(90vw,360px)!important;height:100vh!important;height:100dvh!important;max-height:100dvh!important;padding:calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))!important;box-sizing:border-box!important;overflow:hidden!important}
 #mmMobileDrawer[data-mm-menu240] .mm-drawer-head{flex:0 0 auto!important;width:100%!important;min-width:0!important;grid-template-columns:42px minmax(0,1fr) 34px!important;padding:0 0 12px!important;gap:9px!important}
 #mmMobileDrawer[data-mm-menu240] .mm-drawer-head>div{min-width:0!important}
 #mmMobileDrawer[data-mm-menu240] #mmDrawerTeacher{font-size:12px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #mmMobileDrawer[data-mm-menu240] .mm-drawer-nav{flex:1 1 0!important;width:100%!important}
}
@media(orientation:landscape) and (min-width:480px){
 #mmMobileDrawer.mm-mobile-drawer[data-mm-menu240]{width:min(76vw,560px)!important}
 #mmMobileDrawer[data-mm-menu240] .mm-nav-grid240{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 #mmMobileDrawer[data-mm-menu240] .mm-nav-group240{padding:8px 0!important}
 #mmMobileDrawer[data-mm-menu240] button.mm-nav-item240{min-height:42px!important;padding:9px!important;font-size:13px!important;gap:9px!important}
}
`;
 document.head.appendChild(css);
})();

/* Custom classroom lists and individual parent meeting schedules. */
(() => {
  'use strict';
  const drawer = document.querySelector('#mmMobileDrawer .mm-drawer-nav');
  if (!drawer) return;
  const defaults = ['Arandı', 'Aranmadı', 'Ulaşılamadı'];
  const attendance = ['Geldi', 'Gelmedi'];
  const allLists = () => state.customClassLists340 || [];
  const classroom = id => state.classes.find(c => String(c.id) === String(id));
  const options = (values, selected, empty) =>
    '<option value="">' + empty + '</option>' + values.map(value =>
      '<option value="' + esc(value) + '"' + (selected === value ? ' selected' : '') + '>' + esc(value) + '</option>'
    ).join('');
  const style = document.createElement('style');
  style.textContent = '.mm-list340{display:grid;gap:12px;min-width:0}.mm-list340 .card{padding:12px;min-width:0}.mm-list340 label{display:grid;gap:4px;min-width:0}.mm-list340 select,.mm-list340 textarea,.mm-list340 input:not([type=checkbox]){box-sizing:border-box;width:100%;max-width:100%;min-width:0}.mm-list340 .mm-list-fields340{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mm-list340 .mm-list-time340{color:#075850;background:#e1f1eb;padding:4px 8px;border-radius:6px;display:inline-block;margin:6px 0}.mm-list340 textarea{resize:vertical} .mm-list340 h3{overflow-wrap:anywhere;margin:0 0 8px}#modalBody [data-meeting-fields340]{align-items:end;gap:12px}#modalBody [data-meeting-fields340] label{min-width:0}#modalBody [data-meeting-fields340] input{display:block;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;min-height:44px}#modalBody [data-meeting-fields340] input[type=time]::-webkit-date-and-time-value{min-width:0;text-align:left}.mm-list340 [data-meeting-end340]{grid-column:1/-1;margin:0;padding:10px 12px;background:#e1f1eb;color:#075850;border-radius:8px;font-weight:700}@media(max-width:480px){#modalBody [data-meeting-fields340]{grid-template-columns:minmax(0,1fr)}}';
  document.head.append(style);

  function screen(title, subtitle, content) {
    window._activeHomeworkModalId841 = null;
    window._activeStudentModalId = null;
    el('modalTitle').textContent = title;
    el('modalSubtitle').textContent = subtitle;
    const body = el('modalBody');
    body.onclick = null;
    body.onchange = null;
    body.innerHTML = '<div class="mm-list340">' + content + '</div>';
    body.scrollTop = 0;
    el('modal').classList.add('open');
    return body;
  }

  function persist(lists) {
    const previous = state.customClassLists340;
    state.customClassLists340 = lists;
    if (save() !== false) return true;
    state.customClassLists340 = previous;
    return false;
  }

  function home() {
    const body = screen('Listelerim', '', '<button type="button" data-new-list340>+ Yeni liste</button>' +
      (allLists().map((list,i) => '<button type="button" class="secondary" data-list340="'+i+'">' +
        esc(list.title) + ' · ' + esc(classroom(list.classId)?.name || list.className) + '</button>').join('') ||
        '<p>Henüz liste oluşturulmadı.</p>'));
    body.querySelector('[data-new-list340]').onclick = () => setup();
    body.querySelectorAll('[data-list340]').forEach(button => {
      button.onclick = () => detail(allLists()[Number(button.dataset.list340)]?.id);
    });
  }

  function setup(id) {
    const previous = allLists().find(list => list.id === id);
    const classId = previous?.classId ?? cls()?.id;
    if (!previous && !state.classes.length) return alert('Liste oluşturmak için önce bir sınıf ekleyin.');
    const body = screen(previous ? 'Liste ayarları' : 'Yeni liste', '', `
      <form id="mmListSetup340" class="mm-list340">
        <label>Liste adı<input name="title" required maxlength="100" value="${esc(previous?.title||'')}" placeholder="Örn. Veli arama ve görüşme"></label>
        ${previous ? '' : '<label>Sınıf<select name="classId" required>'+state.classes.map(c=>'<option value="'+esc(c.id)+'"'+(String(c.id)===String(classId)?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></label>'}
        <label>Takip seçenekleri (her satıra bir seçenek)<textarea name="statuses" rows="4" maxlength="1000">${esc((previous?.statuses || defaults).join('\n'))}</textarea></label>
        <label><span><input type="checkbox" name="meeting" ${previous?.meeting?'checked':''}> Bireysel görüşme planla</span></label>
        <div class="mm-list-fields340" data-meeting-fields340>
          <label>Başlangıç saati<input type="time" name="start" value="${esc(previous?.start||'13:00')}"></label>
          <label>Veli başına dakika<input type="number" name="minutes" min="1" max="180" step="1" value="${previous?.minutes||5}"></label>
          <output data-meeting-end340 aria-live="polite"></output>
        </div>
        <button type="submit">Kaydet</button><button type="button" class="secondary" data-list-back340>Geri</button>
      </form>`);
    const form = body.querySelector('form'), meeting = form.elements.meeting;
    const end = form.querySelector('[data-meeting-end340]');
    const updateEnd = () => {
      const count = previous?.rows.length ?? (classroom(form.elements.classId?.value)?.students?.length || 0);
      end.textContent = meetingEnd(form.elements.start.value, Number(form.elements.minutes.value), count);
    };
    form.addEventListener('input', updateEnd);
    form.addEventListener('change', updateEnd);
    const showFields = () => {
      form.querySelector('[data-meeting-fields340]').style.display = meeting.checked ? 'grid' : 'none';
      for (const input of [form.elements.start, form.elements.minutes]) {
        input.disabled = !meeting.checked;
        input.required = meeting.checked;
      }
      if (meeting.checked) updateEnd();
    };
    showFields();
    meeting.onchange = showFields;
    body.querySelector('[data-list-back340]').onclick = () => previous ? detail(id) : home();
    form.onsubmit = event => {
      event.preventDefault();
      const title = form.elements.title.value.trim();
      if (!title) return alert('Liste adını yazın.');
      const c = classroom(previous?.classId ?? form.elements.classId?.value);
      if (!c && !previous) return alert('Sınıf bulunamadı.');
      const rows = previous?.rows || (c.students||[]).map(student=>({
        studentId:student.id, name:student.name, number:student.number||'', status:'', note:'', attendance:''
      }));
      const entry = {
        id:previous?.id || uid(), title, classId:c?.id ?? previous.classId, className:c?.name ?? previous.className,
        statuses:[...new Set(form.elements.statuses.value.split('\n').map(value=>value.trim()).filter(Boolean))],
        meeting:meeting.checked, start:form.elements.start.value || '13:00', minutes:Number(form.elements.minutes.value)||5, rows
      };
      if (persist(previous ? allLists().map(list=>list.id===id ? entry : list) : [...allLists(),entry])) detail(entry.id);
    };
  }

  function time(minutes) {
    const clock = minutes % 1440;
    const hh = String(Math.floor(clock/60)).padStart(2,'0'), mm = String(clock%60).padStart(2,'0');
    const day = Math.floor(minutes/1440);
    return hh+':'+mm+(day ? ' (+'+day+' gün)' : '');
  }

  function meetingEnd(start, minutes, count) {
    if (!count) return 'Görüşme planlanacak öğrenci yok.';
    if (!/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(start) ||
        !Number.isInteger(minutes) || minutes < 1 || minutes > 180) return 'Bitiş saati —';
    const [hour, minute] = start.split(':').map(Number);
    return 'Bitiş saati: ' + time(hour*60 + minute + count*minutes) + ' · ' + count + ' görüşme';
  }


  function exportData(list) {
    const current = classroom(list.classId);
    const students = new Map((current?.students || []).map(student => [String(student.id), student]));
    const [hour, minute] = list.start.split(':').map(Number);
    const start = hour*60+minute;
    const headers = ['No','Öğrenci',...(list.meeting ? ['Görüşme saati'] : []),
      'Takip durumu',...(list.meeting ? ['Katılım'] : []),'Öğrenci Not'];
    const rows = list.rows.map((row,i) => {
      const student = students.get(String(row.studentId)) || row;
      const from = start+i*list.minutes;
      return [student.number,student.name,...(list.meeting ? [time(from)+' – '+time(from+list.minutes)] : []),
        row.status,...(list.meeting ? [row.attendance] : []),row.note];
    });
    const className = current?.name || list.className;
    return {title:list.title,className,filename:list.title+'_'+className,headers,rows};
  }

  function wrapPdfText(ctx, value, width) {
    return String(value ?? '').split(/\r?\n/).flatMap(paragraph => {
      const lines = [];
      let line = '';
      for (const word of paragraph.trim().split(/\s+/)) {
        const next = line ? line+' '+word : word;
        if (ctx.measureText(next).width <= width) { line = next; continue; }
        if (line) lines.push(line);
        line = '';
        for (const char of word) {
          if (line && ctx.measureText(line+char).width > width) { lines.push(line); line = ''; }
          line += char;
        }
      }
      lines.push(line);
      return lines;
    });
  }

  let pdfLibrary;
  function loadListPdf() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    return pdfLibrary ||= new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = './assets/teacher-file/pdf-lib.min.js';
      const failed = () => { pdfLibrary = null; script.remove(); reject(Error('PDF bileşeni yüklenemedi.')); };
      script.onload = () => window.PDFLib ? resolve(window.PDFLib) : failed();
      script.onerror = failed;
      document.head.append(script);
    });
  }

  async function exportListPdf(data) {
    const lib = await loadListPdf();
    const pdf = await lib.PDFDocument.create();
    const canvas = document.createElement('canvas');
    canvas.width = 1240;
    canvas.height = 1754;
    const ctx = canvas.getContext('2d');
    const widths = data.headers.length === 6 ? [78,244,192,164,125,341] : [78,292,210,564];
    const margin = 48, lineHeight = 30, bottom = 1640;
    let y, pageNumber = 0;
    function beginPage() {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = '#103f36';
      ctx.font = 'bold 36px Arial';
      const titleLines = wrapPdfText(ctx,data.title,1144);
      titleLines.forEach((line,i) => ctx.fillText(line,margin,75+i*42));
      y = 75 + titleLines.length*42;
      ctx.font = '24px Arial';
      ctx.fillText(data.className+' · '+data.rows.length+' öğrenci',margin,y,1144);
      y += 27;
      let x = margin;
      data.headers.forEach((header,i) => {
        ctx.fillStyle = '#125e52';
        ctx.fillRect(x,y,widths[i],54);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px Arial';
        ctx.fillText(header,x+10,y+34,widths[i]-20);
        x += widths[i];
      });
      y += 54;
    }
    async function finishPage() {
      ctx.fillStyle = '#4b625b';
      ctx.font = '22px Arial';
      ctx.fillText('Sayfa '+(++pageNumber),margin,1700);
      const image = await pdf.embedJpg(canvas.toDataURL('image/jpeg',.94));
      const page = pdf.addPage([595.28,841.89]);
      page.drawImage(image,{x:0,y:0,width:595.28,height:841.89});
    }
    beginPage();
    if (!data.rows.length) {
      ctx.fillStyle = '#4b625b'; ctx.font = '25px Arial';
      ctx.fillText('Bu listede öğrenci yok.',margin+10,y+40);
    }
    for (const [index,row] of data.rows.entries()) {
      ctx.font = '24px Arial';
      const cells = row.map((value,i) => wrapPdfText(ctx,value,widths[i]-20));
      const lines = Math.max(...cells.map(cell => cell.length));
      if (y+Math.min(lines,2)*lineHeight+16 > bottom) { await finishPage(); beginPage(); }
      for (let offset = 0; offset < lines;) {
        const count = Math.min(lines-offset,Math.floor((bottom-y-16)/lineHeight));
        const height = count*lineHeight+16;
        let x = margin;
        cells.forEach((cell,i) => {
          ctx.fillStyle = index%2 ? '#edf5f1' : '#f9fbfa';
          ctx.fillRect(x,y,widths[i],height);
          ctx.strokeStyle = '#d9e3de';
          ctx.strokeRect(x,y,widths[i],height);
          ctx.fillStyle = '#183a33'; ctx.font = '24px Arial';
          cell.slice(offset,offset+count).forEach((line,k) => ctx.fillText(line,x+10,y+30+k*lineHeight));
          x += widths[i];
        });
        y += height;
        offset += count;
        if (offset < lines) { await finishPage(); beginPage(); }
      }
    }
    await finishPage();
    const name = data.filename.replace(/[\\/:*?"<>|\r\n]/g,'_');
    await saveOutputBlob(new Blob([await pdf.save()],{type:'application/pdf'}),name+'.pdf','application/pdf');
  }

  async function exportList(id, format) {
    const list = allLists().find(item => item.id === id);
    if (!list) return;
    const data = exportData(list);
    if (format === 'pdf') return exportListPdf(data);
    const excel = window.MualliMateExcel263;
    if (!excel) throw Error('Excel bileşeni yüklenemedi.');
    await excel.save({filename:data.filename,sheets:[
      excel.sheet('Liste',data.title,data.headers,data.rows,data.className)
    ]});
  }

  function detail(id) {
    const list = allLists().find(item => item.id === id);
    if (!list) return home();
    const [hour,minute] = list.start.split(':').map(Number);
    const start = hour*60+minute;
    const current = classroom(list.classId);
    const students = new Map((current?.students||[]).map(student=>[String(student.id),student]));
    const body = screen(list.title, current?.name || list.className, `
      <div class="mm-list-fields340"><button type="button" class="secondary" data-back340>← Listelerim</button>
      <button type="button" class="secondary" data-settings340>Liste ayarları</button></div>
      <div class="mm-list-fields340"><button type="button" class="secondary" data-export-list340="pdf">PDF indir</button>
      <button type="button" class="secondary" data-export-list340="xlsx">Excel indir</button></div>
      ${list.rows.length ? list.rows.map((row,i)=>{
        const student = students.get(String(row.studentId)) || row;
        const statuses = [...list.statuses];
        if (row.status && !statuses.includes(row.status)) statuses.push(row.status);
        const from = start+i*list.minutes;
        return `<article class="card mm-list340" data-entry340="${i}">
          <div><h3>${esc(student.number ? student.number+' · '+student.name : student.name)}</h3>
          ${list.meeting ? '<span class="mm-list-time340">'+time(from)+' – '+time(from+list.minutes)+'</span>' : ''}</div>
          <div class="mm-list-fields340">
            <label>Takip durumu<select data-field340="status">${options(statuses,row.status,'Seçilmedi')}</select></label>
            ${list.meeting ? '<label>Katılım<select data-field340="attendance">'+options(attendance,row.attendance,'Seçilmedi')+'</select></label>' : ''}
          </div>
          <label>Öğrenci notu<textarea data-field340="note" rows="2" placeholder="Örn. Veli müsait olunca okula gelecek">${esc(row.note)}</textarea></label>
        </article>`;
      }).join('') : '<p>Bu liste için öğrenci kaydı yok.</p>'}
      <button type="button" class="secondary" data-delete340>Listeyi sil</button>`);
    body.querySelector('[data-back340]').onclick = home;
    body.querySelector('[data-settings340]').onclick = () => setup(id);
    const exportButtons = [...body.querySelectorAll('[data-export-list340]')];
    for (const button of exportButtons) button.onclick = async () => {
      exportButtons.forEach(item => { item.disabled = true; });
      try { await exportList(id,button.dataset.exportList340); }
      catch (error) { alert('Liste dışa aktarılamadı: '+error.message); }
      finally { exportButtons.forEach(item => { item.disabled = false; }); }
    };
    body.querySelector('[data-delete340]').onclick = () => {
      if (confirm('Bu liste ve listedeki notlar silinsin mi?') && persist(allLists().filter(item => item.id !== id))) home();
    };
    for (const field of body.querySelectorAll('[data-field340]')) {
      field.onchange = () => {
        const index = Number(field.closest('[data-entry340]').dataset.entry340);
        const latest = allLists().find(item => item.id === id);
        if (!latest?.rows[index]) return;
        const key = field.dataset.field340;
        const rows = latest.rows.map((row,i) => i===index ? {...row,[key]:field.value} : row);
        if (!persist(allLists().map(item => item.id===id ? {...item,rows} : item))) field.value = latest.rows[index][key];
      };
    }
  }

  const nav = drawer.querySelector('[data-menu-item240="Sınıflarım"]')?.parentElement || drawer;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mm-nav-item240';
  button.innerHTML = '<span class="mm-nav-icon240" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5zM8 8h.1m3 0h5M8 12h.1m3 0h5M8 16h.1m3 0h5"/></svg></span><span class="mm-nav-label240">Listelerim</span>';
  button.onclick = () => { closeMobileDrawer(); home(); };
  nav.append(button);
})();
