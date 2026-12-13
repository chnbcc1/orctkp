# MualliMate+ iOS 1.3.1 — birleşik uygulama

- Aynı uygulama kaydı ve widget uzantısı. Başlangıç ekranı artık canlı MualliMate+ web arayüzünü Safari'ye çıkmadan kalıcı WKWebView veri deposunda açar.
- Web programı ve tüm mevcut modüller aynı koddan gelir. İzin verilen alan yalnızca chnbcc1.github.io/orctkp. Diğer bağlantılar (kullanıcı isteğiyle) dış tarayıcıya açılır.
- İlk çalıştırmada internet gerekir; mevcut servis çalışanı çevrimdışı kullanım için App-Bound Domains ile desteklenmiştir. Gerçek cihazda ilk açılıştan sonra uçak modu ve önbellek testi gerekir.
- Safari/PWA ve WKWebView veri depoları ayrıdır. Eski PWA'dan Cihaz Aktarımı Tam Yedeği alın; iOS ana ekranındaki tam yedek içe aktarmayı kullanın. Eski verileri silmeyin. Manuel widget aktarımı yalnızca güvenli bir yedek yöntemidir.
- Widget köprüsü sadece ders/nöbet alanlarını, kayıt işlemleri tamamlanınca yerel App Group'a aktarır. Öğrenci kayıtları köprüye gönderilmez. Eski pilot programı boş ilk açılışla silinmez.
- Dosya indirme, paylaşım, yazdırma ve JavaScript onay pencereleri için iOS bağlantıları. Kamera, optik, dosya, yazdırma ve tüm modüller iPhone üzerinde ayrıca doğrulanmalıdır.
- TestFlight derlemesi .github/workflows/ios-widget-release.yml ile yapılır; iOS ve widget kimlikleri önceki sürümle aynıdır.

- Ana ekranda sabit widget durum şeridi yoktur. Widget durumu ve isteğe bağlı aktarım, Sistem Sağlığı içindeki iOS Widget Durumu / Aktarım düğmesindedir.

- 1.3.2: Tüm widget temalarının zaman çizelgesi program aktarımında ve uygulamaya dönüşte yenilenir. Geçici veri erişiminde 15 dakika sonra yeniden deneme istenir. Program dosyası ilk kilit açılışından sonra WidgetKit tarafından okunabilir; öğrenci verileri ortak alana aktarılmaz.
