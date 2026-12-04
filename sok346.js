/* ŞÖK taslakları. Gerçek gözlem ve kararlar kullanıcı tarafından doğrulanır. */
const sokTemplates = {
 opening: [
  ['Katılımcı listesi kontrol edilerek gündem sırası kurulun bilgisine sunuldu.', 'Katılımcılara gündeme eklemek istedikleri bir konu olup olmadığı soruldu.'],
  ['Yoklama ve gündem sırası tutanağa kaydedildi.', 'Gündeme eklenen başlıkların görüşme sırasına işlenmesi benimsendi.']
 ],
 prior_decisions: [
  ['Önceki tutanak incelenerek tamamlanan işler ile takibi süren çalışmaların ayrı ayrı ele alınması görüşüldü.', 'Önceki kararlardan beklenen sonucu vermeyen uygulamaların gerekçeleriyle yeniden ele alınması önerildi.'],
  ['Sınıf rehber öğretmeninin açık kalan işleri ve sorumlularını bir sonraki toplantıya kadar takip etmesi kararlaştırıldı.', 'Sürdürülen uygulamalarda gözlenen sonuçların kısa öğretmen notlarıyla bir sonraki kurula sunulması benimsendi.']
 ],
 parent_contact: [
  ['Veli görüşmelerinde her öğrenci için görüşme nedeni, üzerinde uzlaşılan destek adımı ve takip tarihinin kaydedilmesi önerildi.', 'Okula gelemeyen veliler için telefonla görüşme veya uygun randevu seçenekleri değerlendirildi.', 'Görüşmelere öğrencinin güçlü yönlerinden başlanması ve evde uygulanabilecek tek bir gerçekçi hedef belirlenmesi önerildi.', 'Veli ziyareti gerektiren durumlarda önceden randevu alınması ve görüşmenin amacının aileyle paylaşılması görüşüldü.'],
  ['Sınıf rehber öğretmeninin ihtiyaç duyulan velilerle randevu planlaması ve görüşme sonucunu takip listesine işlemesi kararlaştırıldı.', 'Ulaşılamayan veliler için yeniden iletişim zamanı belirlenmesi ve okulda görüşme seçeneği sunulması benimsendi.', 'Veliyle belirlenen destek adımının izleyen görüşmede değerlendirilmesi kararlaştırıldı.']
 ],
 dress: [
  ['Okulun kılık ve kıyafet uygulamasının öğrencilere somut örneklerle açıklanması, aileye yönelik bilgilendirmenin ortak bir dille yapılması görüşüldü.', 'Tekrarlanan durumların bireysel görüşmeyle ele alınması ve öğrencinin karşılaştığı güçlüğün belirlenmesi önerildi.'],
  ['Uygulamanın öğrencilere açıklanması ve tekrarlanan durumların sınıf rehber öğretmeni tarafından okul yönetimiyle değerlendirilmesi kararlaştırıldı.', 'Aileye açıklama gerektiren durumlarda sınıf rehber öğretmeninin bireysel görüşme planlaması benimsendi.']
 ],
 class_change: [
  ['Şube değişikliği taleplerinde öğrencinin uyumu, sınıf dengesi ve görüşme kayıtlarının birlikte değerlendirilmesi görüşüldü.', 'Şube değişikliği değerlendirilmeden önce mevcut sınıfta uygulanabilecek desteklerin gözden geçirilmesi önerildi.'],
  ['Başvuru olması hâlinde okul yönetimi ve rehberlik servisinin öğrenciyle görüşerek gerekçeyi değerlendirmesi kararlaştırıldı.', 'Mevcut şubede denenebilecek destek adımlarının görüşme kaydına alınması benimsendi.']
 ],
 maarif: [
  ['Beceri ve değerlerin ders planlarında öğrenci ürünü üzerinden nasıl izlenebileceği görüşüldü.', 'Öğrencilerin bir konu hakkında kanıt kullanarak görüş oluşturmasına fırsat veren sınıf etkinlikleri önerildi.', 'Ders sonunda kısa öz değerlendirmelerle öğrencinin hangi beceride desteğe ihtiyaç duyduğunun belirlenmesi görüşüldü.'],
  ['Ders öğretmenlerinin programdaki becerilerle ilişkili bir öğrenci ürünü belirleyip değerlendirme ölçütlerini önceden paylaşması benimsendi.', 'Ders içi öz değerlendirme örneklerinin sonraki şube toplantısında paylaşılması kararlaştırıldı.']
 ],
 academic: [
  ['Sınav ve ödev bulgularının öğrenci ve kazanım bazında karşılaştırılması, ortak güçlükler için kısa destek çalışmaları planlanması görüşüldü.', 'Sınav kâğıtlarından seçilecek hata örnekleri üzerinden yanlışın işlem, kavram ya da soru okuma kaynaklı olup olmadığının incelenmesi önerildi.', 'Eksik ödevler ile düşük sınav sonuçlarının ayrı ayrı incelenmesi ve öğrenciye uygun çalışma hedefi belirlenmesi görüşüldü.', 'Kısa bir ön değerlendirmeyle destek grupları oluşturulması ve uygulama sonunda benzer güçlükte sorularla gelişimin izlenmesi önerildi.'],
  ['Ders öğretmenlerinin sık görülen öğrenme eksikleri için konu tekrarı ve hedefli ödev hazırlaması, gelişimi sonraki ölçmede kontrol etmesi kararlaştırıldı.', 'Desteğe ihtiyaç duyan öğrencilerin çalışma hedeflerinin belirlenmesi ve sınıf rehber öğretmeninin ders öğretmenlerinden kısa geri bildirim alması benimsendi.', 'Yanlış türleri belirlendikten sonra öğrencilere düzeltme çalışması verilmesi ve benzer bir soruyla öğrenmenin yeniden kontrol edilmesi kararlaştırıldı.']
 ],
 curriculum: [
  ['Öğretim programındaki öğrenme çıktıları ile yıllık planın ilerleyişi karşılaştırılarak tekrar süresi gerektiren konuların belirlenmesi görüşüldü.', 'Derslerin ortak becerilerde birbirini destekleyebileceği noktalar ve dersler arası etkinlikler ele alındı.'],
  ['Derslerin yıllık planlara uygun yürütülmesi ve geride kalan öğrenme çıktıları için ders öğretmenlerinin planlarında tekrar süresi ayırması kararlaştırıldı.', 'Ortak becerilere yönelik dersler arası etkinliklerin takviminin ilgili öğretmenlerce belirlenmesi benimsendi.']
 ],
 promotion: [
  ['Başarı riski bulunan öğrencilerin mevcut sonuçlarının ders bazında incelenmesi ve destek ihtiyacının bir sonraki sınavdan önce belirlenmesi görüşüldü.', 'Öğrencinin sınıf geçme durumuna ilişkin bilgilendirmenin güncel okul kayıtlarına dayanması ve ders bazında iyileştirme hedefi içermesi önerildi.'],
  ['Ders öğretmenlerinin başarısı risk taşıyan öğrencileri güncel okul kayıtlarıyla belirlemesi ve gelişimi bir sonraki ölçme sonrasında sınıf rehber öğretmeniyle paylaşması kararlaştırıldı.', 'Desteğe ihtiyaç duyan öğrenciler için eksik konuların ve çalışma hedeflerinin öğrenciyle bireysel görüşmede paylaşılması benimsendi.']
 ],
 special_education: [
  ['Öğrencilerin bireysel hedeflerine göre yönerge, materyal ve katılım seçeneklerinde yapılabilecek uyarlamalar ele alındı.', 'Sınıf içinde kullanılan uyarlamaların işe yarayıp yaramadığının öğrenci ürünü ve gözlem üzerinden izlenmesi görüşüldü.'],
  ['İhtiyaç hâlinde ders öğretmenlerinin güncel bireysel hedeflerle uyumlu uyarlamaları rehberlik birimiyle birlikte planlaması ve etkisini izlemesi kararlaştırıldı.', 'Uygulanan ders içi uyarlamalara ilişkin kısa gözlem notlarının ilgili öğretmenlerce paylaşılması benimsendi.']
 ],
 resources: [
  ['Laboratuvar ve atölye kullanımında ders öncesi malzeme kontrolü, öğrenci görevleri ve kullanım sonrası teslim düzeni görüşüldü.', 'Ortak eğitim alanlarına erişim için rezervasyon ve alternatif materyal planı oluşturulması önerildi.', 'Aynı materyale ihtiyaç duyan derslerde kullanım takviminin çakışmaması için ortak plan yapılması görüşüldü.'],
  ['İlgili ders öğretmeninin uygulama öncesinde donanımı ve çalışma alanını kontrol etmesi, arızalı araçları yönetime bildirmesi kararlaştırıldı.', 'Ortak alan kullanım saatlerinin sorumlu öğretmenle planlanması ve materyallerin ders sonunda kontrol edilmesi benimsendi.']
 ],
 common_exams: [
  ['Ortak yazılılarda kapsamın, uygulama saatinin ve puanlama ölçütlerinin sınavdan önce zümrelerce netleştirilmesi görüşüldü.', 'Ortak sınavlarda oturma planı, öğrenci listeleri ve gözetmen koordinasyonunun uygulamadan önce kontrol edilmesi önerildi.', 'Ortak sınav sonrası sık hata yapılan soruların zümrede belirlenip kısa telafi çalışmasına dönüştürülmesi görüşüldü.'],
  ['Görevli öğretmenlerin sınav öncesi öğrenci listeleri ve oturma planını kontrol etmesi, uygulama bilgilerinin okul yönetimiyle paylaşılması kararlaştırıldı.', 'İlgili zümrelerin ortak puanlama ölçütlerini belirlemesi ve sonuçlardan hareketle eksik öğrenmeler için destek planlaması benimsendi.']
 ],
 activities: [
  ['Kulüp, sanat, spor ve yarışma duyurularının sınıfa zamanında iletilmesi ve farklı ilgi alanlarına uygun görevler sunulması görüşüldü.', 'Etkinliklerde hazırlık, katılım ve sonuç paylaşımı için öğrencilere farklı sorumluluklar verilmesi önerildi.', 'Katılımı düşük öğrencilerin ilgi alanlarını belirlemek için kısa bir sınıf yoklaması yapılması ve uygun kulüplere yönlendirilmesi görüşüldü.'],
  ['Sorumlu öğretmenlerin etkinlik takvimini, görev dağılımını ve öğrenci katılımını kaydetmesi kararlaştırıldı.', 'Sınıf rehber öğretmeninin kulüp ve yarışma seçeneklerini öğrencilere duyurması, başvuru isteyenleri sorumlularla buluşturması benimsendi.']
 ],
 values: [
  ['Saygı ve sorumluluk gibi değerleri sınıf içi görev, akran desteği ve ortak alan kullanımı üzerinden görünür kılacak örnekler görüşüldü.', 'Öğrencilerin günlük yaşam ikilemlerini farklı bakış açılarından tartışabileceği kısa etkinlikler önerildi.'],
  ['Öğrencilerin iş birliği gerektiren sınıf görevlerinde dönüşümlü sorumluluk alması ve uygulamanın rehberlik saatinde değerlendirilmesi benimsendi.', 'Derslerde gündelik yaşamdan örnek olaylar kullanılması ve öğrencilerin gerekçeli değerlendirmelerinin paylaşılması kararlaştırıldı.']
 ],
 safety: [
  ['Ders ve uygulamalar öncesinde çalışma alanı, araç gereç ve çıkış yollarının kontrol edilmesi görüşüldü.', 'Saptanan fiziksel risklerin yeri ve niteliğiyle bildirilmesi, giderilene kadar ilgili alanın kullanımının yeniden değerlendirilmesi önerildi.'],
  ['Ders öğretmenlerinin uygulama öncesi güvenlik kurallarını açıklaması ve tespit ettiği araç veya ortam risklerini okul yönetimine bildirmesi kararlaştırıldı.', 'Arıza ve risk bildirimlerinde yer, tarih ve riskin kısa açıklamasının kaydedilmesi benimsendi.']
 ],
 school_safety: [
  ['Giriş çıkışlar ile teneffüslerde yoğun kullanılan alanlarda güvenliği etkileyen durumların kime ve nasıl bildirileceği görüşüldü.', 'Öğrencilerin güvenlik endişesini nöbetçi öğretmene veya okul yönetimine iletebileceği yolların sınıfta açıklanması önerildi.'],
  ['Ortak alanlarda karşılaşılan güvenlik olaylarının nöbetçi öğretmen ve okul yönetimine gecikmeden bildirilmesi kararlaştırıldı.', 'Yoğun kullanılan geçiş noktalarındaki sorunların nöbet kayıtlarına işlenmesi ve okul yönetiminin bu kayıtları incelemesi benimsendi.']
 ],
 attendance: [
  ['Devamsızlığın nedenlerinin resmî devam kayıtları ve öğrenci görüşmeleri üzerinden belirlenmesi görüşüldü.', 'Derse düzenli katılımı engelleyen ulaşım ve uyum güçlükleri için okul ve veli arasında izlenecek iletişim yolu ele alındı.'],
  ['Sınıf rehber öğretmeninin devam kayıtlarını düzenli gözden geçirmesi ve tekrar eden devamsızlıklarda veliyle görüşerek takip adımını kaydetmesi kararlaştırıldı.', 'Derse dönüş yapan öğrenciler için kaçırılan konuların ilgili ders öğretmenlerince belirlenmesi benimsendi.']
 ],
 guidance: [
  ['Rehberlik servisine yönlendirmede gözlenen durumun kısa ve somut biçimde aktarılması, görüşme sonrasında sınıf içi destek adımının belirlenmesi görüşüldü.', 'Akran ilişkisi, sınav kaygısı veya okula uyum konusunda hangi durumlarda rehberlik desteğine başvurulacağı değerlendirildi.', 'Rehberlik talep eden öğrencilerin başvuru yolunu bilmeleri ve görüşmelerin mahremiyet içinde yürütülmesi önerildi.'],
  ['Desteğe ihtiyaç duyulduğunda sınıf rehber öğretmeninin gözlem notuyla rehberlik servisine başvurması ve kararlaştırılan sınıf içi desteği izlemesi benimsendi.', 'Yönlendirme ve geri bildirimlerin öğrenci mahremiyeti korunarak yalnız ilgili kişilerle paylaşılması kararlaştırıldı.']
 ],
 projects: [
  ['Proje ekiplerinin bir araştırma sorusu, çalışma takvimi ve tamamlanabilir ara ürün belirlemesi görüşüldü.', 'Öğrencilere proje alanını seçmeden önce okulun imkânlarını ve olası danışman desteğini tanıma fırsatı sunulması önerildi.'],
  ['Proje danışmanlarının araştırma sorusu ve ara teslim tarihini öğrenciyle belirlemesi kararlaştırıldı.', 'Öğrencilerin ilgi alanlarına uygun proje seçeneklerine yönlendirilmesi ve ilk ürünlerin danışman görüşmesinde değerlendirilmesi benimsendi.']
 ],
 wellbeing: [
  ['Düzenli uyku, beslenme ve hareket alışkanlıklarının derse hazırlığa etkisinin rehberlik etkinliğinde ele alınması görüşüldü.', 'Sınıfta akran desteğini artıracak eşli çalışmalar ve güvenli yardım isteme yolları önerildi.'],
  ['Sınıf rehberlik çalışmasında sağlıklı yaşam rutini ve akran desteğine yer verilmesi benimsendi.', 'Sınıf ilişkilerinde destek gerektiren durumların kişisel ayrıntılar korunarak rehberlik servisiyle değerlendirilmesi kararlaştırıldı.']
 ],
 bep_adaptation: [
  ['Bireysel hedefler doğrultusunda soru yönergeleri, materyal ve yanıt biçiminde yapılabilecek uyarlamalar ele alındı.', 'Uyarlamaların işe yarayıp yaramadığının ders içi katılım ve öğrenci ürünü üzerinden değerlendirilmesi önerildi.'],
  ['Ders öğretmenlerinin uygun uyarlamaları BEP hedeflerine göre planlaması ve sonuçları ilgili ekiple değerlendirmesi kararlaştırıldı.', 'Uygulanan uyarlamaların ve öğrenciye sağladığı katkının kısa bir izleme notuyla kaydedilmesi benimsendi.']
 ],
 remedial: [
  ['Eksik öğrenmelerin kısa ön değerlendirmeyle belirlenmesi ve benzer ihtiyacı olan öğrenciler için küçük grup çalışmaları düzenlenmesi önerildi.', 'Tekrar çalışmalarında öğrencinin önceki yanlışını açıklamasına ve yeni bir örnekle çözümünü göstermesine fırsat verilmesi görüşüldü.'],
  ['Ders öğretmenlerinin ortak öğrenme eksikleri için hedefli tekrar hazırlaması ve ardından kısa bir kontrol uygulaması yapması kararlaştırıldı.', 'Öğrencinin düzelttiği çalışma örneklerinin gelişim takibinde kullanılması benimsendi.']
 ],
 study_skills: [
  ['Öğrencinin haftalık çalışma planında kısa tekrar, soru çözümü ve yanlışları yeniden ele alma için ayrı zaman ayırması önerildi.', 'Öğrencinin çalıştığı konuyu deftere bakmadan açıklamasının kendi öğrenmesini kontrol etmesine yardımcı olacağı değerlendirildi.'],
  ['Sınıf rehberlik saatinde örnek bir çalışma planı hazırlanması ve uygulanabilirliğinin sonraki hafta öğrenciyle değerlendirilmesi benimsendi.', 'Ders öğretmenlerinin öğrencilerle kısa bir öz değerlendirme yöntemi paylaşması kararlaştırıldı.']
 ],
 language_use: [
  ['Derslerde öğrencilerin kendi cümleleriyle açıklama yapması ve kullandığı terimleri bağlama uygun örneklerle desteklemesi görüşüldü.', 'Öğrenci sunumlarında anlaşılır ifade, kavram doğruluğu ve gerekçelendirme için ortak ölçütler belirlenmesi önerildi.'],
  ['Ders öğretmenlerinin kısa sözlü veya yazılı açıklama görevleri vermesi ve anlaşılır anlatıma ilişkin geri bildirim sunması benimsendi.', 'Sunumlarda kullanılacak ortak anlatım ölçütlerinin öğrencilere önceden açıklanması kararlaştırıldı.']
 ],
 library_reading: [
  ['Öğrencilerin ilgilerine uygun kitapları kısa tanıtımlarla seçebileceği bir kütüphane saati önerildi.', 'Okuma sonrasında öğrencilerin bir bölümden kendi sorularını üretmesi ve cevapları metinden örneklerle açıklaması görüşüldü.'],
  ['Kütüphane kullanım saatlerinin sınıfa duyurulması ve öğrenci kitap önerilerinin sınıf panosunda paylaşılması benimsendi.', 'Okuma etkinliğinde seçilen metne ilişkin kısa tartışmaların ders içinde yürütülmesi kararlaştırıldı.']
 ],
 digital_safety: [
  ['Öğrencilerin kişisel bilgi isteyen mesajları tanıması ve şüpheli bir içeriği güvendiği bir yetişkine nasıl bildireceğinin örneklerle ele alınması önerildi.', 'Çevrim içi paylaşım öncesinde izin ve mahremiyet konularını tartışmaya açan örnek durumlar değerlendirildi.'],
  ['Rehberlik saatinde güvenli paylaşım ve bildirim adımlarının örnek durumlarla çalışılması benimsendi.', 'Derslerde öğrenci bilgisi içeren dosyaların paylaşımında kullanılacak izin ve erişim adımlarının öğretmenlerce kontrol edilmesi kararlaştırıldı.']
 ],
 emergency: [
  ['Tahliye güzergâhlarının görünürlüğü, toplanma alanında yoklama ve öğrencilerin tatbikat sırasında izlenecek sıra hakkında bilgilendirilmesi görüşüldü.', 'Farklı dersliklerde bulunan öğrencilerin aynı toplanma alanına güvenli biçimde nasıl yönlendirileceği değerlendirildi.'],
  ['Sınıflarda tahliye yolları ve toplanma noktasının açıklanması, tatbikat sırasında gözlenen aksaklıkların okul yönetimine bildirilmesi kararlaştırıldı.', 'Toplanma alanında yoklamadan sorumlu görevlilerin uygulama öncesi netleştirilmesi benimsendi.']
 ],
 bullying: [
  ['Öğrencilerin yaşadığı veya tanık olduğu zorbalığı kime iletebileceğinin açıklanması ve ilk görüşmelerin ayrı yapılması önerildi.', 'Akran çatışması ile tekrarlanan zorbalık vakalarının farklı takip gerektirdiği üzerinde duruldu.'],
  ['Zorbalık bildirimi geldiğinde somut gözlemlerin kayda alınması ve okul yönetimiyle rehberlik servisinin birlikte değerlendirme yapması benimsendi.', 'Sınıf rehberlik saatinde güvenli yardım isteme yollarının öğrencilerle çalışılması kararlaştırıldı.']
 ],
 regulation: [
  ['Gündeme alınan hükmün sınıf uygulamalarını hangi aşamalarda etkilediği ve açıklama gerektiren noktaların belirlenmesi görüşüldü.', 'Uygulamada tereddüt yaşanan örneklerin okul yönetimiyle birlikte ele alınması önerildi.'],
  ['Açıklama gerektiren hususların okul yönetimine iletilmesi ve ortak uygulamanın ilgili öğretmenlere duyurulması kararlaştırıldı.', 'Gündemdeki hükme ilişkin uygulama örneklerinin bir sonraki kurulda değerlendirilmesi benimsendi.']
 ],
 closing: [
  ['Katılımcıların son görüşleri alınarak toplantı tamamlandı.', 'Kararların kısa bir özeti katılımcılarla paylaşıldı ve kapanış yapıldı.'],
  ['Toplantı kapatıldı.', 'İzlenecek çalışmaların ilgili öğretmenlere duyurulması benimsendi.']
 ]
};

