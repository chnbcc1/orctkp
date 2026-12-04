// Her gündem için kısa takip cümlesi.
const sokDiscussionDetails = {
 opening: 'Ek gündem önerileri varsa görüşme sırasına yazılabilir.',
 parent_contact: 'Bir sonraki görüşmede okulda ve evde nelerin yapılabildiğine bakılabilir.',
 dress: 'Okulun uygulamasıyla ilgili tereddütler yönetimle görüşülerek öğrencilere ortak bir açıklama yapılabilir.',
 class_change: 'Şube değişikliği değerlendirmesinde talebin gerekçesiyle birlikte mevcut şubede denenmiş destekler ve olası değişikliğin öğrenciye etkisi ele alınabilir.',
 maarif: 'Öğrenciye çalışmanın sonunda neyi yapabilmesi beklendiği baştan açıklanabilir.',
 academic: 'Öğrencinin ikinci çalışmada aynı hatayı yapıp yapmadığı kontrol edilebilir.',
 curriculum: 'Süre yetişmediğinde sonraki derste hangi konunun ele alınacağı öğrenci çalışmalarına bakılarak belirlenebilir.',
 promotion: 'Gelişimin hangi çalışmayla ve ne zaman kontrol edileceği öğrenciye açıklanabilir.',
 special_education: 'Uyarlamanın işe yarayıp yaramadığı öğrencinin etkinliğe katılımı ve benzer görevi daha az yardımla tamamlayabilmesi üzerinden değerlendirilebilir.',
 bep_adaptation: 'Sonraki görüşmede öğrencinin görevin hangi kısmını artık kendi başına yaptığına bakılabilir.',
 resources: 'Ders için gereken araç eksikse öğretmen aynı konuyu işleyebileceği başka bir etkinlik hazırlayabilir.',
 common_exams: 'Sınavın uygulanması sırasında yaşanan sorunlar, soru sonuçlarından ayrı kayda alınabilir.',
 activities: 'Etkinlik sonunda öğrencilerden yaptıkları görevle ilgili kısa bir görüş alınabilir.',
 values: 'Çalışma sonunda öğrenciler okulda benzer bir durumda ne yapacaklarını anlatabilir.',
 safety: 'Bildirimde sorunun nerede görüldüğü yazılırsa ilgili görevli daha kolay kontrol edebilir.',
 school_safety: 'Aynı sorun tekrar ederse nöbet kaydındaki yer ve saat bilgisine bakılabilir.',
 attendance: 'Yapılan görüşmeden sonra öğrencinin devam kaydına yeniden bakılabilir.',
 guidance: 'Yönlendirme sonrasında öğretmenin sınıfta atabileceği adım rehberlik servisiyle konuşulabilir.',
 projects: 'Ara üründe görev paylaşımı ve kaynak kullanımı görüldüğünde danışmanın geri bildirimi teslim tarihini beklemeden çalışmaya yansıtılabilir.',
 prior_decisions: 'Gözden geçirme sırasında tamamlanmış, izlemeye devam edilecek ve yeniden değerlendirilecek kararların ayrı gösterilmesi sonraki takip tarihini belirlemeyi kolaylaştırır.',
 closing: 'Sonraki toplantıya kalan konular ayrıca kayda alınabilir.',
 exam_anxiety: 'Ders içi çalışma örnekleri ile sınav sırasındaki güçlük birlikte incelendiğinde öğrencinin içerik, süre kullanımı veya sınav ortamı açısından neye ihtiyaç duyduğu ayrıntılandırılabilir.',
 school_stewardship: 'Teslim kayıtlarıyla arıza bildirimleri birlikte incelendiğinde ortak araçların hangi kullanım aşamasında zarar gördüğü ve hangi malzemenin bakım gerektirdiği belirlenebilir.',
 scientific_project: 'Araştırma sorusu, veri toplama biçimi ve eldeki malzeme birlikte değerlendirildiğinde öğrencilerin okul koşullarında tekrarlanabilir bir çalışma yürütmesi kolaylaşır.',
 wellbeing: 'Öğrencinin ders ve teneffüsteki katılımına ilişkin gözlemler, sağlık ve sosyal destek ihtiyacının ayrı değerlendirilmesine yardımcı olur.',
 digital_safety: 'Örneklerin sonunda öğrenciye bir bağlantıyı kime bildireceği ve hangi bilgiyi paylaşmayacağı sorularak güvenli davranışın anlaşılıp anlaşılmadığı görülebilir.',
 digital_balance: 'Dijital aracın kullanıldığı bölüm ile ekransız bölümün öğrenme amacı ayrı belirlendiğinde dikkat ve katılım üzerindeki etkiler karşılaştırılabilir.',
 digital: 'Öğrencinin teknolojiye farklı koşullarda erişebildiği gözetilerek aynı öğrenme çıktısını karşılayan alternatif bir görev önceden hazırlanabilir.',
 regulation: 'Kurulda tereddüt yaratan uygulamalar örnekleriyle kaydedilebilir. Açıklama alınması gereken nokta ve ilgili okul birimi takip için ayrıca belirtilir.',
 class_profile: 'Bir öğrencinin tek bir dersteki görünümü üzerinden sınıfın tamamı hakkında sonuç çıkarılmasını önlemek için farklı ders ve çalışma biçimlerinden gözlem alınabilir.',
 adaptation: 'Uyum çalışmalarının etkisi, öğrencinin ilk haftalarda okul birimlerine ulaşabilmesi, sınıf rutinini takip etmesi ve akran grubuna katılması üzerinden izlenebilir.',
 health: 'Okulda yapılacak düzenleme, öğrencinin katılım ve erişim ihtiyacı üzerinden tarif edilebilir. İlgisiz sağlık ayrıntılarının görüşme kaydına taşınmasına gerek duyulmaz.',
 financial_support: 'Materyal veya ulaşım sorunu belirlendiğinde mevcut okul imkânının öğrencinin katılımına gerçekten yansıyıp yansımadığı izlenebilir.',
 study_skills: 'Öğrencinin bir hafta sonra planı uygulayıp uygulayamadığı birlikte değerlendirilebilir.',
 family_support: 'Aileyle kararlaştırılan ev desteği ve okulda sürdürülecek sınıf içi uygulama kayıt üzerinde ayrı gösterilebilir.',
 nutrition: 'Beslenme etkinliği hazırlanırken öğrencilerin okulda gerçekten erişebildiği seçeneklerin ele alınması, önerilerin günlük hayata aktarılmasını kolaylaştırır.',
 harmful_habits: 'Öğrencinin riskli bir durumda destek isteyebileceği yetişkini ve başvuru yolunu bilmesi, bilgilendirme çalışmasının somut göstergelerinden biri olarak ele alınabilir.',
 cleanliness: 'Sık karşılaşılan sorunların ortak alan ve saat bilgisiyle kaydedilmesi, eksik malzeme ile kullanım alışkanlığından kaynaklanan sorunları ayırt etmeyi kolaylaştırır.',
 homework_project: 'Öğrencinin ilk ürünü ile geri bildirimden sonra düzelttiği ürün karşılaştırıldığında ödevin hangi öğrenme çıktısına katkı sağladığı görülebilir.',
 career: 'Meslek ve eğitim seçenekleri konuşulurken öğrencinin ilgi alanı, ilgili alandaki somut görevler ve deneyebileceği bir sonraki adım birlikte ele alınabilir.',
 student_parent_teacher: 'Görüşme sonunda öğrenci, ailesi ve öğretmen tarafından üstlenilecek adımlar ayrı belirlenirse sonraki değerlendirmede desteğin hangi bölümünün uygulandığı görülebilir.',
 academic_risk: 'Birden fazla derste görülen düşük sonucun ortak bir çalışma alışkanlığından mı, derslere özgü öğrenme eksiklerinden mi kaynaklandığı destek planını değiştirir.',
 active_participation: 'Katılımın söz alma, yazılı katkı ve grup görevinde sorumluluk üstlenme gibi farklı işaretlerle izlenmesi daha dengeli bir değerlendirme sağlar.',
 motivation: 'İlgi düzeyi değerlendirilirken öğrencinin göreve başlama biçimi, yardım isteme davranışı ve görevi sürdürmesi ayrı ayrı ele alınabilir.',
 peer_relations: 'Akran ilişkilerine dair gözlemlerin ders ve teneffüs gibi farklı ortamlardan toplanması, geçici bir anlaşmazlık ile sürmekte olan dışlanmayı ayırt etmeye yardımcı olur.',
 behavior_discipline: 'Davranışı kaydederken hangi koşulda ortaya çıktığı ve hangi eğitim desteğinden sonra değiştiği belirtilirse takip süreci somut gözleme dayanır.',
 bullying: 'Bildirim kaydında olayın zamanı, yeri ve gözlenen davranış belirtilerek rehberlik ve okul yönetiminin ihtiyaç duyduğu bilgilerin mahrem biçimde aktarılması ele alınabilir.',
 psychosocial: 'Ders içindeki desteğin işe yarayıp yaramadığı, öğrencinin okula katılımı ve destek isteme davranışı gibi gözlenebilir göstergelerle izlenebilir.',
 child_rights: 'Öğrencilerin okulda görüş bildirme veya yardım isteme yollarını bir örnek üzerinden açıklayabilmesi, yapılan bilgilendirmenin anlaşılmasına ilişkin ölçüt olabilir.',
 social_responsibility: 'Çalışmanın hedefi belirlenirken yararlanacak grubun ihtiyacı ve öğrencinin üstlenebileceği sorumluluk birlikte incelenebilir. Sonuçta yararlanıcı görüşü de alınabilir.',
 clubs: 'Kulüp katılımı izlenirken kayıtlı öğrenci sayısının yanında üstlenilen görev ve üretilen çalışma da kayda alınabilir.',
 competitions_trips: 'Başvuru ve hazırlık koşullarının yanı sıra etkinlikten sonra hangi öğrenci çalışmasının değerlendirileceği önceden belirlenebilir.',
 library_reading: 'Okuma çalışmasının gelişimi, bitirilen kitap sayısının yanı sıra öğrencinin metinden gerekçe sunabildiği kısa yazı veya konuşma örnekleriyle izlenebilir.',
 language_use: 'Yazılı ve sözlü öğrenci ürünleri, açıklığın, kavram doğruluğunun ve gerekçelendirmenin ayrı ölçütlerle değerlendirilmesine imkân verir.',
 environment: 'Çevre çalışmalarında ilk gözlemle sonraki gözlemin aynı yöntemle yapılması, öğrencilerin uygulamanın etkisini karşılaştırmasına imkân verir.',
 school_family: 'Ailelerden alınan görüşlerin hangi okul birimine iletildiği ve hangi konuda dönüş yapıldığı izlenirse iletişim somut bir iş birliğine dönüşebilir.',
 absenteeism_lateness: 'Geç kalma kayıtları gün ve ders saatine göre karşılaştırıldığında ulaşım kaynaklı gecikme ile okul içi geçiş kaynaklı durumlar ayrı ele alınabilir.',
 assessment: 'Sonuçlara bakılarak hangi konunun sınıfça tekrarlanacağı, kimin ayrıca desteğe ihtiyaç duyduğu belirlenebilir.',
 remedial: 'Çalışmadan sonra aynı konuyu ölçen farklı bir soruyla ilerleme kontrol edilebilir.',
 talent_gifted: 'Zenginleştirme çalışmasının güçlük düzeyi belirlenirken öğrencinin mevcut ürünü ve hangi bölümde daha fazla bağımsız sorumluluk alabileceği incelenebilir.',
 accessibility: 'Bir düzenlemenin uygunluğu, öğrencinin çalışma alanına erişmesi ve görevi mümkün olduğu ölçüde bağımsız tamamlayabilmesi üzerinden değerlendirilebilir.',
 emergency: 'Tatbikat sonrasında tahliye ve toplanma aşamalarına ilişkin aksaklıklar ayrı kaydedilirse düzenlemenin hangi aşamada gerektiği belirlenebilir.',
 transport: 'Ulaşım sorunlarının yer, saat ve öğrencinin derse katılımına etkisi birlikte kaydedilirse okulun değerlendirebileceği destek alanları belirlenebilir.',
 boarding: 'Etüt saatinde hangi konuda çalışıldığı ile öğrencinin derste hangi öğrenme eksiğini kapatması gerektiği birlikte ele alınabilir.',
 school_resources: 'Ortak araçların kullanım sıklığı ve erişim durumu incelendiğinde bakım, yenileme veya paylaşım çizelgesi ihtiyacına öncelik verilebilir.',
 attendance_awards: 'Öğrencinin gelişimi ve okul yaşamına yaptığı katkı, akademik sonuçların yanında somut görev ve davranış örnekleriyle görünür kılınabilir.',
 year_end: 'Sonraki döneme aktarılacak takip notları hazırlanırken tamamlanan işler, etkisi gözlenen uygulamalar ve hâlâ destek gerektiren konular ayrı gösterilebilir.',
 school_culture: 'Okula aidiyetin güçlenip güçlenmediği, farklı öğrencilerin etkinliklerde rol üstlenmesi ve okul yaşamına ilişkin görüşlerini paylaşabilmesi üzerinden izlenebilir.',
 privacy: 'Toplantı kaydında yalnız uygulamayı yürütmek için gereken bilgiler tutulabilir. Hassas ayrıntıların kimle ve hangi okul kanalıyla paylaşılacağı ayrıca değerlendirilir.'
};

