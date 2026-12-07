(function () {
  'use strict';

  const title = 'Kulüp Öğrenci Dağılım Listesi';
  const key = value => String(value ?? '');
  const studentId = student => key(student.id);
  const normalizeName = name => name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr-TR');
  const collator = new Intl.Collator('tr', {numeric:true, sensitivity:'base'});

  function read(c, year) {
    const record = c.guidanceFile?.clubDistribution?.[year];
    return record && Array.isArray(record.clubs) && record.assignments
      ? record : {clubs:[], assignments:{}};
  }

  function saveRecord(guidance, year, next) {
    const previous = guidance.clubDistribution;
    guidance.clubDistribution = {...previous, [year]:next};
    if (save()) return true;
    guidance.clubDistribution = previous;
    return false;
  }

  function roster(c, record) {
    const clubs = new Map(record.clubs.map(club => [club.id,club]));
    return (c.students || []).slice().sort((a,b) =>
      collator.compare(key(a.number),key(b.number)) || collator.compare(key(a.name),key(b.name))
    ).map(student => ({
      student,
      club:clubs.get(Object.hasOwn(record.assignments,studentId(student)) ? record.assignments[studentId(student)] : '')
    }));
  }

  function status(c, year) {
    if (!c.guidanceFile?.clubDistribution?.[year]) return null;
    const rows = roster(c,read(c,year));
    const assigned = rows.filter(row => row.club).length;
    if (!rows.length || !assigned) return 'Eksik';
    return assigned === rows.length ? 'Hazır' : `Güncellenecek ${assigned}/${rows.length}`;
  }

  function report(c, profile) {
    const record = read(c,profile.year);
    const rows = roster(c,record);
    if (!record.clubs.length) return null;
    return {
      title:`${c.name} Kulüp Öğrenci Dağılım Listesi`,
      cover:false,
      clubDistribution:{
        details:[['Okul',profile.school], ['Eğitim öğretim yılı',profile.year], ['Sınıf rehber öğretmeni',profile.teacher]],
        clubs:record.clubs.map(club => [club.name, club.teachers.join(', ') || 'Danışman belirtilmedi']),
        students:rows.map(({student,club}) => [
          [key(student.number),student.name].filter(Boolean).join(' · '),
          club?.name || 'Kulüp seçilmedi'
        ])
      }
    };
  }

  function open(c, profile, ensureGuidance) {
    const year = profile.year;
    el('modalTitle').textContent = title;
    el('modalSubtitle').textContent = `${c.name} · ${year}`;
    const root = el('modalBody');
    root.innerHTML = `<section class="mm-clubs">
      <div class="mm-club-tools">
        <button type="button" class="secondary" data-action="back">← Rehberlik Dosyası</button>
        <button type="button" class="secondary" data-action="preview">Ön İzleme / Çıktı</button>
      </div>
      <details open><summary>Kulüpler ve danışman öğretmenler</summary>
        <div class="mm-club-catalog"></div>
        <form class="mm-club-form">
          <label>Kulüp adı<input name="name" maxlength="100" required></label>
          <label>Danışman öğretmenler<textarea name="teachers" rows="2" maxlength="500" placeholder="Her satıra bir öğretmen adı"></textarea></label>
          <div class="mm-club-tools"><button type="submit">Kulüp Ekle</button><button type="button" class="secondary" data-action="cancel" hidden>Vazgeç</button></div>
        </form>
      </details>
      <h3>Öğrenci dağılımı</h3>
      <div class="mm-club-tools mm-club-filters">
        <label>Öğrenci ara<input name="search" type="search" placeholder="Ad veya okul numarası"></label>
        <label>Kulübe göre filtrele<select name="clubFilter"></select></label>
      </div>
      <p class="tiny mm-club-count" aria-live="polite"></p>
      <div class="mm-club-table"></div>
    </section>`;

    const form = root.querySelector('.mm-club-form');
    const catalog = root.querySelector('.mm-club-catalog');
    const table = root.querySelector('.mm-club-table');
    const search = root.querySelector('[name=search]');
    const clubFilter = root.querySelector('[name=clubFilter]');
    const cancel = form.querySelector('[data-action=cancel]');
    const preview = root.querySelector('[data-action=preview]');
    let editing = '';

    function edit(club) {
      editing = club?.id || '';
      form.elements.namedItem('name').value = club?.name || '';
      form.elements.namedItem('teachers').value = club?.teachers.join('\n') || '';
      form.querySelector('[type=submit]').textContent = club ? 'Değişiklikleri Kaydet' : 'Kulüp Ekle';
      cancel.hidden = !club;
      if (club) form.elements.namedItem('name').focus();
    }

    function paintCatalog() {
      const record = read(c,year);
      const rows = roster(c,record);
      catalog.innerHTML = record.clubs.length ? record.clubs.map(club => `<div class="mm-club-card">
        <div><strong>${esc(club.name)}</strong><small>${esc(club.teachers.join(', ') || 'Danışman belirtilmedi')} · ${rows.filter(row => row.club?.id===club.id).length} öğrenci</small></div>
        <div class="mm-club-tools">
          <button type="button" class="secondary" data-edit="${esc(club.id)}">Düzenle</button>
          <button type="button" class="ghost" data-remove="${esc(club.id)}">Sil</button>
        </div>
      </div>`).join('') : '<p class="tiny">Öğrencileri dağıtmak için önce bir kulüp ekleyin.</p>';
      const selected = clubFilter.value;
      clubFilter.innerHTML = '<option value="">Tüm kulüpler</option><option value="unassigned">Seçim yapılmayanlar</option>' +
        record.clubs.map(club => `<option value="club:${esc(club.id)}">${esc(club.name)}</option>`).join('');
      clubFilter.value = selected === 'unassigned' || record.clubs.some(club => selected === 'club:' + club.id) ? selected : '';
      preview.disabled = !record.clubs.length;
    }

    function paintTable({keepRows = false} = {}) {
      const record = read(c,year);
      const rows = roster(c,record);
      const assigned = rows.filter(row => row.club).length;
      const query = normalizeName(search.value);
      const filter = clubFilter.value;
      const visible = rows.filter(({student,club}) => (!filter || (club ? 'club:' + club.id : 'unassigned') === filter) &&
        (!query || normalizeName(key(student.name)).includes(query) || key(student.number).includes(query)));
      const count = `${assigned}/${rows.length} öğrenciye kulüp seçildi`;
      root.querySelector('.mm-club-count').textContent = query || filter ? `${count} · ${visible.length} öğrenci gösteriliyor` : count;
      if (keepRows) return;
      if (!visible.length) {
        table.innerHTML = `<p class="tiny">${rows.length?'Gösterilecek öğrenci bulunamadı.':'Bu sınıfa henüz öğrenci eklenmemiş.'}</p>`;
        return;
      }
      table.innerHTML = `<table><thead><tr><th scope="col">Öğrenci</th><th scope="col">Kulüp</th></tr></thead><tbody>
        ${visible.map(({student,club}) => `<tr><th scope="row">${esc(student.name)}<small>${esc(student.number || '')}</small></th>
          <td><select aria-label="${esc(student.name+' için kulüp')}" data-student="${esc(studentId(student))}" ${record.clubs.length?'':'disabled'}>
            <option value="">Seçilmedi</option>${record.clubs.map(option => `<option value="${esc(option.id)}" ${option.id===club?.id?'selected':''}>${esc(option.name)}</option>`).join('')}
          </select></td></tr>`).join('')}
      </tbody></table>`;
    }

    form.onsubmit = event => {
      event.preventDefault();
      const record = read(c,year);
      const name = form.elements.namedItem('name').value.trim().replace(/\s+/g,' ');
      const teachers = [...new Set(form.elements.namedItem('teachers').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];
      if (!name) return alert('Kulüp adını girin.');
      if (record.clubs.some(club => club.id!==editing && normalizeName(club.name)===normalizeName(name))) return alert('Bu adla bir kulüp zaten var.');
      const club = {id:editing || uid(),name,teachers};
      const clubs = editing ? record.clubs.map(previous=>previous.id===editing?club:previous) : [...record.clubs,club];
      if (saveRecord(ensureGuidance(c),year,{...record,clubs})) { edit(null); paintCatalog(); paintTable(); }
    };
    cancel.onclick = () => edit(null);
    catalog.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      const record = read(c,year);
      const club = record.clubs.find(candidate => candidate.id===(button.dataset.edit || button.dataset.remove));
      if (!club) return;
      if (button.dataset.edit) return edit(club);
      const assigned = Object.values(record.assignments).filter(id=>id===club.id).length;
      if (!confirm(assigned ? `“${club.name}” silinsin mi? ${assigned} öğrencinin kulüp seçimi kaldırılacak.` : `“${club.name}” silinsin mi?`)) return;
      const assignments = Object.fromEntries(Object.entries(record.assignments).filter(([,id])=>id!==club.id));
      if (saveRecord(ensureGuidance(c),year,{clubs:record.clubs.filter(item=>item.id!==club.id),assignments})) {
        if (editing===club.id) edit(null);
        paintCatalog(); paintTable();
      }
    };
    table.onchange = event => {
      const input = event.target.closest('select[data-student]');
      if (!input) return;
      const record = read(c,year);
      const sid = input.dataset.student;
      const assignments = {...record.assignments,[sid]:input.value};
      if (!record.clubs.some(club=>club.id===input.value)) delete assignments[sid];
      if (!saveRecord(ensureGuidance(c),year,{...record,assignments})) { paintTable(); return; }
      paintCatalog();
      paintTable({keepRows:!clubFilter.value});
    };
    search.oninput = paintTable;
    clubFilter.onchange = paintTable;
    root.querySelector('[data-action=back]').onclick = () => openGuidanceFileCenter();
    preview.onclick = () => window.MualliMateTeacherTheme239.preview(report(c,profile));
    paintCatalog(); paintTable();
    el('modal').classList.add('open');
    root.scrollTop = 0;
    root.scrollLeft = 0;
  }

  const style = document.createElement('style');
  style.textContent = `
    #modalBody:has(.mm-clubs){overflow-x:hidden;overscroll-behavior-x:none;touch-action:pan-y pinch-zoom}
    .mm-clubs,.mm-club-form,.mm-clubs label{display:grid;grid-template-columns:minmax(0,1fr);gap:.55rem;min-width:0}
    .mm-clubs{overflow-wrap:anywhere}
    .mm-clubs h3,.mm-club-count{margin:.35rem 0}
    .mm-clubs details{padding:.75rem;border:1px solid var(--line,#d6c58f);border-radius:.7rem}
    .mm-clubs summary{font-weight:700;cursor:pointer}
    .mm-club-tools{display:flex;gap:.45rem;flex-wrap:wrap;align-items:end}
    .mm-club-catalog{margin:.65rem 0}
    .mm-club-card{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;padding:.45rem 0;border-block-end:1px solid var(--line,#d6c58f);overflow-wrap:anywhere}
    .mm-clubs small{display:block;font-weight:400}
    .mm-club-filters>label{flex:1 1 14rem}
    #modalBody .mm-club-table table{width:100%;min-width:0;table-layout:fixed}
    .mm-club-table th,.mm-club-table td{padding:.35rem;text-align:left;overflow-wrap:anywhere}
    .mm-clubs :is(select,input:not([type=checkbox]),textarea){display:block;width:100%;min-width:0;max-width:100%;box-sizing:border-box}
    .mm-club-table select{text-overflow:ellipsis}
    .mm-club-table thead th:first-child{width:50%}
    .mm-club-tools button{white-space:normal}
    .mm-clubs button[hidden]{display:none!important}
    @media(max-width:540px){
      .mm-club-filters>label{flex-basis:100%}
      .mm-clubs :is(select,input:not([type=checkbox]),textarea){font-size:16px}
    }
  `;
  document.head.appendChild(style);
  window.MualliMateGuidanceClubs = {open,status,report};
})();
