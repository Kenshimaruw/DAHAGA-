/**
 * DAHAGA! - Data Katalog Menu, Kustomisasi & Link Resmi
 * -----------------------------------------------------
 * File ini dipisahkan secara khusus agar kamu mudah mengubah harga,
 * menambah menu baru, atau mengganti link sosial media kapan saja.
 */

window.DAHAGA_CONFIG = {
  brandName: "DAHAGA!",
  tagline: "STAY IN A GOOD MOOD EVERYDAY",
  membership: {
    registerPrice: "Rp 5.000",
    registerPriceFull: "Rp. 5.000,00",
    duration: "3 Bulan",
    highlight: "Hemat hingga Rp 6.000 per cup!",
    description:
      "Daftar member DAHAGA! mulai dari Rp. 5.000,00 saja dan berlaku selama 3 bulan penuh. Nikmati potongan spesial untuk ukuran Large di Tea Series serta harga super hemat di Coffee Series."
  },
  addOn: {
    name: "Cream Cheese",
    price: 3000,
    priceLabel: "Rp. 3.000",
    description: "Topping krim keju gurih lembut yang bikin tiap tegukan makin creamy."
  },
  sizes: [
    { code: "S", name: "Small", desc: "Pas untuk teman santai ringan" },
    { code: "L", name: "Large", desc: "Puas maksimal + bisa pakai Harga Member!" }
  ],
  sweetnessLevels: [
    { percent: 0, label: "No Sugar", desc: "Tanpa tambahan gula, murni rasa teh & kopi asli" },
    { percent: 25, label: "Less Sugar", desc: "Manis tipis yang ringan dan segar di tenggorokan" },
    { percent: 50, label: "Normal", desc: "Takaran pas rekomendasi barista DAHAGA!" },
    { percent: 75, label: "Sweet", desc: "Manis legit penambah semangat harianmu" },
    { percent: 100, label: "Very Sweet", desc: "Manis maksimal untuk mood booster penuh" }
  ],
  links: {
    instagram: "https://www.instagram.com/dahaga_indonesia?lqvp=Y3Q3aXlvNnNmcDh2",
    instagramHandle: "@dahaga_indonesia",
    shopeefood:
      "https://shopee.co.id/universal-link/now-food/shop/22670815?deep_and_deferred=1&shareChannel=copy_link",
    grabfood: "https://app.grab.com/s/aX7MXNPm"
  }
};

