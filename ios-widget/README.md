# MualliMate iOS widget pilotu

`ios/widgetkit-pilot` dalında yer alan ayrı SwiftUI uygulaması ve WidgetKit uzantısı. Canlı web sürümündeki kod, servis çalışanı ve veri deposu bu değişiklik kapsamında güncellenmez.

- iOS 17 ve üstü, arm64. Küçük, orta ve büyük ana ekran boyutları ile satır, daire ve dikdörtgen kilit ekranı seçenekleri.
- Sıradaki ders, sınıf, saat aralığı, günlük ders programı ve okul/pansiyon nöbeti. Büyük boyutta en çok sekiz günlük ders aynı anda gösterilir. Widget’a dokunulduğunda pilot uygulama açılır.
- Safari/Ana Ekran web uygulaması kaynak kayıtları IndexedDB’de tutar. iOS pilotu webin **Cihaz Aktarımı Tam Yedeği** ile ürettiği JSON’u Dosyalar’dan okur. Widget için sadece ders, sınıf, saat, nöbet yeri ve tarih alanlarını ayırır. Öğrenci verisini veya tam yedeği kopyalayıp saklamaz.
- Yedek güncellendiğinde yeni dosya pilotta tekrar seçilir. Eski yedek, daha yeni programın üzerine yazılmaz. Pilot takvimi düzenlemez ve Safari verisini değiştirmez. Bu aşamada aktarım tek yönlüdür. Otomatik çift yönlü eşitleme, çatışma çözümü ve erişim denetimi bulunan ayrı bir çalışma gerektirir.
- İmza süresi dolarsa canlı web uygulamasını aynı Safari profili veya mevcut Ana Ekran kısayolundan kullanmaya devam edin. Web kayıtları IPA’nın imza durumundan bağımsızdır. Web verisini silmek veya kısayolu kaldırmak ayrı bir işlemdir.

## GitHub Actions çıktıları

`MualliMate iOS widget pilot` iş akışının `MualliMate-Pilot-IPA` arşivi iki dosya içerir.

| IPA | Deneme |
|---|---|
| `MualliMate-Pilot-personal-unsigned.ipa` | Uzantının ücretsiz Apple hesabıyla imzalanıp kurulması ve widget galerisinde görünmesi. Pakette App Groups isteği yoktur. |
| `MualliMate-Pilot-app-groups-resign.ipa` | App Groups isteği ana uygulamaya ve uzantıya ad-hoc imzayla eklenmiştir. Cihaza kurulabilmesi için iki hedef de yetki veren profillerle yeniden imzalanmalıdır. |

Mac üzerinde aynı paketleri üretmek için Xcode ve XcodeGen kuruluyken `bash ios-widget/build-ipa.sh` çalıştırılabilir. Komut yedek ayrıştırma ve zaman çizelgesi testlerini de çalıştırır.

## iPhone 12 testi

1. Önce ücretsiz kurulum paketini Sideloadly ile imzala. Uzantıları kaldırma seçeneği kapalı olmalı. İki paketi ayrı ayrı denerken aynı kimlikle birinin diğerinin üzerine yazılabileceğini hesaba kat.
2. Ana ekran ve kilit ekranı widget galerilerinde **Ders ve nöbet** seçeneğini ara. Web uygulamasının kısayolunu koru.
3. App Groups paketini imzala. Ana uygulama ile uzantı aynı yetkili App Group kimliğini kullanmalı. Kod önce imzalayıcının sağladığı projeye ait yeniden eşlenen kimlikleri, sonra projede tanımlı kimliği dener. İmzalama aracı grup yetkisini veremiyorsa pilot **Paylaşılan kapsayıcı kapalı** yazar.
4. Kişisel bilgi içermeyen bir ders/nöbet yedeği aktar. Widget’ta uygulamadan aldığın ders ve nöbet verisi görünüyorsa iki süreç arasında erişim doğrulanmıştır. Bu testte mevcut web kayıtlarını değiştirmek gerekmez.
5. Aynı Apple hesabı ve uygulama kimliğiyle yeniden imzalama, ayrıca süresi dolmuş IPA yanında mevcut web uygulamasının açılması cihazda ayrı ayrı kontrol edilmelidir.

GitHub’daki arm64 paket doğrulaması fiziksel cihazda kurulum, imza ve paylaşılan kapsayıcı erişimini doğrulamaz.

## 1.2.0 – Dinamik ders/nöbet

- Şu anki ve sıradaki ders aynı anda; ders bitince sonraki programlı günün ilk dersi, büyük widgetta kalan veya sonraki günün dersleri.
- Okul/kat ve pansiyon nöbetleri ayrı; bugün, yarın ve gece yarısını aşan pansiyon nöbeti ayrı zaman alanlarıyla hesaplanır.
- Üç tema aynı küçük/orta/büyük ve kilit ekranı ailelerini paylaşır. Kilit ekranında alan sınırlıdır ve sistem renk uygulayabilir.
- WidgetKit için üç takvim günü boyunca ders, nöbet başlangıç/bitiş ve gece yarısı timeline girişleri; sistem güncellemeyi geciktirebilir.
- Web/PWA mevcut ayrı yerel veri alanını korur. JSON program aktarımı ve App Groups uygulama-widget paylaşımı aynen devam eder. Webden otomatik canlı aktarım henüz yoktur.
- Sürüm 1.2.0, build 5. Apple Developer ücretli hesap için mevcut explicit ID'ler: `tr.muallimate.pilot`, `tr.muallimate.pilot.widget`; App Group: `group.tr.muallimate.pilot`. Xcode targets entitlements ile yapılandırıldı. İmzalı TestFlight sürümü için hesapta bu kimliklerin kullanılabilirliği, sertifika/provisioning ve App Store Connect uygulama kaydı doğrulanmalıdır. GitHub build çıktısı henüz Apple dağıtım imzalı değildir.
