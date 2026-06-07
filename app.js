const state = {
  channels: [
    { name: "Trendyol", status: "connected", revenue: 0, health: 98, commission: 18 },
    { name: "Hepsiburada", status: "draft", revenue: 0, health: 0, commission: 17 },
    { name: "N11", status: "draft", revenue: 0, health: 0, commission: 15 },
    { name: "Amazon", status: "draft", revenue: 0, health: 0, commission: 16 },
    { name: "Shopify", status: "draft", revenue: 0, health: 0, commission: 3 },
    { name: "WooCommerce", status: "draft", revenue: 0, health: 0, commission: 2 },
    { name: "Etsy", status: "draft", revenue: 0, health: 0, commission: 11 }
  ],
  orders: [],
  dashboardOrders: [],
  products: [
    { sku: "SKU-1001", name: "Kablosuz Kulaklık Pro", stock: 42, reserved: 9, min: 15, cost: 1120, price: 2499, channels: ["Trendyol", "Hepsiburada", "Amazon"] },
    { sku: "SKU-1002", name: "Akıllı Saat S9", stock: 18, reserved: 5, min: 12, cost: 2140, price: 3899, channels: ["Trendyol", "N11", "Shopify"] },
    { sku: "SKU-1003", name: "Laptop Standı", stock: 7, reserved: 3, min: 10, cost: 390, price: 899, channels: ["Amazon", "Shopify"] },
    { sku: "SKU-1004", name: "Bluetooth Hoparlör", stock: 26, reserved: 6, min: 8, cost: 610, price: 1299, channels: ["N11", "Hepsiburada"] },
    { sku: "SKU-1005", name: "Termal Mug", stock: 5, reserved: 2, min: 10, cost: 240, price: 549, channels: ["Shopify", "Etsy"] },
    { sku: "SKU-1006", name: "Oyuncu Mouse", stock: 34, reserved: 7, min: 10, cost: 520, price: 1199, channels: ["Trendyol", "Amazon"] }
  ],
  seoSuite: {
    domain: "bubitechh.com",
    filter: "all",
    lastRun: "Bugün 15:42",
    score: null,
    status: "Demo veri",
    metrics: null,
    fixes: null,
    ideasoftPackage: null,
    growthKit: null,
    scanning: false,
    issues: [
      { title: "Meta başlıkları 62 ürün sayfasında eksik veya kopya", type: "content", severity: "critical", impact: 94, effort: "Orta", fix: "AI ile kategoriye özel başlık üret", owner: "İçerik motoru" },
      { title: "18 sayfada canonical etiketi yanlış ürüne gidiyor", type: "technical", severity: "critical", impact: 88, effort: "Düşük", fix: "Canonical kurallarını otomatik düzelt", owner: "Teknik SEO" },
      { title: "Görsellerde 143 alt metin ve SEO dosya adı eksik", type: "marketplace", severity: "warning", impact: 76, effort: "Düşük", fix: "Ürün adı + kategori ile alt metin oluştur", owner: "Görsel SEO" },
      { title: "Kategori açıklamaları anahtar kelime niyetini karşılamıyor", type: "content", severity: "warning", impact: 72, effort: "Orta", fix: "Arama niyetine göre 400 kelimelik açıklama öner", owner: "İçerik motoru" },
      { title: "Schema markup ürün fiyatı ve stok alanlarını taşımıyor", type: "technical", severity: "critical", impact: 81, effort: "Orta", fix: "Product schema alanlarını tamamla", owner: "Teknik SEO" },
      { title: "Mobil hız skoru 59, LCP hedefin üstünde", type: "technical", severity: "warning", impact: 67, effort: "Yüksek", fix: "Hero görselini sıkıştır, lazy load ve cache ayarla", owner: "Performans" },
      { title: "Trendyol listelemelerinde 38 üründe kategori attribute eksik", type: "marketplace", severity: "critical", impact: 86, effort: "Düşük", fix: "Eksik attribute listesini ürün kartlarına işle", owner: "Pazar yeri SEO" }
    ],
    gaps: [
      { keyword: "kablosuz kulaklık hızlı şarj", competitor: "TeknoSepet", volume: 14800, difficulty: 38 },
      { keyword: "laptop standı alüminyum", competitor: "OfisPro", volume: 9200, difficulty: 31 },
      { keyword: "akıllı saat uyku takibi", competitor: "SaatPlus", volume: 12100, difficulty: 44 },
      { keyword: "oyuncu mouse rgb", competitor: "GameZone", volume: 18200, difficulty: 47 }
    ],
    queue: [
      { task: "Kritik meta başlık üretimi", status: "Hazır", count: 62 },
      { task: "Canonical düzeltme paketi", status: "Onay bekliyor", count: 18 },
      { task: "Görsel alt metinleri", status: "Hazır", count: 143 },
      { task: "Schema ürün alanları", status: "Test ediliyor", count: 41 }
    ],
    roadmap: [
      { week: "1. Hafta", title: "Teknik blokajları kaldır", detail: "Canonical, index/noindex, schema ve sitemap hatalarını kapat.", gain: "+12 SEO skor" },
      { week: "2. Hafta", title: "Ürün içeriklerini zenginleştir", detail: "Başlık, açıklama, alt metin ve attribute eksiklerini tamamla.", gain: "+9 içerik kalite" },
      { week: "3. Hafta", title: "Kategori fırsatlarını yayınla", detail: "Rakip açıklarından kategori açıklaması ve blog briefleri üret.", gain: "+28 kelime fırsatı" },
      { week: "4. Hafta", title: "Gelir raporunu bağla", detail: "SEO düzeltmelerini ciro, sepet ve ürün görünürlüğüyle raporla.", gain: "+Satış kanıtı" }
    ]
  },
  chatbot: {
    botName: "Bubitechh Asistan",
    whatsapp: "905346779100",
    welcome: "Merhaba, Bubitechh.com için buradayım. Ürün, kargo, iade ve destek sorularında yardım edebilirim.",
    fallback: "Bu konuda sizi hızlıca doğru yere yönlendirebilirim. İsterseniz sitede arama açayım ya da WhatsApp destek ekibine aktaralım.",
    quickReplies: ["Kargo ne zaman gelir?", "İade koşulları neler?", "Garanti var mı?", "Akıllı saat öner", "Çocuk kamerası sor"],
    rules: [
      {
        id: "shipping",
        title: "Kargo ve teslimat",
        keywords: "kargo, teslimat, takip, ne zaman",
        answer: "Siparişiniz hazırlandıktan sonra kargoya verilir. Kargo takip bilgileri üyelik hesabınızda ve SMS/e-posta bildirimlerinde görünür.",
        actionLabel: "Kargo takibi",
        actionUrl: "/kargo-takibi"
      },
      {
        id: "return",
        title: "İade ve değişim",
        keywords: "iade, değişim, iptal",
        answer: "İade ve değişim talepleri için ürünün fatura bilgisiyle birlikte destek ekibine ulaşabilirsiniz. Detaylı koşulları iade sayfasından kontrol edebilirsiniz.",
        actionLabel: "İade koşulları",
        actionUrl: "/sayfa/iptal-ve-iade-sartlari"
      },
      {
        id: "warranty",
        title: "Garanti ve servis",
        keywords: "garanti, servis, arıza, tamir",
        answer: "Garanti ve servis süreci ürün tipine göre ilerler. Arıza veya kurulum desteği için WhatsApp üzerinden sipariş ya da ürün bilgisini paylaşmanız yeterli.",
        actionLabel: "WhatsApp destek",
        actionUrl: "whatsapp"
      },
      {
        id: "watch",
        title: "Akıllı saat önerisi",
        keywords: "akıllı saat, saat, çocuk saati, sim",
        answer: "Akıllı saatlerde yaş, renk, batarya ve SIM destek ihtiyacına göre seçim yapmak en doğrusu. Size uygun modelleri listeleyebilirim.",
        actionLabel: "Akıllı saat ara",
        actionUrl: "/arama?q=akilli%20saat"
      },
      {
        id: "camera",
        title: "Çocuk kamerası",
        keywords: "kamera, çocuk kamera, fotoğraf makinesi",
        answer: "Çocuk kameraları için hafıza kartı desteği, pil süresi ve dayanıklılık önemli. Stokta olan modelleri birlikte inceleyebiliriz.",
        actionLabel: "Kamera ara",
        actionUrl: "/arama?q=cocuk%20kamera"
      }
    ],
    conversation: [],
    visitors: {
      total: 0,
      active: 0,
      recent: [],
      lastSeenTotal: 0,
      soundEnabled: false
    }
  },
  profitRules: {
    defaultCostRate: 0.48,
    shippingCost: 89,
    packingCost: 18,
    serviceFee: 13.91,
    paymentFee: 0,
    transactionFee: 0,
    adCostRate: 0.03,
    vatRate: 20,
    withholdingRate: 1,
    otherCost: 0
  },
  shipping: [
    { name: "Yurtiçi Kargo", active: true, waiting: 12, avg: "1.8 gün" },
    { name: "MNG Kargo", active: true, waiting: 8, avg: "2.1 gün" },
    { name: "Aras Kargo", active: true, waiting: 5, avg: "2.4 gün" },
    { name: "Sürat Kargo", active: false, waiting: 0, avg: "Kapalı" },
    { name: "Kolay Gelsin", active: true, waiting: 3, avg: "1.5 gün" },
    { name: "HepsiJET", active: true, waiting: 9, avg: "1.6 gün" }
  ],
  shippingRates: {
    Trendyol: {
      vatRate: 20,
      fallbackAboveLimit: 89,
      tiers: [
        {
          min: 0,
          max: 199.99,
          prices: {
            "TEX": 34.16,
            "PTT": 34.16,
            "PTT-TEX": 34.16,
            "Aras Kargo": 42.91,
            "DHL eCommerce": 52.08,
            "Sürat Kargo": 48.74,
            "Kolay Gelsin": 51.24,
            "Yurtiçi Kargo": 74.58,
            "YK": 74.58
          }
        },
        {
          min: 200,
          max: 349.99,
          prices: {
            "TEX": 65.83,
            "PTT": 65.83,
            "PTT-TEX": 65.83,
            "Aras Kargo": 73.74,
            "DHL eCommerce": 82.91,
            "Sürat Kargo": 79.58,
            "Kolay Gelsin": 82.08,
            "Yurtiçi Kargo": 104.58,
            "YK": 104.58
          }
        }
      ]
      ,
      desiRates: {
        vatRate: 20,
        maxDesi: 30,
        source: "Trendyol güncel kargo fiyatları 14.04.2026",
        columns: ["Aras Kargo", "DHL eCommerce", "Kolay Gelsin", "PTT", "Sürat Kargo", "TEX", "Yurtiçi Kargo"],
        rows: [
          [83.93, 92.99, 91.99, 77.54, 89.71, 77.54, 112.77],
          [83.93, 92.99, 91.99, 77.54, 89.71, 77.54, 112.77],
          [83.93, 92.99, 91.99, 77.54, 89.71, 77.54, 112.77],
          [95.12, 103.99, 101.99, 96, 99.96, 93.63, 120.56],
          [103.68, 116.99, 112.99, 96, 109.3, 101.46, 123.15],
          [111.17, 129.99, 121.99, 100.55, 114.94, 107.98, 142.91],
          [121.12, 141.99, 131.99, 106.83, 126.28, 118.3, 149.82],
          [128.46, 149.99, 140.99, 113.15, 134.85, 125.66, 169.44],
          [137.05, 159.99, 150.99, 125.73, 143.29, 134.21, 175.96],
          [144.91, 169.99, 159.99, 138.34, 151.87, 142.42, 186.86],
          [153.48, 176.99, 170.99, 157.26, 160.43, 153.47, 195.12],
          [161.77, 184.99, 180.99, 165.01, 171.83, 162.13, 207.75],
          [167.73, 194.99, 191.99, 173.31, 181.55, 170.33, 220.8],
          [175.34, 204.99, 201.99, 181.63, 188.84, 178.04, 227.79],
          [182.1, 216.99, 212.99, 189.94, 193.44, 185.17, 245.62],
          [188.82, 226.99, 223.99, 198.22, 200.48, 192.81, 258.72],
          [199.4, 244.99, 234.99, 206.52, 207.26, 200.82, 266.13],
          [209.92, 259.99, 245.99, 214.83, 218.26, 209.7, 280.92],
          [220.51, 276.99, 256.99, 223.13, 229.26, 218.6, 294.85],
          [231.07, 291.99, 267.99, 231.45, 240.14, 227.46, 300.97],
          [235.6, 309.99, 278.99, 239.76, 251.15, 236.21, 307.46],
          [247.47, 334.99, 289.99, 248.06, 262.4, 244.98, 324.89],
          [258.31, 354.99, 300.99, 256.36, 272.64, 254.82, 334.91],
          [269.13, 379.99, 311.99, 264.66, 282.62, 264.97, 347.55],
          [278.75, 404.99, 322.99, 272.95, 292.72, 274.36, 354.51],
          [288.32, 429.99, 333.99, 281.27, 302.7, 283.69, 378.43],
          [297.56, 454.99, 344.99, 289.58, 312.42, 292.73, 413.73],
          [306.79, 479.99, 355.99, 297.88, 322.15, 301.77, 433.31],
          [316.06, 504.99, 366.99, 306.18, 331.87, 310.84, 452.92],
          [325.31, 529.99, 377.99, 314.48, 341.59, 319.89, 468.61],
          [334.54, 554.99, 388.99, 322.78, 351.32, 328.88, 473.4]
        ]
      }
    }
  },
  categoryCommissions: {
    Trendyol: {
      defaultRate: 18,
      vatIncluded: true,
      rules: [
        { match: "cep telefonu aksesuar", rate: 18 },
        { match: "elektronik aksesuar", rate: 18 },
        { match: "kapak", rate: 18 },
        { match: "kılıf", rate: 18 },
        { match: "şarj", rate: 18 },
        { match: "kablo", rate: 18 },
        { match: "kulaklık", rate: 18 },
        { match: "telefon", rate: 12 },
        { match: "elektronik", rate: 12 }
      ]
    }
  },
  liveMode: false,
  dashboardLiveMode: false,
  liveSource: "Canlı",
  liveProducts: false,
  selectedProductPlatform: "Trendyol",
  selectedStatus: "preparing",
  selectedPlatform: "Trendyol",
  orderProfitPlatform: "Trendyol",
  orderProfitDateRange: "3",
  orderProfitStatus: "revenue",
  campaignFinance: [],
  campaignFinanceLive: false,
  campaignDateRange: "7",
  commissionProducts: [],
  commissionProductsLive: false,
  commissionPeriodIndex: 0,
  commissionRangeSelections: {},
  commissionCosts: {},
  commissionDiscountRate: 0,
  commissionFilters: {
    search: "",
    category: "all",
    brand: "all",
    stock: "in-stock",
    sort: "recommended"
  },
  orderDateRange: "3",
  trendyolStatus: "preparing",
  searchTerm: ""
};

const titles = {
  dashboard: "Panel",
  seoSuite: "SEO Suite",
  chatbot: "Chatbot",
  orders: "Siparişler",
  orderProfit: "Sipariş Kârı",
  products: "Ürünler",
  inventory: "Stok",
  pricing: "Fiyat Yönetimi",
  campaigns: "Komisyon Tarifeleri",
  profit: "Kâr Hesaplama",
  shipping: "Kargo",
  integrations: "Entegrasyonlar",
  reports: "Raporlar"
};

const auth = {
  username: "admin",
  password: "123456",
  storageKey: "ec_admin_session"
};

const productSettings = {
  commissionStorageKey: "ec_manual_product_commissions",
  costStorageKey: "ec_manual_product_costs",
  tariffStorageKey: "ec_category_commission_tariffs",
  commissionProductsStorageKey: "ec_weekly_commission_products",
  commissionCostsStorageKey: "ec_weekly_commission_costs",
  commissionSelectionsStorageKey: "ec_weekly_commission_selections",
  commissionDiscountStorageKey: "ec_weekly_commission_discount",
  activeViewStorageKey: "ec_active_view"
};

const money = (value) => new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0
}).format(value);

const moneyExact = (value) => new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(value);

