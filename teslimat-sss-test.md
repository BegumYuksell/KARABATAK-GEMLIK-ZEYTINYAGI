1. Kargo, Teslimat ve Sipariş Takip Rehberi
Gemlik Zeytinyağı (Üretici Hüseyin Bey) için siparişlerin oluşturulması ve teslim sürecinin izlenmesi şu adımlarla ilerler:

Ürün inceleme ve sipariş oluşturma: Müşteri ürün sayfasından zeytinyağı seçeneklerini inceler ve sipariş formunu doldurarak siparişini oluşturur. Sistem sipariş kaydını açar ve bir Sipariş No (veya Takip No) üretir.

Durum sorgulama: Müşteri, sipariş takip ekranına Sipariş No veya Takip No girerek güncel aşamayı görüntüler.

Sipariş aşamaları:

alındı: Sipariş kaydının sisteme düştüğü ilk aşama.

hazırlanıyor: Üretici tarafında ürünün paketleme ve sevkiyat öncesi işlemlerinin yapıldığı aşama.

kargoda: Paketin Türkiye geneli gönderim için kargoya verildiği aşama.

teslim: Siparişin alıcıya ulaştığının kaydedildiği son aşama.

Tarihli durum geçmişi (siparis_durumlari): Sorgulama ekranında yalnızca son durum değil, siparis_durumlari kaydına dayalı tarihli durum geçmişi listelenir; böylece hangi aşamanın ne zaman gerçekleştiği sırayla takip edilir.

2. Sıkça Sorulan Sorular (SSS)
Siparişimi nasıl takip edebilirim?
Sipariş oluşturulduktan sonra verilen Sipariş No veya Takip No ile takip ekranından sorgulama yapabilirsiniz.

Hangi sipariş durumları görüntülenir?
Sistemde sırasıyla alındı, hazırlanıyor, kargoda ve teslim durumları yer alır.

Tarihli durum geçmişi (siparis_durumlari) ne işe yarar?
Siparişin hangi tarihte hangi aşamadan geçtiğini adım adım görmenizi sağlar.

Kargo gönderimi hangi bölgeyi kapsar?
Gemlik Zeytinyağı (Üretici Hüseyin Bey) Türkiye geneli kargoyla gönderim yapar.

Sipariş No veya Takip No olmadan sorgulama yapılabilir mi?
Hayır, takip ekranı kayıtlı siparişin eşleştirilmesi için Sipariş No veya Takip No gerektirir.

Durum geçmişinde tarih sıralaması nasıl görünür?
Kayıtlı siparis_durumlari satırlarına göre tarih bilgisiyle birlikte listelenir.

3. Test Senaryoları Kontrol Listesi
[ ] Ürün inceleme ekranı: Ürün detayları ve seçenekleri hatasız yükleniyor mu?

[ ] Sipariş oluşturma: Geçerli bilgilerle sipariş kaydedildiğinde Sipariş No / Takip No üretiliyor mu?

[ ] İlk durum (alındı): Yeni oluşturulan siparişin başlangıç durumu alındı olarak kaydediliyor mu?

[ ] Durum geçişleri (hazırlanıyor -> kargoda -> teslim): Yönetim/veri akışında durum güncellemeleri sırasıyla işleniyor mu?

[ ] Sipariş No ile sorgulama: Doğru Sipariş No girildiğinde güncel durum ve geçmiş dönüyor mu?

[ ] Takip No ile sorgulama: Doğru Takip No girildiğinde aynı sipariş kaydı eşleşiyor mu?

[ ] Tarihli durum geçmişi (siparis_durumlari): Her durum değişikliğinin tarihiyle birlikte eksiksiz listelendiği doğrulanıyor mu?

[ ] Geçersiz/boş numara kontrolü: Hatalı veya boş Sipariş No / Takip No girildiğinde kayıt bulunamadığına dair sade uyarı veriliyor mu?

[ ] Veri gizliliği kontrolü: Ekranlarda ve test kayıtlarında gerçek kişisel veri veya gerçek kargo şirketi gizli bilgisi bulunmuyor mu?