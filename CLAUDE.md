# Stok Takip Programı

## Proje Tanımı
Basit bir stok takip web uygulaması. Tek kullanıcı içindir, `index.html` dosyası tarayıcıda açılarak çalıştırılır. Sunucu, kurulum veya internet bağlantısı gerektirmez. Kullanıcı programlamada yeni olduğu için kod her zaman **basit ve okunabilir** tutulmalıdır.

## Temel Kurallar
- Framework kullanılmaz. Sade **HTML + CSS + Vanilla JavaScript**.
- Build sistemi, npm, paket yöneticisi kullanılmaz. Dosyalar doğrudan tarayıcıda çalışır.
- Gereksiz soyutlama yapılmaz (class hiyerarşisi, tasarım kalıpları vb. yok). Düz fonksiyonlarla yazılır.
- Değişken ve fonksiyon isimleri İngilizce, arayüz metinleri (butonlar, başlıklar, uyarılar) Türkçe olur.
- Yorumlar sade tutulur; sadece kodun "neden" öyle yapıldığı açık değilse yorum eklenir.
- Her yeni özellik eklenmeden önce kullanıcıya ne yapılacağı kısaca özetlenir.

## Mimari
Proje 3 dosyadan oluşur:
- `index.html` — sayfa yapısı (ürün ekleme formu, ürün tablosu, uyarı kutusu)
- `style.css` — görünüm (tablo, renkler, uyarı vurguları)
- `script.js` — tüm mantık (ürün ekleme/silme/güncelleme, localStorage okuma/yazma, uyarı kontrolü)

### Veri Modeli
Her ürün şu şekilde bir obje olarak tutulur:
```js
{ id: 1, ad: "Kalem", miktar: 10, minStok: 5 }
```
Ürünlerin tamamı bir dizi halinde `localStorage` içinde `stok-verileri` anahtarıyla JSON string olarak saklanır. Minimum stok eşiği **her ürüne özeldir** (`minStok` alanı), ortak/global bir eşik yoktur. Ürün eklenirken kullanıcı tarafından girilir, tablo üzerinden de sonradan değiştirilebilir.

### Ana Fonksiyonlar (script.js)
- `urunEkle(ad, miktar, minStok)` — yeni ürün ekler, kaydeder, listeyi yeniden çizer
- `urunSil(id)` — ürünü listeden kaldırır
- `miktarGuncelle(id, fark)` — stok girişi/çıkışı yapar (fark pozitif veya negatif olabilir, tablo satırındaki miktar kutusundan istenen adet girilebilir)
- `minStokGuncelle(id, yeniMinStok)` — ürünün minimum stok eşiğini değiştirir
- `listeyiCiz()` — ürünleri tabloya render eder, düşük stoklu olanları renklendirir
- `dusukStokKontrolEt()` — kendi eşiğinin altındaki ürünleri bulur, üstteki uyarı kutusunu günceller
- `verileriKaydet()` / `verileriYukle()` — localStorage okuma/yazma

## Özellikler (MVP Kapsamı)
- Ürün ekleme (ad + başlangıç miktarı + ürüne özel minimum stok eşiği)
- Stok girişi / çıkışı (satırdaki miktar kutusuna istenen adet girilip +/- ile tek seferde uygulanır)
- Ürün silme
- Ürün listesi (tablo halinde), her satırda minimum stok eşiği ayrıca düzenlenebilir
- Kendi minimum stok eşiğinin altına düşen ürünler tabloda kırmızı/turuncu renkte vurgulanır
- Sayfa üstünde "X ürün kritik stokta" şeklinde bir uyarı kutusu gösterilir
- Ürün adına göre arama/filtreleme

## Kapsam Dışı (Şimdilik)
- Kullanıcı girişi / çoklu kullanıcı desteği
- Sunucu, backend, veritabanı
- Push/tarayıcı bildirimleri
- Kategori, fiyat takibi, raporlama, grafik (ileride istenirse eklenebilir)

## Yol Haritası
1. **Adım 1 — İskelet:** Boş `index.html`, `style.css`, `script.js` dosyaları ve temel sayfa düzeni
2. **Adım 2 — Ürün ekleme & listeleme:** Form ile ürün ekleme, tabloya yazdırma, localStorage'a kaydetme
3. **Adım 3 — Stok güncelleme & silme:** Miktar artır/azalt butonları, ürün silme
4. **Adım 4 — Uyarı sistemi:** Minimum stok eşiği altı ürünlerin renklendirilmesi + üst uyarı kutusu
5. **Adım 5 — İyileştirmeler (opsiyonel):** Arama/filtreleme, sıralama gibi ek küçük özellikler istenirse eklenir

## Notlar
- Kod açıklamaları basit tutulur, kullanıcı JavaScript öğrenme sürecinde.
- Karmaşık JS özellikleri (async/await, class, modül sistemi vb.) gerekmedikçe kullanılmaz.
