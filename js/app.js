/**
 * DAHAGA! - Interactive Catalog Controller
 * ----------------------------------------
 * Mengatur:
 * 1. Hero Flavor Switcher (Swipe layar HP, Drag mouse laptop, panah keyboard, & circular dock)
 * 2. Efek 3D Parallax pada garnis melayang saat kursor bergerak di desktop
 * 3. Kalkulator/Simulator Selera (Ukuran S/L, Harga Member, Level Manis 0%-100%, Cream Cheese)
 * 4. Render Katalog Lengkap THE MENU (#D6D1C0 di atas #FFFFFF) + Filter Kategori
 * 5. Panduan Sweetness Level interaktif, Kinetic Marquee, & Scroll Reveal
 */

(function () {
  const menus = window.DAHAGA_MENUS || [];
  const config = window.DAHAGA_CONFIG || {};
  const visuals = window.DahagaVisuals;

  if (!menus.length || !visuals) return;

  // State Aktif
  let currentIndex = 0;
  let simState = {
    size: "L", // "S" atau "L"
    isMember: false,
    sweetness: 50,
    withCreamCheese: false
  };

  // Format angka ke Rupiah (contoh: Rp. 10.000)
  function formatRupiah(num) {
    return "Rp. " + Number(num).toLocaleString("id-ID");
  }

  // Elemen DOM Utama
  const els = {
    header: document.querySelector(".site-header"),
    navMascot: document.getElementById("nav-mascot"),
    memberMascot: document.getElementById("member-mascot-slot"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileDrawer: document.getElementById("mobile-drawer"),

    // Hero
    heroWatermark: document.getElementById("hero-watermark"),
    heroInfoCol: document.getElementById("hero-info-col"),
    heroIndex: document.getElementById("hero-index"),
    heroSeriesTag: document.getElementById("hero-series-tag"),
    heroBadgePill: document.getElementById("hero-badge-pill"),
    heroTitle: document.getElementById("hero-drink-title"),
    heroMood: document.getElementById("hero-mood-line"),
    heroDesc: document.getElementById("hero-drink-desc"),
    heroNotes: document.getElementById("hero-notes"),
    heroPriceStrip: document.getElementById("hero-price-strip"),
    heroStage: document.getElementById("hero-stage"),
    heroCupHolder: document.getElementById("hero-cup-holder"),
    heroGarnishes: document.getElementById("hero-garnishes"),
    heroPrev: document.getElementById("hero-prev"),
    heroNext: document.getElementById("hero-next"),
    dockCurrent: document.getElementById("dock-current"),
    dockThumbs: document.getElementById("hero-dock-thumbs"),

    // Simulator Kanan
    simSizeGroup: document.getElementById("spec-size-group"),
    simSizeOptions: document.getElementById("sim-size-options"),
    simMemberOptions: document.getElementById("sim-member-options"),
    simSweetOptions: document.getElementById("sim-sweet-options"),
    simSweetLabel: document.getElementById("sim-sweet-label"),
    simAddonBtn: document.getElementById("sim-addon-btn"),
    simTotalPrice: document.getElementById("sim-total-price"),
    simPriceNote: document.getElementById("sim-price-note"),

    // Katalog Menu & Bento
    menuGrid: document.getElementById("menu-grid"),
    filterBtns: document.querySelectorAll(".filter-btn"),
    meterTrackFill: document.getElementById("meter-track-fill"),
    meterStops: document.querySelectorAll(".meter-stop"),
    bentoSweetDesc: document.getElementById("bento-sweet-desc"),

    // Marquee & Modal
    marqueeRow1: document.getElementById("marquee-row-1"),
    marqueeRow1Clone: document.getElementById("marquee-row-1-clone"),
    modal: document.getElementById("detail-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalCupPreview: document.getElementById("modal-cup-preview"),
    modalSeriesPill: document.getElementById("modal-series-pill"),
    modalTitle: document.getElementById("modal-title"),
    modalDesc: document.getElementById("modal-desc"),
    modalPrices: document.getElementById("modal-prices"),
    modalToShowcase: document.getElementById("modal-to-showcase")
  };

  /* ================= 1. INISIALISASI MASKOT & DOCK ================= */
  function initBrandVisuals() {
    if (els.navMascot) {
      els.navMascot.innerHTML = visuals.getMascotSVG({ compact: false, idPrefix: "navm" });
    }
    if (els.memberMascot) {
      els.memberMascot.innerHTML = visuals.getMascotSVG({ compact: false, idPrefix: "memm" });
    }

    // Render 11 lingkaran pemilih rasa di bagian bawah Hero
    els.dockThumbs.innerHTML = menus
      .map(
        (m, idx) => `
        <button
          type="button"
          class="dock-thumb-btn ${idx === 0 ? "active" : ""}"
          data-idx="${idx}"
          role="tab"
          aria-selected="${idx === 0}"
          aria-label="Pilih ${m.name}"
          title="${m.name}"
        >
          ${visuals.getDrinkCupSVG(m, "dock-" + idx)}
        </button>
      `
      )
      .join("");

    els.dockThumbs.addEventListener("click", (e) => {
      const btn = e.target.closest(".dock-thumb-btn");
      if (!btn) return;
      const targetIdx = Number(btn.dataset.idx);
      if (targetIdx === currentIndex) return;
      const dir = targetIdx > currentIndex ? "next" : "prev";
      selectHeroDrink(targetIdx, dir);
    });
  }

  /* ================= 2. UPDATE HERO FLAVOR SHOWCASE ================= */
  function selectHeroDrink(index, direction = "next") {
    const total = menus.length;
    currentIndex = ((index % total) + total) % total;
    const item = menus[currentIndex];

    // Set variabel warna aksen rasa pada CSS root
    document.documentElement.style.setProperty("--flavor-accent", item.accent);
    document.documentElement.style.setProperty("--flavor-soft", item.accentSoft);

    // Animasi Watermark Raksasa Kinetik
    els.heroWatermark.classList.remove("anim-next", "anim-prev");
    void els.heroWatermark.offsetWidth; // trigger reflow agar animasi selalu berputar mulus
    els.heroWatermark.textContent = item.watermark;
    els.heroWatermark.classList.add(direction === "prev" ? "anim-prev" : "anim-next");

    // Animasi Teks Kiri
    els.heroInfoCol.classList.remove("text-enter");
    void els.heroInfoCol.offsetWidth;
    els.heroInfoCol.classList.add("text-enter");

    els.heroIndex.textContent = item.number;
    els.heroSeriesTag.textContent = item.categoryLabel;
    els.heroBadgePill.textContent = item.badge;
    els.heroTitle.textContent = item.name;
    if (window.DahagaAnimations) {
      window.DahagaAnimations.animateHeroTitle(els.heroTitle);
    }
    els.heroMood.textContent = item.moodLine;
    els.heroDesc.textContent = item.description;

    els.heroNotes.innerHTML = item.notes
      .map((n) => `<span class="note-tag">${n}</span>`)
      .join("");

    // Render Harga Katalog di Kiri Hero
    if (item.hasSizes) {
      els.heroPriceStrip.innerHTML = `
        <div class="price-chip-card">
          <small>Ukuran S (Small)</small>
          <strong>${formatRupiah(item.priceS)}</strong>
        </div>
        <div class="price-chip-card">
          <small>Ukuran L (Large)</small>
          <strong>${formatRupiah(item.priceL)}</strong>
        </div>
        ${
          item.memberPriceL
            ? `
          <div class="price-chip-card is-member">
            <small>Harga Member (L)</small>
            <strong>${formatRupiah(item.memberPriceL)}</strong>
          </div>
        `
            : ""
        }
      `;
    } else {
      els.heroPriceStrip.innerHTML = `
        <div class="price-chip-card">
          <small>Harga Reguler</small>
          <strong>${formatRupiah(item.priceRegular)}</strong>
        </div>
        ${
          item.memberPriceRegular
            ? `
          <div class="price-chip-card is-member">
            <small>Harga Member</small>
            <strong>${formatRupiah(item.memberPriceRegular)}</strong>
          </div>
        `
            : ""
        }
      `;
    }

    // Render & Animasi Cup Utama
    els.heroCupHolder.classList.remove("cup-enter-next", "cup-enter-prev");
    els.heroCupHolder.innerHTML = visuals.getDrinkCupSVG(item, "hero-active");
    void els.heroCupHolder.offsetWidth;
    els.heroCupHolder.classList.add(
      direction === "prev" ? "cup-enter-prev" : "cup-enter-next"
    );

    // Render & Animasi Garnis Melayang
    const garnishSlots = els.heroGarnishes.querySelectorAll(".garnish-item");
    garnishSlots.forEach((slot, i) => {
      const gType = item.garnishes[i % item.garnishes.length];
      slot.classList.remove("garnish-burst");
      slot.innerHTML = visuals.getGarnishSVG(gType);
      void slot.offsetWidth;
      slot.classList.add("garnish-burst");
    });

    // Update Dock Thumbnail Bawah
    els.dockCurrent.textContent = item.number;
    const dockBtns = els.dockThumbs.querySelectorAll(".dock-thumb-btn");
    dockBtns.forEach((btn, idx) => {
      const isActive = idx === currentIndex;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    // Sinkronkan Kartu Simulasi Selera di Kanan
    syncSimulatorWithActiveDrink();
  }

  /* ================= 3. SIMULATOR HARGA & SELERA ================= */
  function syncSimulatorWithActiveDrink() {
    const item = menus[currentIndex];

    // Atur tombol Ukuran S/L (Tea Series punya S & L, Coffee Series ukuran Regular)
    if (item.hasSizes) {
      els.simSizeOptions.innerHTML = `
        <button type="button" class="spec-pill ${simState.size === "S" ? "active" : ""}" data-size="S">S (Small)</button>
        <button type="button" class="spec-pill ${simState.size === "L" ? "active" : ""}" data-size="L">L (Large)</button>
      `;
    } else {
      els.simSizeOptions.innerHTML = `
        <button type="button" class="spec-pill active" data-size="REG" style="grid-column: 1 / -1;">Regular Iced Cup</button>
      `;
    }

    // Cek ketersediaan harga Member pada varian & ukuran terpilih
    const hasMemberDiscount = item.hasSizes
      ? Boolean(item.memberPriceL) && simState.size === "L"
      : Boolean(item.memberPriceRegular);

    const memberBtns = els.simMemberOptions.querySelectorAll(".spec-pill");
    const regBtn = memberBtns[0];
    const memBtn = memberBtns[1];

    if (!hasMemberDiscount && simState.isMember) {
      // Jika user sedang pilih S di Tea Series atau pilih Thai Tea / Americano
      memBtn.disabled = !item.memberPriceL && !item.memberPriceRegular;
    } else {
      memBtn.disabled = false;
    }

    regBtn.classList.toggle("active", !simState.isMember);
    memBtn.classList.toggle("active", simState.isMember);

    // Hitung Estimasi Harga
    let basePrice = 0;
    let noteParts = [];

    if (item.hasSizes) {
      if (simState.size === "S") {
        basePrice = item.priceS;
        noteParts.push("Ukuran Small");
        if (simState.isMember && item.memberPriceL) {
          noteParts.push("Member berlaku di ukuran L");
        }
      } else {
        if (simState.isMember && item.memberPriceL) {
          basePrice = item.memberPriceL;
          noteParts.push("Ukuran Large • Harga Member");
        } else {
          basePrice = item.priceL;
          noteParts.push("Ukuran Large • Reguler");
        }
      }
    } else {
      if (simState.isMember && item.memberPriceRegular) {
        basePrice = item.memberPriceRegular;
        noteParts.push("Harga Spesial Member");
      } else {
        basePrice = item.priceRegular;
        noteParts.push("Harga Reguler");
      }
    }

    if (simState.withCreamCheese) {
      basePrice += config.addOn.price;
      noteParts.push("+ Cream Cheese");
    }

    els.simTotalPrice.textContent = formatRupiah(basePrice);
    els.simPriceNote.textContent = noteParts.join(" • ");
  }

  function initSimulatorEvents() {
    els.simSizeOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".spec-pill");
      if (!btn || btn.dataset.size === "REG") return;
      simState.size = btn.dataset.size;
      syncSimulatorWithActiveDrink();
    });

    els.simMemberOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".spec-pill");
      if (!btn || btn.disabled) return;
      simState.isMember = btn.dataset.member === "true";
      // Jika pilih member pada Tea Series yang punya promo L, otomatis arahkan ke ukuran L
      const item = menus[currentIndex];
      if (simState.isMember && item.hasSizes && item.memberPriceL) {
        simState.size = "L";
      }
      syncSimulatorWithActiveDrink();
    });

    els.simSweetOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".sweet-chip");
      if (!btn) return;
      const val = Number(btn.dataset.sweet);
      simState.sweetness = val;
      els.simSweetOptions.querySelectorAll(".sweet-chip").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.sweet) === val);
      });
      const found = config.sweetnessLevels.find((s) => s.percent === val);
      els.simSweetLabel.textContent = found
        ? `${found.percent}% • ${found.label}`
        : `${val}%`;
    });

    els.simAddonBtn.addEventListener("click", () => {
      simState.withCreamCheese = !simState.withCreamCheese;
      els.simAddonBtn.classList.toggle("active", simState.withCreamCheese);
      els.simAddonBtn.setAttribute("aria-pressed", String(simState.withCreamCheese));
      syncSimulatorWithActiveDrink();
    });
  }

  /* ================= 4. SWIPE HP, DRAG MOUSE & PARALLAX 3D ================= */
  function initHeroInteractions() {
    els.heroPrev.addEventListener("click", () => selectHeroDrink(currentIndex - 1, "prev"));
    els.heroNext.addEventListener("click", () => selectHeroDrink(currentIndex + 1, "next"));

    // Keyboard Panah Kiri / Kanan
    document.addEventListener("keydown", (e) => {
      if (els.modal.classList.contains("open")) {
        if (e.key === "Escape") closeDetailModal();
        return;
      }
      if (e.key === "ArrowRight") selectHeroDrink(currentIndex + 1, "next");
      if (e.key === "ArrowLeft") selectHeroDrink(currentIndex - 1, "prev");
    });

    // Touch Swipe (HP) & Pointer Drag (Desktop) dengan Live Drag Feedback
    let startX = 0;
    let startY = 0;
    let isDragging = false;

    function applyDragPreview(dx) {
      const clamped = Math.max(-65, Math.min(65, dx * 0.35));
      const rot = clamped * 0.12;
      const svg = els.heroCupHolder.querySelector(".drink-cup-svg");
      if (svg) {
        svg.style.transform = `translateX(${clamped}px) rotate(${rot}deg)`;
      }
    }

    function resetDragPreview() {
      const svg = els.heroCupHolder.querySelector(".drink-cup-svg");
      if (svg) {
        svg.style.transform = "";
      }
    }

    els.heroStage.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
      },
      { passive: true }
    );

    els.heroStage.addEventListener(
      "touchmove",
      (e) => {
        if (!isDragging) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (Math.abs(dx) > Math.abs(dy)) {
          applyDragPreview(dx);
        }
      },
      { passive: true }
    );

    els.heroStage.addEventListener(
      "touchend",
      (e) => {
        if (!isDragging) return;
        isDragging = false;
        resetDragPreview();
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) selectHeroDrink(currentIndex + 1, "next");
          else selectHeroDrink(currentIndex - 1, "prev");
        }
      },
      { passive: true }
    );

    els.heroStage.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      startX = e.clientX;
      isDragging = true;
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      applyDragPreview(e.clientX - startX);
    });

    window.addEventListener("mouseup", (e) => {
      if (!isDragging) return;
      isDragging = false;
      resetDragPreview();
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) selectHeroDrink(currentIndex + 1, "next");
        else selectHeroDrink(currentIndex - 1, "prev");
      }
    });

    // Efek 3D Parallax Halus Saat Kursor Bergerak di Desktop
    const heroSection = document.getElementById("showcase");
    heroSection.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 900) return;
      const rect = heroSection.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      const garnishItems = els.heroGarnishes.querySelectorAll(".garnish-item");
      garnishItems.forEach((g) => {
        const depth = Number(g.dataset.depth || 20);
        const tx = relX * depth;
        const ty = relY * depth;
        g.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    });

    heroSection.addEventListener("mouseleave", () => {
      const garnishItems = els.heroGarnishes.querySelectorAll(".garnish-item");
      garnishItems.forEach((g) => {
        g.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  /* ================= 5. RENDER KATALOG LENGKAP "THE MENU" ================= */
  function renderCatalogGrid(filterCategory = "all", isFilterSwitch = false) {
    const filtered =
      filterCategory === "all"
        ? menus
        : menus.filter((m) => m.category === filterCategory);

    els.menuGrid.innerHTML = filtered
      .map((item) => {
        const priceHTML = item.hasSizes
          ? `
            <div class="reg-prices">
              <span class="price-line"><span class="size-code">S</span> ${formatRupiah(item.priceS)}</span>
              <span class="price-line"><span class="size-code">L</span> ${formatRupiah(item.priceL)}</span>
            </div>
            ${
              item.memberLabel
                ? `
                <div class="member-price-box">
                  <span>MEMBER</span>
                  <strong>${item.memberLabel}</strong>
                </div>
              `
                : ""
            }
          `
          : `
            <div class="reg-prices">
              <span class="price-line">${formatRupiah(item.priceRegular)}</span>
            </div>
            ${
              item.memberLabel
                ? `
                <div class="member-price-box">
                  <span>MEMBER</span>
                  <strong>${item.memberLabel}</strong>
                </div>
              `
                : ""
            }
          `;

        return `
          <article class="menu-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Lihat detail ${item.name}">
            <span class="card-bg-watermark" aria-hidden="true">${item.watermark}</span>

            <div class="card-top-badges">
              <span class="card-series-pill">${item.categoryLabel}</span>
              ${
                item.memberLabel
                  ? `<span class="card-member-tag">MEMBER PROMO</span>`
                  : `<span class="card-series-pill">${item.badge}</span>`
              }
            </div>

            <div class="card-visual-stage">
              <div class="card-mini-garnish left" aria-hidden="true">
                ${visuals.getGarnishSVG(item.garnishes[0])}
              </div>
              <div class="card-cup-wrap">
                ${visuals.getDrinkCupSVG(item, "card")}
              </div>
              <div class="card-mini-garnish right" aria-hidden="true">
                ${visuals.getGarnishSVG(item.garnishes[1])}
              </div>
            </div>

            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-drink-name">${item.name}</h3>
                <span class="card-num-label">${item.number}</span>
              </div>

              <p class="card-desc">${item.description}</p>

              <div class="card-price-panel">
                ${priceHTML}
              </div>

              <div class="card-footer-action">
                <span>Lihat Detail &amp; Showcase</span>
                <span class="card-action-pill">&nearr;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Aktifkan animasi masuk & spring hover Motion pada setiap kartu menu
    if (window.DahagaAnimations) {
      window.DahagaAnimations.bindMenuCards(els.menuGrid, isFilterSwitch);
    }
  }

  function initCatalogInteractions() {
    // Filter Kategori (Semua / Tea Series / Coffee Series)
    els.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        els.filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCatalogGrid(btn.dataset.filter, true);
      });
    });

    // Klik Kartu Menu -> Buka Modal Detail Ringkas (atau tampilkan ke Showcase)
    els.menuGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".menu-card");
      if (!card) return;
      openDetailModal(card.dataset.id);
    });

    els.menuGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".menu-card");
        if (!card) return;
        e.preventDefault();
        openDetailModal(card.dataset.id);
      }
    });
  }

  /* ================= 6. MODAL DETAIL RINGKAS ================= */
  let modalTargetIndex = 0;

  function openDetailModal(menuId) {
    const idx = menus.findIndex((m) => m.id === menuId);
    if (idx === -1) return;
    modalTargetIndex = idx;
    const item = menus[idx];

    els.modalCupPreview.innerHTML = visuals.getDrinkCupSVG(item, "modal");
    els.modalSeriesPill.textContent = `${item.number} • ${item.categoryLabel}`;
    els.modalTitle.textContent = item.name;
    els.modalDesc.textContent = item.description;

    if (item.hasSizes) {
      els.modalPrices.innerHTML = `
        <div class="reg-prices">
          <span class="price-line"><span class="size-code">S</span> ${formatRupiah(item.priceS)}</span>
          <span class="price-line"><span class="size-code">L</span> ${formatRupiah(item.priceL)}</span>
        </div>
        ${
          item.memberLabel
            ? `<div class="member-price-box"><span>HARGA MEMBER</span><strong>${item.memberLabel}</strong></div>`
            : ""
        }
      `;
    } else {
      els.modalPrices.innerHTML = `
        <div class="reg-prices">
          <span class="price-line">Reguler: ${formatRupiah(item.priceRegular)}</span>
        </div>
        ${
          item.memberLabel
            ? `<div class="member-price-box"><span>HARGA MEMBER</span><strong>${item.memberLabel}</strong></div>`
            : ""
        }
      `;
    }

    els.modal.classList.add("open");
    els.modal.setAttribute("aria-hidden", "false");
    if (window.DahagaAnimations) {
      window.DahagaAnimations.setScrollLocked(true);
    }
  }

  function closeDetailModal() {
    els.modal.classList.remove("open");
    els.modal.setAttribute("aria-hidden", "true");
    if (window.DahagaAnimations) {
      window.DahagaAnimations.setScrollLocked(false);
    }
  }

  function initModalEvents() {
    els.modalCloseBtn.addEventListener("click", closeDetailModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeDetailModal();
    });
    els.modalToShowcase.addEventListener("click", () => {
      closeDetailModal();
      selectHeroDrink(modalTargetIndex, "next");
      if (window.DahagaAnimations) {
        window.DahagaAnimations.scrollTo("#showcase");
      } else {
        document.getElementById("showcase").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  /* ================= 7. BENTO SWEETNESS METER & MARQUEE ================= */
  function initBentoAndMarquee() {
    // Sweetness Level Meter (0% - 100%)
    els.meterStops.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const info = config.sweetnessLevels[idx];
        if (!info) return;

        els.meterStops.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        els.meterTrackFill.style.width = `${info.percent}%`;
        els.bentoSweetDesc.innerHTML = `<strong>${info.percent}% (${info.label}):</strong> ${info.desc}`;
      });
    });

    // Kinetic Flavor Marquee
    const marqueeHTML = menus
      .map(
        (m, i) => `
        <span class="marquee-word ${i % 2 === 1 ? "outlined" : ""}">${m.name}</span>
        <span class="marquee-star" aria-hidden="true">&#10022;</span>
      `
      )
      .join("");

    els.marqueeRow1.innerHTML = marqueeHTML;
    els.marqueeRow1Clone.innerHTML = marqueeHTML;
  }

  /* ================= 8. NAVBAR, MOBILE DRAWER & SCROLL REVEAL ================= */
  function initNavigationAndScroll() {
    // Toggle Menu HP
    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = els.mobileDrawer.classList.toggle("open");
      els.mobileMenuBtn.classList.toggle("open", isOpen);
      els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      els.mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    els.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileDrawer.classList.remove("open");
        els.mobileMenuBtn.classList.remove("open");
      });
    });

    // Efek bayangan navbar saat di-scroll
    window.addEventListener(
      "scroll",
      () => {
        els.header.classList.toggle("scrolled", window.scrollY > 16);
      },
      { passive: true }
    );
  }

  /* ================= JALANKAN SEMUA MODUL ================= */
  initBrandVisuals();
  initSimulatorEvents();
  initHeroInteractions();
  renderCatalogGrid("all", false);
  initCatalogInteractions();
  initModalEvents();
  initBentoAndMarquee();
  initNavigationAndScroll();
  if (window.DahagaAnimations) {
    window.DahagaAnimations.initAll();
  }
  selectHeroDrink(0, "next");
})();
