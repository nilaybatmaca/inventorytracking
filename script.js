// Stok Takip Programı - script.js

const urunEkleForm = document.getElementById("urunEkleForm");
const urunAdiInput = document.getElementById("urunAdi");
const urunKategoriInput = document.getElementById("urunKategori");
const urunMiktariInput = document.getElementById("urunMiktari");
const urunMinStokInput = document.getElementById("urunMinStok");
const urunFiyatInput = document.getElementById("urunFiyat");
const urunTablosuGovde = document.getElementById("urunTablosuGovde");
const kategoriListesi = document.getElementById("kategoriListesi");
const aramaInput = document.getElementById("aramaInput");
const dilSecici = document.getElementById("dilSecici");
const temaButonu = document.getElementById("temaButonu");
const temaIkonuAy = document.getElementById("temaIkonuAy");
const temaIkonuGunes = document.getElementById("temaIkonuGunes");
const sayfalamaMetni = document.getElementById("sayfalamaMetni");
const dusukStokSayisi = document.getElementById("dusukStokSayisi");
const dusukStokAltMetin = document.getElementById("dusukStokAltMetin");
const temaButonMetni = document.getElementById("temaButonMetni");
const kategoriPanel = document.getElementById("kategoriPanel");
const kenarMenuOgeleri = document.querySelectorAll(".kenar-menu-oge[data-sayfa]");
const gorunumler = {
  dashboard: document.getElementById("gorunumDashboard"),
  analytics: document.getElementById("gorunumAnalytics"),
  settings: document.getElementById("gorunumSettings"),
};
const istToplamUrunDeger = document.getElementById("istToplamUrunDeger");
const istToplamAdetDeger = document.getElementById("istToplamAdetDeger");
const istKritikDeger = document.getElementById("istKritikDeger");
const istKategoriDeger = document.getElementById("istKategoriDeger");
const kategoriDagilimListesi = document.getElementById("kategoriDagilimListesi");
const ozetToplamDeger = document.getElementById("ozetToplamDeger");

