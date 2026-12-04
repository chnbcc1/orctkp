/* Her satır, gündem için ayrı bir eylem veya değerlendirme odağıdır. */
const sokProposalActions = {
 opening: `yoklama listesinin toplantı başında kontrol edilmesi
geç katılan üyelerin katılım saatinin tutanakta belirtilmesi
görüşme sırasının kurul üyelerine duyurulması
gündeme eklenmesi istenen konuların açılışta alınması
toplantıyı yönetecek kişinin ve yazmanın belirlenmesi
karar gerektiren başlıklara yeterli görüşme süresi ayrılması
önceki tutanak ve bu toplantıda kullanılacak belgelerin hazırlanması
katılamayan üyelerin durumunun katılım listesinde gösterilmesi
gündem başlıklarının katılımcılarla birlikte son kez kontrol edilmesi
söz almak isteyenlerin toplantı akışına göre belirlenmesi
kararların görüşme sırasında gündem numarasıyla kaydedilmesi`,
 parent_contact: `görüşme gerektiren aileler için randevu çizelgesi hazırlanması
ilk aramada ulaşılamayan veliler için uygun bir ikinci arama zamanı belirlenmesi
her görüşmeye öğrencinin güçlü yönlerine ilişkin bir örnekle başlanması
ev ziyaretinden önce görüşme amacının ve randevunun aileyle paylaşılması
okula gelemeyen aileye telefonla görüşme seçeneği sunulması
aileye soyut uyarı yerine evde uygulanabilecek tek bir çalışma hedefi verilmesi
görüşmede anlaşılan destek adımının takip tarihinde yeniden ele alınması
öğrencinin de kendi gelişim hedefini anlatabileceği bir görüşme bölümü ayrılması
aynı aileye birden fazla öğretmenin ulaşması gerektiğinde iletişimin koordine edilmesi
görüşme notlarında paylaşılması gerekmeyen kişisel ayrıntılara yer verilmemesi
saatleri çakışan velilere bireysel randevu aralığı ayrılması`,
 dress: `kıyafet beklentilerinin öğrencilere okulda karşılaşılan örneklerle açıklanması
tekrarlanan durumlarda öğrenciyle topluluk önünde konuşmadan bireysel görüşme yapılması
kıyafet temininde güçlük yaşayan ailenin uygun okul desteğine yönlendirilmesi
velilere yapılan bilgilendirmede sınıflar arasında ortak dil kullanılması
uygunsuzluk iddiası değerlendirilirken öğrencinin açıklamasının da dinlenmesi
sürekli aynı durum gözlenen öğrenciler için sınıf rehber öğretmenine düzenli bilgi verilmesi
hava koşulları ve okul etkinlikleriyle ilgili tereddütlerin yönetimle görüşülmesi
öğrencilerin kıyafet konusunda kime danışabileceklerinin sınıfta açıklanması
sınıfta saygılı ve kişiselleştirmeyen hatırlatma yapılması
kuralların ilk veli görüşmesinde kısa bir yazılı özetle paylaşılması
uygulamadaki farklılıkların somut örnekler üzerinden okul yönetimine aktarılması`,
 class_change: `şube değişikliği talebinin gerekçesinin öğrenciyle bireysel görüşmede belirlenmesi
karar öncesinde mevcut şubede yapılan destek çalışmalarının gözden geçirilmesi
değişiklik değerlendirilirken iki şubenin mevcut öğrenci dengelerinin incelenmesi
öğrencinin ders programında ve öğrenme düzeninde oluşacak değişikliklerin ele alınması
velinin beklentisinin rehberlik görüşmesindeki öğrenci görüşüyle birlikte değerlendirilmesi
akran ilişkilerinden kaynaklanan taleplerde sınıf içi destek seçeneklerinin denenmesi
karar verildiğinde yeni şubeye uyum için ilk hafta izleme yapılması
değerlendirme tarihinin ve izlenecek adımların aileye açıkça bildirilmesi
kişisel gerekçelerin yalnızca değerlendirmeden sorumlu kişilerle paylaşılması
talebe konu olan durumla ilgili ders öğretmenlerinden kısa gözlem alınması
şube değişikliği sonrasında başlangıçtaki uyum hedefinin yeniden değerlendirilmesi`,
 maarif: `bir öğrenme çıktısının ölçülebileceği somut öğrenci ürünü belirlenmesi
öğrencilerin kendi çözüm yollarını açıklayabileceği etkinliklere yer verilmesi
değerlerin örnek olaylar üzerindeki öğrenci seçimleriyle tartışılması
beceri gelişiminin öğrenci ürünü dosyası üzerinden izlenmesi
ders sonunda kısa öz değerlendirme sorularına yer verilmesi
farklı hazırbulunuşluk düzeyleri için destek ve zenginleştirme görevleri hazırlanması
disiplinler arasında ortak bir beceriyi geliştiren etkinlik planlanması
uygulama öncesinde öğrenciyle başarı ölçütlerinin paylaşılması
ders içinde elde edilen kanıta göre sonraki etkinliğin uyarlanması
öğrencilerin gerçek yaşam verilerinden çıkarım yapabilecekleri görevler tasarlanması
akran geri bildiriminde örnek öğrenci ürünü ve ortak ölçüt kullanılması`,
 academic: `yanlışların işlem, kavram ve soru okuma kaynaklarına göre incelenmesi
ilk sınavda güçlük yaşanan öğrenme çıktıları için kısa konu tekrarları planlanması
eksik ödev ile düşük sınav sonucunun öğrenci bazında ayrı değerlendirilmesi
ön değerlendirmeye göre küçük destek grupları oluşturulması
destek çalışmasından sonra benzer güçlükte bir soruyla ilerlemenin kontrol edilmesi
öğrenciye bir sonraki ölçme için ulaşılabilir tek bir hedef verilmesi
yanlış çözülen soruların öğrencilerce gerekçeleriyle düzeltilmesi
veli görüşmesinde notun yanında somut bir öğrenci ürünü örneğinin paylaşılması
düzenli başarının sürdüğü konularda daha kapsamlı görevlerle zenginleştirme yapılması
derslere göre ortak öğrenme güçlüklerinin kısa sınıf çizelgesinde izlenmesi
uzun süreli devamsızlık sonrası kaçırılan konulara öncelik verilmesi`,
 curriculum: `yıllık plan ilerleyişinin işlenen öğrenme çıktılarıyla karşılaştırılması
aksayan konular için plan içinde gerçekçi tekrar süresi ayrılması
dersler arası ortak beceriler için etkinlik sırasının birlikte belirlenmesi
sınıfın hazırbulunuşluk düzeyi için kısa başlangıç uygulaması yapılması
ders materyallerinin öğretim programındaki hedeflerle ilişkisinin kontrol edilmesi
öğrenci ürünleri üzerinden hangi öğrenme çıktılarının karşılandığının incelenmesi
tatil veya etkinlik nedeniyle işlenemeyen dersler için öncelik sırası belirlenmesi
aynı dersi veren öğretmenlerin işe yarayan örnek ders planlarını paylaşması
plan değişikliğinin gerekçesinin ve izlenecek telafi adımının kaydedilmesi
değerlendirme takviminin programın ilerleyişiyle uyumlu hâle getirilmesi
ders içinde kazanıma ulaşan öğrenciler için zenginleştirme çalışması eklenmesi`,
 promotion: `başarı riski bulunan öğrencilerin güncel okul kayıtlarıyla erken belirlenmesi
öğrenci başına destek gerektiren derslerin sıralanması
sınıf geçmeye ilişkin aile bilgilendirmesinde güncel kayıtların esas alınması
bir sonraki sınav için ders bazında somut iyileştirme hedefi belirlenmesi
devamsızlık ve ders başarısının aynı öğrenci dosyasında birlikte incelenmesi
risk durumunun tek ölçmeyle sınırlandırılmadan sonraki ölçmede yeniden ele alınması
öğrencinin eksik konuları ve çalışma adımını bildiğinin bireysel görüşmede kontrol edilmesi
ders öğretmenlerinin öğrenci gelişimini sınıf rehber öğretmeniyle paylaşması
tekrar ihtimali değerlendirilen öğrencinin öğrenme ve uyum ihtiyaçlarının görüşülmesi
destek uygulanan öğrencilerde önceki ve yeni öğrenci ürünlerinin karşılaştırılması
ailenin bilgilendirildiği tarih ile kararlaştırılan takip adımının kaydedilmesi`,
 special_education: `ders yönergelerinin kısa ve sıralı adımlara bölünmesi
öğrenciye sözlü, yazılı veya görsel yanıt seçeneklerinin sunulması
uyarlamaların öğrencinin bireysel hedefiyle ilişkilendirilmesi
öğrencinin akran etkileşimini destekleyen eşli görevler hazırlanması
sınıf içinde materyale erişimi kolaylaştıracak yerleşim yapılması
öğrenci ürünlerinden uyarlamanın işe yarayıp yaramadığının izlenmesi
öğretmen gözlemlerinin ilgili ekiple mahremiyet içinde paylaşılması
bireysel ilerlemenin öğrencinin önceki performansıyla karşılaştırılması
öğrenme görevlerinde görsel örnek ve deneme adımı kullanılması
öğrencinin ihtiyaç duyduğu yardım türünün kendisiyle de konuşulması
özel eğitim desteğiyle sınıf içindeki uygulamaların birbiriyle uyumunun kontrol edilmesi`,
 bep_adaptation: `her uyarlamanın karşılık geldiği bireysel hedefin planda gösterilmesi
yazılı görevlerde sorunun amacı korunarak yönergelerin sadeleştirilmesi
öğrenciye uygun yanıt biçiminin değerlendirme öncesinde denenmesi
materyal ve araç gereksiniminin ders öncesinde belirlenmesi
öğrenci ürünlerinin tarihlendirilerek gelişim dosyasında saklanması
örnek bir görevde süre ve çalışma ortamı ihtiyacının gözlenmesi
aynı hedef için bağımsız performans ile destekli performansın karşılaştırılması
uyarlamanın öğrencinin sınıf içi katılımına etkisinin kaydedilmesi
öğrenciye uygun değerlendirme ölçütünün ekip tarafından ortaklaştırılması
etkisi sınırlı kalan uyarlamaların sonraki BEP değerlendirmesinde gözden geçirilmesi
öğrencinin materyalleri kendi başına kullanabilmesi için erişim kontrolü yapılması`,
 resources: `laboratuvar malzemelerinin ders öncesi çalışırlık kontrolünün yapılması
ortak alanların kullanım saatleri için rezervasyon çizelgesi tutulması
öğrencilerin araç gereç teslim sırasını bilmelerinin sağlanması
arıza ve eksiklerin okul yönetimine yer ve araç bilgisiyle bildirilmesi
kullanılamayan araçlar için dersin hedefini koruyan alternatif materyal hazırlanması
deney istasyonlarının çalışma öncesinde düzenlenmesi
hareket alanları ve çıkış yollarının malzeme ile kapatılmaması
ortak donanımı kullanan öğretmenlerin dönemlik ihtiyaçlarını bir araya getirmesi
ders sonunda araçların sayılması ve uygun yerlerine kaldırılması
gerekli koruyucu gereçlerin öğrenci sayısına uygunluğunun kontrol edilmesi
erişimi güç olan öğrenciler için deney ve atölye düzeninin uyarlanması`,
 common_exams: `sınav öncesinde kapsam ve konu dağılımının ilgili öğretmenlerle karşılaştırılması
öğrenci listesi ve oturma planının uygulamadan önce kontrol edilmesi
çözüm basamaklarına verilecek puanların ortak puanlama anahtarında gösterilmesi
gözetmen görev dağılımının sınav saatinden önce duyurulması
mazeret oturumu için görev ve sınav evrakının önceden hazırlanması
sınav süresinin örnek bir soru seti üzerinden değerlendirilmesi
sınav sonrası sık hata yapılan soruların telafi çalışmasına dönüştürülmesi
öğrencilere cevapların yanında doğru çözüm gerekçesinin gösterilmesi
uyarlama gerektiren öğrencilerin ihtiyaçlarının sınav öncesi teyit edilmesi
birden fazla puanlayıcı arasında örnek kâğıt üzerinden puanlama uyumu sağlanması
uygulamada yaşanan aksaklıkların sonraki sınavdan önce gözden geçirilmesi`,
 activities: `sınıfta kısa bir ilgi alanı yoklaması yapılarak uygun etkinliklerin belirlenmesi
yarışma ve etkinlik takviminde çakışmaların kontrol edilmesi
etkinliğe hazırlık, uygulama ve sunum için öğrencilere farklı görevler verilmesi
spor çalışmalarında oyunculuk yanında hakemlik ve organizasyon rolleri sunulması
sanat çalışmalarının okul içinde sergi veya dinletiyle paylaşılması
katılım fırsatı bulamayan öğrencilerin uygun kulüplerle buluşturulması
bilimsel etkinliklerde öğrenci gözlem ve sonuçlarının sergilenmesi
gezi öncesinde öğrenciler için kısa gözlem görevleri hazırlanması
sosyal sorumluluk çalışmasının ihtiyaç sahibi kurumla birlikte planlanması
etkinlikten sonra öğrencilerden kısa katılım ve gelişim değerlendirmesi alınması
başvuru koşullarının ve ulaşım bilgilerinin ilgililere zamanında duyurulması`,
 values: `sınıf içi görevlerin dönüşümlü verilerek sorumluluğun görünür kılınması
günlük hayattan alınan bir ikilem üzerinden farklı bakış açılarının tartışılması
akran desteği sırasında saygılı geri bildirim örneklerinin çalışılması
öğrencilerin ortak alanı kullanma kurallarını gerekçeleriyle yazması
gönüllülük etkinliğinden sonra öğrencilerin deneyimlerini değerlendirmesi
öğrencilerin çözüm önerilerini kısa canlandırmalarla göstermesi
derslerde iş birliği sürecinin öğrenci ürününün yanında değerlendirilmesi
değerler temasının edebî metin veya tarihî kaynakla ilişkilendirilmesi
öğrencilerin olumlu davranış örneklerini sınıfça paylaşması
sınıfça belirlenen davranış hedefinin bir süre sonra gözden geçirilmesi
öğrencilerin somut bir toplumsal ihtiyaca yönelik sorumluluk üstlenmesi`,
 safety: `çalışma alanı ve çıkış yollarının etkinlik başlamadan kontrol edilmesi
arıza bildiriminin yer, tarih ve riskin niteliğiyle kayda alınması
koruyucu ekipmanın öğrencilere uygulamalı olarak tanıtılması
risk giderilene kadar çalışmaya uygun alternatif alan belirlenmesi
ders öncesinde güvenli araç kullanımının kısa örnekle gösterilmesi
riskli durum gözlendiğinde öğrenci grubunu kimin yönlendireceğinin belirlenmesi
etkinlik öncesi öğrencilerle güvenlik kontrol listesinin paylaşılması
laboratuvar ve spor alanlarında araçların kullanım sonrası kontrol edilmesi
tekrarlanan güvenlik sorunlarının nedenlerinin yönetimle incelenmesi
güvenli çalışma düzeninin özel erişim ihtiyacına göre uyarlanması
güncellenen güvenlik uyarılarının çalışma alanında görünür tutulması`,
 school_safety: `teneffüslerde yoğun kullanılan geçiş noktalarının belirlenmesi
giriş çıkışla ilgili alışılmadık durumların nöbet kayıtlarına geçirilmesi
öğrencilerin güvenlik endişesini iletebileceği kişilerin açıklanması
nöbet değişiminde devam eden güvenlik sorununun sonraki görevliye aktarılması
ortak alanlarda sorun yaşanan saatlerin kayıtlar üzerinden incelenmesi
öğrencilerin güvenle bekleyebileceği alanların sınıfta tanıtılması
ziyaretçi yönlendirmesinde okul yönetimiyle iletişim yolunun netleştirilmesi
kalabalık etkinlik çıkışlarında akışın öğretmenlerce birlikte planlanması
aydınlatma veya görüşü engelleyen bir durumun yer bilgisiyle bildirilmesi
koridor ve merdivenlerde güvenli hareketin öğrencilerle örneklenmesi
yinelenen güvenlik bildirimlerinin okul yönetimince yeniden ele alınması`,
 attendance: `öğrenci devam durumunun güncel okul kayıtları üzerinden düzenli izlenmesi
tekrar eden devamsızlıklarda öğrencinin gerekçesinin bireysel görüşmede dinlenmesi
veliye ulaşılması gereken durumlar için sorumlu kişinin belirlenmesi
okula dönen öğrenci için kaçırılan öğrenme konularının sıralanması
ulaşım güçlüğüyle ilişkili devam sorunlarının yönetimle değerlendirilmesi
sağlık nedeniyle düzeni aksayan öğrenciye uygun bir dönüş planı hazırlanması
ardışık ve aralıklı devamsızlık örüntülerinin ayrı ayrı incelenmesi
veli görüşmesinden sonraki devam durumunun kararlaştırılan tarihte kontrol edilmesi
öğrencinin okula bağlılığını destekleyecek bireysel bir adım belirlenmesi
ders katılımı ile devam kayıtları arasındaki farkların ilgili kişilerle açıklığa kavuşturulması
sınıf rehber öğretmeninin ders öğretmenlerinden dönüş sonrası kısa geri bildirim alması`,
 guidance: `yönlendirme gerekçesinin gözlenebilir örneklerle kısa biçimde kaydedilmesi
öğrencilerin rehberlik servisine nasıl başvuracaklarının açıklanması
görüşme sonrasında öğretmenin uygulayabileceği bir sınıf içi adım belirlenmesi
başvuru kayıtlarının erişiminin görevli kişilerle sınırlandırılması
akran ilişkilerine dair tekrar eden gözlemlerin bir araya getirilmesi
sınav kaygısı konusunda kısa sınıf rehberlik etkinliği planlanması
öğrencinin güçlü yönlerinin yönlendirme notuna da eklenmesi
veliyle ortak çalışma gerektiğinde görüşme rolünün önceden belirlenmesi
dönem başında uyum güçlüklerini fark etmeye yönelik öğretmen gözlemi yapılması
sınıf içi desteğin etkisinin ilgili öğretmen ve rehberlik servisiyle yeniden ele alınması
öğrencinin kendi destek beklentisinin görüşmede dinlenmesi`,
 projects: `öğrencilerin proje seçmeden önce okulda erişebilecekleri kaynakları tanıması
her proje ekibinin yanıtlayabileceği bir araştırma sorusu belirlemesi
ara ürün ve teslim tarihinin danışman görüşmesinde netleştirilmesi
grup çalışmalarında görevlerin ve katkıların kayıt altına alınması
proje konusunun ders kazanımıyla bağının öğrenciye açıklanması
taslak ürüne akran geri bildirimi verilmesi
kullanılan kaynakların ve gözlemlerin çalışma günlüğüne işlenmesi
zaman ve malzeme açısından uygulanabilir küçük bir pilot çalışma yapılması
dönem sonunda süreç ve ürünün ayrı ölçütlerle değerlendirilmesi
öğrenci ürünlerinin sınıflar arasında ortak sunumla paylaşılması
ilerlemesi aksayan proje ekipleriyle kısa danışman toplantısı yapılması`,
 prior_decisions: `tamamlanan kararların uygulama kanıtlarının kısaca özetlenmesi
açık kalan işlerin sorumlusu ve yeni takip tarihinin belirlenmesi
beklenen sonucu vermeyen bir uygulamanın nedenlerinin incelenmesi
başka kurullarla ortak yürütülen işlerin durumunun ilgili birimden öğrenilmesi
artık ihtiyaç duyulmayan kararların gerekçesiyle gözden geçirilmesi
ilgili öğretmenlerden önceki çalışmaya dair kısa yazılı geri bildirim alınması
eski kararların öğrenci gelişim verileriyle birlikte değerlendirilmesi
devam eden çalışmalarda kaynak veya zaman desteği gereken noktaların belirlenmesi
iyi sonuç alınan bir uygulama örneğinin diğer öğretmenlerle paylaşılması
önceki ve yeni kararların çelişmemesi için taslakların karşılaştırılması
izleme sonuçlarının sonraki kurul için ortak bir çizelgede toplanması`,
 closing: `üzerinde anlaşmaya varılan çalışmaların kurul üyelerine kısaca özetlenmesi
katılımcıların son görüşlerinin alınması
sorumlusu netleşmeyen işlerin kapanıştan önce gözden geçirilmesi
takip tarihleriyle ilgili son hatırlatmaların paylaşılması
bir sonraki toplantıya bırakılan konuların ayrı kayda alınması
kararların yazımına ilişkin son düzeltmelerin alınması
katılımcılardan gelecek dönem için gündem önerisi istenmesi
tutanak onayı ve imza sırasının katılımcılara duyurulması
kurul dışındaki ilgili birimlere iletilecek hususların belirlenmesi
kapanış saatinin toplantı kaydına işlenmesi
toplantıdaki uygulama örneklerinin paylaşımı için sonraki adımın netleştirilmesi`,
 exam_anxiety: 'sınav öncesinde deneme ortamının öğrencilere tanıtılması|uzun sınavlara kısa zaman yönetimi alıştırmalarıyla hazırlanılması|güçlük yaşanan sınav koşullarının öğrenciyle bireysel olarak konuşulması|yazılı öncesi yönergelerin örnek soruyla açıklanması|hatalı cevapların kaygı ve konu eksiği açısından ayrı incelenmesi|rehberlik saatinde sınav öncesi hazırlık rutini oluşturulması|öğrencilerin gerçekçi çalışma hedefleri seçmesi|kaygısı süren öğrencilerin rehberlik desteğine yönlendirilmesi|aileyle sınav öncesi destekleyici iletişim üzerine görüşülmesi|süreye uyumun kısa denemelerle izlenmesi|sınav sonrası öğrencinin işe yarayan hazırlık adımlarını yazması',
 school_stewardship: 'ortak materyaller için teslim düzeni kurulması|sınıf eşyalarının bakım sorumluluğunun dönüşümlü verilmesi|hasar ve arızaların yer bilgisiyle bildirilmesi|ortak alan kullanım kurallarının öğrencilerle hazırlanması|sınıf araçlarının düzenli envanterinin çıkarılması|ders sonunda ortak malzemelerin kontrol edilmesi|israfı azaltacak yeniden kullanım köşesi oluşturulması|kaybolan araçların yerine konulmasına ilişkin işleyişin öğrencilere açıklanması|koridor ve bahçe için öğrenci gözlem çalışması yapılması|araç kullanım yönergelerinin erişilebilir yerde tutulması|yıpranan malzemelerin bakım önceliğinin belirlenmesi',
 scientific_project: 'araştırma sorusunun ölçülebilir bir gözleme dönüştürülmesi|proje öncesi kısa bir kaynak taraması hazırlanması|veri toplama araçlarının pilot çalışmayla denenmesi|ölçümlerin tekrarlanması ve sonuçların kaydedilmesi|çalışma takviminin ara teslimlere bölünmesi|öğrencilerin grafikle sonuç sunmayı denemesi|danışmanın ara ürün üzerinden geri bildirim vermesi|ekip üyelerinin görev ve katkılarının belirtilmesi|yarışma başvurusu koşullarının takvimle karşılaştırılması|sonuçların sınırlılıklarının öğrenci sunumunda açıklanması|malzeme ve erişim gereksinimlerinin okul imkânlarıyla karşılaştırılması',
 wellbeing: 'uyku alışkanlıklarının günlük derse hazırlıkla ilişkilendirilmesi|akran desteği için eşli çalışma düzeni kurulması|öğrencilerin okulda güvenli yardım isteme yollarını öğrenmesi|düzenli öğün ve su tüketimini destekleyen hatırlatma hazırlanması|teneffüslerde hareket edilebilecek güvenli seçeneklerin tanıtılması|sınıfta kendini ifade etmeyi kolaylaştıran küçük grup etkinliği yapılması|arkadaşlık çatışmalarında saygılı iletişim örneklerinin çalışılması|tek başına kalan öğrenciler için gönüllü akran eşliği düzenlenmesi|çalışma ve dinlenme süresini dengeleyen günlük plan hazırlanması|öğrencilerin iyi oluşunu destekleyen etkinliklere ilişkin görüşlerinin alınması|destek gerektiren gözlemlerin rehberlik servisiyle mahremiyet içinde değerlendirilmesi',
 digital_safety: 'kişisel bilgi isteyen mesajların örnekler üzerinden tanınması|çevrim içi fotoğraf paylaşmadan önce izin istemenin ele alınması|şüpheli içerik için okulda bildirim yolunun açıklanması|hesap güvenliğine ilişkin yaşa uygun bir sınıf etkinliği hazırlanması|sınıf gruplarında kişisel verilerin paylaşım sınırlarının açıklanması|siber zorbalık karşısında öğrencinin güvenli destek kaynaklarını öğrenmesi|dosya ve bağlantı paylaşımında erişim izinlerinin kontrol edilmesi|konum bilgisinin kimlerle paylaşıldığının öğrenciyle tartışılması|çevrim içi kaynakların güvenilirliğinin örneklerle sorgulanması|öğrencilerin yardım istediği durumlarda mahremiyetin korunması|velilerle güvenli dijital iletişim kanallarının paylaşılması',
 digital_balance: 'ders çalışırken bildirimlerin dikkati nasıl etkilediğinin etkinlikle görülmesi|ekranlı ve ekransız ödevlerin amaçlarına göre dengelenmesi|öğrencinin kendi ekran süresini bir hafta boyunca izlemesi|ders sırasında dijital araç kullanım amacının önceden açıklanması|telefon gerektirmeyen öğrenme alternatifleri sunulması|sosyal medya kullanımının uyku düzenine etkisinin tartışılması|dijital araştırma için görev ve süre sınırı belirlenmesi|dikkat dağıldığında yeniden derse dönmeyi kolaylaştıracak rutinler oluşturulması|veli görüşmesinde evde uygulanabilir ortak ekran rutini belirlenmesi|dijital projelerde ekran dışında hazırlık ve taslak aşamalarına yer verilmesi|dijital kullanım planının öğrenci geri bildirimiyle gözden geçirilmesi',
 digital: 'hedefe uygun dijital aracın önceden seçilmesi|internete erişemeyen öğrenciye çevrimdışı görev seçeneği verilmesi|öğrenci ürünlerinde kaynak göstermenin örneklenmesi|dijital dosyalar için anlaşılır adlandırma düzeni kurulması|grup çalışmasında çevrim içi görev ve erişim rollerinin belirlenmesi|erişilebilir yazı ve ses seçeneklerinin öğrencilere tanıtılması|bir bilginin iki farklı dijital kaynaktan doğrulanması|teknik aksaklık için basılı materyal hazırlanması|öğrencilerin dijital ürünlerini sınıfta kısa sunumla paylaşması|dijital aracın öğrenmeye katkısının görev sonrası değerlendirilmesi|araç seçiminde öğrenci verisi gereksiniminin gözden geçirilmesi',
 regulation: 'uygulamaya esas belgenin güncel metninin toplantıda erişilebilir tutulması|ilgili hükmün hangi okul işlemlerinde dikkate alınacağının belirlenmesi|tereddüt yaşanan örneklerin yönetimle görüşülmesi|mevcut okul uygulamasının ilgili hükümle karşılaştırılması|öğretmen ve yönetim görevlerinin açıklığa kavuşturulması|aile ve öğrencilere duyurulacak hususların kısa bir metinde toplanması|güncelleme olduğunda ilgililere bilgi verecek kişinin belirlenmesi|gereken kayıt ve belgelerin önceden listelenmesi|bir uygulama örneğinin ortak değerlendirme için seçilmesi|karar metninde uygulanacak işlem ve sorumlu birimin açık yazılması|yanıt bekleyen konuların sonraki toplantıda yeniden ele alınması',
 class_profile: 'öğrencilerin güçlü olduğu çalışma biçimlerinin ders gözlemlerinden çıkarılması|sınıf içindeki katılımın farklı etkinliklerde karşılaştırılması|ortak öğrenme ihtiyaçlarının öğretmenlerce kısa çizelgede toplanması|akran gruplarının sınıf içi iş birliğine etkisinin gözlenmesi|sınıftaki erişim ve materyal ihtiyaçlarının belirlenmesi|öğrencilerden ders işleyişine ilişkin kısa geri bildirim alınması|sınıfın ilgi alanlarına uygun etkinlik seçenekleri seçilmesi|değişen başarı veya katılım durumlarının dönem içinde izlenmesi|sınıf oturma düzeninin öğrenme ve iletişim açısından gözden geçirilmesi|bireysel destek gerektiren durumların mahremiyetle ele alınması|sınıf için ortak ve ölçülebilir tek bir gelişim hedefi seçilmesi',
 adaptation: 'yeni öğrencilerin okulun birimlerini tanıması|uyum için gönüllü akran eşliği düzenlenmesi|ilk haftalarda öğrencilerle kısa bireysel görüşmeler yapılması|sınıf rutinlerinin görsel bir çizelgeyle açıklanması|öğrencilerin teneffüs ve kulüp seçeneklerini tanıması|ulaşım ve ders programına ilişkin sorulara ortak bir bilgilendirmede yanıt verilmesi|uyum güçlüğü yaşayan öğrencinin okulda destek alacağı kişiyi belirlemesi|aileden geçiş sürecine ilişkin kısa geri bildirim alınması|öğrencilerin ortak çalışmalarla birbirlerini tanıması|derslere katılımın ilk ay sonunda yeniden gözden geçirilmesi|nakille gelen öğrenciye kaçırdığı temel konular için destek planı yapılması',
 health: 'öğrenmeyi etkileyen sağlık gereksinimlerinin ilgili birimlerle mahrem biçimde değerlendirilmesi|sağlık nedeniyle ara veren öğrencinin derse dönüşünün planlanması|gerektiğinde aileyle iletişim kurulacak kişinin netleştirilmesi|erişilebilir oturma ve dinlenme düzeninin gözden geçirilmesi|öğrenciye okulda destek isteyebileceği kişilerin açıklanması|sağlık gereksinimine uygun etkinlik seçeneklerinin ilgili öğretmenle planlanması|öğrenci devamsızlığı sonrasında öğrenme desteği verilmesi|aile tarafından paylaşılan güncel okul gereksinimlerinin teyit edilmesi|temizlik ve el hijyeni koşullarının sınıf düzeyinde izlenmesi|sağlıkla ilgili hassas kayıtların erişiminin sınırlandırılması|kapanan destek ihtiyaçlarının aile geri bildirimiyle gözden geçirilmesi',
 financial_support: 'materyal temininde güçlük yaşayan öğrenciler için mevcut okul imkânlarının belirlenmesi|destek başvurusunun aileye bireysel görüşmede anlatılması|ödünç kitap ve araç kullanım düzeni hazırlanması|ücret doğuran etkinliklerde erişilebilir katılım seçeneği sunulması|gerekli malzeme listesinin ailelere önceden bildirilmesi|ulaşım kaynaklı güçlüklerin okul yönetimine aktarılması|başvuru ve geri dönüş tarihlerinin yetkili kişilerce izlenmesi|öğrencilere gereksiz maliyet yüklemeyen proje seçenekleri sunulması|destek görüşmelerinde öğrenci mahremiyetinin korunması|farklı birimlerce yürütülen yardımların gereksiz tekrara yol açmaması için eş güdüm sağlanması|sağlanan desteğin öğrencinin katılımına etkisinin izlenmesi',
 study_skills: 'haftalık çalışma planında kısa tekrar sürelerinin ayrılması|öğrencinin konuyu deftere bakmadan kendi cümlesiyle açıklaması|yanlış sorular için gerekçeli düzeltme defteri tutulması|büyük ödevlerin küçük teslim adımlarına bölünmesi|sınav hazırlığında benzer soruların aralıklı olarak yeniden çözülmesi|öğrencinin dikkatini dağıtan koşulları kendisinin belirlemesi|ders sonunda öğrenilen ve tekrar gerektiren konuların ayrılması|bir haftalık çalışma hedefinin sınıf rehberlik saatinde değerlendirilmesi|eşli soru çözümünden sonra bağımsız uygulama yapılması|öğrencinin çalışma yöntemini elde ettiği sonuçla karşılaştırması|evde uygun çalışma ortamı için aileyle somut bir adım belirlenmesi',
 family_support: 'öğrencinin okulda yaşadığı güçlüklerin güvenli bireysel görüşmede dinlenmesi|aileyle görüşmeden önce paylaşılması gereken bilgilerin belirlenmesi|öğrencinin günlük okul rutinini sürdürebilmesi için uygun bir adım planlanması|öğretmen gözlemlerinin kişisel yorumlardan ayrılarak rehberliğe iletilmesi|aile görüşmesine öğrencinin güçlü yönlerinden başlanması|evde uygulanabilir destek beklentisinin aileyle birlikte belirlenmesi|öğrencinin okulda başvurabileceği güvenilir yetişkini bilmesi|görüşme kayıtlarının yalnız ilgili kişilerce erişilebilir tutulması|desteğe ihtiyaç duyulan dersler için geçici çalışma planı hazırlanması|okul dışı destek bilgisi gerektiğinde rehberlik biriminden görüş alınması|görüşme sonrasında uygulanması kararlaştırılan desteğin izlenmesi',
 nutrition: 'okul günü boyunca su içilmesini kolaylaştıran düzenin gözden geçirilmesi|dengeli beslenme kavramının günlük öğün örnekleriyle anlatılması|öğrencilerin okulda erişebildiği sağlıklı seçeneklerin tanıtılması|sabah derse hazırlıkta kahvaltı rutininin rolünün konuşulması|gıda israfını inceleyen öğrenci gözlemi hazırlanması|özel beslenme gereksinimlerinin yetkili birim ve aileyle görüşülmesi|öğrencilerin beslenme etiketlerini karşılaştırdığı ders etkinliği yapılması|beslenme saatlerinde ortak alan temizliğinin izlenmesi|velilere okulda uygulanabilir öğün hazırlığı örneklerinin paylaşılması|gıda paylaşımında hassasiyet ve mahremiyetin gözetilmesi|öğrenci görüşleri üzerinden okul içindeki beslenme düzeninin değerlendirilmesi',
 harmful_habits: 'öğrencilerin akran baskısına karşı güvenli iletişim örneklerini canlandırması|yardım istenebilecek okul birimlerinin öğrencilere tanıtılması|zararlı alışkanlıklar hakkında yanlış bilinenlerin yaşa uygun etkinlikle ele alınması|riskli ortamlarda güvenli karar verme üzerine örnek olay çalışılması|velilere destek kaynaklarına ilişkin kısa bilgilendirme yapılması|öğrencinin başvuru yapabileceği gizlilik koşullarının açıklanması|boş zamanı destekleyen sanat ve spor seçeneklerinin duyurulması|tekrarlanan okul gözlemlerinin rehberlik servisiyle paylaşılması|öğrenci etiketlenmeden koruyucu görüşme planlanması|çevrim içi içeriklerin zararlı alışkanlıkları nasıl normalleştirebildiğinin incelenmesi|koruyucu etkinlikten sonra öğrencilerin yardım yollarını anlayıp anlamadığının kontrol edilmesi',
 cleanliness: 'el hijyeni ve ortak alan temizliği için uygulanabilir sınıf rutini belirlenmesi|temizlik malzemesi eksiklerinin okul yönetimine bildirilmesi|atık kutularının konumunun öğrencilere tanıtılması|ders sonu sınıf düzeni için dönüşümlü sorumluluk verilmesi|ortak kullanılan araçların temiz teslim edilmesi|lavabo ve koridorlara ilişkin sorunların yer bilgisiyle kaydedilmesi|kişisel bakım konusundaki ihtiyaçların mahremiyetle ele alınması|etkinlik sonrasında alanın düzenlenmesi için yeterli zaman ayrılması|öğrencilerin düzenli kullanılan ortak alanın ihtiyaçlarını gözlemlemesi|temizlikle ilgili hatırlatmaların öğrenci ürünleriyle görünür kılınması|uygulanan sınıf rutininin işe yarayıp yaramadığının öğrencilerle değerlendirilmesi',
 homework_project: 'ödevlerde beklenen ürün ve teslim tarihinin baştan açıklanması|performans görevinin öğrenme çıktısıyla ilişkilendirilmesi|birbiriyle çakışan uzun ödevlerin takvimde dengelenmesi|proje çalışmasına ara teslim ve geri bildirim eklenmesi|öğrenciye evde erişebileceği malzemeyle çalışma seçeneği sunulması|eksik ödevlerin nedenlerinin öğrenciyle konuşulması|değerlendirme ölçütlerinin örnek bir ürün üzerinden gösterilmesi|grup projesinde bireysel katkının kaydedilmesi|kaynak kullanımı ve özgünlüğün örneklerle açıklanması|öğrencinin geri bildirimden sonra ürününü düzeltmesine fırsat verilmesi|ödevin öğrencinin öğrenmesine katkısının sınıfta kısa soruyla kontrol edilmesi',
 career: 'öğrencinin ilgi ve güçlü yönlerini örnek etkinliklerle tanıması|farklı mesleklerin günlük görevlerinin araştırılması|bir eğitim alanı için gerekli becerilerin öğrenciyle karşılaştırılması|mezun veya meslek çalışanıyla kısa soru cevap etkinliği yapılması|alan seçimi hakkında ailelere ortak bilgilendirme yapılması|öğrencilerin meslekler hakkında yaygın kalıp yargıları sorgulaması|yerel eğitim ve iş olanaklarının güncel kaynaklardan araştırılması|kariyer hedefiyle ilişkili okul kulübü veya proje seçilmesi|öğrencinin yıl içinde değişen ilgi alanlarını kaydetmesi|meslek gözlemi için öğrencinin önceden araştırma soruları hazırlaması|hedef için bir sonraki somut eğitim adımının öğrenciyle belirlenmesi',
 student_parent_teacher: 'öğrencinin kendi öğrenme hedefini üçlü görüşmede açıklaması|aile ve öğretmenin destek sorumluluklarının görüşmede netleştirilmesi|öğrenci ürünü üzerinden ortak değerlendirme yapılması|görüşme sonunda kısa ve takip edilebilir bir gelişim hedefi seçilmesi|iletişim için aileye uygun kanalların belirlenmesi|görüşmeden önce öğrencinin beklentisinin alınması|öğrencinin güçlü yönlerine ilişkin örneklerin aileyle paylaşılması|öğretmenler arasındaki tekrar eden veli aramalarının koordine edilmesi|görüşmeyi gerektiren sorunun belirtilerden ayrılarak ele alınması|belirlenen destek adımının sonraki görüşmede öğrenciyle değerlendirilmesi|görüşme notlarının okulda erişim sınırlarına uygun tutulması',
 academic_risk: 'öğrencinin risk taşıdığı derslerin güncel sonuçlarla belirlenmesi|birden fazla derste ortak görülen öğrenme güçlüğünün saptanması|ödev tamamlamama nedenlerinin öğrenciyle bireysel olarak görüşülmesi|hedefli konu tekrarı için kısa bir başlangıç ölçmesi yapılması|devamsızlık sonrası öğrenme açığına öncelik verilmesi|öğrencinin bir sonraki değerlendirmeye kadar ulaşabileceği tek bir hedef seçilmesi|veliyle evde uygulanabilir bir takip adımı belirlenmesi|desteğe katılım ve yeni öğrenci ürünlerinin birlikte izlenmesi|öğretmenlerin gözlemlerinin sınıf rehber öğretmeniyle paylaşılması|başarı riski süren öğrencinin uygun okul desteğine yönlendirilmesi|ilk uygulama sonuç vermediğinde destek yönteminin değiştirilmesi',
 active_participation: 'sessiz kalan öğrenciye söz almadan önce düşünme süresi verilmesi|soru yanıtlarının önce eşli çalışmada denenmesi|grup görevlerinin dönüşümlü dağıtılması|öğrencilerin sözlü ve yazılı katkı seçenekleri arasından seçim yapması|derse katılımın yalnız parmak kaldırma sıklığıyla değerlendirilmemesi|hazırlık sorularının önceden duyurulması|derste küçük ölçekli tartışma ve öğrenci sunumlarına yer verilmesi|geri bildirim almak için ders sonunda kısa öğrenci notu kullanılması|katılım önündeki güçlüklerin bireysel görüşmeyle belirlenmesi|öğrenciye güvenli bir ortamda kısa sorumluluk verilmesi|farklı etkinliklerde katılım değişiminin gözlenmesi',
 motivation: 'ders konusunun öğrencinin günlük yaşamından örnekle başlatılması|bir görev için öğrenciye konu veya ürün seçme hakkı verilmesi|uzun görevlerin görülebilir ara hedeflere bölünmesi|gelişimin öğrenciye somut kanıtla geri bildirilmesi|ders başında merak uyandıran kısa problem kullanılması|öğrencinin güçlük yaşadığı görev için yardım basamağı planlanması|ilgi alanlarına göre farklı proje seçenekleri sunulması|etkinlik sonunda öğrencilerin işe yarayan çalışma adımını seçmesi|grup işinde her öğrenci için anlamlı bir rol belirlenmesi|dersten uzaklaşan öğrenciyle güçlüğün kaynağı üzerine kısa görüşme yapılması|ilgi değişiminin farklı derse giriş yöntemleri üzerinden izlenmesi',
 peer_relations: 'öğrencilerin birbirini dinleme ve geri bildirim örneklerini canlandırması|dışlanma gözlenen durumların yetişkin desteğiyle ele alınması|yeni grup eşleşmeleriyle farklı akranların birlikte çalışması|sınıf çalışmasında iş birliği rollerinin açıklanması|öğrencilerin arkadaşlık sorununda güvenli yardım isteme yollarını öğrenmesi|çatışma durumunda tarafların ayrı ayrı dinlenmesi|akran destek sisteminde gönüllülük ve mahremiyetin gözetilmesi|ortak amaçlı sınıf projeleriyle aidiyetin desteklenmesi|tekrar eden sınıf içi gerilimlerin somut gözlemle rehberliğe iletilmesi|teneffüs ve ders içi ilişkilerin ayrı ortamlarda gözlenmesi|öğrencilerle birlikte saygılı iletişim beklentilerinin belirlenmesi',
 behavior_discipline: 'sınıf kurallarının gerekçe ve günlük örneklerle birlikte ele alınması|ders başı ve sonu için öngörülebilir rutin oluşturulması|tekrarlanan davranışın ortaya çıktığı koşulların gözlenmesi|öğrencinin kendi davranış hedefini bireysel görüşmede belirlemesi|olumlu davranışa ilişkin somut geri bildirim verilmesi|farklı derslerde benzer durumlar için ortak öğretmen yaklaşımı belirlenmesi|uyarı gerektiren durumda öğrencinin mahremiyetinin korunması|sınıf içi sorun çözüldükten sonra ortak çalışma düzenine dönüşün planlanması|gözlenen davranışın kişisel yargı eklenmeden kaydedilmesi|aileyle görüşmede yapılabilir bir destek adımı üzerinde anlaşılması|uygulanan sınıf yaklaşımının etkisinin sonraki gözlemlerle değerlendirilmesi',
 bullying: 'zorbalık bildirimi için öğrencilere ulaşılabilir bir başvuru yolu anlatılması|bildirim alan öğrencilerin mahremiyetinin korunması|tarafların ilk görüşmelerde ayrı ayrı dinlenmesi|eylem, tekrar ve güç dengesi açısından olayın örneklerle değerlendirilmesi|tanık öğrencinin güvenli biçimde yetişkin desteği istemesinin çalışılması|tekrar eden durumların zaman ve yer bilgisiyle kaydedilmesi|okul yönetimiyle rehberlik servisinin rollerinin önceden belirlenmesi|riskli ortak alanların nöbet düzeninde gözden geçirilmesi|siber zorbalıkta okulun destek kanalının açıklanması|görüşme sonrasında öğrencinin güvenlik durumunun izlenmesi|sınıfta dışlamayı azaltan eşli çalışma biçimlerinin denenmesi',
 psychosocial: 'öğrencinin okulda güvenli biçimde destek isteyebileceği kişinin belirlenmesi|öğretmen gözlemlerinin tanı veya yorum eklenmeden rehberliğe iletilmesi|ders rutininde kısa süreli destek ihtiyacının değerlendirilmesi|grup etkinliklerinde gönüllü katılım seçenekleri sunulması|öğrencinin güçlü yönlerinin bireysel görüşmede ele alınması|mahrem görüşme için uygun bir ortam ayrılması|uzun süreli ayrılıktan dönen öğrenci için geçiş desteği planlanması|aileyle iletişim rolünün rehberlik birimiyle netleştirilmesi|sınıfın stresle baş etme ve yardım arama becerileri üzerine çalışması|ilk destek adımının ardından yeni okul gözlemlerinin değerlendirilmesi|kişisel ayrıntıların toplantı tutanağında gereksiz yere paylaşılmaması',
 child_rights: 'hak ve sorumlulukların okul yaşamından örneklerle açıklanması|öğrencilerin sınıf kararlarına görüş sunabilecekleri zaman ayrılması|okulda başvuru ve destek yollarının görünür kılınması|sınıf kurallarının eşit katılıma etkisinin öğrencilerle tartışılması|fotoğraf ve öğrenci ürünü paylaşımında izin konusunun ele alınması|ayrımcılık karşısında güvenli yetişkin desteğinin tanıtılması|öğrencilerin örnek olayda hak ihlali ile anlaşmazlığı ayırt etmesi|özel erişim ihtiyacı olan öğrencilerin görüşünün de alınması|akran ilişkilerinde saygılı iletişim kurallarının hazırlanması|sınıf temsilinde farklı öğrenci görüşlerine yer verilmesi|öğrenci önerilerine verilen karşılığın sınıfta açıklanması',
 social_responsibility: 'çalışma konusunun okul veya çevredeki gerçek bir ihtiyaçtan seçilmesi|hedef grubun beklentilerinin sorumlu öğretmenle öğrenilmesi|öğrencilere hazırlık ve uygulamada dönüşümlü görev verilmesi|katılımın gönüllülük esaslarıyla planlanması|çalışma için süre ve kullanılabilir kaynakların belirlenmesi|proje boyunca öğrenci katkılarının kayıt altına alınması|etkinlik sonunda yararlanıcı geri bildiriminin alınması|öğrencilerin çalışma sonrasında öğrendiklerini yansıtma notuna yazması|gönüllülük etkinliğinin bir ders çıktısıyla ilişkilendirilmesi|kurumla iş birliğinde iletişim ve güvenlik adımlarının önceden netleştirilmesi|çalışmanın sürdürülebilirliği için öğrenci grubunun yeni bir adım önermesi',
 clubs: 'kulüp seçiminden önce öğrencilere kulüplerin etkinlik örneklerinin tanıtılması|öğrencilerin ilgi alanlarından hareketle küçük çalışma grupları kurulması|öğrenci kulübünde görevlerin dönem içinde dönüşümlü verilmesi|etkinlik tarihlerinin okul takvimiyle karşılaştırılması|öğrencilerin kendi etkinlik önerilerini sunması|kulüp çalışması için ihtiyaç duyulan alan ve araçların belirlenmesi|katılımı düzenli olmayan öğrencilerin seçeneklere ilişkin görüşlerinin alınması|ortak ilgi alanında iki kulübün birlikte çalışma planlaması|kulüp çalışmalarının pano veya kısa sunumla duyurulması|dönem sonunda kulüp faaliyetlerinin öğrenci geri bildirimiyle değerlendirilmesi|yeni katılan öğrenciler için deneyimli öğrenci eşliği oluşturulması',
 competitions_trips: 'etkinlik öncesinde başvuru şartlarının ve tarihinin öğrencilere açıklanması|gezi hedefinin öğrenme çıktısıyla ilişkilendirilmesi|geziye uygun gözlem görevinin önceden hazırlanması|yarışma hazırlığında öğrenciye örnek ölçütlerle geri bildirim verilmesi|ulaşım ve erişim ihtiyaçlarının sorumlu öğretmence incelenmesi|katılımcı listesinin uygulamadan önce kontrol edilmesi|yarışmaya katılmayan öğrencilere okul içi paylaşım fırsatı sunulması|etkinlik alanında toplanma ve iletişim planının açıklanması|hazırlık sürecinde görev ve malzeme listesinin paylaşılması|gezi veya yarışma sonrasında öğrencilerin kısa değerlendirme sunması|bir sonraki etkinlik için hazırlıkta karşılaşılan güçlüklerin kaydedilmesi',
 library_reading: 'öğrencilerin ilgi alanına uygun kitapları kısa tanıtımla seçmesi|kitap okuma sonrası metinden kanıtla soruya yanıt verilmesi|kütüphane kullanım saatlerinin sınıfa duyurulması|öğrencilerin karşılıklı kitap tavsiyesi paylaşması|okuma güçlüğü yaşayanlara farklı uzunlukta metin seçenekleri sunulması|kütüphanede kaynak bulma etkinliği yapılması|öğrencilerin bir metinden kendi tartışma sorularını üretmesi|farklı derslerde okuma parçalarının öğrenme amacıyla ilişkilendirilmesi|ödünç kitap iade düzeninin öğrencilere açıklanması|sınıf okuma köşesinde farklı türlerden kitaplar bulundurulması|okuma alışkanlığındaki değişimin kısa öğrenci günlüğüyle izlenmesi',
 language_use: 'öğrencilerin ders terimlerini kendi cümleleriyle açıklaması|sözlü sunumlarda anlaşılır ifade ve gerekçelendirme ölçütlerinin paylaşılması|yazılı anlatımda metinden kanıt göstermenin örneklenmesi|okunan metnin ana düşüncesinin kısa bir paragrafla özetlenmesi|konuşma sırasında saygılı dinleme ve yanıt verme alışkanlığının çalışılması|öğrenci çalışmalarına anlaşılabilirlik odaklı kısa geri bildirim verilmesi|derslerde kullanılan ortak kavramlar için sınıf sözlüğü hazırlanması|öğrencilerin farklı kaynaklardaki anlatım biçimlerini karşılaştırması|bir görüşün gerekçe ve örnekle desteklenmesine yönelik etkinlik yapılması|akran geri bildirimiyle kısa metin düzenleme çalışması yapılması|ders içi etkinliğin ardından sözcük seçiminin bağlama uygunluğunun değerlendirilmesi',
 environment: 'okulda atık oluşan alanların öğrenci gözlemleriyle belirlenmesi|geri dönüşüm kutularının kullanımının örnekle anlatılması|sınıfın su kullanımına ilişkin basit gözlem kaydı tutulması|ışık ve cihazların gereksiz kullanımını azaltan sorumluluk düzeni kurulması|okul bahçesi için yerel bitki gözlemi planlanması|çevre sorununa ilişkin sınıf projesinin ölçülebilir hedefe bağlanması|atık malzemelerden yeniden kullanım ürünü geliştirilmesi|çevre çalışmasında yerel kurumlarla görüşülmesi|öğrencilerin bir çevre davranışını bir hafta izleyip sonucunu paylaşması|okuldaki bilgilendirme görsellerinin öğrencilerce hazırlanması|yapılan çevre çalışmasının sonuç verilerinin sınıfta değerlendirilmesi',
 school_family: 'okul ve aile arasında kullanılacak iletişim takviminin netleştirilmesi|veli görüşmesinde ailelerin okuldan beklentilerinin alınması|yerel kurumların öğrenci etkinliklerine katkı imkânlarının araştırılması|okul etkinliğine gönüllü veli katkısının görevlerle planlanması|ulaşılamayan aileler için farklı görüşme kanalı belirlenmesi|okul gelişim hedefinin ailelerle somut örnekler üzerinden paylaşılması|ailelerden gelen önerilerin ilgili okul birimine yönlendirilmesi|öğrencilerin aile katılımıyla yürütebileceği sınıf çalışması seçilmesi|veli bilgilendirmelerinde ortak ve anlaşılır ifade kullanılması|okul çevresindeki destek kaynaklarının ailelere tanıtılması|iş birliği etkinliği sonrasında aile geribildiriminin değerlendirilmesi',
 absenteeism_lateness: 'geç kalma saatlerinin ders ve gün bazında incelenmesi|tekrar eden geç kalmalarda ulaşım ve okul giriş koşullarının değerlendirilmesi|öğrencinin zamanında katılımı için kendi hazırlık hedefini belirlemesi|okula zamanında ulaşıp derse geç katılma durumlarının ayrı ele alınması|veliyle görüşmeden önce resmî kayıtların doğrulanması|ders başlangıcında kaçırılan konular için kısa telafi planı yapılması|nöbetçi öğretmen ve sınıf rehber öğretmeni arasındaki bilgi akışının belirlenmesi|sık geç kalan öğrencinin gerekçesinin bireysel görüşmede dinlenmesi|kararlaştırılan destek adımından sonra kayıtların yeniden gözden geçirilmesi|okula giriş zamanlamasının öğrencilere açık biçimde hatırlatılması|geç kalmanın düzenli devam ve öğrenme üzerindeki etkisinin sınıfta konuşulması',
 assessment: 'öğrenme çıktılarıyla sınav sorularının karşılaştırılması|puanlama ölçütlerinin öğrencilere önceden açıklanması|örnek öğrenci ürünü üzerinde öğretmenlerin puanlama uyumunu kontrol etmesi|sınav sorularında açık ve ölçülebilir yönergeler kullanılması|yazılı sınava ek olarak kısa ders içi ölçme araçları seçilmesi|öğrencinin dönüt sonrasında çalışmasını düzeltmesi|ölçme sonuçlarının konu veya beceri bazında analiz edilmesi|grup çalışmalarında bireysel katkının da değerlendirilmesi|soru güçlüğünün örnek öğrenci yanıtlarıyla ele alınması|gereken ölçme uyarlamalarının uygulama öncesinde planlanması|değerlendirme verilerinin telafi etkinliği seçmek için kullanılması',
 remedial: 'eksik öğrenmelerin kısa bir ön yoklamayla belirlenmesi|benzer öğrenme güçlüğü yaşayan öğrencilerle küçük grup çalışması yapılması|önceki hatanın öğrenci tarafından kendi sözüyle açıklanması|konu tekrarında farklı bir örnek ve temsil kullanılması|öğrencinin kısa bağımsız görevle yeniden değerlendirilmesi|kaçırılan dersler için öğrenme önceliklerinin sıralanması|destek çalışmalarının süre ve hedefinin başlangıçta açıklanması|öğrenci çalışmalarının önceki sonuçlarla karşılaştırılması|sınıf rehber öğretmeninin destek takvimini ders öğretmenleriyle koordine etmesi|aileye evde yapılabilecek sınırlı bir tekrar etkinliğinin önerilmesi|sonuç alınmayan destek yönteminin öğrenci geri bildirimiyle gözden geçirilmesi',
 talent_gifted: 'öğrencinin güçlü yönlerinin ders ve etkinlik ürünleriyle belirlenmesi|hazır olduğu konularda açık uçlu zenginleştirme görevi verilmesi|ilgi alanına uygun danışman veya proje grubuyla eşleştirilmesi|öğrencinin kendi araştırma sorusunu oluşturması|öğrencinin farklı çözüm yollarını sınıfta gerekçeleriyle paylaşması|yarışma seçeneğinin öğrenci isteği ve çalışma takvimiyle değerlendirilmesi|özel ilgi alanına uygun kaynak listesinin hazırlanması|akademik ve sosyal ihtiyaçların birlikte izlenmesi|öğrenciye zorlayıcı ancak ulaşılabilir bir gelişim hedefi verilmesi|ürün dosyasında süreç ve sonuç örneklerinin birlikte tutulması|zenginleştirme fırsatlarının öğrenci ve aileyle paylaşılması',
 accessibility: 'ders alanlarının giriş ve hareket yollarının öğrenci ihtiyacına göre kontrol edilmesi|materyallerin okunabilir ve alternatif biçimlerde sunulması|sözlü yönergenin görsel örnekle desteklenmesi|öğrenciye uygun oturma ve araç yerleşiminin belirlenmesi|okul etkinliği öncesinde katılımı zorlaştırabilecek engellerin incelenmesi|öğrencinin tercih ettiği yardım biçiminin kendisine sorulması|erişim güçlüğünün ilgili okul birimine yer ve durum bilgisiyle bildirilmesi|çevrim içi görevlerde kullanılabilir dosya biçimlerinin seçilmesi|uyarlama sonrası öğrencinin görevi bağımsız tamamlayıp tamamlamadığının izlenmesi|alternatif yanıt seçeneklerinin ölçülen hedef korunarak hazırlanması|paylaşılan araçların gerektiğinde öğrenciye yakın ve güvenli biçimde konumlandırılması',
 emergency: 'tahliye güzergâhlarının dersliklerde görünür tutulması|toplanma alanında yoklama görevlerinin önceden belirlenmesi|hareket desteğine ihtiyacı olan öğrencilerin tahliye düzeninin ilgili birimle planlanması|farklı dersliklerden toplanma alanına giden güzergâhların tanıtılması|tatbikatta yaşanan gecikmelerin yer ve zaman bilgisiyle kayda alınması|sınıf grubuna işe yarayan acil durum iletişim yolunun açıklanması|kapı ve çıkışların eşya ile kapatılmamasının düzenli kontrol edilmesi|yeni gelen öğrenci ve personele toplanma alanının gösterilmesi|öğrencilerle hazırlık adımlarının yaşa uygun örneklerle çalışılması|tatbikat sonrası öğretmen geri bildirimlerinin yönetimle değerlendirilmesi|acil durumda sınıf listesine erişim yönteminin sorumlu öğretmenlere açıklanması',
 transport: 'servis bekleme alanının öğrencilere gösterilmesi|ulaşım gecikmelerinin devam kayıtlarıyla birlikte değerlendirilmesi|servis değişikliğinde veli bilgilendirme yolunun netleştirilmesi|okul girişinde yayaların kullandığı geçişlerin gözlenmesi|tekrarlanan ulaşım sorunlarının okul yönetimine yer ve saat bilgisiyle bildirilmesi|öğrencilerin güvenli iniş biniş davranışlarını örneklerle öğrenmesi|servis beklerken öğrencinin yardım isteyebileceği görevlinin tanıtılması|hava koşulları nedeniyle ulaşımda aksama olduğunda iletişim düzeninin açıklanması|ulaşım güçlüğü yaşayan öğrencinin derslere katılımı için destek adımı belirlenmesi|etkinlik dönüşünde öğrenci listesi ve teslim işleyişinin önceden kontrol edilmesi|ulaşım planına ilişkin öğrenci ve veli geri bildirimlerinin izlenmesi',
 boarding: 'pansiyon etüt düzeninin öğrencilerin öğrenme ihtiyaçlarıyla birlikte değerlendirilmesi|yeni yatılı öğrenciler için uyum görüşmesi planlanması|belletici ve ders öğretmeni arasındaki bilgi paylaşım yolunun belirlenmesi|uyku ve dinlenme düzeninin derslere katılıma etkisinin gözlenmesi|hafta içi çalışma düzeninde ders tekrarı için uygun zaman ayrılması|öğrencilerin pansiyonda destek isteyebilecekleri kişilerin tanıtılması|etütlerde kullanılan materyallerin erişilebilir yerlerde tutulması|aileyle görüşülmesi gereken konularda iletişim sorumlusunun belirlenmesi|pansiyon ortak alanlarının güvenli kullanımının gözden geçirilmesi|akran ilişkilerine ilişkin tekrar eden gözlemlerin rehberlikle paylaşılması|öğrencilerden etüt ve uyum çalışmaları hakkında geri bildirim alınması',
 school_resources: 'ders araçlarının kullanım amacına uygunluğunun kontrol edilmesi|öğretmenlerin ortak materyal ihtiyaçlarını dönem başında listelemesi|ödünç alınan eğitim araçlarının dönüş tarihinin kaydedilmesi|arızalı materyalin güvenli biçimde kullanım dışında tutulması|araç gerecin öğrenciye erişilebilir biçimde yerleştirilmesi|dijital araç bulunamadığında basılı materyal seçeneği hazırlanması|birden çok sınıfta kullanılan araçlar için saat çizelgesi oluşturulması|öğrencilerin araç kullanma yönergesini etkinlik öncesinde denemesi|çalışma sonrası materyalin temiz ve eksiksiz teslim edilmesi|satın alma veya bakım ihtiyacının kullanım sıklığına göre önceliklendirilmesi|materyalin öğrenmeye katkısının öğrenci ürünü üzerinden değerlendirilmesi',
 attendance_awards: 'olumlu öğrenci katkılarının farklı etkinlik alanlarında görünür kılınması|somut davranış ve yapılan çalışmanın geri bildirimde belirtilmesi|resmî ödül işlemlerinde güncel okul kayıtlarının önceden kontrol edilmesi|sosyal ve sportif başarı örneklerinin okul içinde paylaşılması|öğrencinin kendi ilerleyişine ilişkin örneğin tanınması|öğrenci katkısına ilişkin öğretmen gözlemlerinin bir araya getirilmesi|teşvik çalışmalarında fırsat erişiminin gözetilmesi|ekip başarısında bireysel katkıların da kaydedilmesi|öğrenciye bir sonraki gelişim hedefinin gösterilmesi|kutlama ve duyurularda öğrenci tercihleriyle mahremiyetin gözetilmesi|teşvik uygulamalarının farklı öğrencilerin katılımına etkisinin izlenmesi',
 year_end: 'yıl başındaki sınıf hedefleri ile dönem sonu sonuçlarının karşılaştırılması|tamamlanan karar ve takip gerektiren işlerin ayrı kaydedilmesi|öğrenci ürünlerinden öğrenme gelişimini gösteren bir örnek seçilmesi|devam, ölçme ve ödev kayıtlarının birlikte değerlendirilmesi|işe yarayan sınıf uygulamalarının gerekçeleriyle paylaşılması|sonuç alınamayan destek yöntemlerinin nedenlerinin incelenmesi|gelecek dönem için kısa öncelik listesi hazırlanması|öğrenci ve velilerden gelen dönem sonu görüşlerinin değerlendirilmesi|projelerin süreç ve ürün sonuçlarının özetlenmesi|yeni sınıf rehber öğretmenine iletilmesi gereken bilgilerin belirlenmesi|kayıt ve belgelerin erişim kurallarına uygun biçimde arşivlenmesi',
 school_culture: 'yeni öğrencilerin okul yaşamına katılabileceği etkinliklerin tanıtılması|ortak alanlarda saygılı kullanım örneklerinin çalışılması|sınıfların birlikte görev alacağı okul etkinliği planlanması|öğrencilerin okul yaşamıyla ilgili önerilerini duyurabilecekleri alan oluşturulması|olumlu öğrenci katkılarının sınıf içinde görünür kılınması|ailelerin okul etkinliklerine katılım yollarının açıklanması|öğrenci kulüplerine erişim güçlüklerinin değerlendirilmesi|okulun ortak değerlerinin günlük davranış örneklerine bağlanması|öğrencilere okulda destek isteyebilecekleri kişilerin tanıtılması|farklı sınıflardan öğrencilerin ortak bir toplumsal sorumluluk görevi üstlenmesi|öğrencilerden okula aidiyetlerini etkileyen koşullar hakkında geri bildirim alınması',
 privacy: 'toplantı tutanağında ayrıntı gerektirmeyen öğrenci bilgilerinin çıkarılması|öğrenci verilerine erişimin ilgili görevlerle sınırlandırılması|öğrenci fotoğrafı veya ürününün paylaşımında izin koşullarının kontrol edilmesi|veli görüşme notlarının yalnız ilgili kişilerle paylaşılması|öğrenci listesinin grup mesajı yerine uygun okul kanalından iletilmesi|paylaşım öncesi dosyanın alıcı ve erişim izinlerinin kontrol edilmesi|gündeme getirilen hassas konunun ayrı ve kapalı görüşmede değerlendirilmesi|fiziksel öğrenci belgelerinin güvenli yerde saklanması|eski çıktılara kimlerin erişebildiğinin düzenli gözden geçirilmesi|öğrencilere kişisel bilgilerinin hangi amaçla istendiğinin açıklanması|yanlış kişiye bilgi iletildiğinde okul yönetimine bildirim yolunun belirlenmesi'
};