const sokBranchTemplates = [
 [/matematik|geometri/, ['matematik','Matematik Öğretmeni'], {
  academic:['Sınav kâğıtlarındaki işlem hataları ile kavram yanılgılarını ayrı inceleyip her grup için kısa alıştırmalar hazırlamayı önerdi.', 'Problem çözümünde sonucun yanında öğrencinin çözüm adımlarını açıklamasının da değerlendirmeye katılmasını istedi.'],
  maarif:['Öğrencilerin aynı problemi tablo, grafik ve cebirsel gösterimle çözerek hangi yöntemi neden seçtiklerini açıklamalarını önerdi.'],
  common_exams:['Çok adımlı sorularda puanın çözüm basamaklarına nasıl dağıtılacağını sınavdan önce zümrede belirlemeyi önerdi.']
 }],
 [/türk dili|edebiyat|türkçe/, ['edebiyat','Türk Dili ve Edebiyatı Öğretmeni'], {
  academic:['Öğrencilerin okuduğunu anlama durumunu kısa metinlerde ana düşünceyi ve metinden kanıtı birlikte yazdırarak izlemeyi önerdi.'],
  language_use:['Öğrencilerin yazılı anlatımda kullandıkları kanıtları kaynak metinle ilişkilendirmesi için kısa örnekler üzerinde çalışmayı önerdi.'],
  library_reading:['Öğrencilerin kitap seçiminde birbirlerine kısa tanıtımlar yapmasını ve okuma deneyimlerini sınıfta paylaşmasını önerdi.'],
  curriculum:['Okuma, konuşma ve yazma çalışmalarını aynı metin çevresinde planlayarak öğrenci ürünlerini karşılaştırmayı önerdi.'],
  activities:['Öğrencilerin metin hazırlama, seslendirme ve sunum görevleri alabileceği bir okuma etkinliği önerdi.']
 }],
 [/fizik/, ['fizik','Fizik Öğretmeni'], {
  academic:['Grafik okuma ve birim dönüştürme hatalarını ayrı alıştırmalarla ele almayı önerdi.'],
  resources:['Deney düzeneğini ders başlamadan denemeyi ve ölçüm araçlarının kontrol listesini öğrenci gruplarıyla paylaşmayı önerdi.'],
  maarif:['Öğrencilerin hareket grafiğini ölçüm verisinden oluşturmalarını ve ortaya çıkan farkların nedenlerini tartışmalarını önerdi.']
 }],
 [/kimya/, ['kimya','Kimya Öğretmeni'], {
  academic:['Tanecik modeli ile sembolik gösterim arasındaki bağlantıyı kısa açıklama ve çizim görevleriyle değerlendirmeyi önerdi.'],
  resources:['Kimyasal malzemelerin etiketlerinin ve koruyucu gereçlerin deneyden önce kontrol edilmesini önerdi.'],
  safety:['Deney başında çalışmaya uygun koruyucu gereçlerin ve atık toplama düzeninin öğrencilere gösterilmesini önerdi.']
 }],
 [/biyoloji/, ['biyoloji','Biyoloji Öğretmeni'], {
  academic:['Kavramlar arasındaki ilişkileri öğrencilerin hazırlayacağı kavram haritalarıyla incelemeyi önerdi.'],
  resources:['Mikroskop kullanımını görev kartlarıyla sıraya koymayı ve preparatların ders sonunda kontrol edilmesini önerdi.'],
  wellbeing:['Uyku, hareket ve beslenme alışkanlıklarının derse hazırlığa etkisini biyoloji dersinde günlük yaşam örnekleriyle tartışmayı önerdi.']
 }],
 [/coğrafya/, ['coğrafya','Coğrafya Öğretmeni'], {
  academic:['Harita lejandı, ölçek ve tablo yorumlama için ayrı kısa görevler hazırlamayı önerdi.'],
  curriculum:['Öğrencilerin yakın çevreye ilişkin bir haritadan veri çıkararak gözlemlerini gerekçelendirmelerini önerdi.'],
  projects:['Öğrencilerin yakın çevredeki bir çevre sorununu harita ve gözlem günlüğüyle incelemesini önerdi.']
 }],
 [/tarih/, ['tarih','Tarih Öğretmeni'], {
  academic:['Kronoloji kurma ve neden-sonuç açıklama becerilerini kısa kaynak sorularıyla ayrı ayrı izlemeyi önerdi.'],
  maarif:['Aynı olaya ilişkin iki kaynağın bakış açısını karşılaştırarak öğrencilerin kanıta dayalı çıkarım yapmasını önerdi.'],
  activities:['Yerel tarih çalışmasında öğrencilerin belge, fotoğraf ve sözlü anlatımları karşılaştırmalı bir sunumda kullanmasını önerdi.']
 }],
 [/arapça/, ['arapça','Arapça Öğretmeni'], {
  academic:['Günlük ifadeleri kısa eşli diyaloglarla tekrar ettirip kelime bilgisini konuşma içinde takip etmeyi önerdi.'],
  curriculum:['Dinleme, okuma ve kısa konuşma görevlerini aynı söz varlığı etrafında planlamayı önerdi.']
 }],
 [/ingilizce|yabancı dil|almanca|fransızca/, ['yabancı dil','Yabancı Dil Öğretmeni'], {
  academic:['Sözcük bilgisini kısa dinleme görevleri ve eşli konuşmalarla ölçerek güçlük yaşanan beceriye göre destek vermeyi önerdi.'],
  special_education:['Sözlü ve yazılı yönergeleri görsel örneklerle desteklemeyi, gerektiğinde görevi daha küçük adımlara ayırmayı önerdi.'],
  curriculum:['Öğrencilerin günlük bir duruma uygun diyalog hazırlayıp dinleme ve konuşma ölçütleriyle değerlendirmesini önerdi.']
 }],
 [/beden|spor/, ['beden','Beden Eğitimi Öğretmeni'], {
  activities:['Takım seçmelerine ek olarak hakemlik, skor takibi ve etkinlik düzeni için öğrencilere görev verilmesini önerdi.'],
  school_safety:['Spor alanı girişlerinde ve teneffüslerde kalabalık geçişlere ilişkin gözlemlerin nöbet ekibiyle paylaşılmasını önerdi.'],
  safety:['Spor etkinliğinden önce alan ve ekipman kontrolü ile yaşa uygun ısınma yapılmasını önerdi.'],
  wellbeing:['Düzenli hareket alışkanlığını desteklemek için her öğrencinin katılabileceği kısa etkinlikler planlamayı önerdi.']
 }],
 [/kur an|kuran|din kültürü|meslek ders|temel din|imam hatip/, ['din','Din ve Meslek Dersleri Öğretmeni'], {
  values:['Saygı ve sorumluluk temasını günlük yaşamdan örnek olaylarla ele alıp öğrencilerin kendi çözüm önerilerini tartışmalarını önerdi.'],
  academic:['Dersin okuma ve kavram boyutlarında kısa, bireysel geri bildirim verilmesini önerdi.'],
  activities:['Gönüllülük çalışmalarında öğrencilerin planlama, görev paylaşımı ve değerlendirme süreçlerine katılmalarını önerdi.']
 }],
 [/bilişim|bilgisayar/, ['bilişim','Bilişim Teknolojileri Öğretmeni'], {
  digital_safety:['Öğrencilerin örnek mesajlar üzerinden kişisel bilgi isteyen içerikleri tanımaları için sınıf etkinliği yapılmasını önerdi.'],
  projects:['Proje gruplarının kaynaklarını ve ara ürünlerini ortak çalışma dosyasında düzenli kaydetmelerini önerdi.'],
  resources:['Bilişim araçlarının ders öncesi çalışırlığının kontrol edilmesini ve öğrenci dosyalarının nerede saklanacağının açıklanmasını önerdi.']
 }],
 [/görsel sanat|müzik/, ['sanat','Sanat Öğretmeni'], {
  activities:['Etkinliklerde performansın yanında sergileme, düzenleme ve sunum görevleriyle farklı öğrencilerin katılımını artırmayı önerdi.'],
  projects:['Taslak, deneme ve son ürünün birlikte saklanacağı bir öğrenci ürün dosyası önerdi.']
 }],
 [/sınıf rehber|şube rehber/, ['sınıf rehber','Sınıf Rehber Öğretmeni'], {
  parent_contact:['Velilere görüşmenin amacını randevu öncesinde bildirip kararlaştırılan destek adımını takip listesine işlemeyi önerdi.'],
  attendance:['Tekrarlanan devamsızlıkların nedenini öğrenciyle görüşüp veliye ulaşılması gereken durumları kaydetmeyi önerdi.'],
  class_change:['Şube değişikliği talebinde öğrencinin uyum sürecinin ve mevcut sınıfta uygulanan desteğin kayda alınmasını önerdi.'],
  promotion:['Başarı riski bulunan öğrenciler için ders öğretmenlerinden kısa gelişim notları alıp izleme çizelgesi oluşturmayı önerdi.'],
  dress:['Kılık ve kıyafetle ilgili tekrarlanan durumlarda öğrenciyle bireysel görüşülmesini ve gerekiyorsa aileye bilgi verilmesini önerdi.'],
  guidance:['Rehberliğe yönlendirme öncesinde ders öğretmenlerinin somut sınıf gözlemlerini bir araya getirmeyi önerdi.']
 }],
 [/rehber|psikolojik danışman|pdr/, ['rehberlik','Rehber Öğretmen'], {
  parent_contact:['Veli görüşmesinde uygulanabilir tek bir destek adımı seçilmesini ve sonraki görüşme tarihinin birlikte belirlenmesini önerdi.'],
  special_education:['Uyarlamaların bireysel hedeflerle ilişkilendirilmesini ve öğrencinin katılımı üzerinden izlenmesini önerdi.'],
  guidance:['Yönlendirme sırasında öğrencinin güçlü yönleri ile destek ihtiyacının birlikte özetlenmesini ve geri bildirimin ilgili öğretmenlerle sınırlı tutulmasını önerdi.'],
  wellbeing:['Sınıf içi yardım isteme yolları ve akran desteği üzerine kısa grup çalışması yapılmasını önerdi.']
 }],
 [/müdür|idare/, ['idare','Okul Yöneticisi'], {
  school_safety:['Giriş çıkış ve ortak alanlarla ilgili bildirimlerin zaman ve yer bilgisiyle nöbet kayıtlarına işlenmesini önerdi.'],
  common_exams:['Sınav oturma planı ve görev dağılımının uygulama öncesi kontrol edilmesini önerdi.'],
  class_change:['Şube değişikliği talebinde rehberlik görüşünün ve sınıfların mevcut durumunun birlikte değerlendirilmesini önerdi.']
 }]
];

