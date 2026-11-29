# K11 Bilgi Yarışması — Ana Plan

## Proje özeti

G231210067 numaralı öğrenci için, **Tarih 7** konularını soru-cevap akışıyla çalıştıran mobil bilgi yarışması. Arayüz karanlık ve aydınlık temalarda kullanılabilir olmalı. Teknoloji seçimi ve PDF’deki özel teslim ölçütleri henüz doğrulanmadı.

## Hedefler

- Kullanıcının tarih sorularını anlaşılır bir akışta yanıtlaması.
- Her soruda seçenekleri görüp bir yanıt seçebilmesi.
- Doğru/yanlış geri bildirimi alıp sınav sonunda puanını görmesi.
- Aydınlık/karanlık tema arasında geçiş yapabilmesi.
- Soru ve tema verilerinin arayüzden ayrılması.

## Ana kullanıcı akışı

1. Ana ekranda yarışmayı başlat.
2. Soru ekranında soru ve seçenekleri görüntüle.
3. Bir seçenek seç; yanıtı kilitle ve geri bildirimi göster.
4. Sonraki soruya ilerle.
5. Sonuç ekranında puanı ve doğru sayısını gör; yeniden başlat veya ana ekrana dön.
6. Ayarlardan aydınlık/karanlık tema seç.

## Ekranlar

- **Ana ekran:** Uygulama adı, Tarih 7 bilgisi, başlat düğmesi, tema kısayolu.
- **Soru ekranı:** İlerleme göstergesi, soru metni, seçenek kartları, yanıt sonrası geri bildirim ve devam düğmesi.
- **Sonuç ekranı:** Puan, doğru/yanlış özeti, tekrar oyna ve ana sayfaya dön.
- **Ayarlar:** Aydınlık/karanlık tema seçimi; seçimin sonraki açılışta korunması.

## İşlevsel gereksinimler

- Sorular; soru metni, seçenekler, doğru seçenek ve konu/ünite bilgisi içermeli.
- Aynı soruda birden fazla yanıt seçilememeli; yanıt verildikten sonra seçenekler kilitlenmeli.
- Puan, doğru yanıtlar üzerinden hesaplanmalı; bitişte özetlenmeli.
- Tema tercihi aydınlık, karanlık ve mümkünse sistem varsayılanı seçeneklerini desteklemeli.
- Boş/eksik soru verisi uygulamanın çökmesine yol açmamalı.

## Görsel tasarım ilkeleri

- Aydınlık tema: açık yüzeyler, koyu metin, belirgin vurgu rengi.
- Karanlık tema: koyu yüzeyler, açık metin, aynı vurgu renginin erişilebilir tonları.
- Her iki temada da doğru ve yanlış durumları yalnızca renkle değil metin/ikonla da anlatılmalı.
- Seçenek, buton ve metin kontrastı okunabilir olmalı; dokunma hedefleri rahat kullanılmalı.
- Tema renkleri tek bir tema tanımında tutulmalı; ekranlarda sabit renk kullanılmamalı.

## Veri modeli taslağı

```text
Question
  id: benzersiz kimlik
  topic: konu/ünite
  prompt: soru metni
  options: seçenek listesi
  correctOptionIndex: doğru seçeneğin sırası
  explanation: isteğe bağlı açıklama
```

İlk sürümde sorular yerel dosyadan okunabilir. PDF’de çevrimiçi veri veya kalıcı kayıt isteniyorsa mimari buna göre güncellenmeli.

## Uygulama aşamaları

1. **Ödev maddelerini doğrula:** PDF’de istenen teknoloji, asgari ekranlar, veri kaynağı, teslim biçimi ve değerlendirme ölçütlerini plana ekle.
2. **Temel iskelet:** Uygulama giriş noktası, gezinme, tema altyapısı ve ortak bileşenler.
3. **Soru akışı:** Yerel soru modeli/verisi, cevap seçimi, ilerleme ve puan hesabı.
4. **Ekranlar:** Ana ekran, soru ekranı, sonuç ekranı ve ayarlar.
5. **Tema ve son düzen:** Aydınlık/karanlık geçişi, tercihin saklanması, hata/boş durumları ve erişilebilirlik.
6. **Teslim hazırlığı:** PDF’de istenen rapor, ekran görüntüsü, kaynakça ve paketleme maddelerini tamamla.

## Klasörlerin amacı

- `app/`: uygulama kurulumu, başlangıç noktası ve gezinme.
- `core/`: tema, sabitler ve ortak yardımcılar.
- `data/`: soru verisi ve veri erişim katmanı.
- `domain/`: soru ve yarışma kuralları/modelleri.
- `presentation/`: ortak görsel bileşenler ve ekran sunumu.
- `features/quiz/`: yarışma akışı ve soru ekranı.
- `features/history/`: Tarih 7 içerikleri/soru kategorileri.
- `features/settings/`: tema ve kullanıcı tercihleri.
- `assets/`: görseller, ikonlar ve statik içerik.
- `docs/`: ödev notları ve proje belgeleri.
- `tests/`: birim ve arayüz testleri için başlangıç alanı.

## PDF ile doğrulanacaklar

- Zorunlu mobil teknoloji ve araç zinciri.
- Zorunlu ekranlar ve işlevler.
- Soru sayısı, Tarih 7 kapsamı ve içerik kaynağı.
- Tema geçiş yöntemi ve tercih saklama gereksinimi.
- Veritabanı, internet bağlantısı veya kullanıcı hesabı gereksinimi.
- Rapor, sunum, kaynakça ve teslim dosyası biçimi.