/* Sık kullanılan başlıklarda öğretmen görüşlerine özgü ek uygulamalar. */
const sokSpeakerActions = {
 academic: 'öğrencinin aynı öğrenme çıktısına ait iki çalışmayı karşılaştırıp ilerlemesini açıklaması|ders başındaki kısa sorulardan elde edilen sonuçlarla aynı dersin etkinliklerinin uyarlanması|sınav sonuçlarının dersin işleniş hızı açısından zümrede değerlendirilmesi|kavram yanılgılarının bir örnek ve bir karşı örnekle ele alınması|başarısı yükselen öğrenciden işe yarayan çalışma alışkanlığını paylaşmasının istenmesi|düşük sonuç alınan bir konuda önce günlük dilde sonra dersin kavramlarıyla açıklama yapılması|öğrencilerin kendi çözümünü örnek bir yanıtla karşılaştırması|akran desteğinden sonra bağımsız çözümle öğrenmenin kontrol edilmesi|ödevlerin tüm sınıf yerine öğrenme ihtiyacına göre farklılaştırılması|geride kalan öğrenciler için küçük bir çalışma takviminin öğrenciyle birlikte hazırlanması|desteğin etkililiğinin yalnız notla değil beceri gelişimiyle de takip edilmesi',
 parent_contact: 'aileye en uygun görüşme kanalının ilk iletişimde sorulması|veliden öğrencinin evdeki çalışma düzenine ilişkin somut gözlem alınması|uzun süre yanıt alınamadığında sınıf rehber öğretmeninin okul yönetimiyle alternatif iletişim yolunu belirlemesi|görüşme öncesi ilgili ders öğretmeninden bir örnek çalışma istenmesi|aile görüşmesinde okulun sağlayabileceği desteğin açıkça anlatılması|veli toplantısında genel sınıf konularıyla bireysel öğrenci görüşmelerine ayrı süre ayrılması|öğrencinin kabul ettiği hedefin aileye kendi ifadeleriyle aktarılmasına fırsat verilmesi|görüşmede kritik bir nokta anlaşılmadığında örnek verilerek yeniden açıklanması|açık kalan bir sorunun çözümünü değerlendirmek için kısa bir izleme görüşmesi yapılması|yüz yüze görüşmeye katılamayan velilere farklı saat aralıkları sunulması|görüşme sonunda veli ve öğretmenin üstleneceği adımların ayrı ayrı özetlenmesi',
 common_exams: 'uygulama başlamadan önce sınıflar arasındaki saat farkının gözden geçirilmesi|sınav kitapçıklarının sayfa sırası ve okunabilirliğinin kontrol edilmesi|mazeret sınavındaki soruların benzer öğrenme çıktılarıyla ilişkilendirilmesi|sınav yönergesinde öğrencilere okunacak ortak bir açıklama hazırlanması|soru kâğıtları dağıtıldıktan sonra eksik baskının bildirilme yolunun açıklanması|puanlamada kabul edilebilecek alternatif çözüm yollarının zümrede incelenmesi|farklı şubelerin sonuçlarının soru bazında karşılaştırılması|benzer hataların yoğun olduğu sorularda sonucun ölçme aracı açısından da incelenmesi|sınav sonrası geri bildirim için ayrı bir ders bölümü planlanması|sınav sonunda evrak sayısının tutanakla karşılaştırılması|sınav oturma düzeninde erişim ihtiyacı olan öğrenciler için uygun yerin belirlenmesi',
 guidance: 'öğrenciyle görüşme öncesinde kısa bir öğretmen gözlemi formu hazırlanması|sınıf rehberlik etkinliğinin önceliğinin öğrencilerden alınan geri bildirimle belirlenmesi|rehberlik desteğinden sonra öğrencinin derse dönüşünü kolaylaştıran uygulamaların planlanması|zorlanan öğrenciye okulda yardım isteyebileceği birden fazla yetişkinin tanıtılması|öğretmenlerden gözlem notlarında yorum yerine somut davranışı yazmalarının istenmesi|rehberlik servisiyle ortak çalışma gerektiren konularda öğretmenin ve servisin rollerinin açıklanması|aile görüşmesinden önce öğrencinin paylaşılmasını istediği hususların dinlenmesi|sınıf içi sorunların gerektiğinde öğrenci ve akran grubu düzeyinde ayrı değerlendirilmesi|rehberlik görüşmesi gerektiren acil ve rutin durumların öğretmenlerce ayırt edilmesi|tekrarlanan sorunlarda desteğin öğrencinin günlük okul yaşamına etkisinin kontrol edilmesi|ortak rehberlik çalışmalarında kişisel ayrıntılar yerine sınıfın genel ihtiyacının paylaşılması',
 attendance: 'arkadaşından aldığı ders notuyla eksiklerini tamamlayan öğrencinin kısa bir kontrol göreviyle izlenmesi|birden çok gün devamsızlık yapan öğrenciye okulda ilk görüşme için uygun zaman ayrılması|farklı derslerde yinelenen katılım sorununun ders saatleriyle karşılaştırılması|öğrencinin okul dışı yükümlülüklerinin devamı etkileyip etkilemediğinin görüşmede ele alınması|düzenli devamı yeniden sağlanan öğrencinin işe yarayan destekleri ifade etmesi|dönüş haftasında ödev teslimlerinin öğrencinin yetişebileceği biçimde planlanması|öğrencinin kendi devam hedefini takip çizelgesinde görmesi|bir dersteki devam güçlüğünün o derse ilişkin öğrenme ihtiyacıyla birlikte ele alınması|sınıf değişikliği veya nakil sonrası devamın ayrı izlenmesi|devamı aksatan bir sınıf etkinliği olduğunda kayıtların ilgili öğretmenlerle karşılaştırılması|öğrencinin yakın tarihli devam durumunun veliyle yapılan görüşmede önceki dönemle karşılaştırılması'
};