// Arayüzdeki tüm metinlerin üç dildeki karşılıkları
const ceviriler = {
  tr: {
    altBaslikMetin: "Ürünlerini kolayca yönet",
    urunEkleBaslik: "Ürün Ekle",
    urunAdiEtiket: "Ürün adı",
    urunAdiYerTutucu: "örn. Kalem",
    kategoriEtiket: "Kategori",
    kategoriYerTutucu: "örn. Kırtasiye",
    kategorilerBaslik: "Kategoriler",
    tumKategoriler: "Tümü",
    genelKategori: "Genel",
    miktarEtiket: "Miktar",
    minStokEtiket: "Min. stok",
    ekleButon: "Ekle",
    urunlerBaslik: "Ürünler",
    aramaYerTutucu: "🔍 Ürün ara...",
    sutunAd: "Ürün Adı",
    sutunKategori: "Kategori",
    sutunMiktar: "Miktar",
    sutunMinStok: "Min. Stok",
    sutunFiyat: "Fiyat",
    sutunIslemler: "İşlemler",
    fiyatEtiket: "Fiyat",
    paraBirimi: "₺",
    ozetToplamDegerBaslik: "Toplam Değer",
    ozetToplamDegerAlt: "Tüm ürünlerin toplam değeri",
    ozetDusukStokBaslik: "Düşük Stok",
    silButon: "Sil",
    silmeOnayi: function (ad) {
      return '"' + ad + '" ürününü silmek istediğinize emin misiniz?';
    },
    dikkatGerekli: "Acil müdahale gerekiyor",
    hepsiYolunda: "Tüm stoklar yeterli",
    ogeMetin: function (adet) {
      return adet + " Ürün";
    },
    gosterilenMetin: function (gosterilen, toplam) {
      return toplam + " üründen " + gosterilen + " tanesi gösteriliyor";
    },
    menuDashboard: "Anasayfa",
    menuAnalytics: "Analitik",
    menuSettings: "Ayarlar",
    analyticsAltBaslik: "Stok verilerinize genel bakış",
    ayarlarAltBaslik: "Dil ve görünüm tercihlerini yönet",
    istToplamUrun: "Toplam Ürün Çeşidi",
    istToplamAdet: "Toplam Stok Adedi",
    istKritik: "Kritik Stoktaki Ürün",
    istKategoriSayisi: "Kategori Sayısı",
    istKategoriDagilimi: "Kategoriye Göre Dağılım",
    ayarDilBaslik: "Dil",
    ayarTemaBaslik: "Görünüm",
    ayarTemaKoyuAc: "Koyu temayı aç",
    ayarTemaAcikAc: "Açık temayı aç",
  },
  en: {
    altBaslikMetin: "Manage your products easily",
    urunEkleBaslik: "Add Product",
    urunAdiEtiket: "Product name",
    urunAdiYerTutucu: "e.g. Pencil",
    kategoriEtiket: "Category",
    kategoriYerTutucu: "e.g. Stationery",
    kategorilerBaslik: "Categories",
    tumKategoriler: "All",
    genelKategori: "General",
    miktarEtiket: "Quantity",
    minStokEtiket: "Min. stock",
    ekleButon: "Add",
    urunlerBaslik: "Products",
    aramaYerTutucu: "🔍 Search product...",
    sutunAd: "Product Name",
    sutunKategori: "Category",
    sutunMiktar: "Quantity",
    sutunMinStok: "Min. Stock",
    sutunFiyat: "Price",
    sutunIslemler: "Actions",
    fiyatEtiket: "Price",
    paraBirimi: "$",
    ozetToplamDegerBaslik: "Total Value",
    ozetToplamDegerAlt: "Total value of all products",
    ozetDusukStokBaslik: "Low Stock",
    silButon: "Delete",
    silmeOnayi: function (ad) {
      return 'Are you sure you want to delete "' + ad + '"?';
    },
    dikkatGerekli: "Immediate attention required",
    hepsiYolunda: "All stock levels are fine",
    ogeMetin: function (adet) {
      return adet + " Items";
    },
    gosterilenMetin: function (gosterilen, toplam) {
      return "Showing " + gosterilen + " of " + toplam + " products";
    },
    menuDashboard: "Dashboard",
    menuAnalytics: "Analytics",
    menuSettings: "Settings",
    analyticsAltBaslik: "An overview of your stock data",
    ayarlarAltBaslik: "Manage language and appearance preferences",
    istToplamUrun: "Total Product Types",
    istToplamAdet: "Total Stock Quantity",
    istKritik: "Critical Stock Items",
    istKategoriSayisi: "Number of Categories",
    istKategoriDagilimi: "Breakdown by Category",
    ayarDilBaslik: "Language",
    ayarTemaBaslik: "Appearance",
    ayarTemaKoyuAc: "Turn on dark mode",
    ayarTemaAcikAc: "Turn on light mode",
  },
  es: {
    altBaslikMetin: "Gestiona tus productos fácilmente",
    urunEkleBaslik: "Añadir Producto",
    urunAdiEtiket: "Nombre del producto",
    urunAdiYerTutucu: "ej. Lápiz",
    kategoriEtiket: "Categoría",
    kategoriYerTutucu: "ej. Papelería",
    kategorilerBaslik: "Categorías",
    tumKategoriler: "Todas",
    genelKategori: "General",
    miktarEtiket: "Cantidad",
    minStokEtiket: "Stock mín.",
    ekleButon: "Añadir",
    urunlerBaslik: "Productos",
    aramaYerTutucu: "🔍 Buscar producto...",
    sutunAd: "Nombre del Producto",
    sutunKategori: "Categoría",
    sutunMiktar: "Cantidad",
    sutunMinStok: "Stock Mín.",
    sutunFiyat: "Precio",
    sutunIslemler: "Acciones",
    fiyatEtiket: "Precio",
    paraBirimi: "€",
    ozetToplamDegerBaslik: "Valor Total",
    ozetToplamDegerAlt: "Valor total de todos los productos",
    ozetDusukStokBaslik: "Stock Bajo",
    silButon: "Eliminar",
    silmeOnayi: function (ad) {
      return '¿Seguro que quieres eliminar "' + ad + '"?';
    },
    dikkatGerekli: "Se requiere atención inmediata",
    hepsiYolunda: "Todo el stock está bien",
    ogeMetin: function (adet) {
      return adet + " Artículos";
    },
    gosterilenMetin: function (gosterilen, toplam) {
      return "Mostrando " + gosterilen + " de " + toplam + " productos";
    },
    menuDashboard: "Dashboard",
    menuAnalytics: "Analítica",
    menuSettings: "Ajustes",
    analyticsAltBaslik: "Una visión general de tus datos de stock",
    ayarlarAltBaslik: "Gestiona las preferencias de idioma y apariencia",
    istToplamUrun: "Tipos de Producto Totales",
    istToplamAdet: "Cantidad Total en Stock",
    istKritik: "Productos con Stock Crítico",
    istKategoriSayisi: "Número de Categorías",
    istKategoriDagilimi: "Distribución por Categoría",
    ayarDilBaslik: "Idioma",
    ayarTemaBaslik: "Apariencia",
    ayarTemaKoyuAc: "Activar modo oscuro",
    ayarTemaAcikAc: "Activar modo claro",
  },
};