function formatOrderDate(value) {
  const date = Number(value || 0) ? new Date(Number(value)) : null;
  if (!date || Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function slugifySeoName(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

function getImageSeoNames(product, images) {
  const existing = Array.isArray(product?.imageSeoNames) ? product.imageSeoNames : [];
  return images.map((image, index) => existing[index] || slugifySeoName(`${product?.name || "urun"}-${index + 1}`));
}

function getProductDefaults(product) {
  const name = product?.name || "";
  const images = Array.isArray(product?.images) && product.images.length ? product.images.slice(0, 10) : [product?.image].filter(Boolean);
  return {
    barcode: product?.barcode || "",
    brand: product?.brand || name.split(" ")[0] || "",
    category: product?.category || "Genel",
    trendyolCategory: product?.trendyolCategory || "",
    desi: product?.desi ?? 1,
    weight: product?.weight ?? 0.5,
    vat: product?.vat ?? 20,
    cargo: product?.cargo || "Kolay Gelsin",
    image: product?.image || "",
    images,
    imageSeoNames: getImageSeoNames(product, images),
    keywords: product?.keywords || name.toLowerCase().split(" ").filter((word) => word.length > 2).join(", "),
    description: product?.description || "",
    attributes: Array.isArray(product?.trendyolAttributes) ? product.trendyolAttributes : [],
    active: product?.active ?? true
  };
}

function getSeoScore(product) {
  const details = getProductDefaults(product);
  const keywords = details.keywords.split(",").map((item) => item.trim()).filter(Boolean);
  const checks = [
    { label: "Başlık 35-80 karakter aralığında", pass: product.name.length >= 35 && product.name.length <= 80, points: 16 },
    { label: "Açıklama 120 karakterden uzun", pass: details.description.length >= 120, points: 18 },
    { label: "Marka girildi", pass: details.brand.length > 1, points: 10 },
    { label: "Kategori girildi", pass: details.category.length > 2, points: 10 },
    { label: "Barkod girildi", pass: details.barcode.length >= 8, points: 10 },
    { label: "Görsel URL girildi", pass: details.image.length > 8, points: 10 },
    { label: "En az 3 anahtar kelime var", pass: keywords.length >= 3, points: 12 },
    { label: "Kargo/desi bilgisi girildi", pass: Number(details.desi) > 0 && details.cargo.length > 0, points: 8 },
    { label: "En az bir platform seçili", pass: product.channels.length > 0, points: 6 }
  ];
  const score = checks.reduce((sum, check) => sum + (check.pass ? check.points : 0), 0);
  return {
    score,
    missing: checks.filter((check) => !check.pass).map((check) => check.label)
  };
}

function seoClass(score) {
  if (score >= 80) return "green";
  if (score >= 55) return "amber";
  return "red";
}

function findProductByOrder(order) {
  return state.products.find((product) =>
    product.name === order.product ||
    (order.barcode && product.barcode === order.barcode) ||
    (order.sku && product.sku === order.sku)
  );
}

function findChannel(name) {
  return state.channels.find((channel) => channel.name === name);
}

function parseNumberInput(value, fallback = 0) {
  const normalized = String(value ?? "").trim().replace("%", "").replace("₺", "").replace(/\s/g, "").replace(",", ".");
  if (!normalized) return fallback;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : fallback;
}

function formatRate(value) {
  const number = Number(value || 0);
  if (!Number.isFinite(number)) return "0";
  return number.toLocaleString("tr-TR", {
    maximumFractionDigits: 2
  });
}

function getProductCommissionKeys(product) {
  return [
    product?.barcode ? `barcode:${product.barcode}` : "",
    product?.sku ? `sku:${product.sku}` : "",
    product?.contentId ? `content:${product.contentId}` : "",
    product?.productMainId ? `main:${product.productMainId}` : "",
    product?.name ? `name:${product.name}` : ""
  ].filter(Boolean);
}

function getProductStorageKeys(product) {
  return [
    product?.barcode ? `barcode:${product.barcode}` : "",
    product?.sku ? `sku:${product.sku}` : "",
    product?.contentId ? `content:${product.contentId}` : "",
    product?.productMainId ? `main:${product.productMainId}` : "",
    product?.name ? `name:${product.name}` : ""
  ].filter(Boolean);
}

function loadManualCosts() {
  try {
    return JSON.parse(localStorage.getItem(productSettings.costStorageKey) || "{}");
  } catch {
    return {};
  }
}

function writeManualCosts(values) {
  localStorage.setItem(productSettings.costStorageKey, JSON.stringify(values));
}

function findStoredManualCost(product) {
  const values = loadManualCosts();
  const key = getProductStorageKeys(product).find((candidate) => values[candidate]);
  return key ? values[key] : null;
}

function applyStoredManualCost(product) {
  const stored = findStoredManualCost(product);
  if (!stored || Number(stored.cost) <= 0) return product;
  product.cost = Number(stored.cost);
  product.manualCost = true;
  product.costSource = "Manuel kayıtlı maliyet";
  return product;
}

function saveManualCost(product) {
  const values = loadManualCosts();
  const keys = getProductStorageKeys(product);
  keys.forEach((key) => delete values[key]);
  const cost = parseNumberInput(product.cost, 0);
  if (cost > 0 && keys.length) {
    const record = {
      cost,
      name: product.name || "",
      updatedAt: new Date().toISOString()
    };
    keys.forEach((key) => {
      values[key] = record;
    });
  }
  writeManualCosts(values);
}

function loadManualCommissions() {
  try {
    return JSON.parse(localStorage.getItem(productSettings.commissionStorageKey) || "{}");
  } catch {
    return {};
  }
}

function writeManualCommissions(values) {
  localStorage.setItem(productSettings.commissionStorageKey, JSON.stringify(values));
}

function findStoredManualCommission(product) {
  const values = loadManualCommissions();
  const key = getProductCommissionKeys(product).find((candidate) => values[candidate]);
  return key ? values[key] : null;
}

function applyStoredManualCommission(product) {
  if (product.manualCommission === true && Number(product.commissionRate) > 0) {
    return product;
  }
  const stored = findStoredManualCommission(product);
  if (!stored || Number(stored.rate) <= 0) {
    return product;
  }
  product.commissionRate = Number(stored.rate);
  product.manualCommission = true;
  product.commissionSource = "Manuel ürün komisyonu";
  product.commissionVatIncluded = true;
  return product;
}

function saveManualCommission(product) {
  const values = loadManualCommissions();
  const keys = getProductCommissionKeys(product);
  keys.forEach((key) => delete values[key]);
  if (product.manualCommission === true && Number(product.commissionRate) > 0 && keys.length) {
    const record = {
      rate: Number(product.commissionRate),
      name: product.name || "",
      updatedAt: new Date().toISOString()
    };
    keys.forEach((key) => {
      values[key] = record;
    });
  }
  writeManualCommissions(values);
}

function normalizeTariffText(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeImportKey(value) {
  return normalizeTariffText(value)
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c");
}

function getDefaultCommissionTariffs() {
  return {
    Trendyol: {
      defaultRate: 18,
      vatIncluded: true,
      rules: [
        { match: "cep telefonu aksesuar", rate: 18, source: "Varsayılan tarife" },
        { match: "elektronik aksesuar", rate: 18, source: "Varsayılan tarife" },
        { match: "kapak", rate: 18, source: "Varsayılan tarife" },
        { match: "kılıf", rate: 18, source: "Varsayılan tarife" },
        { match: "şarj", rate: 18, source: "Varsayılan tarife" },
        { match: "kablo", rate: 18, source: "Varsayılan tarife" },
        { match: "kulaklık", rate: 18, source: "Varsayılan tarife" },
        { match: "telefon", rate: 12, source: "Varsayılan tarife" },
        { match: "elektronik", rate: 12, source: "Varsayılan tarife" }
      ]
    }
  };
}

function hydrateCommissionTariffs() {
  try {
    const stored = JSON.parse(localStorage.getItem(productSettings.tariffStorageKey) || "{}");
    const defaults = getDefaultCommissionTariffs();
    state.categoryCommissions = Object.keys(defaults).reduce((result, channelName) => {
      const storedChannel = stored[channelName] || {};
      result[channelName] = {
        ...defaults[channelName],
        ...storedChannel,
        rules: Array.isArray(storedChannel.rules) ? storedChannel.rules : defaults[channelName].rules
      };
      return result;
    }, {});
  } catch {
    state.categoryCommissions = getDefaultCommissionTariffs();
  }
}

function hydrateWeeklyCommissionState() {
  try {
    const storedProducts = JSON.parse(localStorage.getItem(productSettings.commissionProductsStorageKey) || "{}");
    state.commissionProducts = Array.isArray(storedProducts.products) ? storedProducts.products : [];
    state.commissionProductsLive = state.commissionProducts.length > 0;
    state.commissionImportName = storedProducts.filename || "";
  } catch {
    state.commissionProducts = [];
    state.commissionProductsLive = false;
  }
  try {
    state.commissionCosts = JSON.parse(localStorage.getItem(productSettings.commissionCostsStorageKey) || "{}");
  } catch {
    state.commissionCosts = {};
  }
  try {
    state.commissionRangeSelections = JSON.parse(localStorage.getItem(productSettings.commissionSelectionsStorageKey) || "{}");
  } catch {
    state.commissionRangeSelections = {};
  }
  state.commissionDiscountRate = parseNumberInput(localStorage.getItem(productSettings.commissionDiscountStorageKey), 0);
}

function saveWeeklyCommissionState(filename = state.commissionImportName || "") {
  localStorage.setItem(productSettings.commissionProductsStorageKey, JSON.stringify({
    filename,
    updatedAt: new Date().toISOString(),
    products: state.commissionProducts
  }));
  localStorage.setItem(productSettings.commissionCostsStorageKey, JSON.stringify(state.commissionCosts));
  localStorage.setItem(productSettings.commissionSelectionsStorageKey, JSON.stringify(state.commissionRangeSelections));
  localStorage.setItem(productSettings.commissionDiscountStorageKey, String(state.commissionDiscountRate || 0));
}

function writeCommissionTariffs() {
  localStorage.setItem(productSettings.tariffStorageKey, JSON.stringify(state.categoryCommissions));
}

function findCategoryTariff(product, channelName = "Trendyol") {
  const tariff = state.categoryCommissions[channelName];
  if (!tariff) return null;
  const details = getProductDefaults(product);
  const haystack = normalizeTariffText([
    product?.name,
    product?.category,
    product?.trendyolCategory,
    details.category,
    details.keywords,
    details.description
  ].filter(Boolean).join(" "));
  const match = (tariff.rules || []).find((rule) => {
    const ruleText = normalizeTariffText(rule.match);
    return ruleText && haystack.includes(ruleText) && Number(rule.rate) > 0;
  });
  if (!match) {
    return {
      rate: Number(tariff.defaultRate || findChannel(channelName)?.commission || 0),
      source: "Tarife varsayılanı",
      vatIncluded: tariff.vatIncluded !== false
    };
  }
  return {
    rate: Number(match.rate),
    source: match.source ? `Tarife: ${match.match} · ${match.source}` : `Tarife: ${match.match}`,
    vatIncluded: tariff.vatIncluded !== false
  };
}

function getCategoryCommission(product, channelName = "Trendyol") {
  const channel = findChannel(channelName);
  if (!product) {
    return {
      rate: channel?.commission ?? 0,
      source: "Kanal varsayılanı",
      vatIncluded: true
    };
  }
  applyStoredManualCommission(product);
  if (product.manualCommission === true && Number(product.commissionRate) > 0) {
    return {
      rate: Number(product.commissionRate),
      source: "Manuel ürün komisyonu",
      vatIncluded: true
    };
  }
  return findCategoryTariff(product, channelName) || {
    rate: channel?.commission ?? 0,
    source: "Kanal varsayılanı",
    vatIncluded: true
  };
}

function applyProductCommission(product) {
  applyStoredManualCommission(product);
  if (product.manualCommission === true && Number(product.commissionRate) > 0) {
    product.commissionRate = Number(product.commissionRate);
    product.commissionSource = "Manuel ürün komisyonu";
    product.commissionVatIncluded = true;
    return product;
  }
  const commission = getCategoryCommission(product, "Trendyol");
  product.commissionRate = commission.rate;
  product.commissionSource = commission.source;
  product.commissionVatIncluded = commission.vatIncluded;
  product.manualCommission = product.manualCommission === true;
  return product;
}

function normalizeCargoName(cargoName) {
  const raw = String(cargoName || "").trim();
  const normalized = raw.toLocaleLowerCase("tr-TR");
  if (!normalized) return "";
  if (normalized.includes("tex") || normalized.includes("trendyol express")) return "TEX";
  if (normalized.includes("ptt")) return "PTT";
  if (normalized.includes("aras")) return "Aras Kargo";
  if (normalized.includes("sürat") || normalized.includes("surat")) return "Sürat Kargo";
  if (normalized.includes("kolay")) return "Kolay Gelsin";
  if (normalized.includes("dhl")) return "DHL eCommerce";
  if (normalized.includes("yurtiçi") || normalized.includes("yurtici") || normalized === "yk") return "Yurtiçi Kargo";
  return raw;
}

function getShippingTier(channelRates, total) {
  const sortedTiers = [...channelRates.tiers].sort((a, b) => a.min - b.min);
  return sortedTiers.find((item) => total >= item.min && total <= item.max)
    || sortedTiers.filter((item) => total >= item.min).at(-1)
    || sortedTiers[0];
}

function findCarrierPrice(tier, preferredCarriers) {
  const carriers = preferredCarriers.map(normalizeCargoName).filter(Boolean);
  const foundCarrier = carriers.find((carrier) => typeof tier?.prices?.[carrier] === "number");
  if (foundCarrier) {
    return {
      carrier: foundCarrier,
      price: tier.prices[foundCarrier]
    };
  }
  if (typeof tier?.prices?.TEX === "number") {
    return {
      carrier: "TEX",
      price: tier.prices.TEX
    };
  }
  const firstEntry = Object.entries(tier?.prices || {}).find(([, price]) => typeof price === "number");
  return firstEntry ? { carrier: firstEntry[0], price: firstEntry[1] } : null;
}

function calculateDesiShippingCost(order, product, channelRates) {
  const desiRates = channelRates.desiRates;
  if (!desiRates || Number(order.total || 0) < 350) return null;
  const rawDesi = Number(product?.desi ?? order.desi ?? 1);
  const desi = Math.max(0, Math.ceil(Number.isFinite(rawDesi) && rawDesi > 0 ? rawDesi : 1));
  const usedDesi = Math.min(desi, desiRates.maxDesi);
  const carriers = [order.cargo, product?.cargo, "TEX"].map(normalizeCargoName).filter(Boolean);
  const carrier = carriers.find((item) => desiRates.columns.includes(item)) || "TEX";
  const carrierIndex = desiRates.columns.indexOf(carrier);
  const basePrice = desiRates.rows[usedDesi]?.[carrierIndex];
  if (typeof basePrice !== "number") return null;
  const cost = basePrice * (1 + desiRates.vatRate / 100);
  const limitNote = desi > usedDesi ? " · 30 desi üst sınır" : "";
  return {
    cost,
    source: `${desiRates.source} · ${carrier} · ${usedDesi} desi${limitNote}`
  };
}

function calculateShippingCost(order, product = null) {
  const channelRates = state.shippingRates[order.channel];
  if (!channelRates) {
    return {
      cost: state.profitRules.shippingCost,
      source: "Varsayılan"
    };
  }

  const desiShipping = calculateDesiShippingCost(order, product, channelRates);
  if (desiShipping) return desiShipping;

  const tier = getShippingTier(channelRates, Number(order.total || 0));
  const carrierPrice = findCarrierPrice(tier, [order.cargo, product?.cargo]);
  if (carrierPrice) {
    const cost = carrierPrice.price * (1 + channelRates.vatRate / 100);
    const source = Number(order.total || 0) > tier.max
      ? `Trendyol baremi · ${carrierPrice.carrier} · son tanımlı barem`
      : `Trendyol baremi · ${carrierPrice.carrier}`;
    return {
      cost,
      source
    };
  }

  return {
    cost: channelRates.fallbackAboveLimit,
    source: "Varsayılan"
  };
}

function calculateOrderProfit(order) {
  const product = findProductByOrder(order);
  const channel = findChannel(order.channel);
  const salePrice = Number(order.total || 0);
  const vatRate = Number(product?.vat ?? state.profitRules.vatRate);
  const vatDivider = 1 + (vatRate / 100);
  const storedCost = findStoredManualCost(product || order);
  const savedCost = Number(storedCost?.cost || 0);
  const productCardCost = Number(product?.cost || 0);
  const hasRealCost = productCardCost > 0 || savedCost > 0;
  const purchaseVatIncluded = hasRealCost ? (productCardCost || savedCost) : salePrice * state.profitRules.defaultCostRate;
  const productCost = vatDivider > 0 ? purchaseVatIncluded / vatDivider : purchaseVatIncluded;
  const purchaseVat = Math.max(purchaseVatIncluded - productCost, 0);
  const storedCommission = findStoredManualCommission(product || order);
  const commission = storedCommission && Number(storedCommission.rate) > 0
    ? {
        rate: Number(storedCommission.rate),
        source: "Kayıtlı barkod/SKU komisyonu",
        vatIncluded: true
      }
    : product
      ? getCategoryCommission(product, order.channel)
      : {
          rate: channel?.commission ?? 0,
          source: "Kanal varsayılanı",
          vatIncluded: true
        };
  const commissionRate = commission.rate;
  const commissionCost = salePrice * (commissionRate / 100);
  const salesVat = vatPortion(salePrice, vatRate);
  const adCost = 0;
  const withholdingBase = vatDivider > 0 ? salePrice / vatDivider : salePrice;
  const withholdingCost = withholdingBase * (state.profitRules.withholdingRate / 100);
  const shipping = calculateShippingCost(order, product);
  const serviceFee = state.profitRules.serviceFee;
  const paymentFee = state.profitRules.paymentFee;
  const transactionFee = state.profitRules.transactionFee;
  const shippingVat = vatPortion(shipping.cost, vatRate);
  const commissionVat = vatPortion(commissionCost, vatRate);
  const feeVat = vatPortion(serviceFee + paymentFee + transactionFee, vatRate);
  const payableVat = Math.max(salesVat - purchaseVat - shippingVat - commissionVat - feeVat, 0);
  const packingCost = 0;
  const totalCost = purchaseVatIncluded + shipping.cost + packingCost + serviceFee + paymentFee + transactionFee + adCost + commissionCost + payableVat + withholdingCost + state.profitRules.otherCost;
  const profit = salePrice - totalCost;
  const margin = salePrice > 0 ? (profit / salePrice) * 100 : 0;
  return {
    productMatched: Boolean(product),
    costEstimated: !hasRealCost,
    costSource: hasRealCost ? (productCardCost > 0 ? "Ürün kartındaki KDV dahil maliyet" : "Kayıtlı barkod/SKU KDV dahil maliyeti") : `Tahmini maliyet · satışın %${Math.round(state.profitRules.defaultCostRate * 100)}`,
    productCost,
    purchaseVatIncluded,
    purchaseVat,
    shippingCost: shipping.cost,
    shippingSource: shipping.source,
    commissionCost,
    commissionRate,
    commissionSource: commission.source,
    commissionVatIncluded: commission.vatIncluded,
    salesVat,
    shippingVat,
    commissionVat,
    feeVat,
    payableVat,
    withholdingCost,
    adCost,
    packingCost,
    serviceFee,
    paymentFee,
    transactionFee,
    totalCost,
    profit,
    margin
  };
}

function getOrderProfitSummary() {
  const profitableOrders = getDashboardOrders().filter(isRevenueOrder);
  const profit = profitableOrders.reduce((sum, order) => sum + calculateOrderProfit(order).profit, 0);
  const revenue = profitableOrders.reduce((sum, order) => sum + order.total, 0);
  return {
    profit,
    margin: revenue > 0 ? (profit / revenue) * 100 : 0
  };
}

function getDashboardOrders() {
  if (state.dashboardLiveMode && state.dashboardOrders.length) return state.dashboardOrders;
  return state.orders;
}

function getSelectedOrderRangeLabel() {
  const days = Number(state.orderDateRange || 1);
  return days === 1 ? "bugün" : `son ${days} gün`;
}

function getSelectedOrderRangeTitle() {
  const days = Number(state.orderDateRange || 1);
  return days === 1 ? "Bugün" : `Son ${days} Gün`;
}

function getDashboardRevenue() {
  if (!state.liveMode) {
    return state.channels.reduce((sum, item) => sum + item.revenue, 0);
  }
  return getDashboardOrders().filter(isRevenueOrder).reduce((sum, order) => sum + Number(order.total || 0), 0);
}

function getDashboardDiscountSummary() {
  const orders = getDashboardOrders().filter(isRevenueOrder);
  return {
    gross: orders.reduce((sum, order) => sum + Number(order.grossTotal || order.total || 0), 0),
    discount: orders.reduce((sum, order) => sum + Number(order.discountTotal || 0), 0),
    sellerDiscount: orders.reduce((sum, order) => sum + Number(order.sellerDiscount || 0), 0),
    trendyolDiscount: orders.reduce((sum, order) => sum + Number(order.trendyolDiscount || 0), 0),
    net: orders.reduce((sum, order) => sum + Number(order.total || 0), 0)
  };
}

function getChannelRevenue(channelName) {
  if (!state.liveMode) {
    return state.channels.find((channel) => channel.name === channelName)?.revenue || 0;
  }
  return getDashboardOrders()
    .filter((order) => order.channel === channelName)
    .filter(isRevenueOrder)
    .reduce((sum, order) => sum + Number(order.total || 0), 0);
}

function isRevenueOrder(order) {
  const nonRevenueStatuses = ["Cancelled", "Canceled", "İptal", "Returned", "İade", "UnDeliveredAndReturned"];
  return !nonRevenueStatuses.includes(order.status);
}

function isOpenOrder(order) {
  const closedStatuses = ["Teslim Edildi", "Delivered", "Cancelled", "Canceled", "İade", "Returned", "UnDeliveredAndReturned"];
  return !closedStatuses.includes(order.status);
}

const badgeClass = (status) => {
  if (status === "connected" || status === "Teslim Edildi" || status === "Stabil") return "green";
  if (status === "warning" || status === "Hazırlanıyor") return "amber";
  if (status === "Kargoda") return "blue";
  if (status === "draft" || status === "İade" || status === "Kritik") return "red";
  return "";
};

function qs(selector) {
  return document.querySelector(selector);
}

function qsa(selector) {
  return [...document.querySelectorAll(selector)];
}

function htmlEscape(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getSavedView() {
  const savedView = localStorage.getItem(productSettings.activeViewStorageKey);
  return titles[savedView] ? savedView : "dashboard";
}

function toast(message) {
  const el = qs("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function isLoggedIn() {
  return localStorage.getItem(auth.storageKey) === "active";
}

function setLocked(locked) {
  document.body.classList.toggle("locked", locked);
}

function initAuth() {
  setLocked(!isLoggedIn());
  qs("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const username = qs("#adminUsername").value.trim();
    const password = qs("#adminPassword").value;
    if (username === auth.username && password === auth.password) {
      localStorage.setItem(auth.storageKey, "active");
      qs("#loginError").textContent = "";
      setLocked(false);
      toast("Admin oturumu açıldı.");
      return;
    }
    qs("#loginError").textContent = "Kullanıcı adı veya şifre hatalı.";
  });

  qs("#logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(auth.storageKey);
    setLocked(true);
    qs("#adminPassword").value = "";
    qs("#loginError").textContent = "";
  });
}

async function checkBackendStatus() {
  const status = qs("#backendStatus");
  try {
    const response = await fetch("/api/health");
    if (!response.ok) throw new Error("Backend yanıt vermedi");
    const data = await response.json();
    const activeCount = Object.values(data.integrations).filter(Boolean).length;
    status.textContent = `Backend aktif · API hazır · Bağlı entegrasyon: ${activeCount}`;
    status.classList.add("online");
    status.classList.remove("offline");
    if (data.integrations.trendyol && !state.liveMode) {
      fetchOrdersFromSelectedPlatform({ silent: true, stayOnDashboard: true });
    } else if (data.integrations.trendyol && !state.dashboardLiveMode) {
      fetchDashboardOrders({ silent: true });
    }
    if (data.integrations.trendyol && !state.liveProducts) {
      fetchProductsFromSelectedPlatform({ silent: true, stayOnDashboard: true });
    }
  } catch {
    status.textContent = "Dosya modunda çalışıyor · Gerçek API için npm run dev ile localhost üzerinden aç";
    status.classList.add("offline");
    status.classList.remove("online");
  }
}

function getOrderQueryString(options = {}) {
  const { startDate, endDate } = getOrderDateRange(options.days || state.orderDateRange || 1);
  const status = options.status ?? state.trendyolStatus;
  const params = new URLSearchParams({
    size: String(options.size || 50),
    startDate: String(startDate),
    endDate: String(endDate)
  });
  if (status !== "all") {
    params.set("status", status);
  }
  return params.toString();
}

const preparingStatuses = ["Created", "Picking", "Invoiced"];

function matchesOrderStatus(order, status) {
  if (status === "all") return true;
  if (status === "preparing") return preparingStatuses.includes(order.status);
  return order.status === status;
}

async function fetchTrendyolOrdersByStatus(daysValue, statusValue, size = 50) {
  const statuses = statusValue === "preparing" ? preparingStatuses : [statusValue];
  const responses = await Promise.all(statuses.map(async (status) => {
    const response = await fetch(`/api/trendyol/orders?${getOrderQueryString({ status, days: daysValue, size })}`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.message || `${status} siparişleri çekilemedi.`);
    }
    return data;
  }));
  const byId = new Map();
  responses.forEach((data) => {
    const content = Array.isArray(data.data?.content) ? data.data.content : [];
    content.map(normalizeTrendyolOrder).forEach((order) => {
      byId.set(order.id, order);
    });
  });
  return {
    orders: [...byId.values()],
    total: responses.reduce((sum, data) => sum + Number(data.totalElements ?? data.count ?? 0), 0)
  };
}

function getOrderDateRange(daysValue = 1) {
  const days = Number(daysValue || 1);
  const today = new Date();
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - Math.max(days - 1, 0));
  const end = new Date(today);
  end.setHours(23, 59, 59, 999);
  return {
    startDate: start.getTime(),
    endDate: end.getTime()
  };
}

function isOrderInDateRange(order, daysValue = state.orderDateRange) {
  const orderDate = Number(order.orderDate || 0);
  if (!orderDate) return true;
  const { startDate, endDate } = getOrderDateRange(daysValue);
  return orderDate >= startDate && orderDate <= endDate;
}

async function testTrendyolOrders() {
  try {
    const response = await fetch("/api/trendyol/orders?size=50");
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Trendyol bağlantı testi başarısız.");
      return;
    }
    const total = data.totalElements ?? data.count;
    toast(`Trendyol bağlantısı başarılı. Son 7 gün toplam ${total}, bu sayfada ${data.count} sipariş döndü.`);
  } catch {
    toast("Trendyol bağlantısı test edilemedi. Backend çalışıyor mu?");
  }
}

function normalizeTrendyolOrder(packageItem) {
  const firstLine = Array.isArray(packageItem.lines) ? packageItem.lines[0] : null;
  const customer = [packageItem.customerFirstName, packageItem.customerLastName].filter(Boolean).join(" ") || packageItem.customerEmail || "Trendyol Müşterisi";
  const orderDate = Number(packageItem.orderDate || packageItem.originShipmentDate || packageItem.packageHistories?.[0]?.createdDate || 0);
  const grossTotal = Number(packageItem.packageGrossAmount || packageItem.grossAmount || 0);
  const discountTotal = Number(packageItem.packageTotalDiscount || packageItem.totalDiscount || 0);
  const sellerDiscount = Number(packageItem.packageSellerDiscount || packageItem.totalSellerDiscount || 0);
  const trendyolDiscount = Number(packageItem.packageTyDiscount || packageItem.totalTyDiscount || 0);
  const lineNetTotal = Array.isArray(packageItem.lines)
    ? packageItem.lines.reduce((sum, line) => {
      const quantity = Number(line.quantity || 1);
      return sum + Number(line.price || line.lineUnitPrice || 0) * quantity;
    }, 0)
    : 0;
  const items = Array.isArray(packageItem.lines)
    ? packageItem.lines.map((line) => {
      const quantity = Number(line.quantity || 1);
      const unitPrice = Number(line.price || line.lineUnitPrice || line.amount || 0);
      return {
        productName: line.productName || line.productCode || "Trendyol ürünü",
        barcode: line.barcode || "",
        sku: line.merchantSku || line.sku || line.productCode || "",
        quantity,
        unitPrice,
        lineTotal: unitPrice * quantity
      };
    })
    : [];
  const netTotal = Number(packageItem.packageTotalPrice || packageItem.totalPrice || lineNetTotal || Math.max(grossTotal - discountTotal, 0));
  return {
    id: packageItem.orderNumber || packageItem.id || `TY-${Date.now()}`,
    channel: "Trendyol",
    cargo: packageItem.cargoProviderName || packageItem.cargoSenderNumber || "Trendyol Kargo",
    customer,
    product: firstLine?.productName || firstLine?.productCode || "Trendyol Siparişi",
    barcode: firstLine?.barcode || "",
    sku: firstLine?.merchantSku || firstLine?.sku || firstLine?.productCode || "",
    total: netTotal,
    grossTotal,
    discountTotal,
    sellerDiscount,
    trendyolDiscount,
    items,
    lineCount: items.length,
    status: packageItem.status || "Trendyol",
    orderDate,
    live: true
  };
}

function normalizeTrendyolProduct(contentItem) {
  const firstVariant = Array.isArray(contentItem.variants) ? contentItem.variants[0] : {};
  const imageList = Array.isArray(contentItem.images)
    ? contentItem.images.map((image) => typeof image === "string" ? image : image?.url).filter(Boolean).slice(0, 10)
    : [];
  const firstImage = imageList[0] || "";
  const salePrice = Number(firstVariant.price?.salePrice || firstVariant.salePrice || contentItem.salePrice || contentItem.price || contentItem.listPrice || 0);
  const listPrice = Number(firstVariant.price?.listPrice || firstVariant.listPrice || contentItem.listPrice || salePrice);
  const quantity = Number(firstVariant.stock?.quantity ?? firstVariant.quantity ?? contentItem.quantity ?? contentItem.stock ?? 0);
  const barcode = firstVariant.barcode || contentItem.barcode || "";
  const stockCode = firstVariant.stockCode || firstVariant.stockCode || contentItem.stockCode || contentItem.productCode || barcode;
  const title = contentItem.title || contentItem.name || contentItem.productName || "Trendyol Ürünü";
  const brand = typeof contentItem.brand === "object" ? contentItem.brand?.name : contentItem.brand || contentItem.brandName || "";
  const category = typeof contentItem.category === "object" ? contentItem.category?.name : contentItem.categoryName || contentItem.category || "";
  const categoryId = typeof contentItem.category === "object" ? contentItem.category?.id : contentItem.categoryId || contentItem.pimCategoryId || "";
  const cleanDescription = String(contentItem.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  const product = {
    contentId: contentItem.contentId || "",
    productMainId: contentItem.productMainId || "",
    sku: stockCode || `TY-PRODUCT-${Date.now()}`,
    name: title,
    barcode,
    brand,
    category,
    trendyolCategory: categoryId,
    stock: quantity,
    reserved: 0,
    min: 5,
    cost: 0,
    price: salePrice || listPrice,
    listPrice,
    desi: Number(firstVariant.desi || contentItem.desi || 1),
    weight: Number(firstVariant.weight || contentItem.weight || 0),
    vat: Number(firstVariant.vatRate || contentItem.vatRate || 20),
    cargo: "Trendyol Kargo",
    image: firstImage,
    images: imageList,
    imageSeoNames: getImageSeoNames({ name: title }, imageList),
    keywords: [brand, category, title].filter(Boolean).join(", "),
    description: cleanDescription,
    active: true,
    channels: ["Trendyol"],
    live: true
  };
  return applyStoredManualCost(applyProductCommission(product));
}

function isTrendyolActiveProduct(contentItem) {
  const variants = Array.isArray(contentItem.variants) ? contentItem.variants : [];
  return variants.some((variant) =>
    variant.onSale === true &&
    !variant.archived &&
    !variant.locked &&
    !variant.blacklisted &&
    Number(variant.stock?.quantity ?? variant.quantity ?? 0) > 0
  );
}

async function fetchTrendyolProductsToPanel(options = {}) {
  try {
    if (qs("#commissionFilterResult")) {
      qs("#commissionFilterResult").textContent = "Trendyol canlı ürünleri çekiliyor...";
    }
    if (qs("#productDataStatus")) {
      qs("#productDataStatus").textContent = "Ürün modu: Trendyol canlı veri çekiliyor...";
      qs("#productDataStatus").classList.add("online");
      qs("#productDataStatus").classList.remove("offline");
    }
    const size = 100;
    let page = 0;
    let totalPages = 1;
    let total = 0;
    const allContent = [];

    do {
      if (qs("#commissionFilterResult")) {
        qs("#commissionFilterResult").textContent = `Trendyol canlı ürünleri çekiliyor... Sayfa ${page + 1}/${totalPages}`;
      }
      const response = await fetch(`/api/trendyol/products?size=${size}&page=${page}`);
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (!options.silent) toast(data.message || "Trendyol ürünleri çekilemedi.");
        return;
      }
      const content = Array.isArray(data.data?.content) ? data.data.content : [];
      allContent.push(...content);
      total = Number(data.totalElements ?? allContent.length);
      totalPages = Math.max(Number(data.totalPages || Math.ceil(total / size) || 1), 1);
      page += 1;
    } while (page < totalPages);

    const bySku = new Map();
    allContent.filter(isTrendyolActiveProduct).map(normalizeTrendyolProduct).forEach((product) => {
      const key = product.barcode || product.sku || product.contentId || product.name;
      if (key) bySku.set(key, product);
    });

    state.products = [...bySku.values()];
    state.liveProducts = true;
    renderAll();
    if (!options.stayOnDashboard) switchView("products");
    if (!options.silent) {
      toast(`Trendyol ürünleri güncellendi. Onaylı ${total}, aktif ${state.products.length} ürün aktarıldı.`);
    }
  } catch {
    if (!options.silent) toast("Trendyol ürünleri alınamadı. Backend veya API bilgilerini kontrol et.");
  }
}

function fetchProductsFromSelectedPlatform(options = {}) {
  if (state.selectedProductPlatform !== "Trendyol") {
    if (!options.silent) toast(`${state.selectedProductPlatform} canlı ürün çekimi henüz bağlanmadı.`);
    state.products = [];
    state.liveProducts = false;
    renderAll();
    return;
  }
  return fetchTrendyolProductsToPanel(options);
}

function findProductBySku(sku) {
  return state.products.find((product) => product.sku === sku)
    || state.commissionProducts.find((product) => product.sku === sku);
}

function matchesSearch(record, keys = null) {
  const term = state.searchTerm.trim().toLocaleLowerCase("tr-TR");
  if (!term) return true;
  const values = keys ? keys.map((key) => record?.[key]) : Object.values(record || {});
  return values
    .filter((value) => value !== undefined && value !== null)
    .join(" ")
    .toLocaleLowerCase("tr-TR")
    .includes(term);
}

function debounce(fn, delay = 350) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function setValue(selector, value) {
  qs(selector).value = value ?? "";
}

function hideSuggestions(selector) {
  const list = qs(selector);
  if (!list) return;
  list.innerHTML = "";
  list.classList.remove("show");
}

function renderSuggestions(selector, items, renderItem) {
  const list = qs(selector);
  if (!list) return;
  list.innerHTML = items.map(renderItem).join("");
  list.classList.toggle("show", items.length > 0);
}

function normalizeBrandSuggestions(payload) {
  const raw = Array.isArray(payload?.data?.content)
    ? payload.data.content
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.data?.brands)
        ? payload.data.brands
        : [];
  return raw.map((brand) => ({
    id: brand.id || brand.brandId || "",
    name: brand.name || brand.brandName || ""
  })).filter((brand) => brand.name);
}