function sokDiscussionParagraph(topic, action, index) {
 const context = sokDiscussionDetails[topic];
 const sentence = action[0].toLocaleUpperCase('tr-TR') + action.slice(1);
 if (index % 3 === 2) return `${context} ${sentence} ele alındı.`;
 const verb = index % 3 === 0 ? 'önerildi' : 'görüşüldü';
 return `${sentence} ${verb}. ${context}`;
}

function sokSpeakerParagraph(label, action, index) {
 const object = action.replace(/([ıi])$/, '$1n$1');
 return index % 2 === 0
  ? `${label}, ${object} önerdi.`
  : `${label}, ${action.replace(/([ıi])$/, '$1n$1n')} yerinde olacağını söyledi.`;
}

// Görüşme ve öğretmen görüşü için ayrı ayrı yazılmış, doğrudan düzenlenebilir metinler.
const sokMinuteExamples = {
 academic: [
  ['Yazılı kâğıtlarına bakılırken öğrencinin soruyu hangi adımda bıraktığına da dikkat edilmesi konuşuldu. Konuyu anlamayan öğrenciyle işlemde hata yapan öğrenciye farklı çalışmalar verilmesi önerildi.', 'aynı soruda hata yapan iki öğrencinin aynı yardıma ihtiyacı olmayabileceğini söyledi. Önce çözüm kâğıtlarına bakıp nerede takıldıklarını anlamayı önerdi.'],
  ['Ödevlerini yapan ancak benzer sorularda zorlanan öğrencilerle, ödevlerine düzenli zaman ayıramayan öğrenciler ayrı ayrı ele alındı. Her grup için uygulanabilecek destek konuşuldu.', 'ödevini yapan bir öğrencinin konuyu mutlaka öğrendiği sonucuna varılmaması gerektiğini söyledi. Ödevden bir soruyu derste yardım almadan çözmesinin daha açıklayıcı olacağını belirtti.'],
  ['Bir sonraki yazılıyı beklemeden, zorlanılan konularda kısa sınıf içi çalışmalar yapılması önerildi. Bu çalışmaların sonuçlarına bakılarak kimin tekrar desteğine ihtiyacı olduğu belirlenebilir.', 'konu anlatımını baştan yapmadan önce birkaç kısa soru sormayı önerdi. Böylece öğrencilerin konunun tamamında mı, belli bir bölümünde mi zorlandığı anlaşılabilir.'],
  ['Öğrencilerin yanlış yaptıkları bir soruyu yeniden çözmeleri ve bu kez neyi değiştirdiklerini yazmaları görüşüldü. Öğretmenin düzeltmeyi bir sonraki dersin başında kontrol etmesi önerildi.', 'doğru cevabı tahtaya yazmanın bazen yetmediğini söyledi. Öğrencinin önce kendi çözümünü düzeltmesini, ardından benzer bir soruyu yardım almadan çözmesini önerdi.'],
  ['Desteğe ihtiyaç duyan öğrenciler için kısa süreli çalışma grupları oluşturulması konuşuldu. Grupların sınav puanına göre değil, zorlanılan konuya göre belirlenmesi önerildi.', 'aynı konuda zorlanan birkaç öğrenciyle kısa bir tekrar yapabileceğini söyledi. Konuyu kavrayan öğrencilerin sonraki çalışmada gruptan ayrılabileceğini ekledi.'],
  ['Aileyle görüşürken yalnızca puanın bildirilmesi yerine öğrencinin hangi konuda zorlandığının bir örnekle açıklanması önerildi. Evde yapılabilecek kısa bir çalışma üzerinde duruldu.', 'veliyle görüşmede öğrencinin yapabildiği bir çalışma örneğini de göstermeyi önerdi. Ailenin böylece neyin iyi gittiğini ve nerede yardım gerektiğini daha rahat görebileceğini söyledi.'],
  ['Okula bir süre devam edemeyen öğrencilerin kaçırdığı konuların derslere göre belirlenmesi görüşüldü. Yeni konuyu anlamak için gereken eksiklere öncelik verilmesi önerildi.', 'devamsızlıktan dönen öğrenciye bütün eksik ödevleri bir arada vermek yerine, yeni konuyu anlaması için gereken ilk çalışmayı seçmeyi önerdi.'],
  ['Bir konuda hızlı ilerleyen öğrenciler için aynı sorulardan daha fazla vermek yerine, çözüm yolunu açıklayabilecekleri daha açık uçlu görevler konuşuldu.', 'konuyu erken kavrayan öğrencinin farklı bir çözüm aramasını ve neden o yolu seçtiğini sınıfa anlatmasını önerdi.'],
  ['Öğrencinin başarısını izlemek için aynı beceriyi ölçen iki farklı çalışmasının karşılaştırılması önerildi. İkinci çalışmada neleri kendi başına yapabildiğine bakılabileceği konuşuldu.', 'iki çalışmayı yan yana koyup öğrenciden kendisine göre neyin düzeldiğini anlatmasını istemeyi önerdi. Öğretmenin geri bildirimi de öğrencinin fark etmediği bir nokta üzerinde yoğunlaşabilir.'],
  ['Derslerde ortak görülen güçlükler ele alındı. Özellikle soru kökünü anlamakta zorlanan öğrenciler için farklı derslerde kısa okuma ve açıklama çalışmaları yapılması görüşüldü.', 'öğrencilerden işlem yapmadan önce sorunun ne istediğini bir cümleyle yazmalarını istemeyi önerdi. Böylece soruyu anlamadıkları durumlar işlem hatalarından ayrılabilir.'],
  ['Her öğrenci için bir sonraki değerlendirmeye kadar çalışılacak öncelikli konunun belirlenmesi önerildi. Sonucun, öğretmenlerin paylaşacağı kısa çalışma örnekleri üzerinden yeniden görüşülmesi planlandı.', 'öğrenciye aynı anda birçok eksik vermek yerine, bir sonraki derse kadar tamamlayabileceği bir hedef belirlemeyi önerdi.']
 ],
 attendance: [
  ['Devamsızlığın hangi günlerde tekrarlandığına bakılması konuşuldu. Öğrenciyle görüşüldükten sonra gerekli durumlarda aileye ulaşılması ve sonraki hafta devam kaydının yeniden kontrol edilmesi önerildi.', 'birkaç gün üst üste okula gelmeyen öğrenciyle ara sıra devamsızlık yapan öğrencinin durumunun aynı şekilde ele alınmamasını önerdi. Önce öğrencinin neden okula gelemediğini öğrenmek gerektiğini söyledi.'],
  ['Okula dönen öğrencilerin kaçırdığı konuların derslere göre belirlenmesi görüşüldü. İlk hafta için öğrencinin yetişebileceği bir çalışma planı yapılması önerildi.', 'devamsızlıktan dönen öğrenciden bütün ödevleri birden istememeyi önerdi. Daha sonraki konuları anlayabilmesi için önce hangi çalışmayı yapması gerektiğinin öğrenciye söylenmesini istedi.'],
  ['Aileyle görüşüldükten sonra konuşulan destek adımının ve takip tarihinin kayda alınması önerildi. Öğrencinin devamı düzelmezse görüşmenin yenilenmesi ele alındı.', 'aileyle konuşmanın ardından bir süre devam kaydına yeniden bakılmasını istedi. Aynı sorun sürüyorsa ilk görüşmede gözden kaçan bir neden olup olmadığının öğrenciye sorulabileceğini söyledi.'],
  ['Okula geç gelen öğrencilerle okulda olduğu hâlde derse geç giren öğrencilerin kayıtlarının ayrı değerlendirilmesi konuşuldu. Her durumun nedeni için ilgili öğretmenden bilgi alınması önerildi.', 'okula zamanında gelen bir öğrencinin derse geç girmesiyle servis nedeniyle okula geç ulaşmasının farklı sorunlar olduğunu söyledi. İlk görüşmede gecikmenin nerede başladığına bakılmasını önerdi.'],
  ['Düzenli devam etmeye başlayan öğrencilerin önceki ve güncel kayıtlarının karşılaştırılması görüşüldü. Devamı kolaylaştıran uygulamaların sürdürülmesi önerildi.', 'devamı düzelen öğrenciye neyin işe yaradığını sormayı önerdi. Öğrencinin yanıtı okulda sürdürülebilecek desteği belirlemeye yardımcı olabilir.']
 ],
 parent_contact: [
  ['Veli görüşmesinde öğrencinin okulda hangi konuda zorlandığının bir çalışma örneğiyle anlatılması önerildi. Okulda yapılacak çalışma ile aileden beklenen yardımın görüşme sonunda açıkça belirtilmesi konuşuldu.', 'veli görüşmesine öğrencinin iyi yaptığı bir işi anlatarak başlamayı önerdi. Ardından zorlandığı konunun bir örnekle açıklanmasının aileyle ortak bir adım belirlemeyi kolaylaştıracağını söyledi.'],
  ['Toplantıya gelemeyen veliler için telefon görüşmesi veya ayrı bir randevu önerildi. İlk aramada ulaşılamayan aileler için yeniden aranacak uygun zamanın belirlenmesi konuşuldu.', 'okula gelemeyen velinin görüşme dışında kalmaması gerektiğini söyledi. Uygun olduğu saat öğrenilirse kısa bir telefon görüşmesiyle de ilk adımın atılabileceğini belirtti.'],
  ['Aile görüşmesinde alınan notların bir sonraki görüşmede kullanılabilecek kadar açık tutulması önerildi. Üzerinde anlaşılan çalışma ile yeniden görüşülecek tarih kayda alınabilir.', 'görüşme sonunda okulun ve velinin üstlendiği işi ayrı ayrı söylemeyi önerdi. Sonraki görüşmede iki taraf da neyi takip edeceğini böylece bilir.'],
  ['Birden fazla öğretmenin aynı aileyle görüşmesi gerektiğinde iletişimin sınıf rehber öğretmeniyle planlanması konuşuldu. Derslere özgü gözlemlerin görüşme öncesinde kısa notlarla iletilmesi önerildi.', 'aynı gün birkaç farklı arama yapmak yerine öğretmenlerden kısa notlar alıp aileyle planlı bir görüşme yapmayı önerdi.'],
  ['Öğrencinin de gelişim hedefini anlatabileceği kısa bir bölüm ayrılması görüşüldü. Aile ve öğretmenin desteği, öğrencinin yapabileceği bir çalışma üzerinde birleştirilebilir.', 'yapılacak çalışma belirlenirken öğrenciye de neyi değiştirebileceğini sormayı önerdi. Öğrencinin söz verdiği işi sonraki görüşmede kendisinin anlatabileceğini söyledi.']
 ],
 common_exams: [
  ['Ortak sınav öncesinde öğrenci listeleri, oturma planı ve kitapçık sayısının kontrol edilmesi konuşuldu. Sınavın başında öğrencilere yapılacak açıklamaların sınıflarda aynı olması önerildi.', 'çözümün tamamı doğru olmadığında hangi basamağa kaç puan verileceğinin sınavdan önce konuşulmasını önerdi. Bunun için bir örnek kâğıdı birlikte puanlamanın yeterli olabileceğini söyledi.'],
  ['Sınavdan sonra sorulara verilen cevapların şubelere göre incelenmesi görüşüldü. Aynı hatanın birden fazla şubede görülmesi hâlinde ilgili konunun yeniden ele alınması önerildi.', 'sık yanlış yapılan sorularda önce sorunun anlatımının açık olup olmadığına da bakılmasını istedi. Soruyu anlamakta güçlük çeken öğrencilerle konuyu bilmeyen öğrencilerin çalışması aynı olmayabilir.'],
  ['Mazeret sınavındaki soruların ortak sınavla benzer kazanımları ölçmesi ve süre bakımından karşılaştırılması konuşuldu. Uygulama öncesinde sınav evrakının sorumlu öğretmenlerce kontrol edilmesi önerildi.', 'mazeret sınavında sorular farklı olsa da öğrenciden beklenen becerinin aynı kalması gerektiğini söyledi. İki sınavın birer örnek sorusunun uygulamadan önce karşılaştırılmasını önerdi.'],
  ['Bir sorunun farklı yollarla çözülebildiği durumlarda geçerli çözüm biçimlerinin puanlama anahtarında gösterilmesi önerildi. Puanlama sırasında karşılaşılan yeni çözümlerin birlikte değerlendirilmesi konuşuldu.', 'cevap anahtarındakinden farklı bir yol izleyen öğrencinin çözümüne de bakılmasını istedi. İşlem ve gerekçe doğruysa bu çözümün nasıl puanlanacağı önceden belirlenebilir.']
 ],
 guidance: [
  ['Rehberlik servisine yönlendirme yapılırken öğrencinin hangi durumda zorlandığının ve sınıfta hangi desteğin denendiğinin kısa bir notla iletilmesi konuşuldu. Görüşmeden sonra sınıfta uygulanacak adımın ilgili öğretmenle paylaşılması önerildi.', 'rehberlik servisine verilen notta öğrenci hakkında genel bir yargı yazmak yerine gözlenen durumu anlatmayı önerdi. Öğrencinin hangi çalışmalarda daha rahat katıldığı da not edilebilir.'],
  ['Öğrencilere rehberlik servisine nasıl ulaşabileceklerinin hatırlatılması görüşüldü. Bireysel destek gerektiren durumların sınıf içinde konuşulmaması üzerinde duruldu.', 'öğrencinin destek istemek için arkadaşlarının yanında durumu açıklamak zorunda kalmaması gerektiğini söyledi. Öğrenciye bireysel görüşme isteyebileceği yolun gösterilmesini önerdi.']
 ],
 bep_adaptation: [
  ['Yönergeyi takip etmekte zorlanan öğrencilere görevin kısa basamaklarla verilmesi görüşüldü. Öğrencinin hangi basamağı yardım almadan tamamladığına bakılması önerildi.', 'uyarlamadan sonra öğrencinin yalnızca görevi bitirip bitirmediğine bakmanın yeterli olmayacağını söyledi. Kendi başına yaptığı bölümle yardım aldığı bölümün ayrı kaydedilmesini önerdi.'],
  ['Yazılı veya sözlü yanıt biçimlerinden hangisinin öğrencinin bildiğini daha iyi göstermesine yardım ettiği ele alındı. Uyarlama yapılırken çalışılan hedefin korunması üzerinde duruldu.', 'farklı bir cevap biçimi denendiğinde öğrenciden beklenen öğrenmenin değişmemesi gerektiğini belirtti. Aynı hedef için önce kısa bir örnek görev denemeyi önerdi.']
 ],
 activities: [
  ['Etkinlikte yarışmak istemeyen öğrencilerin hazırlık, kayıt ve sunum işlerine katılması önerildi. Görevlerin her etkinlikte aynı öğrencilere verilmemesi konuşuldu.', 'takımda oynamayan öğrencilerin de skor takibi, malzeme hazırlığı veya organizasyon gibi işler üstlenebileceğini söyledi. Görevleri önceden duyurmayı önerdi.'],
  ['Gezi öncesi öğrencilere derste ele alınan konuyla ilgili bir gözlem sorusu verilmesi önerildi. Dönüşte öğrencilerin örneklerini sınıfta paylaşması görüşüldü.', 'gezi dönüşünde uzun bir rapor istemek yerine öğrencilerin gördükleri bir örneği dersteki konuyla ilişkilendirmelerini önerdi.']
 ],
 resources: [
  ['Laboratuvar veya atölye kullanılmadan önce araçların çalışıp çalışmadığına bakılması ve eksiklerin ilgili birime bildirilmesi konuşuldu. Malzeme bulunamadığında kullanılabilecek bir etkinliğin önceden hazırlanması önerildi.', 'deney başlamadan önce malzemeyi kimin dağıtacağını ve ders sonunda kimin teslim edeceğini öğrencilere söylemeyi önerdi. Böylece eksik veya arızalı araç bir sonraki dersten önce fark edilebilir.']
 ],
 bullying: [
  ['Zorbalık bildirimi geldiğinde öğrencilerin ayrı ayrı ve uygun bir ortamda dinlenmesi görüşüldü. Olayın yeri, zamanı ve tekrar edip etmediği kaydedilerek okul yönetimi ve rehberlik servisiyle paylaşılması önerildi.', 'öğrencinin sorunu anlattıktan sonra ne olacağını bilmesinin önemli olduğunu söyledi. Görüşme sonrasında kime başvurabileceğinin öğrenciye açıklanmasını ve güvenliğinin bir süre izlenmesini önerdi.']
 ],
 school_safety: [
  ['Teneffüslerde sorun yaşanan koridor ve merdivenlerin nöbet kayıtlarından belirlenmesi konuşuldu. Aynı yerde sorun tekrar ediyorsa geçişin nasıl düzenlenebileceğinin okul yönetimiyle görüşülmesi önerildi.', 'öğrencilerin kalabalık bir etkinlikte sorun yaşadıklarında hangi öğretmene ulaşabileceklerini önceden bilmeleri gerektiğini söyledi. Bu bilginin etkinlikten önce kısaca hatırlatılmasını önerdi.']
 ]
};