let mevcutDil = "tr";
let urunler = [];
let sonKullanilanId = 0;
let seciliKategori = null;

// Aynı milisaniyede birden fazla ürün eklense bile benzersiz bir id üretir
function benzersizIdUret() {
  const aday = Date.now();
  sonKullanilanId = aday > sonKullanilanId ? aday : sonKullanilanId + 1;
  return sonKullanilanId;
}

// localStorage'dan ürünleri okur, yoksa boş dizi döner
function verileriYukle() {
  const kayitli = localStorage.getItem("stok-verileri");
  urunler = kayitli ? JSON.parse(kayitli) : [];

  // Eski kayıtlarda minStok/kategori/fiyat alanı olmayabilir, varsayılan değerler verilir
  urunler.forEach(function (urun) {
    if (urun.minStok === undefined) {
      urun.minStok = 5;
    }
    if (!urun.kategori) {
      urun.kategori = ceviriler[mevcutDil].genelKategori;
    }
    if (urun.fiyat === undefined) {
      urun.fiyat = 0;
    }
  });
}

// urunler dizisini localStorage'a kaydeder
function verileriKaydet() {
  localStorage.setItem("stok-verileri", JSON.stringify(urunler));
}

// Sayfadaki sabit metinleri ve placeholder'ları seçili dile çevirir
function ceviriUygula() {
  const metinler = ceviriler[mevcutDil];

  document.documentElement.setAttribute("lang", mevcutDil);

  document.querySelectorAll("[data-ceviri]").forEach(function (eleman) {
    const anahtar = eleman.getAttribute("data-ceviri");
    eleman.textContent = metinler[anahtar];
  });

  document.querySelectorAll("[data-ceviri-placeholder]").forEach(function (eleman) {
    const anahtar = eleman.getAttribute("data-ceviri-placeholder");
    eleman.placeholder = metinler[anahtar];
  });

  document.querySelectorAll("[data-ceviri-title]").forEach(function (eleman) {
    const anahtar = eleman.getAttribute("data-ceviri-title");
    eleman.title = metinler[anahtar];
  });

  const suankiTema = document.documentElement.getAttribute("data-tema") === "koyu" ? "koyu" : "acik";
  temaUygula(suankiTema);
}

// Koyu/açık temayı uygular, ikon ve buton metnini günceller
function temaUygula(tema) {
  if (tema === "koyu") {
    document.documentElement.setAttribute("data-tema", "koyu");
    temaIkonuAy.classList.add("gizli");
    temaIkonuGunes.classList.remove("gizli");
    temaButonMetni.textContent = ceviriler[mevcutDil].ayarTemaAcikAc;
  } else {
    document.documentElement.removeAttribute("data-tema");
    temaIkonuAy.classList.remove("gizli");
    temaIkonuGunes.classList.add("gizli");
    temaButonMetni.textContent = ceviriler[mevcutDil].ayarTemaKoyuAc;
  }
}