async function searchTrendyolBrands(term, context) {
  if (term.trim().length < 2) {
    hideSuggestions(`#${context}BrandSuggestions`);
    return;
  }
  try {
    const response = await fetch(`/api/trendyol/brands?name=${encodeURIComponent(term.trim())}&size=20`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      hideSuggestions(`#${context}BrandSuggestions`);
      return;
    }
    const brands = normalizeBrandSuggestions(data).slice(0, 20);
    renderSuggestions(`#${context}BrandSuggestions`, brands, (brand) => `
      <button class="brand-suggestion" data-context="${context}" data-id="${brand.id}" data-name="${brand.name}" type="button">
        <strong>${brand.name}</strong>
        <small>Trendyol marka ID: ${brand.id || "yok"}</small>
      </button>
    `);
  } catch {
    hideSuggestions(`#${context}BrandSuggestions`);
  }
}

async function searchTrendyolCategories(term, context) {
  if (term.trim().length < 2) {
    hideSuggestions(`#${context}CategorySuggestions`);
    return;
  }
  try {
    const response = await fetch(`/api/trendyol/categories?q=${encodeURIComponent(term.trim())}`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      hideSuggestions(`#${context}CategorySuggestions`);
      return;
    }
    renderSuggestions(`#${context}CategorySuggestions`, data.data || [], (category) => `
      <button class="category-suggestion" data-context="${context}" data-id="${category.id}" data-name="${category.name}" data-path="${category.path}" type="button">
        <strong>${category.name}</strong>
        <small>${category.path} · ID: ${category.id}${category.leaf ? "" : " · Alt kategori seç"}</small>
      </button>
    `);
  } catch {
    hideSuggestions(`#${context}CategorySuggestions`);
  }
}

function attributeValueFor(product, attributeId) {
  const values = Array.isArray(product?.trendyolAttributes) ? product.trendyolAttributes : [];
  return values.find((item) => String(item.attributeId) === String(attributeId)) || {};
}

function isLegalAttribute(attribute) {
  const name = attribute.name.toLocaleLowerCase("tr-TR");
  return ["üretici", "ithalatçı", "adres", "mail", "kep"].some((word) => name.includes(word));
}

function renderAttributeRow(attribute, product) {
  const selected = attributeValueFor(product, attribute.attributeId);
  const label = `${attribute.name}${attribute.required ? ' <span class="required-mark">*</span>' : ""}`;
  const meta = [
    attribute.required ? "Zorunlu" : "Opsiyonel",
    attribute.varianter ? "Varyant" : "",
    attribute.slicer ? "Filtre" : "",
    isLegalAttribute(attribute) ? "Yasal bilgi" : ""
  ].filter(Boolean).join(" · ");
  if (attribute.values.length) {
    return `
      <div class="attribute-row ${attribute.required ? "required-row" : ""}">
        <div class="attribute-label">
          <strong>${label}</strong>
          <small>${meta}</small>
        </div>
        <div class="attribute-control">
          <select class="trendyol-attribute" data-attribute-id="${attribute.attributeId}" data-attribute-name="${attribute.name}" data-required="${attribute.required}">
            <option value="">Seç</option>
            ${attribute.values.map((value) => `
              <option value="${value.id}" data-name="${value.name}" ${String(selected.attributeValueId || "") === String(value.id) ? "selected" : ""}>${value.name}</option>
            `).join("")}
          </select>
        </div>
      </div>
    `;
  }
  return `
    <div class="attribute-row ${attribute.required ? "required-row" : ""}">
      <div class="attribute-label">
        <strong>${label}</strong>
        <small>${meta}${attribute.allowCustom ? " · Özel değer" : ""}</small>
      </div>
      <div class="attribute-control">
        <input class="trendyol-attribute" data-attribute-id="${attribute.attributeId}" data-attribute-name="${attribute.name}" data-required="${attribute.required}" placeholder="${attribute.allowCustom ? "Özel değer gir" : "Değer gir"}" value="${selected.customAttributeValue || ""}" />
      </div>
    </div>
  `;
}

function renderCategoryAttributes(context, attributes, product = null) {
  const panel = qs(`#${context}AttributePanel`);
  if (!panel) return;
  if (!attributes.length) {
    panel.innerHTML = `
      <div class="attribute-head">
        <div>
          <h3>Trendyol kategori özellikleri</h3>
          <p class="muted">Bu kategori için özellik bulunamadı.</p>
        </div>
      </div>
    `;
    panel.classList.add("show");
    return;
  }

  const requiredCount = attributes.filter((attribute) => attribute.required).length;
  const productAttributes = attributes
    .filter((attribute) => !isLegalAttribute(attribute))
    .sort((a, b) => Number(b.required) - Number(a.required));
  const legalAttributes = attributes
    .filter(isLegalAttribute)
    .sort((a, b) => Number(b.required) - Number(a.required));
  panel.innerHTML = `
    <div class="attribute-head">
      <div>
        <h3>Trendyol kategori özellikleri</h3>
        <p class="muted">${productAttributes.length} ürün özelliği · ${legalAttributes.length} yasal bilgi · ${requiredCount} zorunlu alan</p>
      </div>
      <span class="badge amber">Kategoriye bağlı</span>
    </div>
    <div class="attribute-grid">
      ${productAttributes.map((attribute) => renderAttributeRow(attribute, product)).join("")}
    </div>
    ${legalAttributes.length ? `
      <details class="legal-attribute-group">
        <summary>Yasal üretici / ithalatçı bilgileri (${legalAttributes.length})</summary>
        <div class="attribute-grid">
          ${legalAttributes.map((attribute) => renderAttributeRow(attribute, product)).join("")}
        </div>
      </details>
    ` : ""}
  `;
  panel.classList.add("show");
}

async function loadTrendyolCategoryAttributes(categoryId, context, product = null) {
  const panel = qs(`#${context}AttributePanel`);
  if (!categoryId) {
    if (panel) {
      panel.innerHTML = "";
      panel.classList.remove("show");
    }
    return;
  }

  if (panel) {
    panel.innerHTML = `<p class="muted">Trendyol kategori özellikleri çekiliyor...</p>`;
    panel.classList.add("show");
  }

  try {
    const response = await fetch(`/api/trendyol/category-attributes?categoryId=${encodeURIComponent(categoryId)}`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      if (panel) panel.innerHTML = `<p class="muted">${data.message || "Kategori özellikleri alınamadı."}</p>`;
      return;
    }
    renderCategoryAttributes(context, data.data || [], product);
  } catch {
    if (panel) panel.innerHTML = `<p class="muted">Kategori özellikleri alınamadı.</p>`;
  }
}

function collectTrendyolAttributes(context) {
  const fields = qsa(`#${context}AttributePanel .trendyol-attribute`);
  return fields.map((field) => {
    const base = {
      attributeId: Number(field.dataset.attributeId),
      attributeName: field.dataset.attributeName,
      required: field.dataset.required === "true"
    };
    if (field.tagName === "SELECT") {
      const selected = field.selectedOptions[0];
      return {
        ...base,
        attributeValueId: field.value ? Number(field.value) : null,
        attributeValue: selected?.dataset.name || selected?.textContent || ""
      };
    }
    return {
      ...base,
      customAttributeValue: field.value.trim()
    };
  }).filter((item) => item.attributeValueId || item.customAttributeValue || item.required);
}

function updateEditProductPreview(image, title, meta) {
  qs("#editProductPreview").src = image || "";
  qs("#editProductPreview").style.display = image ? "block" : "none";
  qs("#editProductPreviewTitle").textContent = title;
  qs("#editProductPreviewMeta").textContent = meta;
}

function openImageEditor(sku) {
  const product = findProductBySku(sku);
  if (!product) return;
  const details = getProductDefaults(product);
  qs("#imageEditorSku").value = sku;
  qs("#imageEditorIndex").value = "0";
  renderImageEditorGallery(product, 0);
  qs("#imageEditorFile").value = "";
  qs("#imageEditorDialog").showModal();
}

function renderImageEditorGallery(product, selectedIndex = 0) {
  const details = getProductDefaults(product);
  const images = details.images.slice(0, 10);
  const seoNames = details.imageSeoNames.slice(0, 10);
  const selectedImage = images[selectedIndex] || "";
  qs("#imageEditorIndex").value = String(selectedIndex);
  qs("#imageEditorPreview").src = selectedImage;
  qs("#imageEditorPreview").style.display = selectedImage ? "block" : "none";
  qs("#imageEditorPath").value = selectedImage;
  qs("#imageEditorSeoName").value = seoNames[selectedIndex] || slugifySeoName(`${product.name}-${selectedIndex + 1}`);
  qs("#imageEditorGallery").innerHTML = images.map((image, index) => `
    <div class="image-thumb-wrap ${index === selectedIndex ? "active" : ""}">
      <button class="image-thumb" data-index="${index}" type="button" title="Resmi seç">
        <img src="${image}" alt="Ürün resmi ${index + 1}" />
        <span>${index + 1}</span>
      </button>
      <small>${seoNames[index] || `resim-${index + 1}`}</small>
      <div class="image-thumb-actions">
        <button class="image-order" data-action="left" data-index="${index}" type="button" title="Sola taşı">‹</button>
        <button class="image-order" data-action="right" data-index="${index}" type="button" title="Sağa taşı">›</button>
        <button class="image-order danger-action" data-action="delete" data-index="${index}" type="button" title="Galeriden sil">×</button>
      </div>
    </div>
  `).join("") || `<p class="muted">Bu üründe görsel yok.</p>`;
}

function moveImageEditor(index, direction) {
  const product = findProductBySku(qs("#imageEditorSku").value);
  if (!product) return;
  const details = getProductDefaults(product);
  const images = details.images.slice(0, 10);
  const seoNames = details.imageSeoNames.slice(0, 10);
  const targetIndex = direction === "left" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= images.length) return;
  [images[index], images[targetIndex]] = [images[targetIndex], images[index]];
  [seoNames[index], seoNames[targetIndex]] = [seoNames[targetIndex], seoNames[index]];
  product.images = images;
  product.imageSeoNames = seoNames;
  product.image = product.images[0] || "";
  renderImageEditorGallery(product, targetIndex);
  renderAll();
  toast("Resim sırası güncellendi.");
}

function deleteImageEditor(index) {
  const product = findProductBySku(qs("#imageEditorSku").value);
  if (!product) return;
  const details = getProductDefaults(product);
  const images = details.images.slice(0, 10);
  const seoNames = details.imageSeoNames.slice(0, 10);
  if (!images[index]) return;
  if (!window.confirm("Bu resmi ürün galerisinden kaldırmak istiyor musun? Dosya bilgisayardan silinmez.")) return;
  images.splice(index, 1);
  seoNames.splice(index, 1);
  product.images = images;
  product.imageSeoNames = seoNames;
  product.image = product.images[0] || "";
  const nextIndex = Math.max(0, Math.min(index, product.images.length - 1));
  renderImageEditorGallery(product, nextIndex);
  renderAll();
  toast("Resim galeriden kaldırıldı.");
}

function openProductDetail(sku) {
  const product = findProductBySku(sku);
  if (!product) return;
  const details = getProductDefaults(product);
  const seo = getSeoScore(product);
  setValue("#editProductSku", product.sku);
  setValue("#editProductSkuVisible", product.sku);
  setValue("#editProductName", product.name);
  setValue("#editProductBarcode", details.barcode);
  setValue("#editProductBrand", details.brand);
  setValue("#editProductBrandId", product.brandId || "");
  setValue("#editProductCategory", details.category);
  setValue("#editProductTrendyolCategory", details.trendyolCategory);
  loadTrendyolCategoryAttributes(details.trendyolCategory, "editProduct", product);
  setValue("#editProductCost", product.cost);
  setValue("#editProductPrice", product.price);
  setValue("#editProductStock", product.stock);
  setValue("#editProductMinStock", product.min);
  setValue("#editProductDesi", details.desi);
  setValue("#editProductWeight", details.weight);
  setValue("#editProductVat", details.vat);
  setValue("#editProductCommission", product.manualCommission ? formatRate(product.commissionRate) : "");
  setValue("#editProductCargo", details.cargo);
  setValue("#editProductImage", details.image);
  qs("#editProductImageFile").value = "";
  setValue("#editProductKeywords", details.keywords);
  setValue("#editProductDescription", details.description);
  updateEditProductPreview(
    details.image,
    product.name,
    `${details.brand || "Marka yok"} · ${details.category || "Kategori yok"} · ${money(product.price)} · Content ID: ${product.contentId || "yok"}`
  );
  qs("#editSeoSummary").innerHTML = `
    <div>
      <span>SEO skoru</span>
      <strong class="${seoClass(seo.score)}">%${seo.score}</strong>
    </div>
    <div class="bar-track"><div class="bar-fill ${seoClass(seo.score)}" style="width:${seo.score}%"></div></div>
    <p class="muted">${seo.missing.length ? `Eksikler: ${seo.missing.join(", ")}` : "SEO içeriği güçlü görünüyor."}</p>
  `;
  qs("#productDetailDialog").showModal();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function uploadEditedProductImage(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    toast("Sadece PNG, JPG veya WEBP yükleyebilirsin.");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    toast("Görsel 5 MB altında olmalı.");
    return;
  }
  try {
    const dataUrl = await readFileAsDataUrl(file);
    const product = findProductBySku(qs("#editProductSku").value);
    const seoName = slugifySeoName(`${qs("#editProductName").value || product?.name || file.name}-ana-gorsel`);
    const response = await fetch("/api/uploads/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dataUrl, filename: file.name, seoName })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Görsel yüklenemedi.");
      return;
    }
    qs("#editProductImage").value = data.url;
    if (product) {
      const details = getProductDefaults(product);
      product.images = [data.url, ...details.images.filter((image) => image !== data.url)].slice(0, 10);
      product.imageSeoNames = [seoName, ...details.imageSeoNames].slice(0, 10);
      product.image = data.url;
    }
    updateEditProductPreview(
      data.url,
      qs("#editProductName").value,
      `${qs("#editProductBrand").value || "Marka yok"} · ${qs("#editProductCategory").value || "Kategori yok"} · ${money(Number(qs("#editProductPrice").value || 0))}`
    );
    toast("Görsel yüklendi ve önizleme güncellendi.");
  } catch {
    toast("Görsel yüklenemedi.");
  }
}

async function uploadImageEditorFile(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    toast("Sadece PNG, JPG veya WEBP yükleyebilirsin.");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    toast("Görsel 5 MB altında olmalı.");
    return;
  }
  try {
    const dataUrl = await readFileAsDataUrl(file);
    const product = findProductBySku(qs("#imageEditorSku").value);
    const selectedIndex = Number(qs("#imageEditorIndex").value || 0);
    const seoName = slugifySeoName(qs("#imageEditorSeoName").value || `${product?.name || file.name}-${selectedIndex + 1}`);
    qs("#imageEditorSeoName").value = seoName;
    const response = await fetch("/api/uploads/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dataUrl, filename: file.name, seoName })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Görsel yüklenemedi.");
      return;
    }
    qs("#imageEditorPath").value = data.url;
    qs("#imageEditorPreview").src = data.url;
    qs("#imageEditorPreview").style.display = "block";
    toast("Yeni resim yüklendi. Kaydet ile ürüne uygula.");
  } catch {
    toast("Görsel yüklenemedi.");
  }
}

function saveImageEditor() {
  const product = findProductBySku(qs("#imageEditorSku").value);
  if (!product) return;
  const selectedIndex = Number(qs("#imageEditorIndex").value || 0);
  const details = getProductDefaults(product);
  const images = details.images.slice(0, 10);
  const seoNames = details.imageSeoNames.slice(0, 10);
  const imagePath = qs("#imageEditorPath").value;
  const seoName = slugifySeoName(qs("#imageEditorSeoName").value || `${product.name}-${selectedIndex + 1}`);
  images[selectedIndex] = imagePath;
  seoNames[selectedIndex] = seoName;
  product.images = images.filter(Boolean).slice(0, 10);
  product.imageSeoNames = seoNames.slice(0, product.images.length);
  product.image = product.images[0] || "";
  qs("#imageEditorDialog").close();
  renderAll();
  switchView("products");
  toast("Ürün resmi panelde güncellendi.");
}

function addImageEditor() {
  const product = findProductBySku(qs("#imageEditorSku").value);
  if (!product) return;
  const imagePath = qs("#imageEditorPath").value;
  if (!imagePath) {
    toast("Önce yeni bir resim yükle.");
    return;
  }
  const details = getProductDefaults(product);
  const seoName = slugifySeoName(qs("#imageEditorSeoName").value || `${product.name}-${details.images.length + 1}`);
  if (details.images.length >= 10 && !details.images.includes(imagePath)) {
    toast("En fazla 10 görsel eklenebilir.");
    return;
  }
  product.images = [imagePath, ...details.images.filter((image) => image !== imagePath)].slice(0, 10);
  product.imageSeoNames = [seoName, ...details.imageSeoNames].slice(0, product.images.length);
  product.image = product.images[0] || "";
  renderImageEditorGallery(product, 0);
  renderAll();
  toast("Resim galeriye eklendi.");
}