window.DAHAGA_MENUS = [
  // ================= TEA SERIES (6 MENU) =================
  {
    id: "thai-tea",
    number: "01",
    name: "Thai Tea",
    watermark: "THAI TEA",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "KLASIK OTENTIK PENYEGAR MOOD.",
    description:
      "Seduhan daun teh hitam khas Thailand berpadu susu kental creamy yang harum, pekat, dan menyegarkan di setiap tegukan.",
    notes: ["AUTHENTIC THAI TEA", "CREAMY MILK", "ICE COLD"],
    hasSizes: true,
    priceS: 8000,
    priceL: 10000,
    memberPriceL: null,
    memberLabel: null,
    badge: "Best Value",
    accent: "#D96226",
    accentSoft: "rgba(217, 98, 38, 0.16)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#B84014",
      liquidMid: "#E06928",
      liquidTop: "#F09B59",
      foamColor: "#FAF3E8",
      swirlColor: "#FCE8CF",
      topping: "none"
    },
    garnishes: ["tea-leaf", "ice-cube", "milk-splash", "tea-leaf-2"]
  },
  {
    id: "green-tea",
    number: "02",
    name: "Green Tea",
    watermark: "GREEN TEA",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "TENANG, SEGAR, DAN CREAMY.",
    description:
      "Aroma teh hijau pilihan yang wangi dan lembut, diracik dengan lapisan susu creamy untuk sensasi segar yang menenangkan pikiran.",
    notes: ["AROMATIC GREEN TEA", "VELVETY FOAM", "FRESH"],
    hasSizes: true,
    priceS: 10000,
    priceL: 12000,
    memberPriceL: 10000,
    memberLabel: "L Rp. 10.000",
    badge: "Favorit",
    accent: "#5C8A38",
    accentSoft: "rgba(92, 138, 56, 0.16)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#4D762B",
      liquidMid: "#78A447",
      liquidTop: "#A9C878",
      foamColor: "#F7F8F0",
      swirlColor: "#EBF2DC",
      topping: "none"
    },
    garnishes: ["tea-leaf", "ice-cube", "milk-splash", "tea-leaf-2"]
  },
  {
    id: "milk-tea",
    number: "03",
    name: "Milk Tea",
    watermark: "MILK TEA",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "LEMBUTNYA BIKIN NAGIH SETIAP HARI.",
    description:
      "Perpaduan harmonis teh pilihan dan susu lembut dengan rasa manis-harum seimbang yang selalu cocok menemani aktivitasmu.",
    notes: ["BLACK TEA", "SILKY MILK", "SMOOTH"],
    hasSizes: true,
    priceS: 10000,
    priceL: 12000,
    memberPriceL: 10000,
    memberLabel: "L Rp. 10.000",
    badge: "Classic",
    accent: "#B47445",
    accentSoft: "rgba(180, 116, 69, 0.16)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#8F542E",
      liquidMid: "#BA7D4F",
      liquidTop: "#D9A87E",
      foamColor: "#FBF6EE",
      swirlColor: "#F3E5D3",
      topping: "none"
    },
    garnishes: ["ice-cube", "milk-splash", "tea-leaf", "ice-cube-2"]
  },
  {
    id: "taro",
    number: "04",
    name: "Taro",
    watermark: "SWEET TARO",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "UNGU MANIS YANG DREAMY & LEMBUT.",
    description:
      "Rasa taro khas yang manis gurih dengan tekstur super creamy dan warna ungu pastel cantik yang langsung menaikkan mood.",
    notes: ["CREAMY TARO", "VANILLA HINT", "VELVETY"],
    hasSizes: true,
    priceS: 10000,
    priceL: 12000,
    memberPriceL: 10000,
    memberLabel: "L Rp. 10.000",
    badge: "Mood Booster",
    accent: "#7D5BA6",
    accentSoft: "rgba(125, 91, 166, 0.17)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#5E3F85",
      liquidMid: "#8967B3",
      liquidTop: "#B79CD9",
      foamColor: "#F8F5FC",
      swirlColor: "#EAE0F7",
      topping: "none"
    },
    garnishes: ["taro-cube", "ice-cube", "milk-splash", "taro-cube-2"]
  },
  {
    id: "milo",
    number: "05",
    name: "Milo",
    watermark: "CHOCO MILO",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "COKELAT MALT PENUH ENERGI.",
    description:
      "Kelezatan cokelat malt yang kental, dingin, dan berlapis krim susu lembut di atasnya—nostalgia manis yang menyegarkan dahaga.",
    notes: ["CHOCO MALT", "RICH & CREAMY", "ICY"],
    hasSizes: true,
    priceS: 10000,
    priceL: 12000,
    memberPriceL: 10000,
    memberLabel: "L Rp. 10.000",
    badge: "Kids & All-Time Fav",
    accent: "#75462D",
    accentSoft: "rgba(117, 70, 45, 0.17)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#542E1B",
      liquidMid: "#7D4C33",
      liquidTop: "#A6765B",
      foamColor: "#F7F1EA",
      swirlColor: "#E6D5C5",
      topping: "milo-dust"
    },
    garnishes: ["choco-chunk", "ice-cube", "milk-splash", "ice-cube-2"]
  },
  {
    id: "oreo",
    number: "06",
    name: "Oreo",
    watermark: "COOKIES OREO",
    category: "tea",
    categoryLabel: "TEA SERIES",
    moodLine: "CRUNCHY BISKUIT DALAM BALUTAN KRIM.",
    description:
      "Paduan susu krim lembut dengan taburan remahan biskuit Oreo asli yang melimpah di bagian atas—renyah sekaligus lumer di mulut.",
    notes: ["CRUSHED OREO", "COOKIES & CREAM", "CRUNCHY TOP"],
    hasSizes: true,
    priceS: 10000,
    priceL: 12000,
    memberPriceL: 10000,
    memberLabel: "L Rp. 10.000",
    badge: "Best Seller",
    accent: "#474342",
    accentSoft: "rgba(71, 67, 66, 0.15)",
    cupStyle: {
      type: "tea",
      liquidBottom: "#38312F",
      liquidMid: "#5D5350",
      liquidTop: "#8B807C",
      foamColor: "#F6F5F3",
      swirlColor: "#DDD9D5",
      topping: "oreo-crumbs"
    },
    garnishes: ["oreo-cookie", "ice-cube", "milk-splash", "oreo-crumb"]
  },

  // ================= COFFEE SERIES (5 MENU) =================
  {
    id: "es-kopi-susu",
    number: "07",
    name: "Es Kopi Susu",
    watermark: "KOPI SUSU",
    category: "coffee",
    categoryLabel: "COFFEE SERIES",
    moodLine: "TEMAN SETIA PENJAGA FOKUS HARIANMU.",
    description:
      "Espresso bold yang diracik seimbang bersama susu segar dingin dan es batu melimpah. Creamy, mantap, dan ramah di lambung.",
    notes: ["HOUSE ESPRESSO", "FRESH MILK", "BALANCED"],
    hasSizes: false,
    priceRegular: 18000,
    memberPriceRegular: 12000,
    memberLabel: "Rp. 12.000",
    badge: "Hemat Member Rp 6rb",
    accent: "#8A522E",
    accentSoft: "rgba(138, 82, 46, 0.17)",
    cupStyle: {
      type: "coffee",
      pattern: "creamy-coffee",
      liquidBottom: "#6B3D20",
      liquidMid: "#8F5734",
      liquidTop: "#B57D56"
    },
    garnishes: ["coffee-bean", "ice-cube", "milk-splash", "coffee-bean-2"]
  },
  {
    id: "spanish-latte",
    number: "08",
    name: "Spanish Latte",
    watermark: "SPANISH",
    category: "coffee",
    categoryLabel: "COFFEE SERIES",
    moodLine: "DUA LAPISAN ESPRESSO & SUSU MANIS LEGIT.",
    description:
      "Tampilan kontras memikat antara lapisan susu kental manis lembut di bawah dengan tuangan espresso pekat harum di bagian atas.",
    notes: ["DOUBLE LAYER", "CONDENSED MILK", "BOLD ESPRESSO"],
    hasSizes: false,
    priceRegular: 18000,
    memberPriceRegular: 12000,
    memberLabel: "Rp. 12.000",
    badge: "Signature Layer",
    accent: "#6E381D",
    accentSoft: "rgba(110, 56, 29, 0.17)",
    cupStyle: {
      type: "coffee",
      pattern: "spanish-layer",
      liquidBottom: "#F4EFE8",
      liquidMid: "#8D4C28",
      liquidTop: "#3B1B0E"
    },
    garnishes: ["coffee-bean", "milk-splash", "ice-cube", "coffee-bean-2"]
  },
  {
    id: "moccachino",
    number: "09",
    name: "Moccachino",
    watermark: "MOCCACHINO",
    category: "coffee",
    categoryLabel: "COFFEE SERIES",
    moodLine: "HARMONI ESPRESSO PEKAT & COKELAT MEWAH.",
    description:
      "Pertemuan sempurna antara karakter kopi espresso yang tegas dengan cokelat premium yang lembut dan kaya rasa.",
    notes: ["ESPRESSO SHOT", "DARK COCOA", "VELVET ICE"],
    hasSizes: false,
    priceRegular: 20000,
    memberPriceRegular: 15000,
    memberLabel: "Rp. 15.000",
    badge: "Premium Blend",
    accent: "#542C22",
    accentSoft: "rgba(84, 44, 34, 0.17)",
    cupStyle: {
      type: "coffee",
      pattern: "mocha-marble",
      liquidBottom: "#381B14",
      liquidMid: "#5B3025",
      liquidTop: "#855447"
    },
    garnishes: ["coffee-bean", "choco-chunk", "ice-cube", "milk-splash"]
  },
  {
    id: "americano",
    number: "10",
    name: "Americano",
    watermark: "AMERICANO",
    category: "coffee",
    categoryLabel: "COFFEE SERIES",
    moodLine: "MURNI, SEGAR, TANPA BASA-BASI.",
    description:
      "Ekstraksi espresso pilihan yang disajikan dingin bersama air mineral murni dan es batu kristal—ringan, bersih, dan langsung menyegarkan.",
    notes: ["PURE ESPRESSO", "ZERO MILK", "CRISP & CLEAN"],
    hasSizes: false,
    priceRegular: 12000,
    memberPriceRegular: null,
    memberLabel: null,
    badge: "Low Calorie",
    accent: "#2D221E",
    accentSoft: "rgba(45, 34, 30, 0.14)",
    cupStyle: {
      type: "coffee",
      pattern: "americano-black",
      liquidBottom: "#140D0A",
      liquidMid: "#291913",
      liquidTop: "#4D2E20"
    },
    garnishes: ["coffee-bean", "ice-cube", "ice-cube-2", "coffee-bean-2"]
  },
  {
    id: "aren-latte",
    number: "11",
    name: "Aren Latte",
    watermark: "AREN LATTE",
    category: "coffee",
    categoryLabel: "COFFEE SERIES",
    moodLine: "MANIS KARAMEL GULA AREN NUSANTARA.",
    description:
      "Kopi susu creamy dengan lelehan sirup gula aren asli di dinding cup yang memberi aroma karamel hangat dan rasa manis alami.",
    notes: ["PALM SUGAR DRIZZLE", "CREAMY LATTE", "LOCAL FAVORITE"],
    hasSizes: false,
    priceRegular: 18000,
    memberPriceRegular: 12000,
    memberLabel: "Rp. 12.000",
    badge: "Best Seller Coffee",
    accent: "#9C5A25",
    accentSoft: "rgba(156, 90, 37, 0.18)",
    cupStyle: {
      type: "coffee",
      pattern: "aren-stripes",
      liquidBottom: "#733D15",
      liquidMid: "#C9935B",
      liquidTop: "#EAD3B5"
    },
    garnishes: ["aren-cube", "coffee-bean", "ice-cube", "milk-splash"]
  }
];
