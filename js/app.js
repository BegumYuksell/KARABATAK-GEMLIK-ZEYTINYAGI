'use strict';

/**
 * Gemlik Zeytinyağı (Üretici Hüseyin Bey)
 * Tarayıcı içi (localStorage) Sipariş ve Kargo Takip Uygulaması
 */

// --- localStorage Anahtarları ---
const STORAGE_KEYS = {
  URUNLER: 'gemlik_urunler',
  SIPARISLER: 'gemlik_siparisler',
  SIPARIS_DURUMLARI: 'gemlik_siparis_durumlari',
};

// --- Varsayılan Başlangıç Verileri (İlk açılışta localStorage boşsa yüklenir) ---
const VARSAYILAN_URUNLER = [
  { id: 1, ad: 'Erken hasat sızma', hacim: '1 L', fiyat: 520 },
  { id: 2, ad: 'Natürel sızma teneke', hacim: '5 L', fiyat: 2100 },
];

const VARSAYILAN_SIPARISLER = [
  {
    siparisNo: '10045',
    musteriAd: 'Örnek Müşteri',
    urunId: 1,
    adet: 2,
    toplam: 1040,
    durum: 'kargoda',
    takipNo: '123456',
    olusturmaTarihi: '2026-12-20 10:15',
  },
];

const VARSAYILAN_DURUMLAR = [
  {
    id: 1,
    siparisNo: '10045',
    durum: 'alındı',
    tarih: '2026-12-20 10:15',
    aciklama: 'Sipariş sistemde oluşturuldu.',
  },
  {
    id: 2,
    siparisNo: '10045',
    durum: 'hazırlanıyor',
    tarih: '2026-12-20 14:30',
    aciklama: 'Zeytinyağı şişeleri paketlendi.',
  },
  {
    id: 3,
    siparisNo: '10045',
    durum: 'kargoda',
    tarih: '2026-12-21 09:00',
    aciklama: 'Kargo firmasına teslim edildi. Takip No: 123456',
  },
];

// --- Yardımcı Fonksiyonlar ---

/**
 * localStorage'dan JSON verisi okur.
 */
function veriOku(anahtar, varsayilanDeger) {
  const hamVeri = localStorage.getItem(anahtar);
  if (!hamVeri) {
    localStorage.setItem(anahtar, JSON.stringify(varsayilanDeger));
    return [...varsayilanDeger];
  }
  return JSON.parse(hamVeri);
}

/**
 * localStorage'a JSON verisi kaydeder.
 */
function veriYaz(anahtar, veri) {
  localStorage.setItem(anahtar, JSON.stringify(veri));
}

/**
 * Şu anki tarih ve saati "YYYY-AA-GG SS:DD" formatında döndürür.
 */
function simdikiTarih() {
  const simdi = new Date();
  const yil = simdi.getFullYear();
  const ay = String(simdi.getMonth() + 1).padStart(2, '0');
  const gun = String(simdi.getDate()).padStart(2, '0');
  const saat = String(simdi.getHours()).padStart(2, '0');
  const dakika = String(simdi.getMinutes()).padStart(2, '0');
  return `${yil}-${ay}-${gun} ${saat}:${dakika}`;
}

/**
 * Güvenli (XSS korumalı) tablo hücresi (<td>) oluşturur.
 */
function hucreOlustur(metin) {
  const td = document.createElement('td');
  td.textContent = String(metin);
  return td;
}

/**
 * Benzersiz sipariş numarası üretir (mevcut en büyük no + 1).
 */
function yeniSiparisNoUret(siparisler) {
  const maxNo = siparisler.reduce((enBuyuk, s) => {
    const sayisal = Number(s.siparisNo);
    return Number.isFinite(sayisal) && sayisal > enBuyuk ? sayisal : enBuyuk;
  }, 10045);
  return String(maxNo + 1);
}

/**
 * 6 haneli takip numarası üretir.
 */
function yeniTakipNoUret(siparisler) {
  let takipNo = '';
  do {
    takipNo = String(Math.floor(100000 + Math.random() * 900000));
  } while (siparisler.some((s) => s.takipNo === takipNo));
  return takipNo;
}

// --- Uygulama Durumu (State) ---
let urunler = veriOku(STORAGE_KEYS.URUNLER, VARSAYILAN_URUNLER);
let siparisler = veriOku(STORAGE_KEYS.SIPARISLER, VARSAYILAN_SIPARISLER);
let siparisDurumlari = veriOku(STORAGE_KEYS.SIPARIS_DURUMLARI, VARSAYILAN_DURUMLAR);

// --- DOM Referansları ---
const urunListesiGovde = document.getElementById('urun-listesi-govde');
const urunSecim = document.getElementById('urun-secim');
const siparisAdetInput = document.getElementById('siparis-adet');
const onizlemeToplam = document.getElementById('onizleme-toplam');
const siparisFormu = document.getElementById('siparis-formu');
const musteriAdInput = document.getElementById('musteri-ad');
const siparisMesaj = document.getElementById('siparis-mesaj');

