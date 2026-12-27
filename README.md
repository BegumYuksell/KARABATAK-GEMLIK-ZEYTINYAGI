##Canlı Site
[Gemlik Zeytinyağı Web Uygulamasını Aç] (https://begumyuksel1.github.io/KARABATAK-GEMLIK-ZEYTINYAGI/)


# Gemlik Zeytinyağı (Üretici Hüseyin Bey)

## Projenin Amacı
**Gemlik Zeytinyağı (Üretici Hüseyin Bey)**, yerel zeytinyağı üreticisinin ürünlerini sergilemek ve sipariş süreçlerini takip etmek amacıyla geliştirilen, tamamen tarayıcı içi (client-side) çalışan bir internet programcılığı üniversite takım projesidir. Uygulama herhangi bir sunucu veya veritabanı gerektirmeden `localStorage` desteği ile çalışır.

## Ekip ve Roller
| Ekip Üyesi | Rol / Sorumluluk |
| :--- | :--- |
| **Begüm Yüksel** | Proje Yöneticisi (Planlama, GitHub depo yönetimi, `README.md`, Etik/Güvenlik ve teslim koordinasyonu) |
| **Berat Yıldırım** | Tasarımcı |
| **Elif Merve Yıldırım** | İçerik |
| **Hanım Ceren Çiçek** | Kodcu |
| **Sümeyye Kocaoğlu** | İçerik |

## Kullanılan Teknolojiler ve Klasör Yapısı
Projede yalnızca saf **HTML5**, **CSS3** ve **JavaScript (ES6+)** kullanılmıştır. Harici kütüphane veya framework (React, Bootstrap, Tailwind, SQL vb.) içermez.

```text
.
├── index.html      # Ana uygulama sayfası
├── css/
│   └── style.css   # Stil ve görünüm tanımları
├── js/
│   └── app.js      # Uygulama mantığı ve localStorage işlemleri
├── data/           # Başlangıç / örnek veri dosyaları
└── README.md       # Proje dokümantasyonu
```

## Veri Yapısı
Tüm veriler tarayıcının yerel depolama alanında (`localStorage`) tutulur ve üç temel model üzerinden yönetilir:

- **`urunler`**: Satışa sunulan zeytinyağı ürünlerinin temel bilgilerini tutar.
- **`siparisler`**: Oluşturulan sipariş kayıtlarını barındırır.
- **`siparis_durumlari`**: Her siparişin aşama takibini ve tarihli geçmişini saklar. Sipariş akışı sırasıyla şu adımlardan oluşur:
  `alındı` → `hazırlanıyor` → `kargoda` → `teslim`

## Kurulumsuz Çalıştırma
Bu proje herhangi bir kurulum, derleme veya sunucu gerektirmez:

1. Proje dosyalarını GitHub üzerinden **Code → Download ZIP** seçeneğiyle indirin ve klasöre çıkartın (veya `git clone` ile bilgisayarınıza çekin).
2. Klasör içindeki `index.html` dosyasına çift tıklayarak modern bir web tarayıcısında (Chrome, Edge, Firefox vb.) açın.
3. Uygulama doğrudan tarayıcıda çalışmaya başlayacak ve verileri `localStorage` üzerinde saklayacaktır.



## Etik ve Güvenlik

Bu proje, veri gizliliği, şeffaflık ve temel web güvenliği ilkeleri gözetilerek geliştirilmiştir:

- **İstemci Taraflı (Client-Side) Çalışma ve Gizlilik:** Uygulama dış bir sunucuya veya üçüncü taraf bir veritabanına veri göndermez. Tüm sipariş oluşturma, sorgulama ve durum güncelleme işlemleri kullanıcının kendi tarayıcısında (`localStorage`) gerçekleşir.
- **Gerçek Kişisel Veri Kullanılmaması:** Projede yer alan tüm müşteri isimleri, sipariş numaraları (`10045` vb.), takip numaraları (`123456` vb.) ve ürün/kargo kayıtları tamamen anonim örnek (mock) verilerdir. Gerçek kişi adı, telefon numarası, TC kimlik numarası, açık adres veya gerçek kargo şirketi gizli bilgisi bulunmamaktadır.
- **XSS (Siteler Arası Betik Çalıştırma) Koruması:** Kullanıcıdan alınan veya `localStorage`'dan okunan dinamik veriler ekrana yazdırılırken `innerHTML` yerine `textContent` kullanılarak zararlı kod çalıştırılmasının önüne geçilmiştir.
- **Girdi Doğrulama (Validation):** Sipariş ve sorgulama formlarında boş veya hatalı girişlerin sistemi bozmasını önlemek amacıyla temel girdi kontrolleri uygulanmış ve kullanıcıya anlaşılır uyarı mesajları eklenmiştir.
- **Gizli Bilgi ve Anahtar Güvenliği:** GitHub deposunda (public) herhangi bir API anahtarı, şifre, erişim jetonu (token) veya `.env` dosyası yer almamaktadır.
- **Şeffaf Süreç ve Akademik Dürüstlük:** Ürün fiyatları, kargo ve teslimat bilgilendirmeleri ile tarihli sipariş durum geçmişi (`siparis_durumlari`) sade, yanıltıcı olmayan ve bilgilendirici bir dille sunulmuştur. Proje tamamen saf HTML5, CSS3 ve JavaScript ile ekip içi görev dağılımına uygun olarak geliştirilmiştir.
