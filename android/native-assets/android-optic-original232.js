(function () {
  'use strict';
  if (!window.MualliMateAndroidNative || window.mmOpticOriginal232) return;
  const open = window.openOpticalImage795;
  if (typeof open !== 'function') return;
  window.mmOpticOriginal232 = true;
  window.openOpticalImage795 = function (index) {
    const result = open.apply(this, arguments);
    const row = window._omrBatch795?.rows?.[index];
    const panel = document.querySelector('#omrImageReview795 .mm-optic-review-panel795');
    if (!panel || !row?._file) return result;
    const file = row._file;
    const box = document.createElement('div');
    box.style.cssText = 'margin:12px 0;display:flex;flex-direction:column;gap:8px;min-width:0';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = '💾 Özgün Fotoğrafı Kaydet';
    button.style.cssText = 'width:100%;max-width:100%;white-space:normal;box-sizing:border-box';
    const note = document.createElement('div');
    note.className = 'tiny';
    note.textContent = 'Okumaya gönderilen dosyayı boyutunu ve kalitesini değiştirmeden kaydeder.';
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = 'Dosya hazırlanıyor…';
      try {
        if (typeof window.saveOutputBlob !== 'function') throw new Error('Dosya kaydetme bağlantısı bulunamadı.');
        const name = String(file.name || row.fileName || 'Optik_Fotografi.jpg').replace(/[\\/]/g, '_');
        const saved = await window.saveOutputBlob(file, name, file.type || 'image/jpeg');
        button.textContent = saved ? '✓ Özgün Fotoğraf Kaydedildi' : '💾 Özgün Fotoğrafı Kaydet';
      } catch (error) {
        button.textContent = '💾 Özgün Fotoğrafı Kaydet';
        alert('Fotoğraf kaydedilemedi: ' + (error?.message || error));
      } finally {
        button.disabled = false;
      }
    });
    box.append(button, note);
    panel.prepend(box);
    if (row.error) {
      const resolved = panel.querySelector('.mm-optic-resolved795');
      if (resolved) {
        resolved.textContent = 'Okuma tamamlanamadı; cevap işaretleri henüz değerlendirilemedi.';
        resolved.style.color = '#9b391e';
      }
    }
    return result;
  };
})();