function saveProductDetail() {
  const sku = qs("#editProductSku").value;
  const product = findProductBySku(sku);
  if (!product) return;
  const imagePath = qs("#editProductImage").value;
  const imageList = [imagePath, ...getProductDefaults(product).images.filter((image) => image && image !== imagePath)].slice(0, 10);
  const imageSeoNames = getProductDefaults(product).imageSeoNames.slice(0, imageList.length);
  const commissionRate = parseNumberInput(qs("#editProductCommission").value, 0);
  Object.assign(product, {
    name: qs("#editProductName").value,
    barcode: qs("#editProductBarcode").value,
    brand: qs("#editProductBrand").value,
    brandId: qs("#editProductBrandId").value,
    category: qs("#editProductCategory").value,
    trendyolCategory: qs("#editProductTrendyolCategory").value,
    trendyolAttributes: collectTrendyolAttributes("editProduct"),
    cost: parseNumberInput(qs("#editProductCost").value, 0),
    price: Number(qs("#editProductPrice").value || 0),
    listPrice: Number(qs("#editProductPrice").value || 0),
    stock: Number(qs("#editProductStock").value || 0),
    min: Number(qs("#editProductMinStock").value || 0),
    desi: Number(qs("#editProductDesi").value || 1),
    weight: Number(qs("#editProductWeight").value || 0),
    vat: Number(qs("#editProductVat").value || 20),
    commissionRate,
    manualCommission: commissionRate > 0,
    cargo: qs("#editProductCargo").value,
    image: imagePath,
    images: imageList,
    imageSeoNames,
    keywords: qs("#editProductKeywords").value,
    description: qs("#editProductDescription").value
  });
  saveManualCost(product);
  saveManualCommission(product);
  applyProductCommission(product);
  qs("#productDetailDialog").close();
  renderAll();
  switchView("products");
  toast(`Ürün güncellendi. KDV dahil maliyet: ${moneyExact(product.cost)}${product.manualCommission ? ` · Manuel komisyon: %${formatRate(product.commissionRate)}` : ""}`);
}

function getEditedProductPayload() {
  const sku = qs("#editProductSku").value;
  const product = findProductBySku(sku);
  const imagePath = qs("#editProductImage").value.trim();
  const imageList = product
    ? [imagePath, ...getProductDefaults(product).images.filter((image) => image && image !== imagePath)].slice(0, 10)
    : [imagePath].filter(Boolean);
  return {
    product,
    barcode: qs("#editProductBarcode").value.trim(),
    quantity: Number(qs("#editProductStock").value || 0),
    salePrice: Number(qs("#editProductPrice").value || 0),
    listPrice: Number(product?.listPrice || qs("#editProductPrice").value || 0),
    contentId: Number(product?.contentId || 0),
    title: qs("#editProductName").value.trim(),
    description: qs("#editProductDescription").value.trim(),
    image: imagePath,
    images: imageList,
    attributes: collectTrendyolAttributes("editProduct")
  };
}

async function sendTrendyolProductUpdate(type) {
  const payload = getEditedProductPayload();
  if (!payload.product) return;
  const labels = {
    stock: "stok",
    price: "fiyat",
    content: "içerik"
  };
  const confirmMessage = `Bu işlem canlı Trendyol ürününde ${labels[type]} güncellemesi yapacak. Devam edilsin mi?`;
  if (!window.confirm(confirmMessage)) return;
  if (type === "content" && payload.images.some((image) => image.startsWith("/uploads/") || image.startsWith("http://127.0.0.1") || image.startsWith("http://localhost"))) {
    toast("Yerel yüklenen görseller Trendyol'a gönderilemez. Trendyol için herkese açık CDN URL gerekir.");
    return;
  }

  try {
    const endpoint = type === "content" ? "/api/trendyol/products/content" : "/api/trendyol/products/stock-price";
    const body = type === "content"
      ? {
          contentId: payload.contentId,
          title: payload.title,
          description: payload.description,
          images: payload.images,
          attributes: payload.attributes
        }
      : {
          barcode: payload.barcode,
          quantity: payload.quantity,
          salePrice: payload.salePrice,
          listPrice: payload.listPrice || payload.salePrice
        };
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || `Trendyol ${labels[type]} güncellemesi başarısız.`);
      return;
    }
    toast(`${data.message} Batch: ${data.data?.batchRequestId || data.data?.batchId || "oluşturuldu"}`);
  } catch {
    toast(`Trendyol ${labels[type]} güncellemesi gönderilemedi.`);
  }
}

async function fetchTrendyolOrdersToPanel(options = {}) {
  try {
    const result = await fetchTrendyolOrdersByStatus(state.orderDateRange, state.trendyolStatus, 100);
    const trendyolOrders = result.orders;
    state.orders = trendyolOrders;
    state.liveMode = true;
    state.liveSource = "Trendyol";
    state.selectedStatus = state.trendyolStatus;
    renderAll();
    if (!options.stayOnDashboard) switchView("orders");
    const total = result.total || trendyolOrders.length;
    if (!options.silent) {
      toast(`Trendyol siparişleri güncellendi. Toplam ${total}, tabloya ${trendyolOrders.length} kayıt aktarıldı.`);
    }
  } catch (error) {
    if (!options.silent) toast(error.message || "Trendyol siparişleri alınamadı. Backend veya API bilgilerini kontrol et.");
  }
}

async function fetchDashboardOrders(options = {}) {
  if (state.selectedPlatform !== "Trendyol") return;
  try {
    const dashboardDays = state.orderDateRange || 1;
    const response = await fetch(`/api/trendyol/orders?${getOrderQueryString({ status: "all", days: dashboardDays, size: 200 })}`);
    const data = await response.json();
    if (!response.ok || !data.ok) return;
    const content = Array.isArray(data.data?.content) ? data.data.content : [];
    const dashboardOrders = content.map(normalizeTrendyolOrder);
    state.dashboardOrders = dashboardOrders.length ? dashboardOrders : state.orders;
    state.dashboardLiveMode = true;
    renderMetrics();
    renderChannelChart();
  } catch {
    if (!options.silent) toast("Panel cirosu için günlük sipariş toplamı alınamadı.");
  }
}

async function fetchOrderProfitRecords(options = {}) {
  if (state.orderProfitPlatform !== "Trendyol" && state.orderProfitPlatform !== "all") {
    if (!options.silent) toast(`${state.orderProfitPlatform} için detaylı kâr çekimi henüz bağlanmadı.`);
    return;
  }
  try {
    const response = await fetch(`/api/trendyol/orders?${getOrderQueryString({ status: "all", days: state.orderProfitDateRange, size: 200 })}`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      if (!options.silent) toast(data.message || "Detaylı Trendyol sipariş kayıtları çekilemedi.");
      return;
    }
    const content = Array.isArray(data.data?.content) ? data.data.content : [];
    state.dashboardOrders = content.map(normalizeTrendyolOrder).filter((order) => isOrderInDateRange(order, state.orderProfitDateRange));
    state.dashboardLiveMode = true;
    state.liveMode = true;
    state.liveSource = "Trendyol";
    renderAll();
    if (!options.silent) {
      toast(`Detaylı sipariş kârı güncellendi. ${state.dashboardOrders.length} kayıt işlendi.`);
    }
  } catch {
    if (!options.silent) toast("Detaylı sipariş kayıtları alınamadı. Backend veya API bilgilerini kontrol et.");
  }
}

function fetchOrdersFromSelectedPlatform(options = {}) {
  if (state.selectedPlatform !== "Trendyol") {
    if (!options.silent) toast(`${state.selectedPlatform} canlı sipariş çekimi henüz bağlanmadı.`);
    state.orders = [];
    state.dashboardOrders = [];
    state.liveMode = false;
    state.dashboardLiveMode = false;
    renderAll();
    return;
  }
  return fetchTrendyolOrdersToPanel(options).then(() => fetchDashboardOrders({ silent: true }));
}

async function hydrateTrendyolConfig() {
  try {
    const response = await fetch("/api/integrations/trendyol/config");
    if (!response.ok) return;
    const data = await response.json();
    qs("#trendyolSupplierId").value = data.supplierId || "";
    qs("#trendyolConfigBadge").textContent = data.configured ? "Bağlı" : "Eksik";
    qs("#trendyolConfigBadge").className = `badge ${data.configured ? "green" : "amber"}`;
    if (data.hasApiKey) qs("#trendyolApiKey").placeholder = "Kayıtlı API key var";
    if (data.hasApiSecret) qs("#trendyolApiSecret").placeholder = "Kayıtlı API secret var";
  } catch {
    qs("#trendyolConfigBadge").textContent = "Offline";
    qs("#trendyolConfigBadge").className = "badge red";
  }
}

async function saveTrendyolConfig() {
  const supplierId = qs("#trendyolSupplierId").value.trim();
  const apiKey = qs("#trendyolApiKey").value.trim();
  const apiSecret = qs("#trendyolApiSecret").value.trim();
  if (!supplierId || !apiKey || !apiSecret) {
    toast("Supplier ID, API Key ve API Secret alanlarını doldur.");
    return;
  }

  try {
    const response = await fetch("/api/integrations/trendyol/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ supplierId, apiKey, apiSecret })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Trendyol bilgileri kaydedilemedi.");
      return;
    }
    qs("#trendyolApiKey").value = "";
    qs("#trendyolApiSecret").value = "";
    await hydrateTrendyolConfig();
    await checkBackendStatus();
    toast("Trendyol API bilgileri kaydedildi.");
  } catch {
    toast("Kayıt yapılamadı. Backend çalışıyor mu?");
  }
}

function renderMetrics() {
  const discountSummary = getDashboardDiscountSummary();
  const revenueOrders = getDashboardOrders().filter(isRevenueOrder);
  const rangeLabel = getSelectedOrderRangeLabel();
  const rangeTitle = getSelectedOrderRangeTitle();
  const openOrders = state.orders.filter(isOpenOrder).length;
  const lowStock = state.products.filter((product) => product.stock - product.reserved <= product.min).length;
  const profitSummary = getOrderProfitSummary();
  const shippingExpense = revenueOrders.reduce((sum, order) => sum + calculateOrderProfit(order).shippingCost, 0);
  qs("#grossSalesMetric").textContent = money(discountSummary.gross);
  qs("#grossSalesMetric").title = `Trendyol liste/brüt satış toplamı: ${moneyExact(discountSummary.gross)}`;
  qs("#grossSalesNote").textContent = `${revenueOrders.length} sipariş`;
  qs("#discountMetric").textContent = money(discountSummary.discount);
  qs("#discountMetric").title = `Satıcı + Trendyol indirim/kupon toplamı: ${moneyExact(discountSummary.discount)}`;
  qs("#discountMetricNote").textContent = `Net satış ${money(discountSummary.net)}`;
  qs("#shippingExpenseMetric").textContent = money(shippingExpense);
  qs("#shippingExpenseMetric").title = `Kargo baremi/desi hesabına göre toplam: ${moneyExact(shippingExpense)}`;
  qs("#shippingExpenseNote").textContent = "Kâr hesabına dahil";
  qs("#netProfitMetric").textContent = money(profitSummary.profit);
  qs("#netProfitMetric").title = `Maliyet, komisyon, kargo, hizmet, stopaj ve KDV sonrası kalan: ${moneyExact(profitSummary.profit)}`;
  qs("#netProfitMetricNote").textContent = `Marj %${profitSummary.margin.toFixed(1)}`;
  qs("#netProfitMetricNote").className = profitSummary.profit >= 0 ? "positive" : "danger";
  qs("#dashboardOrderCountMetric").textContent = revenueOrders.length;
  qs("#dashboardOrderCountNote").textContent = openOrders > 0 ? `${openOrders} açık sipariş` : "Açık sipariş yok";
  qs("#dashboardOrderCountNote").className = openOrders > 0 ? "warning" : "positive";
  qs("#dashboardRangeLabel").textContent = rangeLabel === "bugün" ? "Bugünkü durum" : `${rangeTitle} Özeti`;
  qs("#channelRevenueTitle").textContent = rangeLabel === "bugün" ? "Bugünkü Kanal Cirosu" : `${rangeTitle} Kanal Cirosu`;
  qs("#workflowSubtitle").textContent = rangeLabel === "bugün" ? "Bugün takip edilecek operasyon başlıkları" : `${rangeTitle} takip edilecek operasyon başlıkları`;
  qs("#dashboardSummaryTitle").textContent = discountSummary.gross > 0
    ? `${money(discountSummary.gross)} brüt satıştan ${money(profitSummary.profit)} net kâr kaldı`
    : `${rangeLabel} için canlı ciro bekleniyor`;
  qs("#dashboardSummaryText").textContent = `Brüt satış ${moneyExact(discountSummary.gross)} - kupon/indirim ${moneyExact(discountSummary.discount)} = net satış ${moneyExact(discountSummary.net)}. Kargo gideri ${moneyExact(shippingExpense)}. Tüm giderlerden sonra kalan net kâr ${moneyExact(profitSummary.profit)}. ${lowStock > 0 ? `${lowStock} üründe stok uyarısı var.` : "Stok tarafı stabil görünüyor."}`;
  qs("#dataModeStatus").textContent = state.liveMode
    ? `Veri modu: Canlı ${state.liveSource} · ${rangeLabel} ${getDashboardOrders().filter(isRevenueOrder).length} sipariş`
    : "Veri modu: Demo veriler";
  qs("#dataModeStatus").classList.toggle("online", state.liveMode);
  qs("#dataModeStatus").classList.toggle("offline", !state.liveMode);
  qs("#productDataStatus").textContent = state.liveProducts
    ? `Ürün modu: Canlı Trendyol · ${state.products.length} ürün`
    : "Ürün modu: Canlı veri bekleniyor";
  qs("#productDataStatus").classList.toggle("online", state.liveProducts);
  qs("#productDataStatus").classList.toggle("offline", !state.liveProducts);
}

function renderChannelChart() {
  const channelRows = state.channels.map((channel) => ({
    ...channel,
    revenue: getChannelRevenue(channel.name)
  }));
  const max = Math.max(...channelRows.map((channel) => channel.revenue), 1);
  qs("#channelChart").innerHTML = channelRows.map((channel) => `
    <div class="bar-row">
      <span>${channel.name}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round((channel.revenue / max) * 100)}%"></div></div>
      <strong>${money(channel.revenue)}</strong>
    </div>
  `).join("");
}

function renderWorkflow() {
  const shippingCount = state.liveMode ? state.orders.filter(isOpenOrder).length : state.shipping.reduce((sum, shipper) => sum + shipper.waiting, 0);
  const lowStock = state.products.filter((product) => product.stock - product.reserved <= product.min).length;
  const steps = [
    ["Hazırlanacak sipariş", state.orders.filter(isOpenOrder).length, "orders"],
    ["Kargo bekleyen", shippingCount, "shipping"],
    ["Stok alarmı", lowStock, "inventory"],
    ["İade kontrol", state.orders.filter((order) => order.status === "İade").length, "orders"]
  ];
  qs("#workflowList").innerHTML = steps.map(([label, count, view]) => `
    <button class="workflow-item" data-view-link="${view}" type="button">
      <span>${label}</span>
      <strong class="${count > 0 ? "warning" : "positive"}">${count}</strong>
    </button>
  `).join("");
}

function renderOrders() {
  qs("#platformFilter").value = state.selectedPlatform;
  qs("#orderDateRange").value = state.orderDateRange;
  qs("#trendyolStatusFilter").value = state.trendyolStatus;
  const visibleOrders = state.orders
    .filter((order) => state.selectedPlatform === "all" || order.channel === state.selectedPlatform)
    .filter((order) => matchesOrderStatus(order, state.selectedStatus))
    .filter((order) => matchesSearch(order, ["id", "channel", "cargo", "customer", "product", "barcode", "sku", "status"]));
  const rows = visibleOrders
    .map((order) => {
      const profit = calculateOrderProfit(order);
      const profitLabel = profit.costEstimated ? "Tahmini" : "Gerçek";
      const profitTitle = profit.costEstimated
        ? `${profit.costSource}. Ürün kartına KDV dahil maliyet girilmeden gerçek kâr hesaplanamaz.`
        : profit.costSource;
      return `
      <tr>
        <td><input type="checkbox" data-order="${order.id}" /></td>
        <td><strong>${order.id}</strong></td>
        <td>${order.channel}</td>
        <td>${order.cargo}</td>
        <td>${order.customer}</td>
        <td>${order.product}</td>
        <td>${money(order.total)}</td>
        <td title="${profit.shippingSource}">${money(profit.shippingCost)}</td>
        <td title="${profit.commissionSource}">%${formatRate(profit.commissionRate)}</td>
        <td title="${profitTitle}">
          <span class="${profit.profit >= 0 ? "positive" : "danger"}">${money(profit.profit)}</span>
          <small class="${profit.costEstimated ? "warning" : "positive"}">${profitLabel}</small>
        </td>
        <td><span class="badge ${badgeClass(order.status)}">${order.status}</span></td>
        <td><button class="ghost-button order-action" data-id="${order.id}">İşle</button></td>
      </tr>
    `;
    }).join("");
  qs("#ordersTable").innerHTML = rows || `
    <tr>
      <td colspan="12" class="empty-row">Bu filtrede sipariş yok. Platform, tarih veya durum filtresini değiştir.</td>
    </tr>
  `;
  qs("#recentOrders").innerHTML = visibleOrders.slice(0, 5).map((order) => {
    const profit = calculateOrderProfit(order);
    const profitLabel = profit.costEstimated ? "Tahmini" : "Gerçek";
    return `
      <tr>
        <td><strong>${order.id}</strong></td>
        <td>${order.channel}</td>
        <td>${order.customer}</td>
        <td>${money(order.total)}</td>
        <td title="${profit.shippingSource}">${money(profit.shippingCost)}</td>
        <td><span class="${profit.profit >= 0 ? "positive" : "danger"}">${money(profit.profit)}</span><small class="${profit.costEstimated ? "warning" : "positive"}">${profitLabel}</small></td>
        <td><span class="badge ${badgeClass(order.status)}">${order.status}</span></td>
      </tr>
    `;
  }).join("") || `
    <tr>
      <td colspan="7" class="empty-row">Canlı sipariş bekleniyor.</td>
    </tr>
  `;
}

function getOrderProfitRecords() {
  const byId = new Map();
  [...state.dashboardOrders, ...state.orders].forEach((order) => {
    if (order?.id) byId.set(order.id, order);
  });
  return [...byId.values()]
    .filter((order) => state.orderProfitPlatform === "all" || order.channel === state.orderProfitPlatform)
    .filter((order) => isOrderInDateRange(order, state.orderProfitDateRange))
    .filter((order) => {
      if (state.orderProfitStatus === "revenue") return isRevenueOrder(order);
      if (state.orderProfitStatus === "all") return true;
      return order.status === state.orderProfitStatus;
    })
    .filter((order) => matchesSearch(order, ["id", "channel", "cargo", "customer", "product", "barcode", "sku", "status"]));
}

function getOrderProductSummary(order) {
  if (Array.isArray(order.items) && order.items.length) {
    const first = order.items[0];
    const extra = order.items.length > 1 ? ` +${order.items.length - 1} satır` : "";
    const barcode = first.barcode ? `<small>${first.barcode}</small>` : "";
    return `<strong>${first.productName}${extra}</strong>${barcode}`;
  }
  return `<strong>${order.product}</strong>${order.barcode ? `<small>${order.barcode}</small>` : ""}`;
}

function renderOrderProfitModule() {
  qs("#profitOrderPlatform").value = state.orderProfitPlatform;
  qs("#profitOrderDateRange").value = state.orderProfitDateRange;
  qs("#profitOrderStatus").value = state.orderProfitStatus;

  const records = getOrderProfitRecords();
  const totals = records.reduce((sum, order) => {
    const profit = calculateOrderProfit(order);
    sum.gross += Number(order.grossTotal || order.total || 0);
    sum.discount += Number(order.discountTotal || 0);
    sum.revenue += Number(order.total || 0);
    sum.productCost += profit.purchaseVatIncluded;
    sum.commission += profit.commissionCost;
    sum.shipping += profit.shippingCost;
    sum.service += profit.serviceFee + profit.paymentFee + profit.transactionFee;
    sum.withholding += profit.withholdingCost;
    sum.vat += profit.payableVat;
    sum.expense += profit.totalCost;
    sum.profit += profit.profit;
    if (profit.costEstimated) sum.estimatedCostCount += 1;
    return sum;
  }, {
    gross: 0,
    discount: 0,
    revenue: 0,
    productCost: 0,
    commission: 0,
    shipping: 0,
    service: 0,
    withholding: 0,
    vat: 0,
    expense: 0,
    profit: 0,
    estimatedCostCount: 0
  });
  const margin = totals.revenue > 0 ? (totals.profit / totals.revenue) * 100 : 0;
  const hasEstimatedCosts = totals.estimatedCostCount > 0;
  const costWarning = hasEstimatedCosts
    ? `${totals.estimatedCostCount} siparişte KDV dahil alış maliyeti ürün kartında yok. Bu satırlarda maliyet satışın %${Math.round(state.profitRules.defaultCostRate * 100)}'i olarak tahmin edildi.`
    : "Tüm siparişlerde ürün kartındaki gerçek KDV dahil alış maliyeti kullanılıyor.";

  qs("#orderProfitSummary").innerHTML = [
    ["Sipariş", records.length, hasEstimatedCosts ? `${totals.estimatedCostCount} kayıt tahmini maliyet` : "Ciroya dahil kayıt"],
    ["Net ciro", moneyExact(totals.revenue), `Brüt ${moneyExact(totals.gross)}`],
    ["İndirim", moneyExact(totals.discount), "Kupon/indirim sonrası netlenir"],
    [hasEstimatedCosts ? "Tahmini gider" : "Toplam gider", moneyExact(totals.expense), `Kargo ${moneyExact(totals.shipping)}`],
    [hasEstimatedCosts ? "Tahmini kalan" : "Kalan kâr", moneyExact(totals.profit), `Marj %${margin.toFixed(1)}`]
  ].map(([label, value, note]) => `
    <article class="metric">
      <small>${label}</small>
      <strong>${value}</strong>
      <span class="${(label === "Kalan kâr" || label === "Tahmini kalan") && totals.profit < 0 ? "danger" : hasEstimatedCosts && (label === "Sipariş" || label === "Tahmini gider" || label === "Tahmini kalan") ? "warning" : "positive"}">${note}</span>
    </article>
  `).join("");

  qs("#orderProfitHint").innerHTML = `
    <strong>${hasEstimatedCosts ? "Kâr tahmini gösteriliyor" : "Gerçek maliyetle hesaplanıyor"}</strong>
    <span>Net satış ${moneyExact(totals.revenue)} - gider ${moneyExact(totals.expense)} = kalan ${moneyExact(totals.profit)}. ${costWarning}</span>
  `;

  qs("#orderProfitTable").innerHTML = records.map((order) => {
    const profit = calculateOrderProfit(order);
    const feeTotal = profit.serviceFee + profit.paymentFee + profit.transactionFee;
    return `
      <tr>
        <td><strong>${order.id}</strong><small>${formatOrderDate(order.orderDate)} · ${order.cargo}</small></td>
        <td class="order-product-cell">${getOrderProductSummary(order)}</td>
        <td><span class="badge ${badgeClass(order.status)}">${order.status}</span></td>
        <td><strong>${moneyExact(order.total)}</strong></td>
        <td>${moneyExact(profit.totalCost)}</td>
        <td><span class="${profit.profit >= 0 ? "positive" : "danger"}">${moneyExact(profit.profit)}</span></td>
        <td title="${profit.costSource}">
          <span class="${profit.costEstimated ? "warning" : "positive"}">${profit.costEstimated ? "Tahmini" : "Gerçek"}</span>
        </td>
        <td>
          <details class="order-profit-detail">
            <summary>Giderleri aç</summary>
            <div>
              <span>Brüt satış</span><strong>${moneyExact(order.grossTotal || order.total)}</strong>
              <span>İndirim</span><strong>${moneyExact(order.discountTotal || 0)}</strong>
              <span>KDV dahil maliyet</span><strong>${moneyExact(profit.purchaseVatIncluded)}</strong>
              <span>Komisyon</span><strong>%${formatRate(profit.commissionRate)} · ${moneyExact(profit.commissionCost)}</strong>
              <span>Kargo</span><strong>${moneyExact(profit.shippingCost)}</strong>
              <span>Hizmet/ödeme/işlem</span><strong>${moneyExact(feeTotal)}</strong>
              <span>Stopaj</span><strong>${moneyExact(profit.withholdingCost)}</strong>
              <span>Ödenecek KDV</span><strong>${moneyExact(profit.payableVat)}</strong>
            </div>
          </details>
        </td>
      </tr>
    `;
  }).join("") || `
    <tr>
      <td colspan="8" class="empty-row">Bu filtrede sipariş kaydı yok. Detaylı çek butonu ile Trendyol’dan güncel kayıtları alabilirsin.</td>
    </tr>
  `;
}