const sokSpeakerRoleTopics = {
 'sınıf rehber': ['opening','closing','prior_decisions','attendance','absenteeism_lateness','dress','promotion','school_family','class_profile','adaptation','cleanliness','student_parent_teacher','study_skills'],
 'rehberlik': ['exam_anxiety','bep_adaptation','family_support','psychosocial','bullying','peer_relations','child_rights','career','harmful_habits','accessibility'],
 'idare': ['regulation','emergency','transport','boarding','attendance_awards','year_end'],
 'bilişim': ['digital','digital_balance','privacy','digital_safety'],
 'edebiyat': ['library_reading','language_use'],
 'biyoloji': ['nutrition','health','environment'],
 'beden': ['clubs','competitions_trips'],
 'matematik': ['assessment','remedial','academic_risk'],
 'din': ['social_responsibility','values'],
 'coğrafya': ['scientific_project']
};

function sokProposalOptions(topic, mode, people = [], usage = new Map(), existing = '') {
 const teacher = mode === 'speaker';
 const dedicated = teacher ? sokSpeakerActions[topic] : '';
 const actionBank = dedicated || sokProposalActions[topic];
 if (!actionBank) return [];
 const actions = actionBank.split(/[\n|]/);
 if (!teacher) {
  return actions.map((action,i) => sokMinuteExamples[topic]?.[i]?.[0] || sokDiscussionParagraph(topic,action,i));
 }
 const roles = people.filter(person=>person.name && !/^\.+$/.test(person.name)).map(person=>{
  const branch = sokLocalNorm(person.branch);
  const rule = sokBranchTemplates.find(([pattern])=>pattern.test(branch));
  const specialty = rule?.[2][topic] || (topic==='bep_adaptation' ? rule?.[2].special_education : null) || [];
  const matches = sokSpeakerRoleTopics[rule?.[1][0]]?.includes(topic);
  const role = /öğretmen|müdür|psikolojik danışman/.test(branch) ? person.branch : rule?.[1][1] || 'Öğretmen';
  const key = person.name.toLocaleUpperCase('tr-TR');
  return {key, label:role+' '+person.name, specialty, score:specialty.length?0:matches?1:2};
 });
 const existingNames=existing.toLocaleUpperCase('tr-TR');
 const unused = roles.filter(person=>!existingNames.includes(person.key));
 const ordered = (unused.length?unused:roles).sort((a,b)=>a.score-b.score || (usage.get(a.key)||0)-(usage.get(b.key)||0));
 const pool = ordered.filter(person=>person.score===ordered[0]?.score);
 const suggestions = actions.map((action,i)=>{
  const person = pool[i%pool.length];
  const label = person?.label||'Katılımcı öğretmen';
  const example = sokMinuteExamples[topic]?.[i]?.[1];
  const body = example ? example[0].toLocaleLowerCase('tr-TR') + example.slice(1) : '';
  return {text:example?`${label}, ${body}`:sokSpeakerParagraph(topic,label,action,i),person,action};
 });
 const branchRemarks = ordered.flatMap(person=>person.specialty.map(remark=>({
  text:`${person.label}, ${remark} ${sokDiscussionDetails[topic][1]}`,
  person
 })));
 return [...suggestions,...branchRemarks];
}

const sokProposalPositions = {};
const sokProposalPositionKey = 'sokProposalPosition347';

function sokNextProposal(topic, mode, options, excluded = () => false) {
 if (!options.length) return null;
 const key = topic+'|'+mode;
 let history = sokProposalPositions;
 try {
  const saved=JSON.parse(localStorage.getItem(sokProposalPositionKey)||'null');
  if(saved && typeof saved==='object')history={...saved,...sokProposalPositions};
 } catch {}
 const start = Math.max(0,Number(history[key])||0);
 for (let step=0;step<options.length;step++){
  const index=(start+step)%options.length;
  const value=options[index];
  if(excluded(value))continue;
  sokProposalPositions[key]=history[key]=(index+1)%options.length;
  try {localStorage.setItem(sokProposalPositionKey,JSON.stringify(history));} catch {}
  return {value,index};
 }
 return null;
}