const sokSpecificTopics = [
 [/ortak.*(sınav|yazılı)|oyss/, 'common_exams'],
 [/rehberlik servis|rehberlik birimi.*iş birliği/, 'guidance'],
 [/iş sağlığı|iş güvenliği/, 'safety'],
 [/(?:^| )afet|deprem|yangın|acil durum|tahliye/, 'emergency'],
 [/laboratuvar|atölye|eğitim kaynak/, 'resources'],
 [/okul.*güvenli/, 'school_safety'],
 [/öğretim program/, 'curriculum'],
 [/sınıf geç|sınıf tekrar/, 'promotion'],
 [/kılık|kıyafet/, 'dress'],
 [/veli ziyaret|veli görüş/, 'parent_contact'],
 [/sınıf değişik|şube değişik/, 'class_change'],
 [/maarif/, 'maarif'],
 [/bep.*uyarla|bireyselleştirilmiş eğitim program/, 'bep_adaptation'],
 [/özel eğitim|kaynaştır|bütünleştirme/, 'special_education'],
 [/öğrenci başarı|başarı.*(artır|arttır)|akademik başarı/, 'academic']
];

function sokTemplateTopic(title, storedId) {
 const specific = sokSpecificTopics.find(([pattern]) => pattern.test(sokLocalNorm(title)));
 if(specific)return specific[1];
 return storedId || sokLocalMatch(title)?.id || '';
}