// Temayı değiştirir ve kaydeder
function temaDegistir() {
  const suankiTema = document.documentElement.getAttribute("data-tema") === "koyu" ? "acik" : "koyu";
  localStorage.setItem("tema", suankiTema);
  temaUygula(suankiTema);
}

// Dil değişikliğini uygular, kaydeder ve listeyi yeniden çizer
function dilDegistir(yeniDil) {
  mevcutDil = yeniDil;
  localStorage.setItem("dil", yeniDil);
  dilSecici.value = yeniDil;
  ceviriUygula();
  listeyiCiz();
}

// Seçilen görünümü gösterir, menüdeki aktif öğeyi günceller
function sayfaGoster(sayfaAdi) {
  Object.keys(gorunumler).forEach(function (ad) {
    gorunumler[ad].classList.toggle("gizli", ad !== sayfaAdi);
  });

  kenarMenuOgeleri.forEach(function (oge) {
    oge.classList.toggle("aktif", oge.getAttribute("data-sayfa") === sayfaAdi);
  });

  kategoriPanel.classList.toggle("gizli", sayfaAdi !== "dashboard");

  if (sayfaAdi === "analytics") {
    analitikGuncelle();
  }
}

// Analytics görünümündeki istatistikleri urunler verisinden hesaplar
function analitikGuncelle() {
  const kategoriler = [];
  urunler.forEach(function (urun) {
    if (!kategoriler.includes(urun.kategori)) {
      kategoriler.push(urun.kategori);
    }
  });

  const toplamAdet = urunler.reduce(function (toplam, u) {
    return toplam + u.miktar;
  }, 0);
  const kritikSayi = urunler.filter(function (u) {
    return u.miktar < u.minStok;
  }).length;

  istToplamUrunDeger.textContent = urunler.length;
  istToplamAdetDeger.textContent = toplamAdet;
  istKritikDeger.textContent = kritikSayi;
  istKategoriDeger.textContent = kategoriler.length;

  kategoriDagilimListesi.innerHTML = "";

  if (kategoriler.length === 0) {
    return;
  }

  kategoriler.forEach(function (kategori) {
    const sayi = urunler.filter(function (u) {
      return u.kategori === kategori;
    }).length;

    const satir = document.createElement("div");
    satir.className = "kategori-dagilim-satiri";

    const adSpani = document.createElement("span");
    adSpani.textContent = kategori;

    const sayiSpani = document.createElement("span");
    sayiSpani.className = "kategori-dagilim-sayi";
    sayiSpani.textContent = sayi;

    satir.appendChild(adSpani);
    satir.appendChild(sayiSpani);
    kategoriDagilimListesi.appendChild(satir);
  });
}

// Düşük stoklu ürün sayısını hesaplar, "Low Stock" istatistik kartını günceller
function dusukStokKontrolEt() {
  const metinler = ceviriler[mevcutDil];
  const dusukUrunler = urunler.filter(function (u) {
    return u.miktar < u.minStok;
  });

  dusukStokSayisi.textContent = metinler.ogeMetin(dusukUrunler.length);
  dusukStokAltMetin.textContent = dusukUrunler.length > 0 ? metinler.dikkatGerekli : metinler.hepsiYolunda;
}

// Yeni ürün ekler, kaydeder ve listeyi yeniden çizer
function urunEkle(ad, miktar, minStok, kategori, fiyat) {
  const yeniUrun = {
    id: benzersizIdUret(),
    ad: ad,
    miktar: miktar,
    minStok: minStok,
    kategori: kategori || ceviriler[mevcutDil].genelKategori,
    fiyat: isNaN(fiyat) ? 0 : fiyat,
  };
  urunler.push(yeniUrun);
  verileriKaydet();
  listeyiCiz();
}