function renderProducts() {
  const visibleProducts = state.products.filter((product) => matchesSearch(product, ["sku", "barcode", "name", "brand", "category", "trendyolCategory", "keywords"]));
  qs("#productGrid").innerHTML = visibleProducts.map((product) => {
    const sellable = product.stock - product.reserved;
    const details = getProductDefaults(product);
    const seo = getSeoScore(product);
    const commission = getCategoryCommission(product, "Trendyol");
    return `
      <article class="product-card">
        <button class="product-image-button" data-sku="${product.sku}" title="Resmi aç">
          ${details.image ? `<img src="${details.image}" alt="${product.name}" />` : `<span>Resim yok</span>`}
        </button>
        <div class="product-mini-gallery">
          ${details.images.slice(0, 10).map((image, index) => `
            <button class="product-mini-thumb" data-sku="${product.sku}" data-index="${index}" title="Resim ${index + 1}">
              <img src="${image}" alt="Resim ${index + 1}" />
            </button>
          `).join("")}
        </div>
        <header>
          <div>
            <strong>${product.name}</strong>
            <p class="muted">${product.sku} · ${details.brand} · ${details.category}</p>
          </div>
          <span class="badge ${sellable <= product.min ? "red" : "green"}">${sellable} adet</span>
        </header>
        <div>
          <small class="muted">Satış fiyatı</small>
          <h2>${money(product.price)}</h2>
          <p class="muted">KDV dahil maliyet: ${money(product.cost)}</p>
        </div>
        <div class="product-meta">
          <span>Barkod: ${details.barcode || "Eksik"}</span>
          <span>Desi: ${details.desi}</span>
          <span>KDV: %${details.vat}</span>
          <span title="${commission.source}">Komisyon: %${formatRate(commission.rate)} KDV dahil</span>
          <span>Kargo: ${details.cargo}</span>
        </div>
        <div class="seo-score">
          <div>
            <span>SEO skoru</span>
            <strong class="${seoClass(seo.score)}">%${seo.score}</strong>
          </div>
          <div class="bar-track"><div class="bar-fill ${seoClass(seo.score)}" style="width:${seo.score}%"></div></div>
          <p class="muted">${seo.missing.length ? `Eksik: ${seo.missing.slice(0, 2).join(", ")}` : "Platform yayınları için güçlü görünüyor."}</p>
        </div>
        <div class="channel-pills">${product.channels.map((name) => `<span>${name}</span>`).join("")}</div>
        <button class="primary-button view-product" data-sku="${product.sku}">İçeriği Aç / Düzenle</button>
        <button class="ghost-button publish-product" data-sku="${product.sku}">Kanalları Güncelle</button>
      </article>
    `;
  }).join("") || `<div class="empty-row">Bu aramada ürün bulunamadı.</div>`;
}

function renderInventory() {
  qs("#inventoryTable").innerHTML = state.products.map((product) => {
    const sellable = product.stock - product.reserved;
    const critical = sellable <= product.min;
    return `
      <tr>
        <td><strong>${product.sku}</strong></td>
        <td>${product.name}</td>
        <td>${product.stock}</td>
        <td>${product.reserved}</td>
        <td>${sellable}</td>
        <td>${product.min}</td>
        <td><span class="badge ${critical ? "red" : "green"}">${critical ? "Kritik" : "Stabil"}</span></td>
      </tr>
    `;
  }).join("");
}

function renderAlerts() {
  const alerts = [
    ...state.products
      .filter((product) => product.stock - product.reserved <= product.min)
      .map((product) => `${product.name} satılabilir stok minimumun altında.`),
    ...state.channels
      .filter((channel) => channel.status !== "connected")
      .map((channel) => `${channel.name} bağlantısı kontrol edilmeli.`)
  ];
  qs("#alertsList").innerHTML = alerts.map((alert) => `<div class="alert">${alert}</div>`).join("");
}

function renderIntegrations() {
  qs("#integrationGrid").innerHTML = state.channels.map((channel) => {
    if (channel.name === "Trendyol") {
      return `
        <article class="integration-card">
          <header>
            <strong>Trendyol</strong>
            <span class="badge amber" id="trendyolConfigBadge">Kontrol</span>
          </header>
          <label class="field">Supplier ID
            <input id="trendyolSupplierId" placeholder="Trendyol supplier id" autocomplete="off" />
          </label>
          <label class="field">API Key
            <input id="trendyolApiKey" type="password" placeholder="Trendyol API key" autocomplete="off" />
          </label>
          <label class="field">API Secret
            <input id="trendyolApiSecret" type="password" placeholder="Trendyol API secret" autocomplete="off" />
          </label>
          <div class="channel-pills">
            <span>Ürün</span><span>Stok</span><span>Sipariş</span><span>Fiyat</span>
          </div>
          <button class="ghost-button save-channel" data-channel="Trendyol">Bilgileri Kaydet</button>
          <button class="ghost-button connect-channel" data-channel="Trendyol">Bağlantıyı Test Et</button>
          <p class="muted integration-note">Bilgiler sadece bu bilgisayardaki .env dosyasına yazılır.</p>
        </article>
      `;
    }

    return `
      <article class="integration-card">
      <header>
        <strong>${channel.name}</strong>
        <span class="badge ${badgeClass(channel.status)}">${channel.status === "connected" ? "Bağlı" : channel.status === "warning" ? "Uyarı" : "Kurulum"}</span>
      </header>
      <label class="field">API anahtarı
        <input type="password" placeholder="${channel.name} API key" data-config="${channel.name}-key" />
      </label>
      <label class="field">Mağaza ID
        <input placeholder="${channel.name} store id" data-config="${channel.name}-store" />
      </label>
      <div class="channel-pills">
        <span>Ürün</span><span>Stok</span><span>Sipariş</span><span>Fiyat</span>
      </div>
      <button class="ghost-button connect-channel" data-channel="${channel.name}">Bağlantıyı Test Et</button>
    </article>
    `;
  }).join("");
  hydrateTrendyolConfig();
}

function renderPricing() {
  const channelName = qs("#pricingChannel")?.value || "Trendyol";
  const defaultMargin = Number(qs("#pricingDefaultMargin")?.value || 28);
  const packingCost = Number(qs("#pricingPackingCost")?.value || state.profitRules.packingCost);
  const otherCost = Number(qs("#pricingOtherCost")?.value || 0);
  const visibleProducts = state.products.filter((product) => matchesSearch(product, ["sku", "barcode", "name", "brand", "category", "trendyolCategory", "keywords"]));
  const rows = visibleProducts.map((product) => {
    const details = getProductDefaults(product);
    const commission = getCategoryCommission(product, channelName);
    const cost = parseNumberInput(product.cost, 0);
    const targetMargin = Number(product.targetMargin ?? defaultMargin);
    const shippingCost = getProductPricingShipping(product, channelName);
    const suggested = calculateSuggestedPrice({
      cost,
      shippingCost,
      packingCost,
      otherCost,
      targetMargin,
      commissionRate: commission.rate
    });
    const diff = suggested - Number(product.price || 0);
    const margin = calculateExpectedMargin({
      price: suggested,
      cost,
      shippingCost,
      packingCost,
      otherCost,
      commissionRate: commission.rate
    });
    return `
      <tr>
        <td>
          <strong>${product.name}</strong>
          <p class="muted">${product.sku} · Barkod: ${details.barcode || "Eksik"}</p>
        </td>
        <td>${channelName}</td>
        <td><input class="pricing-cost" data-sku="${product.sku}" inputmode="decimal" value="${cost}" /></td>
        <td>${money(product.price || 0)}</td>
        <td title="${channelName === "Trendyol" ? "Trendyol baremi veya varsayılan" : "Varsayılan"}">${money(shippingCost)}</td>
        <td title="${commission.source}">%${formatRate(commission.rate)}<p class="muted">KDV dahil</p></td>
        <td><input class="pricing-target" data-sku="${product.sku}" type="number" value="${targetMargin}" min="0" /></td>
        <td><strong>${money(suggested)}</strong><p class="${diff >= 0 ? "positive" : "danger"}">${diff >= 0 ? "+" : ""}${money(diff)}</p></td>
        <td><span class="${margin >= targetMargin ? "positive" : "warning"}">%${margin.toFixed(1)}</span></td>
        <td><button class="primary-button update-trendyol-price" data-sku="${product.sku}" ${details.barcode ? "" : "disabled"}>Trendyol’da Güncelle</button></td>
      </tr>
    `;
  }).join("");
  qs("#pricingRules").innerHTML = `
    <div class="pricing-summary">
      <span>Platform: <strong>${channelName}</strong></span>
      <span>Komisyon: <strong>Kategori bazlı</strong></span>
      <span>Ürün: <strong>${visibleProducts.length}/${state.products.length}</strong></span>
    </div>
    <div class="table-wrap">
      <table class="pricing-table">
        <thead>
          <tr>
            <th>Ürün</th>
            <th>Platform</th>
            <th>KDV dahil maliyet</th>
            <th>Mevcut Fiyat</th>
            <th>Kargo</th>
            <th>Komisyon</th>
            <th>Hedef Marj</th>
            <th>Öneri</th>
            <th>Beklenen Marj</th>
            <th>Aksiyon</th>
          </tr>
        </thead>
        <tbody>${rows || `<tr><td colspan="10" class="empty-row">Ürün yok. Trendyol ürünlerini çek.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  calculatePrice();
}

function getTariffProductMatchCount(rule) {
  const needle = normalizeTariffText(rule.match);
  if (!needle) return 0;
  return state.products.filter((product) => {
    const details = getProductDefaults(product);
    return normalizeTariffText([product.name, product.category, product.trendyolCategory, details.category, details.keywords].join(" ")).includes(needle);
  }).length;
}

function getCommissionPeriods() {
  const now = new Date();
  const start = new Date(now);
  start.setHours(8, 0, 0, 0);
  const dayOffset = (start.getDay() + 5) % 7;
  start.setDate(start.getDate() - dayOffset);
  return [0, 1].map((week) => {
    const periodStart = new Date(start);
    periodStart.setDate(start.getDate() + (week * 7));
    const periodEnd = new Date(periodStart);
    periodEnd.setDate(periodStart.getDate() + 7);
    periodEnd.setMinutes(periodEnd.getMinutes() - 1);
    return {
      label: `${periodStart.toLocaleDateString("tr-TR", { day: "2-digit", month: "long" })} 08:00 - ${periodEnd.toLocaleDateString("tr-TR", { day: "2-digit", month: "long" })} 07:59`,
      count: Math.max(0, state.commissionProducts.length - week)
    };
  });
}

function renderCommissionPeriodTabs() {
  qs("#commissionPeriodTabs").innerHTML = getCommissionPeriods().map((period, index) => `
    <button class="${state.commissionPeriodIndex === index ? "active" : ""}" data-period-index="${index}">
      <strong>${period.label}</strong>
      <span>${period.count} ürün</span>
    </button>
  `).join("");
}

function hydrateCommissionFilterOptions() {
  const sourceProducts = state.commissionProducts;
  const categoryOptions = ["all", ...new Set(sourceProducts.map((product) => getProductDefaults(product).category || product.category || "Genel").filter(Boolean))];
  const brandOptions = ["all", ...new Set(sourceProducts.map((product) => getProductDefaults(product).brand || product.brand || "Markasız").filter(Boolean))];
  qs("#commissionCategoryFilter").innerHTML = categoryOptions.map((item) => `<option value="${item}">${item === "all" ? "Kategori" : item}</option>`).join("");
  qs("#commissionBrandFilter").innerHTML = brandOptions.map((item) => `<option value="${item}">${item === "all" ? "Marka" : item}</option>`).join("");
  qs("#commissionSearchInput").value = state.commissionFilters.search;
  qs("#commissionCategoryFilter").value = state.commissionFilters.category;
  qs("#commissionBrandFilter").value = state.commissionFilters.brand;
  qs("#commissionStockFilter").value = state.commissionFilters.stock;
  qs("#commissionSortFilter").value = state.commissionFilters.sort;
  qs("#commissionDiscountRate").value = formatRate(state.commissionDiscountRate || 0);
}

function getCommissionFilteredProducts() {
  const filters = state.commissionFilters;
  const search = normalizeTariffText(filters.search);
  const rows = state.commissionProducts.filter((product) => {
    const details = getProductDefaults(product);
    const haystack = normalizeTariffText([product.name, product.sku, details.barcode, details.brand, details.category, product.color].join(" "));
    if (search && !haystack.includes(search)) return false;
    if (filters.category !== "all" && (details.category || product.category || "Genel") !== filters.category) return false;
    if (filters.brand !== "all" && (details.brand || product.brand || "Markasız") !== filters.brand) return false;
    if (filters.stock === "in-stock" && Number(product.stock || 0) <= 0) return false;
    if (filters.stock === "low-stock" && Number(product.stock || 0) > Number(product.min || 0)) return false;
    return true;
  });
  if (filters.sort === "commission-asc") {
    rows.sort((a, b) => getCategoryCommission(a, "Trendyol").rate - getCategoryCommission(b, "Trendyol").rate);
  }
  if (filters.sort === "price-desc") {
    rows.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  }
  return rows;
}

function getCommissionRanges(product) {
  if (Array.isArray(product.commissionRanges) && product.commissionRanges.length) {
    return product.commissionRanges;
  }
  const commission = getCategoryCommission(product, "Trendyol");
  const price = Number(product.price || 0);
  const customerPrice = price * 0.93;
  const base = customerPrice || price;
  const currentRate = Number(commission.rate || 0);
  return [
    { threshold: base * 0.887, rate: currentRate, valid: true },
    { threshold: base * 0.887 - 0.01, rate: Math.max(currentRate - 1.3, 5.5), valid: false },
    { threshold: base * 0.815, rate: Math.max(currentRate - 3.1, 5.5), valid: false },
    { threshold: base * 0.775, rate: Math.max(currentRate - 5.5, 5.5), valid: false }
  ];
}

function getCommissionRangeLabel(range, index) {
  if (range.label) return range.label;
  const suffix = index === 0 ? "ve üstü" : "ve altı";
  return `${moneyExact(range.threshold).replace("₺", "").trim()}₺ ${suffix}`;
}

function getProductPricingShippingForPrice(product, salePrice) {
  const orderLike = {
    channel: "Trendyol",
    total: Number(salePrice || 0),
    cargo: product.cargo || "TEX"
  };
  return calculateShippingCost(orderLike, product).cost;
}

function calculateCommissionRangeProfit(product, range) {
  const listSalePrice = Number(range.threshold || 0);
  const discountRate = Math.min(Math.max(Number(state.commissionDiscountRate || 0), 0), 100);
  const discountAmount = listSalePrice * (discountRate / 100);
  const salePrice = Math.max(listSalePrice - discountAmount, 0);
  const cost = getCommissionProductCost(product);
  const vatRate = Number(product?.vat ?? state.profitRules.vatRate);
  const vatDivider = 1 + (vatRate / 100);
  const shippingCost = parseNumberInput(product.shippingCost, 0) || getProductPricingShippingForPrice(product, salePrice);
  const packingCost = state.profitRules.packingCost;
  const serviceFee = state.profitRules.serviceFee;
  const paymentFee = state.profitRules.paymentFee;
  const transactionFee = state.profitRules.transactionFee;
  const otherCost = state.profitRules.otherCost;
  const commissionCost = salePrice * (Number(range.rate || 0) / 100);
  const purchaseNet = vatDivider > 0 ? cost / vatDivider : cost;
  const purchaseVat = Math.max(cost - purchaseNet, 0);
  const salesVat = vatPortion(salePrice, vatRate);
  const shippingVat = vatPortion(shippingCost, vatRate);
  const commissionVat = vatPortion(commissionCost, vatRate);
  const feeVat = vatPortion(serviceFee + paymentFee + transactionFee, vatRate);
  const payableVat = Math.max(salesVat - purchaseVat - shippingVat - commissionVat - feeVat, 0);
  const withholdingBase = vatDivider > 0 ? salePrice / vatDivider : salePrice;
  const withholdingCost = withholdingBase * (state.profitRules.withholdingRate / 100);
  const totalCost = cost + shippingCost + packingCost + serviceFee + paymentFee + transactionFee + commissionCost + payableVat + withholdingCost + otherCost;
  const profit = salePrice - totalCost;
  return {
    cost,
    listSalePrice,
    salePrice,
    discountRate,
    discountAmount,
    shippingCost,
    commissionCost,
    payableVat,
    withholdingCost,
    totalCost,
    profit,
    margin: salePrice > 0 ? (profit / salePrice) * 100 : 0,
    costMissing: cost <= 0
  };
}

function getCommissionProductKeys(product) {
  return [product?.barcode, product?.sku, product?.contentId, product?.name]
    .map((value) => String(value || "").trim())
    .filter(Boolean);
}

function getCommissionProductCost(product) {
  const key = getCommissionProductKeys(product).find((candidate) => state.commissionCosts[candidate] !== undefined);
  return parseNumberInput(key ? state.commissionCosts[key] : product?.cost, 0);
}

function setCommissionProductCost(product, value) {
  const cost = parseNumberInput(value, 0);
  product.cost = cost;
  getCommissionProductKeys(product).forEach((key) => {
    state.commissionCosts[key] = cost;
  });
}

function renderCommissionRangeRow(product) {
  const details = getProductDefaults(product);
  const commission = getCategoryCommission(product, "Trendyol");
  const ranges = getCommissionRanges(product);
  const selectedIndex = state.commissionRangeSelections[product.sku];
  const selectedRange = Number.isInteger(selectedIndex) ? ranges[selectedIndex] : ranges.find((range) => range.valid);
  const updatePrice = selectedRange?.threshold || Number(product.price || 0);
  const image = details.image || details.images?.[0] || "";
  return `
    <tr>
      <td>
        <div class="commission-product-cell">
          <div class="commission-thumb">${image ? `<img src="${image}" alt="${product.name}" />` : ""}</div>
          <div>
            <strong>${product.name}</strong>
            <span>Model Kodu: ${product.sku}</span>
            <span>Barkod: ${details.barcode || "-"}</span>
            <span>Stok: ${product.stock || 0}</span>
            <label class="commission-cost-field">Maliyet
              <input class="commission-cost-input" data-sku="${product.sku}" value="${getCommissionProductCost(product) || ""}" placeholder="KDV dahil" />
            </label>
          </div>
        </div>
      </td>
      <td class="commission-current-cell">
        <span>Trendyol Satış Fiyatı</span><strong>${moneyExact(product.price || 0).replace("₺", "").trim()}₺</strong>
        <span>Müşterinin Gördüğü Fiyat</span><strong>${moneyExact((product.price || 0) * 0.93).replace("₺", "").trim()}₺</strong>
        <span>Komisyonun Hesaplandığı Fiyat</span><strong>${moneyExact((product.price || 0) * 0.93).replace("₺", "").trim()}₺</strong>
        <span>Güncel Komisyon</span><strong>%${formatRate(commission.rate)}</strong>
      </td>
      ${ranges.map((range, index) => `
        <td>
          ${(() => {
            const result = calculateCommissionRangeProfit(product, range);
            return `
          <div class="commission-range-option ${range.valid ? "valid" : ""} ${selectedIndex === index ? "selected" : ""}">
            <strong>${getCommissionRangeLabel(range, index)}</strong>
            <span>Komisyon</span>
            <b class="${range.valid ? "positive" : "warning"}">%${formatRate(range.rate)}</b>
            <div class="commission-profit-box ${result.costMissing ? "missing" : result.profit >= 0 ? "good" : "bad"}">
              <span>${result.costMissing ? "Maliyet gir" : "Net kâr"}</span>
              <strong>${result.costMissing ? "-" : moneyExact(result.profit)}</strong>
              <em>${result.costMissing ? "Kâr/zarar için gerekli" : `Net satış ${moneyExact(result.salePrice)} · Marj %${result.margin.toFixed(1)}`}</em>
            </div>
            <label>
              <input type="radio" name="commission-range-${product.sku}" class="commission-range-select" data-sku="${product.sku}" data-index="${index}" ${range.valid && selectedIndex === undefined ? "checked" : selectedIndex === index ? "checked" : ""} />
              ${range.valid && selectedIndex === undefined ? "Geçerli aralık" : "Seç"}
            </label>
          </div>
          `;
          })()}
        </td>
      `).join("")}
      <td>
        <div class="commission-update-cell">
          <input class="commission-price-input" data-sku="${product.sku}" value="${moneyExact(updatePrice).replace("₺", "").trim()} ₺" />
          <button class="primary-button commission-update-price" data-sku="${product.sku}">Panelde Kaydet</button>
        </div>
      </td>
    </tr>
  `;
}

