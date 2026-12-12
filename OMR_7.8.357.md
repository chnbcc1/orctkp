# MualliMate+ v7.8.357 — optik hizalama

- Dört referans karesi ve başlık yönü doğrulanmış formda düşük çember hizalaması için sınırlı yerel yeniden hizalama.
- Öğrenci numarası, kitapçık ve her ders bloğu ayrı kontrol edilir; ilk/son satır ve bağımsız çember doğrulaması korunur.
- Başarısız okuma incelemesinde yanıltıcı başarı mesajı kaldırıldı. Kurtarılan sonuçlar aktarım için öğretmen tarafından seçilmelidir.
- Baskı düzeni ve önceki güvenlik eşikleri değiştirilmedi.

Sentetik hizalama kontrolü: `node tests/omr-grid357.test.cjs` (5 senaryo). Gerçek iPhone fotoğrafı ve tam cevap sınıflandırması henüz doğrulanmadı.
