# MualliMate+ v7.8.358 — optik yerel kontrast

- v357 güvenli hizalama başarısız olduğunda dört çeyrekte dairesel kontrastı doğrulayan ikinci yöntem.
- Yatay sütun kayması ve düşey satır kayması birlikte modellenir; kayma sınırları yarım hücreden küçüktür.
- Dört köşe ve yön denetimi ile hatalı satır/şablon reddi korunur. Kurtarılan form öğretmen seçimine bağlıdır.
- Başarısızlıkta bölge ve aşama teşhisi gösterilir. Ham fotoğraf başarısızsa ışık normalizasyonu ile hizalama bir kez yeniden denenir; cevaplar ham piksellerden ölçülür.

Test: v357 tarafından reddedilen ince basılı sentetik optikte 20/20 cevap, öğrenci numarası, boş ve çift işaret; eski beş geometrik ve iki sınıflandırma testi başarılı. Gerçek iPhone fotoğrafı bu ortamda doğrudan test edilemedi.