const sorguFormu = document.getElementById('sorgu-formu');
const sorguDegeriInput = document.getElementById('sorgu-degeri');
const sorguMesaj = document.getElementById('sorgu-mesaj');
const sorguSonucAlani = document.getElementById('sorgu-sonuc-alani');

const durumFormu = document.getElementById('durum-formu');
const guncelleSiparisNoInput = document.getElementById('guncelle-siparis-no');
const yeniDurumSelect = document.getElementById('yeni-durum');
const durumAciklamaInput = document.getElementById('durum-aciklama');
const durumMesaj = document.getElementById('durum-mesaj');

const gecmisTabloGovde = document.getElementById('gecmis-tablo-govde');

// --- Ekran Çizim (Render) Fonksiyonları ---

/**
 * 1. Ürün tablosunu ve sipariş formundaki ürün seçim listesini doldurur.
 */
function urunleriListele() {
  urunListesiGovde.textContent = '';
  urunSecim.textContent = '';

  urunler.forEach((urun) => {
    // Tablo satırı
    const tr = document.createElement('tr');
    tr.appendChild(hucreOlustur(urun.id));
    tr.appendChild(hucreOlustur(urun.ad));
    tr.appendChild(hucreOlustur(urun.hacim));
    tr.appendChild(hucreOlustur(urun.fiyat.toLocaleString('tr-TR')));
    urunListesiGovde.appendChild(tr);

    // Select seçeneği
    const option = document.createElement('option');
    option.value = String(urun.id);
    option.textContent = `${urun.ad} (${urun.hacim}) - ${urun.fiyat.toLocaleString('tr-TR')} TL`;
    urunSecim.appendChild(option);
  });

  toplamOnizlemeGuncelle();
}

/**
 * Seçili ürün ve adede göre toplam tutarı önizleme alanında günceller.
 */
function toplamOnizlemeGuncelle() {
  const seciliId = Number(urunSecim.value);
  const adet = Number(siparisAdetInput.value);
  const urun = urunler.find((u) => u.id === seciliId);

  if (!urun || !Number.isInteger(adet) || adet < 1) {
    onizlemeToplam.textContent = '0';
    return;
  }

  const toplam = urun.fiyat * adet;
  onizlemeToplam.textContent = toplam.toLocaleString('tr-TR');
}

/**
 * 5. Tarihli siparis_durumlari geçmiş tablosunu doldurur.
 * İsteğe bağlı olarak belirli bir sipariş numarasına göre filtreler.
 */
function gecmisTablosunuGuncelle(filtreSiparisNo = null) {
  gecmisTabloGovde.textContent = '';

  const gosterilecekKayitlar = filtreSiparisNo
    ? siparisDurumlari.filter((kayit) => kayit.siparisNo === filtreSiparisNo)
    : siparisDurumlari;

  gosterilecekKayitlar.forEach((kayit) => {
    const tr = document.createElement('tr');
    tr.appendChild(hucreOlustur(kayit.id));
    tr.appendChild(hucreOlustur(kayit.siparisNo));
    tr.appendChild(hucreOlustur(kayit.durum));
    tr.appendChild(hucreOlustur(kayit.tarih));
    tr.appendChild(hucreOlustur(kayit.aciklama));
    gecmisTabloGovde.appendChild(tr);
  });
}

// --- Olay Dinleyicileri (Event Listeners) ---

// Ürün veya adet değiştiğinde toplamı yeniden hesapla
urunSecim.addEventListener('change', toplamOnizlemeGuncelle);
siparisAdetInput.addEventListener('input', toplamOnizlemeGuncelle);

/**
 * 2. Yeni Sipariş Oluşturma İşlemi
 */
siparisFormu.addEventListener('submit', (e) => {
  e.preventDefault();
  siparisMesaj.textContent = '';

  const musteriAd = musteriAdInput.value.trim();
  const urunId = Number(urunSecim.value);
  const adet = Number(siparisAdetInput.value);

  // Temel girdi doğrulama
  if (musteriAd.length < 2) {
    siparisMesaj.textContent = 'Hata: Lütfen geçerli bir müşteri adı giriniz.';
    return;
  }

  const urun = urunler.find((u) => u.id === urunId);
  if (!urun) {
    siparisMesaj.textContent = 'Hata: Seçilen ürün bulunamadı.';
    return;
  }

  if (!Number.isInteger(adet) || adet < 1) {
    siparisMesaj.textContent = 'Hata: Adet en az 1 tam sayı olmalıdır.';
    return;
  }

  const olusturmaTarihi = simdikiTarih();
  const siparisNo = yeniSiparisNoUret(siparisler);
  const takipNo = yeniTakipNoUret(siparisler);
  const toplam = urun.fiyat * adet;

  const yeniSiparis = {
    siparisNo,
    musteriAd,
    urunId: urun.id,
    adet,
    toplam,
    durum: 'alındı',
    takipNo,
    olusturmaTarihi,
  };

  siparisler.push(yeniSiparis);
  veriYaz(STORAGE_KEYS.SIPARISLER, siparisler);

  // İlk durum geçmişi kaydını ekle
  const yeniDurumId =
    siparisDurumlari.length > 0
      ? Math.max(...siparisDurumlari.map((d) => d.id)) + 1
      : 1;

  siparisDurumlari.push({
    id: yeniDurumId,
    siparisNo,
    durum: 'alındı',
    tarih: olusturmaTarihi,
    aciklama: 'Sipariş sistemde oluşturuldu.',
  });
  veriYaz(STORAGE_KEYS.SIPARIS_DURUMLARI, siparisDurumlari);

  gecmisTablosunuGuncelle();
  siparisFormu.reset();
  toplamOnizlemeGuncelle();

  siparisMesaj.textContent = `Sipariş oluşturuldu! Sipariş No: ${siparisNo} | Takip No: ${takipNo}`;
});

