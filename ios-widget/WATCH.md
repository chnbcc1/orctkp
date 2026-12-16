# MualliMate+ 1.4.0 saat önizlemesi

Series 7 hedef cihazı; asgari watchOS 10. iPhone uygulaması veri otoritesidir. WatchConnectivity, son ders ve nöbet özetini iletir; saat kendi App Group alanında saklar. Öğrenci bilgileri ve PIN aktarılmaz. Tarih/saat hesapları mevcut SchoolClock motorunu paylaşır. Saat kadranı ve Smart Stack için WidgetKit uzantısı bulunur. İlk önizlemede hatırlatma bildirimi yoktur.

İmzalı dağıtım öncesi doğrulanacak kimlikler:
- tr.muallimate.pilot.watchkitapp
- tr.muallimate.pilot.watchkitapp.widget
- App Group: group.tr.muallimate.pilot (mevcut)

Bu dal yalnızca imzasız geliştirme derlemesi çalıştırır. Xcode 26 gömme yolu ve Apple imzalama doğrulaması, TestFlight öncesinde ayrıca tamamlanmalıdır. Mevcut 1.3.2 sürümünün dağıtım dalını değiştirmez.

## 1.4.0 (build 9) — T görünümü
- Saat/tarih üstte, iki ders kartı altta, okul/pansiyon nöbeti ayrı şeritler. Program düğmesi önceki ayrıntılı listeyi açar.
- iPhone Sistem Sağlığı > iOS Widget / Apple Watch Ayarları > Apple Watch Görünüm Ayarları: özel başlık, sekiz tema, renk seçici ve HEX, bağımsız otomatik veya manuel yazı rengi, saat boyutu, isimli temalar. Kaydet ve saate gönder ile ayrı doğrulanmış ayar verisi aktarılır.
- Ders öncesi ilk iki ders, ders sırasında mevcut/sıradaki, arada kalan süre, ders bitince sonraki dersli günün ilk iki dersi. Ders arası nötr isimlendirilir (mevcut veri tam zil çizelgesini taşımıyor).
- Kullanıcının eklediği ders olmayan tarih aralıkları saat programını etkiler; resmî tatil takvimi otomatik alınmaz. Nöbetler derslerden bağımsızdır; tatilde ders kartları gizlense de nöbet uyarıları korunur.
- Native WebView dikey ana ekranında doğal kart boyları ve kaydırma, ayrı safe-area zemini. Web ana dalı, optik, ek ders ve iPhone widget aileleri korunur.
- TestFlight ve fiziksel cihaz doğrulaması yapılmadan dağıtılmamalı.

## İmzalı TestFlight hazırlığı
Apple-release ortamı mevcut ios/widgetkit-pilot dalıyla sınırlı kalır. Mevcut MUALLIMATE_APPLE_SIGNING gizli değeri değiştirilmez; iki Watch provisioning profili ayrı MUALLIMATE_WATCH_PROFILES ortam secret'ına JSON olarak eklenir (watchProfile ve watchWidgetProfile: base64). İmzalı derleme dört uygulama/uzantıyı arşivler, profilleri ve gömülü imzaları doğrular; ardından yalnızca TestFlight işleme için App Store Connect'e yükler. Gerçek cihaz testi ayrı aşamadır.