function splitCommissionCsvLine(line) {
  const cells = [];
  let current = "";
  let quoted = false;
  for (const char of line) {
    if (char === '"') {
      quoted = !quoted;
    } else if ((char === "," || char === ";") && !quoted) {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells.map((cell) => cell.replace(/^"|"$/g, ""));
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function mapCommissionImportRow(row) {
  const normalized = Object.fromEntries(Object.entries(row).map(([key, value]) => [normalizeImportKey(key), value]));
  const name = normalized["urun ismi"] || normalized["urun adi"] || normalized["urun"] || normalized["title"] || normalized["name"] || "";
  const barcode = normalized.barkod || normalized.barcode || "";
  const sku = normalized["satici stok kodu"] || normalized["model kodu"] || normalized["model"] || normalized.sku || normalized.stockcode || barcode || name;
  const price = parseNumberInput(normalized["guncel tsf"] || normalized["trendyol satis fiyati"] || normalized["satis fiyati"] || normalized.price || normalized.fiyat || normalized["komisyona esas fiyat"], 0);
  const customerPrice = parseNumberInput(normalized["musterinin gordugu fiyat"] || normalized["musteri fiyati"] || normalized["komisyona esas fiyat"], price);
  const commission = parseNumberInput(normalized["guncel komisyon"] || normalized["komisyon"] || normalized.commission, 0);
  const stock = parseNumberInput(normalized.stok || normalized.stock, 0);
  const cost = parseNumberInput(normalized.maliyet || normalized["alis fiyati"] || normalized["alis"] || normalized.cost, 0);
  const shippingCost = parseNumberInput(normalized.kargo || normalized["kargo maliyeti"] || normalized.shipping, 0);
  const range1Low = parseNumberInput(normalized["1.fiyat alt limit"], 0);
  const range2High = parseNumberInput(normalized["2.fiyat ust limiti"], 0);
  const range2Low = parseNumberInput(normalized["2.fiyat alt limit"], 0);
  const range3High = parseNumberInput(normalized["3.fiyat ust limiti"], 0);
  const range3Low = parseNumberInput(normalized["3.fiyat alt limit"], 0);
  const range4High = parseNumberInput(normalized["4.fiyat ust limiti"], 0);
  const ranges = [
    {
      threshold: range1Low,
      rate: parseNumberInput(normalized["1.komisyon"], commission),
      label: range1Low ? `${moneyExact(range1Low).replace("₺", "").trim()}₺ ve üstü` : "",
      valid: commission === parseNumberInput(normalized["1.komisyon"], commission)
    },
    {
      threshold: range2High || range2Low,
      rate: parseNumberInput(normalized["2.komisyon"], commission),
      label: range2High ? `${moneyExact(range2High).replace("₺", "").trim()}₺ ve altı` : "",
      valid: commission === parseNumberInput(normalized["2.komisyon"], -1)
    },
    {
      threshold: range3High || range3Low,
      rate: parseNumberInput(normalized["3.komisyon"], commission),
      label: range3High ? `${moneyExact(range3High).replace("₺", "").trim()}₺ ve altı` : "",
      valid: commission === parseNumberInput(normalized["3.komisyon"], -1)
    },
    {
      threshold: range4High,
      rate: parseNumberInput(normalized["4.komisyon"], commission),
      label: range4High ? `${moneyExact(range4High).replace("₺", "").trim()}₺ ve altı` : "",
      valid: commission === parseNumberInput(normalized["4.komisyon"], -1)
    }
  ].filter((range) => range.threshold > 0 && range.rate > 0);
  return applyProductCommission({
    sku,
    name: name || "Trendyol Tarife Ürünü",
    barcode,
    brand: normalized.marka || normalized.brand || "",
    category: normalized.kategori || normalized.category || "",
    stock,
    reserved: 0,
    min: 0,
    cost,
    shippingCost,
    price: price || customerPrice,
    listPrice: price || customerPrice,
    vat: 20,
    image: normalized.gorsel || normalized.image || "",
    images: [normalized.gorsel || normalized.image].filter(Boolean),
    keywords: "",
    description: "",
    active: true,
    channels: ["Trendyol"],
    manualCommission: commission > 0,
    commissionRate: commission,
    commissionSource: "Haftalık komisyon tarifesi",
    commissionRanges: ranges,
    live: true
  });
}

function parseCommissionImport(content, filename = "") {
  if (filename.endsWith(".json") || content.trim().startsWith("[") || content.trim().startsWith("{")) {
    const payload = JSON.parse(content);
    const rows = Array.isArray(payload) ? payload : Array.isArray(payload.products) ? payload.products : [];
    return rows.map(mapCommissionImportRow).filter((product) => product.name || product.barcode);
  }
  const lines = content.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = splitCommissionCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = splitCommissionCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, cells[index] || ""]));
  }).map(mapCommissionImportRow).filter((product) => product.name || product.barcode);
}

async function importCommissionProductsFromFile(file) {
  if (!file) return;
  try {
    const lowerName = file.name.toLocaleLowerCase("tr-TR");
    let rows = null;
    let products = [];
    if (lowerName.endsWith(".xlsx") || lowerName.endsWith(".xlsm")) {
      const dataUrl = await fileToDataUrl(file);
      const response = await fetch("/api/commission-tariffs/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl, filename: file.name })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        toast(data.message || "Excel listesi okunamadı.");
        return;
      }
      rows = data.rows || [];
      products = rows.map(mapCommissionImportRow).filter((product) => product.name || product.barcode);
    } else {
      const content = await file.text();
      products = parseCommissionImport(content, lowerName);
    }
    if (!products.length) {
      toast("Haftalık komisyon listesi okunamadı. CSV başlıklarını kontrol et.");
      return;
    }
    state.commissionProducts = products;
    state.commissionProductsLive = true;
    state.commissionImportName = file.name;
    state.commissionRangeSelections = {};
    saveWeeklyCommissionState(file.name);
    renderCommissionTariffs();
    toast(`${products.length} haftalık komisyon tarife ürünü yüklendi.`);
  } catch {
    toast("Haftalık komisyon listesi içeri alınamadı.");
  }
}

async function loadSavedWeeklyCommissionImport({ silent = true } = {}) {
  try {
    const response = await fetch("/api/commission-tariffs/current");
    const data = await response.json();
    if (!response.ok || !data.ok || !Array.isArray(data.rows) || !data.rows.length) return;
    state.commissionProducts = data.rows.map(mapCommissionImportRow).filter((product) => product.name || product.barcode);
    state.commissionProductsLive = state.commissionProducts.length > 0;
    state.commissionImportName = data.filename || state.commissionImportName || "";
    saveWeeklyCommissionState(state.commissionImportName);
    renderCommissionTariffs();
    if (!silent) toast(`${state.commissionProducts.length} kayıtlı haftalık komisyon ürünü yüklendi.`);
  } catch {
    if (!silent) toast("Kayıtlı haftalık komisyon listesi okunamadı.");
  }
}

async function updateTrendyolPriceFromCommissionModule(sku) {
  const product = findProductBySku(sku);
  if (!product) return;
  const details = getProductDefaults(product);
  const input = qs(`.commission-price-input[data-sku="${sku}"]`);
  const salePrice = parseNumberInput(input?.value, product.price);
  if (!details.barcode) {
    toast("Canlı Trendyol fiyat güncellemesi için barkod zorunlu.");
    return;
  }
  if (salePrice <= 0) {
    toast("Geçerli bir satış fiyatı gir.");
    return;
  }
  const listPrice = Math.max(Number(product.listPrice || product.price || salePrice), salePrice);
  const confirmed = window.confirm(`${product.name} için Trendyol satış fiyatı ${moneyExact(salePrice)} olarak canlı güncellenecek. Devam edilsin mi?`);
  if (!confirmed) return;

  try {
    const response = await fetch("/api/trendyol/products/stock-price", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        barcode: details.barcode,
        quantity: Number(product.stock || 0),
        salePrice,
        listPrice
      })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Trendyol canlı fiyat güncellemesi başarısız.");
      return;
    }
    product.price = salePrice;
    product.listPrice = listPrice;
    renderPricing();
    renderCommissionTariffs();
    toast(`${data.message} Batch: ${data.data?.batchRequestId || data.data?.batchId || "oluşturuldu"}`);
  } catch {
    toast("Trendyol canlı fiyat güncellemesi gönderilemedi.");
  }
}

function renderCommissionTariffs() {
  if (!qs("#commissionRangeTable")) return;
  renderCommissionPeriodTabs();
  hydrateCommissionFilterOptions();
  const rows = getCommissionFilteredProducts();
  const sourceLabel = state.commissionProductsLive
    ? `Haftalık tarife listesi${state.commissionImportName ? ` · ${state.commissionImportName}` : ""}`
    : "Liste yüklenmedi";
  qs("#commissionFilterResult").textContent = `Filtreleme Sonucu Toplam ${rows.length} ürün · ${sourceLabel}`;
  qs("#commissionBulkUpdate").disabled = !Object.values(state.commissionRangeSelections).some(Boolean);
  qs("#commissionRangeTable").innerHTML = rows.map(renderCommissionRangeRow).join("")
    || `<tr><td colspan="7" class="empty-row">Bu ekranda tüm mağaza ürünleri gösterilmez. Trendyol Komisyon Tarifeleri sayfasındaki haftalık ürün listesini yükle.</td></tr>`;
}

function addCommissionTariff() {
  const match = qs("#tariffMatchInput").value.trim();
  const rate = parseNumberInput(qs("#tariffRateInput").value, 0);
  const source = qs("#tariffSourceInput").value.trim() || "Manuel tarife";
  if (!match || rate <= 0) {
    toast("Tarife için kategori/anahtar kelime ve komisyon oranı gerekli.");
    return;
  }
  const tariff = state.categoryCommissions.Trendyol;
  tariff.rules.unshift({ match, rate, source });
  qs("#tariffMatchInput").value = "";
  qs("#tariffSourceInput").value = "";
  writeCommissionTariffs();
  renderAll();
  toast("Komisyon tarifesi eklendi.");
}

function resetCommissionTariffs() {
  state.categoryCommissions = getDefaultCommissionTariffs();
  writeCommissionTariffs();
  renderAll();
  toast("Varsayılan komisyon tarifeleri yüklendi.");
}

function normalizeFinanceRecords(payload) {
  const rows = Array.isArray(payload?.data?.content) ? payload.data.content : Array.isArray(payload?.content) ? payload.content : [];
  return rows.map((item) => ({
    id: item.id || `${item.orderNumber || "tx"}-${item.transactionDate || Date.now()}`,
    orderNumber: item.orderNumber || "-",
    barcode: item.barcode || "",
    transactionDate: Number(item.transactionDate || item.orderDate || 0),
    transactionType: item.transactionType || item.description || "-",
    debt: Number(item.debt || 0),
    credit: Number(item.credit || 0),
    commissionRate: Number(item.commissionRate || 0),
    commissionAmount: Number(item.commissionAmount || 0),
    sellerRevenue: Number(item.sellerRevenue || 0),
    paymentOrderId: item.paymentOrderId || ""
  }));
}

function getFinanceSummary(records = state.campaignFinance) {
  return records.reduce((summary, item) => {
    const type = String(item.transactionType || "").toLocaleLowerCase("tr-TR");
    const commission = Number(item.commissionAmount || 0);
    const credit = Number(item.credit || 0);
    const debt = Number(item.debt || 0);
    if (type.includes("satış") || type.includes("sale")) summary.sales += credit;
    if (type.includes("komisyon") || type.includes("commission")) summary.commissionAdjustments += debt - credit;
    if (type.includes("kupon") || type.includes("coupon")) summary.coupons += Math.abs(debt - credit);
    if (type.includes("indirim") || type.includes("discount")) summary.discounts += Math.abs(debt - credit);
    summary.commission += Math.abs(commission);
    summary.sellerRevenue += Number(item.sellerRevenue || 0);
    if (Number(item.commissionRate || 0) > 0) {
      summary.rateTotal += Number(item.commissionRate);
      summary.rateCount += 1;
    }
    return summary;
  }, {
    sales: 0,
    commission: 0,
    commissionAdjustments: 0,
    coupons: 0,
    discounts: 0,
    sellerRevenue: 0,
    rateTotal: 0,
    rateCount: 0
  });
}

function calculateCampaignProduct(product) {
  const discountRate = Number(qs("#campaignDiscountRate")?.value || 0);
  const adRate = Number(qs("#campaignAdRate")?.value || 0);
  const details = getProductDefaults(product);
  const commission = getCategoryCommission(product, "Trendyol");
  const price = Number(product.price || 0);
  const campaignPrice = Math.max(price * (1 - discountRate / 100), 0);
  const cost = Number(product.cost || findStoredManualCost(product)?.cost || (price * state.profitRules.defaultCostRate));
  const shippingCost = getProductPricingShipping(product, "Trendyol");
  const packingCost = state.profitRules.packingCost;
  const adCost = campaignPrice * (adRate / 100);
  const commissionCost = campaignPrice * (commission.rate / 100);
  const totalCost = cost + shippingCost + packingCost + adCost + commissionCost + state.profitRules.serviceFee;
  const profit = campaignPrice - totalCost;
  const margin = campaignPrice > 0 ? (profit / campaignPrice) * 100 : 0;
  return {
    product,
    details,
    commission,
    price,
    campaignPrice,
    discountRate,
    adCost,
    shippingCost,
    cost,
    profit,
    margin
  };
}

function renderCampaigns() {
  if (!qs("#campaignProducts")) return;
  const riskMargin = Number(qs("#campaignRiskMargin")?.value || 12);
  const rows = state.products
    .filter((product) => product.channels.includes("Trendyol") && matchesSearch(product, ["sku", "barcode", "name", "brand", "category", "trendyolCategory"]))
    .map(calculateCampaignProduct);
  const risky = rows.filter((row) => row.margin < riskMargin);
  const summary = getFinanceSummary();
  const averageRate = summary.rateCount ? summary.rateTotal / summary.rateCount : 0;

  qs("#campaignSummary").innerHTML = [
    ["Satış kaydı", moneyExact(summary.sales), `${state.campaignFinance.length} finans satırı`],
    ["Komisyon", moneyExact(summary.commission + summary.commissionAdjustments), averageRate ? `Ort. %${averageRate.toFixed(1)}` : "Canlı veri bekleniyor"],
    ["Kupon / indirim", moneyExact(summary.coupons + summary.discounts), "Kampanya etkisi"],
    ["Riskli ürün", String(risky.length), `%${riskMargin} marj altı`]
  ].map(([label, value, note]) => `
    <article class="metric">
      <small>${label}</small>
      <strong>${value}</strong>
      <span class="${label === "Riskli ürün" && Number(value) > 0 ? "danger" : "positive"}">${note}</span>
    </article>
  `).join("");

  qs("#campaignHint").innerHTML = `
    <strong>${state.campaignFinanceLive ? "Canlı finans verisi kullanılıyor." : "Finans verisi çekilmedi; ürün simülasyonu yerel verilerle hazırlanıyor."}</strong>
    <span>Trendyol finans ekstresi sipariş tesliminden sonra oluşan kayıtları döndürür. Kampanya katılımı öncesi düşük marjlı ürünleri fiyat ekranından güncelle.</span>
  `;

  qs("#campaignProducts").innerHTML = `
    <div class="table-wrap">
      <table class="pricing-table">
        <thead>
          <tr>
            <th>Ürün</th>
            <th>Mevcut</th>
            <th>Kampanya</th>
            <th>Komisyon</th>
            <th>Kargo</th>
            <th>Reklam</th>
            <th>Kalan</th>
            <th>Marj</th>
          </tr>
        </thead>
        <tbody>${rows.map((row) => `
          <tr>
            <td><strong>${row.product.name}</strong><p class="muted">${row.product.sku} · Barkod: ${row.details.barcode || "Eksik"}</p></td>
            <td>${moneyExact(row.price)}</td>
            <td><strong>${moneyExact(row.campaignPrice)}</strong><p class="muted">%${formatRate(row.discountRate)} indirim</p></td>
            <td title="${row.commission.source}">%${formatRate(row.commission.rate)}</td>
            <td>${moneyExact(row.shippingCost)}</td>
            <td>${moneyExact(row.adCost)}</td>
            <td><span class="${row.profit >= 0 ? "positive" : "danger"}">${moneyExact(row.profit)}</span></td>
            <td><span class="${row.margin >= riskMargin ? "positive" : "danger"}">%${row.margin.toFixed(1)}</span></td>
          </tr>
        `).join("") || `<tr><td colspan="8" class="empty-row">Trendyol ürünü yok. Ürünleri çek veya ürün kartı ekle.</td></tr>`}</tbody>
      </table>
    </div>
  `;

  const financeRows = state.campaignFinance.slice(0, 8).map((item) => `
    <div class="finance-row">
      <strong>${item.transactionType}</strong>
      <span>${item.orderNumber} · ${item.transactionDate ? formatOrderDate(item.transactionDate) : "-"}</span>
      <b>${moneyExact(Math.abs(item.commissionAmount || item.debt || item.credit || 0))}</b>
    </div>
  `).join("");
  qs("#campaignFinance").innerHTML = financeRows || `<p class="muted">Henüz finans kaydı çekilmedi. API bilgilerini kaydedip “Finans Kayıtlarını Çek” düğmesini kullan.</p>`;
}

async function fetchTrendyolFinanceRecords({ silent = false } = {}) {
  const days = Number(qs("#campaignDateRange")?.value || state.campaignDateRange || 7);
  try {
    const response = await fetch(`/api/trendyol/finance/settlements?days=${days}`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.message || "Finans kayıtları alınamadı.");
    }
    state.campaignFinance = normalizeFinanceRecords(data);
    state.campaignFinanceLive = true;
    renderCampaigns();
    if (!silent) toast(`${state.campaignFinance.length} Trendyol finans kaydı alındı.`);
  } catch (error) {
    state.campaignFinanceLive = false;
    renderCampaigns();
    if (!silent) toast(error.message);
  }
}

function getProductPricingShipping(product, channelName) {
  if (channelName !== "Trendyol") return state.profitRules.shippingCost;
  const orderLike = {
    channel: "Trendyol",
    total: Number(product.price || 0),
    cargo: product.cargo || "TEX"
  };
  return calculateShippingCost(orderLike, product).cost;
}

function calculateSuggestedPrice({ cost, shippingCost, packingCost, otherCost, targetMargin, commissionRate }) {
  const fixedCost = Number(cost || 0) + Number(shippingCost || 0) + Number(packingCost || 0) + Number(otherCost || 0);
  const rate = (Number(targetMargin || 0) + Number(commissionRate || 0)) / 100;
  if (rate >= 0.95) return Math.ceil(fixedCost);
  return Math.ceil(fixedCost / Math.max(1 - rate, 0.05));
}

function calculateExpectedMargin({ price, cost, shippingCost, packingCost, otherCost, commissionRate }) {
  const salePrice = Number(price || 0);
  if (!salePrice) return 0;
  const commissionCost = salePrice * (Number(commissionRate || 0) / 100);
  const totalCost = Number(cost || 0) + Number(shippingCost || 0) + Number(packingCost || 0) + Number(otherCost || 0) + commissionCost;
  return ((salePrice - totalCost) / salePrice) * 100;
}

function getPricingSuggestionForProduct(product) {
  const channelName = qs("#pricingChannel")?.value || "Trendyol";
  const channel = findChannel(channelName) || findChannel("Trendyol");
  const defaultMargin = Number(qs("#pricingDefaultMargin")?.value || 28);
  const packingCost = Number(qs("#pricingPackingCost")?.value || state.profitRules.packingCost);
  const otherCost = Number(qs("#pricingOtherCost")?.value || 0);
  const targetMargin = Number(product.targetMargin ?? defaultMargin);
  const shippingCost = getProductPricingShipping(product, channelName);
  const salePrice = calculateSuggestedPrice({
    cost: parseNumberInput(product.cost, 0),
    shippingCost,
    packingCost,
    otherCost,
    targetMargin,
    commissionRate: commission.rate
  });
  return {
    channelName,
    salePrice,
    listPrice: Math.max(Number(product.listPrice || product.price || 0), salePrice),
    targetMargin,
    shippingCost
  };
}

async function updateTrendyolPriceFromPricing(sku) {
  const product = findProductBySku(sku);
  if (!product) return;
  const details = getProductDefaults(product);
  if (!details.barcode) {
    toast("Trendyol fiyat güncellemesi için barkod zorunlu.");
    return;
  }
  const suggestion = getPricingSuggestionForProduct(product);
  if (suggestion.channelName !== "Trendyol") {
    toast("Canlı fiyat güncellemesi şu an Trendyol için bağlı.");
    return;
  }
  const confirmed = window.confirm(`${product.name} için Trendyol satış fiyatı ${money(suggestion.salePrice)} olarak güncellenecek. Devam edilsin mi?`);
  if (!confirmed) return;

  try {
    const response = await fetch("/api/trendyol/products/stock-price", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        barcode: details.barcode,
        quantity: Number(product.stock || 0),
        salePrice: suggestion.salePrice,
        listPrice: suggestion.listPrice
      })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      toast(data.message || "Trendyol fiyat güncellemesi başarısız.");
      return;
    }
    product.price = suggestion.salePrice;
    product.listPrice = suggestion.listPrice;
    renderPricing();
    toast(`${data.message} Batch: ${data.data?.batchRequestId || data.data?.batchId || "oluşturuldu"}`);
  } catch {
    toast("Trendyol fiyat güncellemesi gönderilemedi.");
  }
}

function renderProfitCalculator() {
  qs("#profitChannel").innerHTML = state.channels.map((channel) => `
    <option value="${channel.name}" data-commission="${channel.commission}">${channel.name}</option>
  `).join("");
  qs("#profitChannel").value = "Trendyol";
  calculateProfit();
}

function calculatePrice() {
  const cost = Number(qs("#costInput").value || 0);
  const margin = Number(qs("#marginInput").value || 0);
  const shipping = Number(qs("#shippingInput").value || 0);
  const averageCommission = state.channels.reduce((sum, item) => sum + item.commission, 0) / state.channels.length;
  const price = Math.ceil((cost + shipping) / (1 - (margin + averageCommission) / 100));
  qs("#priceResult").innerHTML = `
    <strong>Önerilen satış fiyatı: ${money(price)}</strong>
    <p class="muted">Ortalama komisyon %${averageCommission.toFixed(1)} ile hesaplandı.</p>
  `;
}

function updateProfitShippingFromBarem() {
  const channelName = qs("#profitChannel").value;
  if (channelName !== "Trendyol") return;
  const shipping = calculateShippingCost({
    channel: "Trendyol",
    total: Number(qs("#salePriceInput").value || 0),
    cargo: qs("#profitCargoCarrier").value || "TEX"
  });
  qs("#profitShippingInput").value = shipping.cost.toFixed(2);
  qs("#profitShippingInput").title = shipping.source;
}

function vatPortion(grossAmount, vatRate) {
  const divider = 1 + (vatRate / 100);
  return divider > 0 ? Number(grossAmount || 0) - (Number(grossAmount || 0) / divider) : 0;
}

