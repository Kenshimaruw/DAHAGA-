# 🧋 DAHAGA! — Official Digital Menu Catalog

> **Stay In A Good Mood Everyday**

Website katalog menu digital interaktif dan responsif (HP & Desktop) untuk brand minuman **DAHAGA!**, menampilkan seluruh varian **Tea Series** dan **Coffee Series** dengan tema warna minimalis `#FFFFFF` & `#D6D1C0`.

## ✨ Fitur Utama
- **Interactive Flavor Showcase:** Eksplor 11 varian menu dengan *touch swipe* (HP), *mouse drag* & *3D garnish parallax* (Desktop), navigasi panah keyboard, serta *circular drink dock*.
- **Simulasi Racik Selera:** Cek estimasi harga Reguler & Member, pilihan ukuran (`S` / `L`), *Sweetness Level* (`0% No Sugar` – `100% Very Sweet`), dan *Add-On Cream Cheese* (`+Rp 3.000`).
- **Katalog Menu & Filter Kategori:** Tampilan kartu katalog lengkap untuk **Tea Series (6 menu)** & **Coffee Series (5 menu)** beserta informasi **Member Club** (daftar mulai Rp 5.000, berlaku 3 bulan).
- **Animasi Web Modern:**
  - **Lenis** untuk *smooth inertial scrolling* yang tersinkron dengan `gsap.ticker`
  - **GSAP + ScrollTrigger** untuk animasi judul muncul per kata (*word-by-word masked reveal*)
  - **Motion** untuk animasi *staggered card entrance* & *spring hover*
- **Direct Official Channels:** Tautan langsung ke Instagram (`@dahaga_indonesia`), ShopeeFood, dan GrabFood resmi.

## 📂 Struktur Proyek
```text
Dahaga/
├── index.html          # Struktur halaman utama katalog DAHAGA!
├── css/
│   └── style.css       # Tema warna (#FFFFFF & #D6D1C0), layout responsif, & utilitas animasi
└── js/
    ├── menu-data.js    # Data menu, harga reguler/member, level manis, & link resmi
    ├── visuals.js      # Ilustrasi vektor HD maskot, 11 varian cup, & garnis melayang
    ├── animations.js   # Integrasi Lenis, GSAP ScrollTrigger (per kata), & Motion (card)
    └── app.js          # Logika showcase interaktif, filter katalog, & simulator harga
```

## 🛠️ Teknologi
- HTML5, CSS3, Vanilla JavaScript
- [GSAP & ScrollTrigger](https://gsap.com/)
- [Motion](https://motion.dev/)
- [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