/**
 * 3. Sipariş No veya Takip No ile Sorgulama İşlemi
 */
sorguFormu.addEventListener('submit', (e) => {
  e.preventDefault();
  sorguMesaj.textContent = '';

  const aranan = sorguDegeriInput.value.trim();
  if (!aranan) {
    sorguSonucAlani.hidden = true;
    sorguMesaj.textContent = 'Hata: Lütfen sipariş no veya takip no giriniz.';
    gecmisTablosunuGuncelle();
    return;
  }

  const bulunan = siparisler.find(
    (s) => s.siparisNo === aranan || s.takipNo === aranan
  );

  if (!bulunan) {
    sorguSonucAlani.hidden = true;
    sorguMesaj.textContent = 'Kayıt bulunamadı.';
    gecmisTablosunuGuncelle();
    return;
  }

  const urun = urunler.find((u) => u.id === bulunan.urunId);
  const urunMetni = urun ? `${urun.ad} (${urun.hacim})` : 'Bilinmeyen Ürün';

  document.getElementById('sonuc-siparis-no').textContent = bulunan.siparisNo;
  document.getElementById('sonuc-takip-no').textContent = bulunan.takipNo;
  document.getElementById('sonuc-musteri-ad').textContent = bulunan.musteriAd;
  document.getElementById('sonuc-urun-ad').textContent = urunMetni;
  document.getElementById('sonuc-adet').textContent = String(bulunan.adet);
  document.getElementById('sonuc-toplam').textContent =
    bulunan.toplam.toLocaleString('tr-TR');
  document.getElementById('sonuc-durum').textContent = bulunan.durum;
  document.getElementById('sonuc-tarih').textContent = bulunan.olusturmaTarihi;

  sorguSonucAlani.hidden = false;
  sorguMesaj.textContent = `Sipariş ${bulunan.siparisNo} bulundu.`;
  gecmisTablosunuGuncelle(bulunan.siparisNo);
});

/**
 * 4. Sipariş Durumu Güncelleme İşlemi
 */
durumFormu.addEventListener('submit', (e) => {
  e.preventDefault();
  durumMesaj.textContent = '';

  const siparisNo = guncelleSiparisNoInput.value.trim();
  const yeniDurum = yeniDurumSelect.value;
  const aciklama = durumAciklamaInput.value.trim();

  if (!siparisNo) {
    durumMesaj.textContent = 'Hata: Sipariş numarası boş bırakılamaz.';
    return;
  }

  if (!aciklama) {
    durumMesaj.textContent = 'Hata: Lütfen bir açıklama giriniz.';
    return;
  }

  const siparis = siparisler.find((s) => s.siparisNo === siparisNo);
  if (!siparis) {
    durumMesaj.textContent = `Hata: ${siparisNo} numaralı sipariş bulunamadı.`;
    return;
  }

  // Siparişin güncel durumunu güncelle ve kaydet
  siparis.durum = yeniDurum;
  veriYaz(STORAGE_KEYS.SIPARISLER, siparisler);

  // Durum geçmişine yeni satır ekle ve kaydet
  const yeniDurumId =
    siparisDurumlari.length > 0
      ? Math.max(...siparisDurumlari.map((d) => d.id)) + 1
      : 1;

  siparisDurumlari.push({
    id: yeniDurumId,
    siparisNo,
    durum: yeniDurum,
    tarih: simdikiTarih(),
    aciklama,
  });
  veriYaz(STORAGE_KEYS.SIPARIS_DURUMLARI, siparisDurumlari);

  gecmisTablosunuGuncelle(siparisNo);
  durumFormu.reset();
  durumMesaj.textContent = `Sipariş ${siparisNo} durumu "${yeniDurum}" olarak güncellendi.`;
});

// --- İlk Yükleme ---
urunleriListele();
gecmisTablosunuGuncelle();