function calculateProfit() {
  const salePrice = Number(qs("#salePriceInput").value || 0);
  const purchaseVatIncluded = Number(qs("#purchaseVatIncludedInput").value || 0);
  const shippingCost = Number(qs("#profitShippingInput").value || 0);
  const packingCost = Number(qs("#packingInput").value || 0);
  const serviceFee = Number(qs("#serviceFeeInput").value || 0);
  const paymentFee = Number(qs("#paymentFeeInput").value || 0);
  const transactionFee = Number(qs("#transactionFeeInput").value || 0);
  const adCost = Number(qs("#adCostInput").value || 0);
  const commissionRate = Number(qs("#commissionInput").value || 0);
  const vatRate = Number(qs("#vatInput").value || 0);
  const withholdingRate = Number(qs("#withholdingInput").value || 0);
  const otherCost = Number(qs("#otherCostInput").value || 0);
  const quantity = Math.max(Number(qs("#quantityInput").value || 1), 1);
  const vatDivider = 1 + (vatRate / 100);
  const productCost = purchaseVatIncluded > 0 ? purchaseVatIncluded / vatDivider : 0;
  const purchaseVat = purchaseVatIncluded > 0 ? purchaseVatIncluded - productCost : 0;
  const commissionNet = salePrice * (commissionRate / 100);
  const commissionCost = commissionNet * vatDivider;
  const salesVat = vatPortion(salePrice, vatRate);
  const shippingVat = vatPortion(shippingCost, vatRate);
  const commissionVat = vatPortion(commissionCost, vatRate);
  const paymentAndTransactionVat = vatPortion(paymentFee + transactionFee + serviceFee, vatRate);
  const payableVat = Math.max(salesVat - purchaseVat - shippingVat - commissionVat - paymentAndTransactionVat, 0);
  const withholdingBase = salePrice > 0 ? salePrice / vatDivider : 0;
  const withholdingCost = withholdingBase * (withholdingRate / 100);
  const totalCost = purchaseVatIncluded + shippingCost + packingCost + serviceFee + paymentFee + transactionFee + adCost + commissionCost + payableVat + withholdingCost + otherCost;
  const unitProfit = salePrice - totalCost;
  const margin = salePrice > 0 ? (unitProfit / salePrice) * 100 : 0;
  const roi = productCost > 0 ? (unitProfit / productCost) * 100 : 0;
  const breakEvenPrice = purchaseVatIncluded + shippingCost + packingCost + serviceFee + paymentFee + transactionFee + adCost + otherCost;
  const inputVatRateOffset = salePrice > 0 ? purchaseVat / salePrice : 0;
  const commissionAndVatRate = (commissionRate / 100) + Math.max((vatRate / (100 + vatRate)) - inputVatRateOffset, 0) + (withholdingRate / 100);
  const breakEvenSale = commissionAndVatRate < 1 ? breakEvenPrice / (1 - commissionAndVatRate) : 0;
  const resultClass = unitProfit >= 0 ? "positive" : "danger";

  qs("#profitResult").innerHTML = `
    <div class="profit-metric-strip">
      <div><span>Komisyon</span><strong>${moneyExact(commissionCost)}</strong></div>
      <div><span>Yatırım geri dönüş oranı</span><strong>%${roi.toFixed(2)}</strong></div>
      <div><span>Ödeme bedeli</span><strong>${moneyExact(paymentFee)}</strong></div>
      <div><span>İşlem bedeli</span><strong>${moneyExact(transactionFee)}</strong></div>
      <div><span>Stopaj bedeli</span><strong>${moneyExact(withholdingCost)}</strong></div>
      <div><span>Kâr oranı</span><strong>%${margin.toFixed(2)}</strong></div>
    </div>
    <div class="profit-vat-board">
      <div class="profit-vat-total">
        <span>KDV</span>
        <strong>${moneyExact(payableVat)}</strong>
      </div>
      <div class="profit-vat-grid">
        <div><span>Satıştan oluşan KDV</span><strong>${moneyExact(salesVat)}</strong></div>
        <div><span>Alıştan oluşan KDV</span><strong>${moneyExact(purchaseVat)}</strong></div>
        <div><span>Kargodan oluşan KDV</span><strong>${moneyExact(shippingVat)}</strong></div>
        <div><span>Komisyondan oluşan KDV</span><strong>${moneyExact(commissionVat)}</strong></div>
        <div><span>Ödeme ve işlem bedeli KDV</span><strong>${moneyExact(paymentAndTransactionVat)}</strong></div>
        <div><span>Ödenecek KDV</span><strong>${moneyExact(payableVat)}</strong></div>
      </div>
      <div class="profit-bubble ${unitProfit >= 0 ? "profit-good" : "profit-bad"}">
        <span>Kâr</span>
        <strong>${moneyExact(unitProfit)}</strong>
      </div>
    </div>
    <div class="profit-summary">
      <div><span>Toplam kâr</span><strong>${moneyExact(unitProfit * quantity)}</strong></div>
      <div><span>Toplam gider</span><strong>${moneyExact(totalCost * quantity)}</strong></div>
      <div><span>Başa baş fiyat</span><strong>${money(Math.ceil(breakEvenSale))}</strong></div>
      <div><span>Net ödeme</span><strong>${moneyExact(salePrice - commissionCost - shippingCost - serviceFee - paymentFee - transactionFee - withholdingCost)}</strong></div>
    </div>
  `;

  const breakdown = [
    ["KDV dahil alış", purchaseVatIncluded],
    ["Ürün net maliyeti", productCost],
    ["Kargo ücreti", shippingCost],
    ["Paketleme", packingCost],
    ["Hizmet bedeli", serviceFee],
    ["Ödeme bedeli", paymentFee],
    ["İşlem bedeli", transactionFee],
    ["Reklam", adCost],
    ["Komisyon", commissionCost],
    ["Satış KDV", salesVat],
    ["Alış KDV indirimi", -purchaseVat],
    ["Kargo KDV indirimi", -shippingVat],
    ["Komisyon KDV indirimi", -commissionVat],
    ["Ödeme/işlem KDV indirimi", -paymentAndTransactionVat],
    ["Ödenecek KDV", payableVat],
    ["Stopaj", withholdingCost],
    ["Diğer", otherCost],
    ["Net kâr", unitProfit]
  ];
  const max = Math.max(...breakdown.map(([, value]) => Math.abs(value)), 1);
  qs("#profitBreakdown").innerHTML = breakdown.map(([label, value]) => `
    <div class="bar-row">
      <span>${label}</span>
      <div class="bar-track"><div class="bar-fill ${value < 0 ? "loss" : ""}" style="width:${Math.round((Math.abs(value) / max) * 100)}%"></div></div>
      <strong>${money(value)}</strong>
    </div>
  `).join("");
}

function renderShipping() {
  qs("#shippingGrid").innerHTML = state.shipping.map((shipper) => `
    <article class="ship-card">
      <header>
        <strong>${shipper.name}</strong>
        <span class="badge ${shipper.active ? "green" : "red"}">${shipper.active ? "Aktif" : "Kapalı"}</span>
      </header>
      <p class="muted">Etiket bekleyen: <strong>${shipper.waiting}</strong></p>
      <p class="muted">Ortalama teslimat: <strong>${shipper.avg}</strong></p>
      <button class="ghost-button ship-test" data-shipper="${shipper.name}">Servisi Test Et</button>
    </article>
  `).join("");
  renderShippingRates();
}

function renderShippingRates() {
  const rates = state.shippingRates.Trendyol;
  const tierRows = rates.tiers.map((tier) => {
    const range = `${tier.min.toLocaleString("tr-TR", { minimumFractionDigits: 2 })} TL - ${tier.max.toLocaleString("tr-TR", { minimumFractionDigits: 2 })} TL`;
    return `
      <tr>
        <td><strong>${range}</strong></td>
        <td>${moneyExact(tier.prices["TEX"])}</td>
        <td>${moneyExact(tier.prices["PTT"])}</td>
        <td>${moneyExact(tier.prices["Aras Kargo"])}</td>
        <td>${moneyExact(tier.prices["Sürat Kargo"])}</td>
        <td>${moneyExact(tier.prices["Kolay Gelsin"])}</td>
        <td>${moneyExact(tier.prices["DHL eCommerce"])}</td>
        <td>${moneyExact(tier.prices["YK"])}</td>
      </tr>
    `;
  }).join("");
  const desiSample = rates.desiRates.rows[1];
  const desiRow = `
    <tr>
      <td><strong>350,00 TL ve üzeri</strong><p class="muted">Desi bazlı fiyat listesi · örnek 1 desi</p></td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("TEX")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("PTT")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("Aras Kargo")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("Sürat Kargo")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("Kolay Gelsin")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("DHL eCommerce")])}</td>
      <td>${moneyExact(desiSample[rates.desiRates.columns.indexOf("Yurtiçi Kargo")])}</td>
    </tr>
  `;
  qs("#trendyolRateTable").innerHTML = tierRows + desiRow;
}

function renderReports() {
  const profitSummary = getOrderProfitSummary();
  const report = [
    ["Ciro", state.channels.reduce((sum, item) => sum + item.revenue, 0), 100],
    ["Sipariş kârı", profitSummary.profit, Math.max(Math.min(Math.round(profitSummary.margin * 3), 100), 8)],
    ["Sipariş", state.orders.length, 62],
    ["Ortalama sepet", Math.round(state.orders.reduce((sum, order) => sum + order.total, 0) / state.orders.length), 48],
    ["Kanal sağlığı", Math.round(state.channels.reduce((sum, item) => sum + item.health, 0) / state.channels.length), 91]
  ];
  qs("#reportBars").innerHTML = report.map(([label, value, width]) => `
    <div class="report-item">
      <strong>${label}: ${label === "Ciro" || label === "Ortalama sepet" || label === "Sipariş kârı" ? money(value) : value}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
    </div>
  `).join("");
}

function getSeoSuiteIssues() {
  const filter = state.seoSuite.filter;
  return state.seoSuite.issues
    .filter((issue) => filter === "all" || issue.severity === filter || issue.type === filter)
    .sort((a, b) => b.impact - a.impact);
}

function renderSeoSuite() {
  if (!qs("#seoSuiteMetrics")) return;
  const issues = state.seoSuite.issues;
  const visibleIssues = getSeoSuiteIssues();
  const criticalCount = issues.filter((issue) => issue.severity === "critical").length;
  const averageImpact = Math.round(issues.reduce((sum, issue) => sum + issue.impact, 0) / Math.max(issues.length, 1));
  const productSeoAverage = Math.round(state.products.reduce((sum, product) => sum + getSeoScore(product).score, 0) / Math.max(state.products.length, 1));
  const automationCount = state.seoSuite.queue.reduce((sum, item) => sum + item.count, 0);
  const revenuePotential = Math.round((averageImpact * 3400) + (criticalCount * 18500));
  const score = Number.isFinite(state.seoSuite.score) ? state.seoSuite.score : Math.min(productSeoAverage + 18, 100);
  const metrics = state.seoSuite.metrics;

  qs("#seoAuditUrl").value = state.seoSuite.domain;
  qs("#seoIssueFilter").value = state.seoSuite.filter;
  qs("#seoSuiteMetrics").innerHTML = [
    ["SEO Skoru", `${score}/100`, `${criticalCount} kritik blokaj`, score >= 80 ? "positive" : "warning"],
    ["Gelir Fırsatı", money(revenuePotential), "90 günlük tahmini etki", "positive"],
    ["Otomasyon", automationCount, "düzeltme kuyruğa hazır", "positive"],
    ["Taranan HTML", metrics ? `${metrics.wordCount} kelime` : state.seoSuite.gaps.length * 7, metrics ? `${metrics.imageCount} görsel · ${metrics.linkCount} link` : "kazanılabilir kelime", "warning"],
    ["Son Tarama", state.seoSuite.scanning ? "Taranıyor" : state.seoSuite.lastRun, state.seoSuite.domain, state.seoSuite.scanning ? "warning" : "positive"]
  ].map(([label, value, note, tone]) => `
    <article class="metric">
      <small>${label}</small>
      <strong>${value}</strong>
      <span class="${tone}">${note}</span>
    </article>
  `).join("");

  qs("#seoIssueList").innerHTML = visibleIssues.map((issue) => `
    <article class="seo-issue ${htmlEscape(issue.severity)}">
      <div>
        <span class="badge ${issue.severity === "critical" ? "red" : "amber"}">${issue.severity === "critical" ? "Kritik" : "Uyarı"}</span>
        <h3>${htmlEscape(issue.title)}</h3>
        <p>${htmlEscape(issue.fix)}</p>
      </div>
      <div class="seo-issue-meta">
        <strong>${htmlEscape(issue.impact)}</strong>
        <small>Etki skoru</small>
        <span>${htmlEscape(issue.effort)}</span>
        <button class="ghost-button seo-queue-action" data-task="${htmlEscape(issue.title)}">Kuyruğa Al</button>
      </div>
    </article>
  `).join("") || `<p class="empty-row">Bu filtrede sorun bulunmadı.</p>`;

  qs("#seoAutomationQueue").innerHTML = state.seoSuite.queue.map((item) => `
    <div class="seo-queue-item">
      <div>
        <strong>${htmlEscape(item.task)}</strong>
        <small>${htmlEscape(item.count)} kayıt</small>
      </div>
      <span class="badge ${item.status === "Hazır" ? "green" : "blue"}">${htmlEscape(item.status)}</span>
    </div>
  `).join("") + (state.seoSuite.fixes?.outputUrl ? `
    <a class="seo-output-link" href="${htmlEscape(state.seoSuite.fixes.outputUrl)}" target="_blank" rel="noreferrer">
      Optimize edilmiş HTML dosyasını aç
    </a>
  ` : "") + (state.seoSuite.ideasoftPackage?.url ? `
    <a class="seo-output-link" href="${htmlEscape(state.seoSuite.ideasoftPackage.url)}" target="_blank" rel="noreferrer">
      Ideasoft SEO tema paketini indir
    </a>
  ` : "") + (state.seoSuite.growthKit?.url ? `
    <a class="seo-output-link" href="${htmlEscape(state.seoSuite.growthKit.url)}" target="_blank" rel="noreferrer">
      Google görünürlük kitini indir
    </a>
  ` : "");

  qs("#seoCompetitorGaps").innerHTML = state.seoSuite.gaps.map((gap) => `
    <div class="seo-gap">
      <strong>${htmlEscape(gap.keyword)}</strong>
      <small>${htmlEscape(gap.competitor)} önde · ${Number(gap.volume || 0).toLocaleString("tr-TR")} arama · zorluk ${htmlEscape(gap.difficulty)}</small>
      <div class="bar-track"><div class="bar-fill amber" style="width:${Math.min(gap.volume / 220, 100)}%"></div></div>
    </div>
  `).join("");

  qs("#seoRoadmap").innerHTML = state.seoSuite.roadmap.map((step) => `
    <article class="seo-roadmap-step">
      <span>${htmlEscape(step.week)}</span>
      <strong>${htmlEscape(step.title)}</strong>
      <p>${htmlEscape(step.detail)}</p>
      <b>${htmlEscape(step.gain)}</b>
    </article>
  `).join("");
}

async function runRealSeoAudit() {
  const rawUrl = qs("#seoAuditUrl").value.trim();
  state.seoSuite.domain = rawUrl || state.seoSuite.domain;
  state.seoSuite.scanning = true;
  state.seoSuite.status = "Gerçek tarama çalışıyor";
  renderSeoSuite();
  toast("Sayfa HTML'i gerçek olarak taranıyor...");
  try {
    const response = await fetch("/api/seo/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.seoSuite.domain,
        applyFixes: true
      })
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.message || "SEO taraması başarısız oldu.");
    }
    state.seoSuite.domain = data.finalUrl || data.targetUrl || state.seoSuite.domain;
    state.seoSuite.score = Number(data.score || 0);
    state.seoSuite.metrics = data.metrics || null;
    state.seoSuite.fixes = data.fixes || null;
    state.seoSuite.issues = Array.isArray(data.issues) ? data.issues : [];
    state.seoSuite.queue = Array.isArray(data.queue) ? data.queue : [];
    state.seoSuite.gaps = Array.isArray(data.gaps) && data.gaps.length ? data.gaps : state.seoSuite.gaps;
    state.seoSuite.lastRun = new Date(data.scannedAt || Date.now()).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    state.seoSuite.status = "Gerçek tarama tamamlandı";
    renderSeoSuite();
    toast(`Gerçek SEO taraması tamamlandı. Skor: ${state.seoSuite.score}/100`);
  } catch (error) {
    state.seoSuite.status = "Tarama başarısız";
    toast(error.message || "SEO taraması tamamlanamadı.");
  } finally {
    state.seoSuite.scanning = false;
    renderSeoSuite();
  }
}

async function packageIdeasoftSeoTheme() {
  toast("Ideasoft SEO tema paketi hazırlanıyor...");
  try {
    const response = await fetch("/api/seo/ideasoft/package", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.message || "Ideasoft paketi oluşturulamadı.");
    }
    state.seoSuite.ideasoftPackage = {
      url: data.url,
      path: data.path
    };
    state.seoSuite.queue.unshift({
      task: "Ideasoft SEO tema paketi hazır",
      status: "Hazır",
      count: 1
    });
    renderSeoSuite();
    toast("Ideasoft SEO tema paketi oluşturuldu.");
  } catch (error) {
    toast(error.message || "Ideasoft paketi oluşturulamadı.");
  }
}

async function createGoogleGrowthKit() {
  toast("Google görünürlük kiti hazırlanıyor...");
  try {
    const response = await fetch("/api/seo/google-growth-kit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.message || "Google görünürlük kiti oluşturulamadı.");
    }
    state.seoSuite.growthKit = {
      url: data.url,
      path: data.path,
      folder: data.folder
    };
    state.seoSuite.queue.unshift({
      task: "Google görünürlük kiti hazır",
      status: "Hazır",
      count: 9
    });
    renderSeoSuite();
    toast("Google görünürlük kiti oluşturuldu.");
  } catch (error) {
    toast(error.message || "Google görünürlük kiti oluşturulamadı.");
  }
}

function normalizeChatbotText(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[ıİ]/g, "i")
    .replace(/[ğĞ]/g, "g")
    .replace(/[üÜ]/g, "u")
    .replace(/[şŞ]/g, "s")
    .replace(/[öÖ]/g, "o")
    .replace(/[çÇ]/g, "c");
}

function getChatbotInstallCode() {
  const payload = {
    app: "Bubitechh Chatbot",
    endpoint: `${location.origin}/api/chatbot/reply`,
    visitorEndpoint: `${location.origin}/api/visitors/track`,
    whatsapp: state.chatbot.whatsapp,
    note: "Bu kod canlı sitede widget yükleyici olarak kullanılacak. Production için endpoint domainini panelin yayınlandığı adrese çevir."
  };
  return `<script>\nwindow.BubitechhChatbotApp=${JSON.stringify(payload, null, 2)};\n<\/script>\n<script src=\"${location.origin}/chatbot-client.js\"><\/script>`;
}

function formatVisitorTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function playVisitorBell() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.connect(context.destination);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.45);

    [880, 1174].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + index * 0.11);
      oscillator.connect(gain);
      oscillator.start(context.currentTime + index * 0.11);
      oscillator.stop(context.currentTime + 0.38 + index * 0.08);
    });
    setTimeout(() => context.close(), 700);
  } catch (error) {
    return;
  }
}

function renderVisitorStats() {
  if (!qs("#visitorTotalMetric")) return;
  qs("#visitorTotalMetric").textContent = Number(state.chatbot.visitors.total || 0).toLocaleString("tr-TR");
  qs("#visitorActiveMetric").textContent = Number(state.chatbot.visitors.active || 0).toLocaleString("tr-TR");
  qs("#visitorTotalNote").textContent = state.chatbot.visitors.total ? "Canlı sayaç aktif" : "Site sinyali bekleniyor";
  qs("#visitorFeed").innerHTML = state.chatbot.visitors.recent.map((visitor) => `
    <div class="visitor-row">
      <div>
        <strong>${htmlEscape(new URL(visitor.page || "https://bubitechh.com").pathname || "/")}</strong>
        <small>${htmlEscape(visitor.referrer || "Direkt giriş")}</small>
      </div>
      <span>${formatVisitorTime(visitor.lastSeen)}</span>
    </div>
  `).join("") || `<p class="empty-row">Henüz ziyaretçi sinyali gelmedi.</p>`;
}

async function refreshVisitorStats({ silent = false } = {}) {
  try {
    const response = await fetch("/api/visitors/stats");
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.message || "Ziyaretçi istatistiği alınamadı.");
    const previousTotal = Number(state.chatbot.visitors.lastSeenTotal || state.chatbot.visitors.total || 0);
    state.chatbot.visitors.total = Number(data.stats?.total || 0);
    state.chatbot.visitors.active = Number(data.stats?.active || 0);
    state.chatbot.visitors.recent = Array.isArray(data.stats?.recent) ? data.stats.recent : [];
    if (state.chatbot.visitors.soundEnabled && previousTotal && state.chatbot.visitors.total > previousTotal) {
      playVisitorBell();
      toast("Yeni ziyaretçi geldi.");
    }
    state.chatbot.visitors.lastSeenTotal = state.chatbot.visitors.total;
    renderVisitorStats();
  } catch (error) {
    if (!silent) toast(error.message || "Ziyaretçi istatistiği alınamadı.");
  }
}

function findChatbotRule(message) {
  const normalized = normalizeChatbotText(message);
  return state.chatbot.rules.find((rule) => rule.keywords.split(",").some((keyword) => normalized.includes(normalizeChatbotText(keyword.trim()))));
}

function createChatbotReply(message) {
  const rule = findChatbotRule(message);
  if (rule) {
    return {
      role: "bot",
      text: rule.answer,
      actionLabel: rule.actionLabel,
      actionUrl: rule.actionUrl
    };
  }
  return {
    role: "bot",
    text: state.chatbot.fallback,
    actionLabel: "WhatsApp'a aktar",
    actionUrl: "whatsapp"
  };
}

function addChatbotMessage(role, text, meta = {}) {
  state.chatbot.conversation.push({ role, text, ...meta });
  state.chatbot.conversation = state.chatbot.conversation.slice(-24);
  renderChatbotConversation();
}

function renderChatbotConversation() {
  const list = qs("#chatbotConversation");
  if (!list) return;
  if (!state.chatbot.conversation.length) {
    state.chatbot.conversation = [{ role: "bot", text: state.chatbot.welcome, actionLabel: "WhatsApp destek", actionUrl: "whatsapp" }];
  }
  list.innerHTML = state.chatbot.conversation.map((message) => `
    <div class="chatbot-message ${message.role === "user" ? "is-user" : "is-bot"}">
      <p>${htmlEscape(message.text)}</p>
      ${message.actionLabel ? `<button class="chatbot-action" data-chatbot-action="${htmlEscape(message.actionUrl || "")}">${htmlEscape(message.actionLabel)}</button>` : ""}
    </div>
  `).join("");
  list.scrollTop = list.scrollHeight;
}

function renderChatbotRules() {
  const target = qs("#chatbotRules");
  if (!target) return;
  target.innerHTML = state.chatbot.rules.map((rule) => `
    <article class="chatbot-rule" data-rule-id="${rule.id}">
      <div>
        <strong>${htmlEscape(rule.title)}</strong>
        <p class="muted">${htmlEscape(rule.keywords)}</p>
      </div>
      <textarea data-rule-field="answer" rows="3">${htmlEscape(rule.answer)}</textarea>
      <label class="field">Aksiyon etiketi <input data-rule-field="actionLabel" value="${htmlEscape(rule.actionLabel)}" /></label>
      <label class="field">Aksiyon URL <input data-rule-field="actionUrl" value="${htmlEscape(rule.actionUrl)}" /></label>
    </article>
  `).join("");
}

function renderChatbot() {
  if (!qs("#chatbot")) return;
  qs("#chatbotRuleMetric").textContent = state.chatbot.rules.length;
  qs("#chatbotQuickMetric").textContent = state.chatbot.quickReplies.length;
  qs("#chatbotBotName").value = state.chatbot.botName;
  qs("#chatbotWhatsapp").value = state.chatbot.whatsapp;
  qs("#chatbotWelcome").value = state.chatbot.welcome;
  qs("#chatbotFallback").value = state.chatbot.fallback;
  qs("#chatbotQuickReplies").innerHTML = state.chatbot.quickReplies.map((reply) => `<button type="button" data-chatbot-quick="${htmlEscape(reply)}">${htmlEscape(reply)}</button>`).join("");
  qs("#chatbotInstallCode").value = getChatbotInstallCode();
  renderChatbotConversation();
  renderChatbotRules();
  renderVisitorStats();
}

function saveChatbotSettings() {
  state.chatbot.botName = qs("#chatbotBotName").value.trim() || "Bubitechh Asistan";
  state.chatbot.whatsapp = qs("#chatbotWhatsapp").value.trim() || "905346779100";
  state.chatbot.welcome = qs("#chatbotWelcome").value.trim();
  state.chatbot.fallback = qs("#chatbotFallback").value.trim();
  state.chatbot.conversation = [{ role: "bot", text: state.chatbot.welcome, actionLabel: "WhatsApp destek", actionUrl: "whatsapp" }];
  renderChatbot();
  toast("Chatbot ayarları güncellendi.");
}