// Tüm ürünlerin toplam stok değerini (miktar x fiyat) hesaplayıp özet kartını günceller
function ozetToplamDegeriGuncelle() {
  const toplamDeger = urunler.reduce(function (toplam, u) {
    return toplam + u.miktar * u.fiyat;
  }, 0);

  const paraBirimi = ceviriler[mevcutDil].paraBirimi;
  ozetToplamDeger.textContent = paraBirimi + toplamDeger.toFixed(2);
}

// Sol taraftaki kategori filtre panelini çizer
function kategoriPaneliniCiz() {
  kategoriListesi.innerHTML = "";
  const metinler = ceviriler[mevcutDil];

  const kategoriler = [];
  urunler.forEach(function (urun) {
    if (!kategoriler.includes(urun.kategori)) {
      kategoriler.push(urun.kategori);
    }
  });

  function ogeOlustur(etiket, kategoriDegeri, sayi) {
    const oge = document.createElement("div");
    oge.className = "kategori-oge";
    if (seciliKategori === kategoriDegeri) {
      oge.classList.add("aktif");
    }

    const adSpani = document.createElement("span");
    adSpani.textContent = etiket;

    const sayiSpani = document.createElement("span");
    sayiSpani.className = "kategori-sayi";
    sayiSpani.textContent = sayi;

    oge.appendChild(adSpani);
    oge.appendChild(sayiSpani);

    oge.addEventListener("click", function () {
      seciliKategori = kategoriDegeri;
      listeyiCiz();
    });

    kategoriListesi.appendChild(oge);
  }

  ogeOlustur(metinler.tumKategoriler, null, urunler.length);

  kategoriler.forEach(function (kategori) {
    const sayi = urunler.filter(function (u) {
      return u.kategori === kategori;
    }).length;
    ogeOlustur(kategori, kategori, sayi);
  });
}

// Ürünün minimum stok eşiğini değiştirir
function minStokGuncelle(id, yeniMinStok) {
  const urun = urunler.find(function (u) {
    return u.id === id;
  });

  if (!urun || isNaN(yeniMinStok) || yeniMinStok < 0) {
    return;
  }

  urun.minStok = yeniMinStok;
  verileriKaydet();
  listeyiCiz();
}

// Ürünün miktarını değiştirir (fark pozitif veya negatif olabilir), miktar 0'ın altına düşmez
function miktarGuncelle(id, fark) {
  const urun = urunler.find(function (u) {
    return u.id === id;
  });

  if (!urun) {
    return;
  }

  urun.miktar = Math.max(0, urun.miktar + fark);
  verileriKaydet();
  listeyiCiz();
}

// Ürünü listeden kaldırır
function urunSil(id) {
  urunler = urunler.filter(function (u) {
    return u.id !== id;
  });
  verileriKaydet();
  listeyiCiz();
}