function sokTemplateSpeakers(topic, people, variant, usage = new Map(), existing = '') {
 const normalizeName = name => name.toLocaleUpperCase('tr-TR');
 const existingNames = normalizeName(existing);
 const matches = people.map(({name, branch}) => {
  const rule = sokBranchTemplates.find(([pattern]) => pattern.test(sokLocalNorm(branch)));
  return {name, branch, key: normalizeName(name), role: rule?.[1], remarks: rule?.[2][topic]};
 }).filter(person => person.remarks && !existingNames.includes(person.key));
 const offset = variant % (matches.length || 1);
 const ranked = matches.slice(offset).concat(matches.slice(0,offset));
 ranked.sort((a,b) => (usage.get(a.key)||0) - (usage.get(b.key)||0));
 const chosen = [];
 for (const person of ranked) {
  if (chosen.some(other => other.key === person.key || other.role[0] === person.role[0])) continue;
  chosen.push(person);
  if (chosen.length === 2) break;
 }
 return chosen.map(({name, branch, key, role, remarks}) => {
  usage.set(key, (usage.get(key)||0) + 1);
  const label = /öğretmen|müdür|psikolojik danışman/.test(sokLocalNorm(branch)) ? branch : role[1];
  return `${label} ${name}, ${remarks[variant % remarks.length]}`;
 });
}