function bindChatbotEvents() {
  document.body.addEventListener("click", () => {
    state.chatbot.visitors.soundEnabled = true;
  }, { once: true });
  qs("#chatbotTestForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = qs("#chatbotTestInput");
    const message = input.value.trim();
    if (!message) return;
    addChatbotMessage("user", message);
    input.value = "";
    setTimeout(() => addChatbotMessage("bot", createChatbotReply(message).text, createChatbotReply(message)), 180);
  });
  qs("#chatbotQuickReplies").addEventListener("click", (event) => {
    const button = event.target.closest("[data-chatbot-quick]");
    if (!button) return;
    qs("#chatbotTestInput").value = button.dataset.chatbotQuick;
    qs("#chatbotTestForm").requestSubmit();
  });
  qs("#resetChatbotDemo").addEventListener("click", () => {
    state.chatbot.conversation = [{ role: "bot", text: state.chatbot.welcome, actionLabel: "WhatsApp destek", actionUrl: "whatsapp" }];
    renderChatbotConversation();
  });
  qs("#saveChatbotSettings").addEventListener("click", saveChatbotSettings);
  qs("#addChatbotRule").addEventListener("click", () => {
    state.chatbot.rules.push({
      id: `rule-${Date.now()}`,
      title: "Yeni kural",
      keywords: "anahtar kelime",
      answer: "Bu konu için yeni cevap metni.",
      actionLabel: "WhatsApp destek",
      actionUrl: "whatsapp"
    });
    renderChatbot();
  });
  qs("#chatbotRules").addEventListener("input", (event) => {
    const card = event.target.closest(".chatbot-rule");
    const field = event.target.dataset.ruleField;
    if (!card || !field) return;
    const rule = state.chatbot.rules.find((item) => item.id === card.dataset.ruleId);
    if (rule) rule[field] = event.target.value;
    qs("#chatbotInstallCode").value = getChatbotInstallCode();
  });
  qs("#copyChatbotInstall").addEventListener("click", async () => {
    await navigator.clipboard.writeText(qs("#chatbotInstallCode").value);
    toast("Kurulum kodu kopyalandı.");
  });
  qs("#testVisitorBell").addEventListener("click", () => {
    state.chatbot.visitors.soundEnabled = true;
    playVisitorBell();
    toast("Zil sesi testi çaldı.");
  });
}

function renderAll() {
  renderMetrics();
  renderChannelChart();
  renderWorkflow();
  renderOrders();
  renderOrderProfitModule();
  renderProducts();
  renderInventory();
  renderAlerts();
  renderIntegrations();
  renderPricing();
  renderCommissionTariffs();
  renderProfitCalculator();
  renderShipping();
  renderReports();
  renderSeoSuite();
  renderChatbot();
}

function switchView(viewName) {
  qsa(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewName));
  qsa(".view").forEach((view) => view.classList.toggle("active", view.id === viewName));
  qs("#pageTitle").textContent = titles[viewName];
  localStorage.setItem(productSettings.activeViewStorageKey, viewName);
  if (viewName === "products" && !state.liveProducts && state.selectedProductPlatform === "Trendyol") {
    fetchProductsFromSelectedPlatform({ silent: true, stayOnDashboard: true });
  }
  if (viewName === "orderProfit" && !state.dashboardOrders.length && state.selectedPlatform === "Trendyol") {
    fetchOrderProfitRecords({ silent: true });
  }
  if (viewName === "campaigns") {
    renderCommissionTariffs();
    if (!state.commissionProducts.length) loadSavedWeeklyCommissionImport({ silent: true });
  }
}

function exportCsv(type) {
  const rowsByType = {
    orders: [["id", "channel", "cargo", "customer", "product", "total", "shippingCost", "profit", "margin", "status"], ...state.orders.map((order) => {
      const profit = calculateOrderProfit(order);
      return [order.id, order.channel, order.cargo, order.customer, order.product, order.total, profit.shippingCost.toFixed(2), profit.profit.toFixed(2), profit.margin.toFixed(2), order.status];
    })],
    inventory: [["sku", "name", "barcode", "brand", "category", "stock", "reserved", "min", "desi", "cost", "price", "seoScore"], ...state.products.map((p) => {
      const details = getProductDefaults(p);
      const seo = getSeoScore(p);
      return [p.sku, p.name, details.barcode, details.brand, details.category, p.stock, p.reserved, p.min, details.desi, p.cost, p.price, seo.score];
    })],
    pricing: [["channel", "commission", "health"], ...state.channels.map((c) => [c.name, c.commission, c.health])],
    campaigns: [["channel", "match", "rate", "source"], ...(state.categoryCommissions.Trendyol?.rules || []).map((item) => ["Trendyol", item.match, item.rate, item.source || ""])],
    integrations: [["channel", "status", "health"], ...state.channels.map((c) => [c.name, c.status, c.health])]
  };
  const csv = rowsByType[type].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${type}-export.csv`;
  link.click();
  URL.revokeObjectURL(url);
  toast("Rapor indirildi.");
}

function bindEvents() {
  const brandSearch = debounce((event) => searchTrendyolBrands(event.target.value, event.target.id.startsWith("edit") ? "editProduct" : "product"));
  const categorySearch = debounce((event) => searchTrendyolCategories(event.target.value, event.target.id.startsWith("edit") ? "editProduct" : "product"));
  const categoryAttributeSearch = debounce((event) => {
    const context = event.target.id.startsWith("edit") ? "editProduct" : "product";
    const product = context === "editProduct" ? findProductBySku(qs("#editProductSku").value) : null;
    loadTrendyolCategoryAttributes(event.target.value.trim(), context, product);
  });
  qsa(".nav-item").forEach((item) => item.addEventListener("click", () => switchView(item.dataset.view)));
  bindChatbotEvents();
  document.body.addEventListener("click", (event) => {
    const link = event.target.closest("[data-view-link]");
    if (link) switchView(link.dataset.viewLink);

    const connect = event.target.closest(".connect-channel");
    if (connect && connect.dataset.channel === "Trendyol") testTrendyolOrders();
    if (connect && connect.dataset.channel !== "Trendyol") toast(`${connect.dataset.channel} bağlantı testi başarılı.`);

    const saveChannel = event.target.closest(".save-channel");
    if (saveChannel && saveChannel.dataset.channel === "Trendyol") saveTrendyolConfig();

    const ship = event.target.closest(".ship-test");
    if (ship) toast(`${ship.dataset.shipper} servisi yanıt verdi.`);

    const publish = event.target.closest(".publish-product");
    if (publish) toast(`${publish.dataset.sku} için kanal güncellemesi kuyruğa alındı.`);

    const viewProduct = event.target.closest(".view-product");
    if (viewProduct) openProductDetail(viewProduct.dataset.sku);

    const imageButton = event.target.closest(".product-image-button");
    if (imageButton) openImageEditor(imageButton.dataset.sku);

    const miniThumb = event.target.closest(".product-mini-thumb");
    if (miniThumb) {
      openImageEditor(miniThumb.dataset.sku);
      const product = findProductBySku(miniThumb.dataset.sku);
      if (product) renderImageEditorGallery(product, Number(miniThumb.dataset.index || 0));
    }

    const imageOrder = event.target.closest(".image-order");
    if (imageOrder) {
      const index = Number(imageOrder.dataset.index || 0);
      if (imageOrder.dataset.action === "delete") deleteImageEditor(index);
      if (imageOrder.dataset.action === "left" || imageOrder.dataset.action === "right") {
        moveImageEditor(index, imageOrder.dataset.action);
      }
      return;
    }

    const imageThumb = event.target.closest(".image-thumb");
    if (imageThumb) {
      const product = findProductBySku(qs("#imageEditorSku").value);
      if (product) renderImageEditorGallery(product, Number(imageThumb.dataset.index || 0));
    }

    const brandSuggestion = event.target.closest(".brand-suggestion");
    if (brandSuggestion) {
      const context = brandSuggestion.dataset.context;
      qs(`#${context}Brand`).value = brandSuggestion.dataset.name;
      qs(`#${context}BrandId`).value = brandSuggestion.dataset.id;
      hideSuggestions(`#${context}BrandSuggestions`);
      toast(`Trendyol markası seçildi: ${brandSuggestion.dataset.name}`);
    }

    const categorySuggestion = event.target.closest(".category-suggestion");
    if (categorySuggestion) {
      const context = categorySuggestion.dataset.context;
      qs(`#${context}Category`).value = categorySuggestion.dataset.path;
      qs(`#${context}TrendyolCategory`).value = categorySuggestion.dataset.id;
      hideSuggestions(`#${context}CategorySuggestions`);
      const product = context === "editProduct" ? findProductBySku(qs("#editProductSku").value) : null;
      loadTrendyolCategoryAttributes(categorySuggestion.dataset.id, context, product);
      toast(`Trendyol kategorisi seçildi: ${categorySuggestion.dataset.path}`);
    }

    const updatePrice = event.target.closest(".update-trendyol-price");
    if (updatePrice) updateTrendyolPriceFromPricing(updatePrice.dataset.sku);

    const periodButton = event.target.closest("[data-period-index]");
    if (periodButton) {
      state.commissionPeriodIndex = Number(periodButton.dataset.periodIndex || 0);
      renderCommissionTariffs();
    }

    const commissionUpdate = event.target.closest(".commission-update-price");
    if (commissionUpdate) {
      const product = findProductBySku(commissionUpdate.dataset.sku);
      const input = qs(`.commission-price-input[data-sku="${commissionUpdate.dataset.sku}"]`);
      if (product && input) {
        product.price = parseNumberInput(input.value, product.price);
        product.listPrice = Math.max(Number(product.listPrice || product.price), product.price);
        saveWeeklyCommissionState();
        toast(`${product.sku} fiyat seçimi panelde kaydedildi. Trendyol'a gönderilmedi.`);
        renderCommissionTariffs();
      }
    }

    const order = event.target.closest(".order-action");
    if (order) toast(`${order.dataset.id} operasyon ekranı hazırlandı.`);

    const exportBtn = event.target.closest("[data-export]");
    if (exportBtn) exportCsv(exportBtn.dataset.export);

    const seoQueueAction = event.target.closest(".seo-queue-action");
    if (seoQueueAction) {
      state.seoSuite.queue.unshift({
        task: seoQueueAction.dataset.task.slice(0, 44),
        status: "Onay bekliyor",
        count: 1
      });
      renderSeoSuite();
      toast("SEO düzeltmesi otomasyon kuyruğuna alındı.");
    }
  });

  qs("#runSeoAudit").addEventListener("click", runRealSeoAudit);
  qs("#packageIdeasoftTheme").addEventListener("click", packageIdeasoftSeoTheme);
  qs("#createGoogleGrowthKit").addEventListener("click", createGoogleGrowthKit);

  qs("#queueSeoFixes").addEventListener("click", () => {
    const criticalIssues = state.seoSuite.issues.filter((issue) => issue.severity === "critical");
    state.seoSuite.queue = [
      { task: "Kritik SEO düzeltme paketi", status: "Onay bekliyor", count: criticalIssues.length },
      ...state.seoSuite.queue
    ];
    renderSeoSuite();
    if (state.seoSuite.fixes?.outputUrl) {
      window.open(state.seoSuite.fixes.outputUrl, "_blank", "noreferrer");
      toast("Optimize edilmiş HTML dosyası açıldı.");
    } else {
      toast("Kritik SEO düzeltmeleri onay kuyruğuna eklendi. Önce gerçek tarama çalıştırırsan HTML çıktısı da üretilir.");
    }
  });

  qs("#seoIssueFilter").addEventListener("change", (event) => {
    state.seoSuite.filter = event.target.value;
    renderSeoSuite();
  });

  qs("#platformFilter").addEventListener("change", (event) => {
    state.selectedPlatform = event.target.value;
    fetchOrdersFromSelectedPlatform();
  });

  qs("#orderDateRange").addEventListener("change", (event) => {
    state.orderDateRange = event.target.value;
    fetchOrdersFromSelectedPlatform();
  });

  qs("#trendyolStatusFilter").addEventListener("change", (event) => {
    state.trendyolStatus = event.target.value;
    state.selectedStatus = event.target.value;
    fetchOrdersFromSelectedPlatform();
  });

  qs("#syncNow").addEventListener("click", () => {
    qs("#lastSync").textContent = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    toast("Tüm kanallar senkronize edildi.");
  });

  qs("#bulkShipBtn").addEventListener("click", () => toast("Seçili siparişler için kargo etiketleri oluşturuldu."));
  qs("#fetchTrendyolOrders").addEventListener("click", () => fetchOrdersFromSelectedPlatform());
  qs("#fetchOrderProfit").addEventListener("click", () => fetchOrderProfitRecords());
  qs("#profitOrderPlatform").addEventListener("change", (event) => {
    state.orderProfitPlatform = event.target.value;
    renderOrderProfitModule();
  });
  qs("#profitOrderDateRange").addEventListener("change", (event) => {
    state.orderProfitDateRange = event.target.value;
    fetchOrderProfitRecords();
  });
  qs("#profitOrderStatus").addEventListener("change", (event) => {
    state.orderProfitStatus = event.target.value;
    renderOrderProfitModule();
  });
  qs("#publishAllBtn").addEventListener("click", () => toast("Ürünler tüm aktif kanallara yayın kuyruğuna alındı."));
  qs("#productPlatformFilter").addEventListener("change", (event) => {
    state.selectedProductPlatform = event.target.value;
    fetchProductsFromSelectedPlatform();
  });
  qs("#fetchTrendyolProducts").addEventListener("click", () => fetchProductsFromSelectedPlatform());
  qs("#fetchPricingProducts").addEventListener("click", () => fetchProductsFromSelectedPlatform({ stayOnDashboard: true }).then(() => switchView("pricing")));
  qs("#commissionImportFile").addEventListener("change", (event) => importCommissionProductsFromFile(event.target.files?.[0]));
  qs("#commissionDiscountRate").addEventListener("input", (event) => {
    state.commissionDiscountRate = parseNumberInput(event.target.value, 0);
    saveWeeklyCommissionState();
    clearTimeout(state.commissionDiscountTimer);
    state.commissionDiscountTimer = setTimeout(renderCommissionTariffs, 350);
  });
  ["#commissionSearchInput", "#commissionCategoryFilter", "#commissionBrandFilter", "#commissionStockFilter", "#commissionSortFilter"].forEach((selector) => {
    qs(selector).addEventListener("input", () => {
      state.commissionFilters.search = qs("#commissionSearchInput").value.trim();
      renderCommissionTariffs();
    });
    qs(selector).addEventListener("change", () => {
      state.commissionFilters = {
        search: qs("#commissionSearchInput").value.trim(),
        category: qs("#commissionCategoryFilter").value,
        brand: qs("#commissionBrandFilter").value,
        stock: qs("#commissionStockFilter").value,
        sort: qs("#commissionSortFilter").value
      };
      renderCommissionTariffs();
    });
  });
  qs("#clearCommissionFilters").addEventListener("click", () => {
    state.commissionFilters = { search: "", category: "all", brand: "all", stock: "in-stock", sort: "recommended" };
    renderCommissionTariffs();
  });
  qs("#applyCommissionFilters").addEventListener("click", renderCommissionTariffs);
  qs("#commissionExcelUpdate").addEventListener("click", () => toast("Trendyol Komisyon Tarifeleri ekranındaki haftalık listeyi CSV/JSON olarak yükle. Bu ekran tüm ürünleri çekmez."));
  qs("#commissionBulkUpdate").addEventListener("click", () => toast("Seçilen komisyon aralıkları güncelleme kuyruğuna alındı."));
  qs("#commissionRangeTable").addEventListener("change", (event) => {
    const range = event.target.closest(".commission-range-select");
    if (range) {
      state.commissionRangeSelections[range.dataset.sku] = Number(range.dataset.index);
      saveWeeklyCommissionState();
      renderCommissionTariffs();
      return;
    }
    const costInput = event.target.closest(".commission-cost-input");
    if (costInput) {
      const product = findProductBySku(costInput.dataset.sku);
      if (product) setCommissionProductCost(product, costInput.value);
      saveWeeklyCommissionState();
    }
    renderCommissionTariffs();
  });
  qs("#commissionRangeTable").addEventListener("input", (event) => {
    const costInput = event.target.closest(".commission-cost-input");
    if (!costInput) return;
    const product = findProductBySku(costInput.dataset.sku);
    if (product) setCommissionProductCost(product, costInput.value);
    saveWeeklyCommissionState();
  });
  ["#pricingChannel", "#pricingDefaultMargin", "#pricingPackingCost", "#pricingOtherCost"].forEach((selector) => {
    qs(selector).addEventListener("input", renderPricing);
    qs(selector).addEventListener("change", renderPricing);
  });
  qs("#pricingRules").addEventListener("change", (event) => {
    const costInput = event.target.closest(".pricing-cost");
    const targetInput = event.target.closest(".pricing-target");
    if (costInput) {
      const product = findProductBySku(costInput.dataset.sku);
      if (product) {
        product.cost = parseNumberInput(costInput.value, 0);
        saveManualCost(product);
      }
      renderPricing();
    }
    if (targetInput) {
      const product = findProductBySku(targetInput.dataset.sku);
      if (product) product.targetMargin = Number(targetInput.value || 0);
      renderPricing();
    }
  });
  qs("#productBrand").addEventListener("input", brandSearch);
  qs("#editProductBrand").addEventListener("input", brandSearch);
  qs("#productCategory").addEventListener("input", categorySearch);
  qs("#editProductCategory").addEventListener("input", categorySearch);
  qs("#productTrendyolCategory").addEventListener("input", categoryAttributeSearch);
  qs("#editProductTrendyolCategory").addEventListener("input", categoryAttributeSearch);
  qs("#rebalanceStock").addEventListener("click", () => toast("Stok rezervleri kanallar arasında dengelendi."));
  qs("#applyPricing").addEventListener("click", () => {
    renderPricing();
    toast("Önerilen fiyatlar yeniden hesaplandı.");
  });
  qs("#testConnections").addEventListener("click", testTrendyolOrders);
  qs("#saveConfig").addEventListener("click", saveTrendyolConfig);
  qs("#exportBtn").addEventListener("click", () => exportCsv("orders"));
  qs("#newProductBtn").addEventListener("click", () => qs("#productDialog").showModal());
  qs("#saveProductDetail").addEventListener("click", (event) => {
    event.preventDefault();
    saveProductDetail();
  });
  qs("#editProductImageFile").addEventListener("change", (event) => {
    uploadEditedProductImage(event.target.files[0]);
  });
  qs("#imageEditorFile").addEventListener("change", (event) => {
    uploadImageEditorFile(event.target.files[0]);
  });
  qs("#saveImageEditor").addEventListener("click", (event) => {
    event.preventDefault();
    saveImageEditor();
  });
  qs("#addImageEditor").addEventListener("click", (event) => {
    event.preventDefault();
    addImageEditor();
  });
  qs("#openImageProductDetail").addEventListener("click", (event) => {
    event.preventDefault();
    const sku = qs("#imageEditorSku").value;
    qs("#imageEditorDialog").close();
    openProductDetail(sku);
  });
  qs("#sendTrendyolStock").addEventListener("click", (event) => {
    event.preventDefault();
    sendTrendyolProductUpdate("stock");
  });
  qs("#sendTrendyolPrice").addEventListener("click", (event) => {
    event.preventDefault();
    sendTrendyolProductUpdate("price");
  });
  qs("#sendTrendyolContent").addEventListener("click", (event) => {
    event.preventDefault();
    sendTrendyolProductUpdate("content");
  });
  qs("#createProduct").addEventListener("click", (event) => {
    event.preventDefault();
    const commissionRate = parseNumberInput(qs("#productCommission").value, 0);
    const product = applyProductCommission({
      name: qs("#productName").value || "Yeni Ürün",
      sku: qs("#productSku").value || `SKU-${Date.now()}`,
      barcode: qs("#productBarcode").value,
      brand: qs("#productBrand").value,
      brandId: qs("#productBrandId").value,
      category: qs("#productCategory").value,
      trendyolCategory: qs("#productTrendyolCategory").value,
      trendyolAttributes: collectTrendyolAttributes("product"),
      stock: Number(qs("#productStock").value || 0),
      reserved: 0,
      min: Number(qs("#productMinStock").value || 5),
      cost: parseNumberInput(qs("#productCost").value, 0),
      price: Number(qs("#productPrice").value || 0),
      desi: Number(qs("#productDesi").value || 1),
      weight: Number(qs("#productWeight").value || 0),
      vat: Number(qs("#productVat").value || 20),
      commissionRate,
      manualCommission: commissionRate > 0,
      cargo: qs("#productCargo").value,
      image: qs("#productImage").value,
      images: [qs("#productImage").value].filter(Boolean),
      imageSeoNames: [slugifySeoName(qs("#productName").value || qs("#productSku").value || "yeni-urun")],
      keywords: qs("#productKeywords").value,
      description: qs("#productDescription").value,
      active: qs("#productActive").checked,
      channels: qsa('input[name="productChannels"]:checked').map((item) => item.value)
    });
    saveManualCommission(product);
    saveManualCost(product);
    state.products.push(product);
    qs("#productDialog").close();
    renderAll();
    toast("Ürün eklendi.");
  });

  ["#costInput", "#marginInput", "#shippingInput"].forEach((selector) => {
    qs(selector).addEventListener("input", calculatePrice);
  });

  qs("#profitChannel").addEventListener("change", (event) => {
    const selected = event.target.selectedOptions[0];
    qs("#commissionInput").value = selected.dataset.commission;
    updateProfitShippingFromBarem();
    calculateProfit();
  });

  ["#salePriceInput", "#profitCargoCarrier"].forEach((selector) => {
    qs(selector).addEventListener("input", () => {
      updateProfitShippingFromBarem();
      calculateProfit();
    });
  });

  [
    "#purchaseVatIncludedInput",
    "#profitShippingInput",
    "#packingInput",
    "#serviceFeeInput",
    "#paymentFeeInput",
    "#transactionFeeInput",
    "#adCostInput",
    "#commissionInput",
    "#vatInput",
    "#withholdingInput",
    "#otherCostInput",
    "#quantityInput"
  ].forEach((selector) => {
    qs(selector).addEventListener("input", calculateProfit);
  });

  qs("#globalSearch").addEventListener("input", (event) => {
    state.searchTerm = event.target.value.trim();
    renderOrders();
    renderOrderProfitModule();
    renderProducts();
    renderPricing();
    renderCommissionTariffs();
    if (state.searchTerm.length >= 2) {
      const productCount = state.products.filter((product) => matchesSearch(product, ["sku", "barcode", "name", "brand", "category", "trendyolCategory", "keywords"])).length;
      const orderCount = state.orders.filter((order) => matchesSearch(order, ["id", "channel", "cargo", "customer", "product", "barcode", "sku", "status"])).length;
      toast(`${productCount} ürün, ${orderCount} sipariş bulundu.`);
    }
  });
}

hydrateCommissionTariffs();
hydrateWeeklyCommissionState();
renderAll();
bindEvents();
initAuth();
switchView(getSavedView());
loadSavedWeeklyCommissionImport({ silent: true });
updateProfitShippingFromBarem();
calculateProfit();
checkBackendStatus();
refreshVisitorStats({ silent: true });
setInterval(() => refreshVisitorStats({ silent: true }), 5000);