// Ürün listesini tabloya çizer
function listeyiCiz() {
  urunTablosuGovde.innerHTML = "";

  const aramaMetni = aramaInput.value.trim().toLowerCase();
  const gosterilecekUrunler = urunler.filter(function (urun) {
    const aramaUyuyor = urun.ad.toLowerCase().includes(aramaMetni);
    const kategoriUyuyor = seciliKategori === null || urun.kategori === seciliKategori;
    return aramaUyuyor && kategoriUyuyor;
  });

  gosterilecekUrunler.forEach(function (urun) {
    const satir = document.createElement("tr");

    const adHucresi = document.createElement("td");
    adHucresi.textContent = urun.ad;

    const kategoriHucresi = document.createElement("td");
    kategoriHucresi.textContent = urun.kategori;

    const miktarHucresi = document.createElement("td");
    miktarHucresi.textContent = urun.miktar;
    if (urun.miktar < urun.minStok) {
      miktarHucresi.classList.add("miktar-dusuk");
    }

    const minStokHucresi = document.createElement("td");
    const minStokGirisi = document.createElement("input");
    minStokGirisi.type = "number";
    minStokGirisi.min = "0";
    minStokGirisi.value = urun.minStok;
    minStokGirisi.className = "min-stok-girisi";
    minStokGirisi.addEventListener("change", function () {
      minStokGuncelle(urun.id, Number(minStokGirisi.value));
    });
    minStokHucresi.appendChild(minStokGirisi);

    const fiyatHucresi = document.createElement("td");
    fiyatHucresi.textContent = ceviriler[mevcutDil].paraBirimi + urun.fiyat.toFixed(2);

    const islemHucresi = document.createElement("td");

    // Kaç adet ekleneceğini/çıkarılacağını belirten miktar kutusu (varsayılan 1)
    const miktarGirisi = document.createElement("input");
    miktarGirisi.type = "number";
    miktarGirisi.min = "1";
    miktarGirisi.value = "1";
    miktarGirisi.className = "miktar-girisi";

    const azaltButon = document.createElement("button");
    azaltButon.textContent = "-";
    azaltButon.className = "azalt-buton";
    azaltButon.addEventListener("click", function () {
      const fark = Number(miktarGirisi.value) || 1;
      miktarGuncelle(urun.id, -fark);
    });

    const artirButon = document.createElement("button");
    artirButon.textContent = "+";
    artirButon.className = "artir-buton";
    artirButon.addEventListener("click", function () {
      const fark = Number(miktarGirisi.value) || 1;
      miktarGuncelle(urun.id, fark);
    });

    const silButon = document.createElement("button");
    silButon.textContent = ceviriler[mevcutDil].silButon;
    silButon.className = "sil-buton";
    silButon.addEventListener("click", function () {
      const onaylandiMi = confirm(ceviriler[mevcutDil].silmeOnayi(urun.ad));
      if (onaylandiMi) {
        urunSil(urun.id);
      }
    });

    islemHucresi.appendChild(miktarGirisi);
    islemHucresi.appendChild(azaltButon);
    islemHucresi.appendChild(artirButon);
    islemHucresi.appendChild(silButon);

    satir.appendChild(adHucresi);
    satir.appendChild(kategoriHucresi);
    satir.appendChild(miktarHucresi);
    satir.appendChild(minStokHucresi);
    satir.appendChild(fiyatHucresi);
    satir.appendChild(islemHucresi);

    urunTablosuGovde.appendChild(satir);
  });

  sayfalamaMetni.textContent = ceviriler[mevcutDil].gosterilenMetin(gosterilecekUrunler.length, urunler.length);

  kategoriPaneliniCiz();
  dusukStokKontrolEt();
  ozetToplamDegeriGuncelle();
}

urunEkleForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const ad = urunAdiInput.value.trim();
  const kategori = urunKategoriInput.value.trim();
  const miktar = Number(urunMiktariInput.value);
  const minStok = Number(urunMinStokInput.value);
  const fiyat = urunFiyatInput.value === "" ? 0 : Number(urunFiyatInput.value);

  if (ad === "" || isNaN(miktar) || isNaN(minStok)) {
    return;
  }

  urunEkle(ad, miktar, minStok, kategori, fiyat);

  urunEkleForm.reset();
  urunAdiInput.focus();
});

aramaInput.addEventListener("input", function () {
  listeyiCiz();
});

dilSecici.addEventListener("change", function () {
  dilDegistir(dilSecici.value);
});

temaButonu.addEventListener("click", function () {
  temaDegistir();
});

kenarMenuOgeleri.forEach(function (oge) {
  oge.addEventListener("click", function () {
    sayfaGoster(oge.getAttribute("data-sayfa"));
  });
});

// Sayfa yüklendiğinde kayıtlı dili, temayı, ürünleri getir ve göster
mevcutDil = localStorage.getItem("dil") || "tr";
dilSecici.value = mevcutDil;
ceviriUygula();
temaUygula(localStorage.getItem("tema") || "acik");
verileriYukle();
listeyiCiz();
sayfaGoster("dashboard");
