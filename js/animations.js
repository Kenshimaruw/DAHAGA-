/**
 * DAHAGA! — Creative Motion Engine (Lenis + GSAP ScrollTrigger + Motion)
 * ----------------------------------------------------------------------
 * File ini mengatur 3 sistem animasi utama:
 * 1. LENIS: Smooth inertial scrolling yang disinkronkan dengan GSAP Ticker.
 * 2. GSAP + ScrollTrigger: Efek judul muncul per kata (word-by-word masked reveal) saat di-scroll.
 * 3. MOTION (motion.dev): Animasi masuk kartu (staggered inView) & efek pegas (spring hover / press).
 */

window.DahagaAnimations = (function () {
  let lenis = null;
  const canHover =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================================
     1. LENIS SMOOTH SCROLL + SINKRONISASI GSAP TICKER
     ========================================================================= */
  function initLenis() {
    if (prefersReducedMotion || typeof window.Lenis === "undefined") return;

    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4
    });

    const hasGSAP = typeof window.gsap !== "undefined";
    const hasST = typeof window.ScrollTrigger !== "undefined";

    if (hasGSAP && hasST) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      // Sinkronkan posisi scroll Lenis ke GSAP ScrollTrigger setiap frame
      lenis.on("scroll", window.ScrollTrigger.update);

      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // Efek kinetik halus pada Marquee mengikuti kecepatan scroll Lenis + highlight nav aktif
    const marqueeTrack = document.querySelector(".marquee-section");
    const sections = ["showcase", "menu", "kustomisasi", "member", "sosmed"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll(".main-nav .nav-link");

    lenis.on("scroll", ({ velocity, scroll }) => {
      if (marqueeTrack && hasGSAP) {
        const skew = Math.max(-4.5, Math.min(4.5, velocity * 0.12));
        window.gsap.to(marqueeTrack, {
          skewX: skew,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto"
        });
      }

      // Highlight link navigasi sesuai posisi section aktif
      const probeY = scroll + 160;
      let activeId = "showcase";
      sections.forEach((sec) => {
        if (sec.offsetTop <= probeY) {
          activeId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });
    });

    // Tangkap semua klik anchor internal (#showcase, #menu, dll.) agar meluncur mulus via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetHref = anchor.getAttribute("href");
        if (!targetHref || targetHref === "#") return;
        const targetEl =
          targetHref === "#top" ? document.body : document.querySelector(targetHref);
        if (!targetEl) return;

        e.preventDefault();
        scrollTo(targetHref === "#top" ? 0 : targetEl);
      });
    });
  }

  function scrollTo(target) {
    if (lenis) {
      lenis.scrollTo(target, {
        offset: target === 0 ? 0 : -72,
        duration: 1.2
      });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth" });
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setScrollLocked(locked) {
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }

  /* =========================================================================
     2. GSAP + SCROLLTRIGGER — JUDUL MUNCUL PER KATA SAAT DI-SCROLL
     ========================================================================= */

  /**
   * Memecah teks di dalam judul menjadi elemen per kata (.gsap-word-mask > .gsap-word)
   * sambil mempertahankan tag inline seperti <span>Rp. 5.000,00</span>.
   */
  function splitHeadingIntoWords(element) {
    if (!element || element.dataset.wordSplitDone === "true") {
      return element ? element.querySelectorAll(".gsap-word") : [];
    }

    const cleanLabel = element.textContent.trim().replace(/\s+/g, " ");
    element.setAttribute("aria-label", cleanLabel);

    function processNodes(parentNode) {
      const children = Array.from(parentNode.childNodes);
      const frag = document.createDocumentFragment();

      children.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const tokens = node.textContent.split(/(\s+)/);
          tokens.forEach((token) => {
            if (!token) return;
            if (/^\s+$/.test(token)) {
              frag.appendChild(document.createTextNode(" "));
            } else {
              const mask = document.createElement("span");
              mask.className = "gsap-word-mask";
              mask.setAttribute("aria-hidden", "true");

              const word = document.createElement("span");
              word.className = "gsap-word";
              word.textContent = token;

              mask.appendChild(word);
              frag.appendChild(mask);
            }
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const tokens = node.textContent.split(/(\s+)/);
          tokens.forEach((token) => {
            if (!token) return;
            if (/^\s+$/.test(token)) {
              frag.appendChild(document.createTextNode(" "));
            } else {
              const mask = document.createElement("span");
              mask.className = "gsap-word-mask";
              mask.setAttribute("aria-hidden", "true");

              const word = document.createElement("span");
              word.className = "gsap-word";

              const clonedInline = node.cloneNode(false);
              clonedInline.textContent = token;
              word.appendChild(clonedInline);

              mask.appendChild(word);
              frag.appendChild(mask);
            }
          });
        }
      });

      return frag;
    }

    const fragment = processNodes(element);
    element.innerHTML = "";
    element.appendChild(fragment);
    element.dataset.wordSplitDone = "true";

    return element.querySelectorAll(".gsap-word");
  }

  function initGSAPWordReveals() {
    if (
      prefersReducedMotion ||
      typeof window.gsap === "undefined" ||
      typeof window.ScrollTrigger === "undefined"
    ) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Animasi per kata pada setiap judul ber-atribut [data-gsap-words]
    const headings = document.querySelectorAll("[data-gsap-words]");
    headings.forEach((heading) => {
      const words = splitHeadingIntoWords(heading);
      if (!words.length) return;

      gsap.fromTo(
        words,
        {
          yPercent: 118,
          opacity: 0,
          rotateZ: 2.8
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 0.82,
          stagger: 0.075,
          ease: "power4.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Animasi pendamping (eyebrow & sub-deskripsi section)
    document.querySelectorAll("[data-gsap-fade]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Pastikan ukuran akurat setelah Google Fonts selesai dimuat
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        if (lenis) lenis.resize();
      });
    }
  }

  /**
   * Animasi judul utama di Hero Showcase per kata setiap berganti varian minuman
   */
  function animateHeroTitle(titleEl) {
    if (prefersReducedMotion || typeof window.gsap === "undefined" || !titleEl) return;
    delete titleEl.dataset.wordSplitDone;
    const words = splitHeadingIntoWords(titleEl);
    if (!words.length) return;

    window.gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0, rotateZ: 2.5 },
      {
        yPercent: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 0.68,
        stagger: 0.07,
        ease: "power4.out"
      }
    );
  }

  /* =========================================================================
     3. MOTION (motion.dev) — ANIMASI MASUK CARD & SPRING HOVER
     ========================================================================= */

  function bindMotionHoverAndPress(el, { onEnter, onLeave, onPressDown, onPressUp }) {
    const M = window.Motion;
    if (!M) return;

    if (canHover) {
      if (typeof M.hover === "function") {
        M.hover(el, (target) => {
          onEnter(target);
          return () => onLeave(target);
        });
      } else {
        el.addEventListener("pointerenter", () => onEnter(el));
        el.addEventListener("pointerleave", () => onLeave(el));
      }
    }

    if (onPressDown && onPressUp) {
      if (typeof M.press === "function") {
        M.press(el, (target) => {
          onPressDown(target);
          return () => onPressUp(target);
        });
      } else {
        el.addEventListener("pointerdown", () => onPressDown(el));
        el.addEventListener("pointerup", () => onPressUp(el));
        el.addEventListener("pointercancel", () => onPressUp(el));
      }
    }
  }

  /**
   * Mengikat animasi masuk (Motion.inView / Stagger) & Spring Hover pada kartu katalog THE MENU
   */
  function bindMenuCards(gridEl, isFilterSwitch = false) {
    if (!gridEl) return;
    const cards = Array.from(gridEl.querySelectorAll(".menu-card"));
    if (!cards.length) return;

    const M = window.Motion;
    if (!M || prefersReducedMotion) {
      refreshScrollMetrics();
      return;
    }

    const { animate, inView, stagger } = M;

    if (isFilterSwitch) {
      // Saat user klik tab filter (Semua / Tea Series / Coffee Series): stagger masuk seketika
      animate(
        cards,
        {
          opacity: [0, 1],
          y: [36, 0],
          scale: [0.94, 1]
        },
        {
          duration: 0.54,
          delay: typeof stagger === "function" ? stagger(0.055) : 0,
          ease: [0.22, 1, 0.36, 1]
        }
      );
    } else {
      // Saat halaman pertama kali di-scroll: masing-masing kartu muncul saat masuk layar (inView)
      cards.forEach((card, idx) => {
        card.style.opacity = "0";
        inView(
          card,
          () => {
            const cols =
              window.innerWidth > 1080 ? 3 : window.innerWidth > 720 ? 2 : 1;
            const colDelay = (idx % cols) * 0.08;
            animate(
              card,
              {
                opacity: [0, 1],
                y: [46, 0],
                scale: [0.94, 1]
              },
              {
                duration: 0.64,
                delay: colDelay,
                ease: [0.22, 1, 0.36, 1]
              }
            );
          },
          { amount: 0.14 }
        );
      });
    }

    // Pasang interaksi Hover & Press berbasis fisika pegas (Spring) dengan Motion
    cards.forEach((card) => {
      const cup = card.querySelector(".card-cup-wrap");
      const gLeft = card.querySelector(".card-mini-garnish.left");
      const gRight = card.querySelector(".card-mini-garnish.right");
      const watermark = card.querySelector(".card-bg-watermark");
      const actionPill = card.querySelector(".card-action-pill");
      let hovered = false;

      bindMotionHoverAndPress(card, {
        onEnter: () => {
          hovered = true;
          animate(
            card,
            { y: -10, scale: 1.018 },
            { type: "spring", stiffness: 350, damping: 23 }
          );
          if (cup) {
            animate(
              cup,
              { y: -14, rotate: -5, scale: 1.08 },
              { type: "spring", stiffness: 310, damping: 18 }
            );
          }
          if (gLeft) {
            animate(
              gLeft,
              { x: -10, y: -10, rotate: -18, scale: 1.15 },
              { type: "spring", stiffness: 290, damping: 16 }
            );
          }
          if (gRight) {
            animate(
              gRight,
              { x: 10, y: -12, rotate: 18, scale: 1.15 },
              { type: "spring", stiffness: 290, damping: 16 }
            );
          }
          if (watermark) {
            animate(
              watermark,
              { scale: 1.07, y: -3 },
              { type: "spring", stiffness: 260, damping: 20 }
            );
          }
          if (actionPill) {
            animate(
              actionPill,
              { x: 4, scale: 1.12 },
              { type: "spring", stiffness: 380, damping: 20 }
            );
          }
        },
        onLeave: () => {
          hovered = false;
          animate(
            card,
            { y: 0, scale: 1 },
            { type: "spring", stiffness: 320, damping: 25 }
          );
          if (cup) {
            animate(
              cup,
              { y: 0, rotate: 0, scale: 1 },
              { type: "spring", stiffness: 290, damping: 22 }
            );
          }
          if (gLeft) {
            animate(
              gLeft,
              { x: 0, y: 0, rotate: 0, scale: 1 },
              { type: "spring", stiffness: 280, damping: 20 }
            );
          }
          if (gRight) {
            animate(
              gRight,
              { x: 0, y: 0, rotate: 0, scale: 1 },
              { type: "spring", stiffness: 280, damping: 20 }
            );
          }
          if (watermark) {
            animate(
              watermark,
              { scale: 1, y: 0 },
              { type: "spring", stiffness: 260, damping: 22 }
            );
          }
          if (actionPill) {
            animate(
              actionPill,
              { x: 0, scale: 1 },
              { type: "spring", stiffness: 340, damping: 22 }
            );
          }
        },
        onPressDown: () => {
          animate(card, { scale: 0.982 }, { duration: 0.12 });
        },
        onPressUp: () => {
          animate(
            card,
            { scale: hovered ? 1.018 : 1 },
            { type: "spring", stiffness: 400, damping: 22 }
          );
        }
      });
    });

    refreshScrollMetrics();
  }

  /**
   * Mengikat animasi Motion pada Bento Cards, Member Banner Card, Social Channel Cards, & Hero Spec Card
   */
  function initStaticMotionCards() {
    const M = window.Motion;
    if (!M || prefersReducedMotion) return;
    const { animate, inView } = M;

    // 1. Hero Spec Card ("Racik Seleramu")
    const heroSpecCard = document.querySelector(".hero-spec-card");
    if (heroSpecCard) {
      animate(
        heroSpecCard,
        { opacity: [0, 1], y: [28, 0], scale: [0.97, 1] },
        { duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
      );
      bindMotionHoverAndPress(heroSpecCard, {
        onEnter: () =>
          animate(
            heroSpecCard,
            { y: -5 },
            { type: "spring", stiffness: 320, damping: 24 }
          ),
        onLeave: () =>
          animate(
            heroSpecCard,
            { y: 0 },
            { type: "spring", stiffness: 320, damping: 24 }
          )
      });
    }

    // 2. Bento Cards (Ukuran, Cream Cheese, Sweetness Level)
    const bentoCards = Array.from(
      document.querySelectorAll('[data-motion-card="bento"]')
    );
    bentoCards.forEach((card, idx) => {
      card.style.opacity = "0";
      const numEl = card.querySelector(".bento-num");

      inView(
        card,
        () => {
          animate(
            card,
            { opacity: [0, 1], y: [42, 0], scale: [0.95, 1] },
            {
              duration: 0.62,
              delay: idx * 0.09,
              ease: [0.22, 1, 0.36, 1]
            }
          );
        },
        { amount: 0.16 }
      );

      bindMotionHoverAndPress(card, {
        onEnter: () => {
          animate(
            card,
            { y: -7, scale: 1.012 },
            { type: "spring", stiffness: 340, damping: 24 }
          );
          if (numEl) {
            animate(
              numEl,
              { scale: 1.1, y: -3 },
              { type: "spring", stiffness: 300, damping: 20 }
            );
          }
        },
        onLeave: () => {
          animate(
            card,
            { y: 0, scale: 1 },
            { type: "spring", stiffness: 320, damping: 25 }
          );
          if (numEl) {
            animate(
              numEl,
              { scale: 1, y: 0 },
              { type: "spring", stiffness: 300, damping: 22 }
            );
          }
        }
      });
    });

    // 3. Member Club Banner Card (Rp 5.000 / 3 Bulan)
    const memberCard = document.querySelector('[data-motion-card="member"]');
    if (memberCard) {
      memberCard.style.opacity = "0";
      const mascotCol = memberCard.querySelector(".member-mascot-col");
      const ticketBox = memberCard.querySelector(".member-price-ticket");

      inView(
        memberCard,
        () => {
          animate(
            memberCard,
            { opacity: [0, 1], y: [44, 0], scale: [0.96, 1] },
            { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
          );
        },
        { amount: 0.18 }
      );

      bindMotionHoverAndPress(memberCard, {
        onEnter: () => {
          animate(
            memberCard,
            { y: -6 },
            { type: "spring", stiffness: 320, damping: 24 }
          );
          if (mascotCol) {
            animate(
              mascotCol,
              { rotate: -7, scale: 1.07 },
              { type: "spring", stiffness: 280, damping: 16 }
            );
          }
          if (ticketBox) {
            animate(
              ticketBox,
              { rotate: 2.5, scale: 1.05 },
              { type: "spring", stiffness: 300, damping: 18 }
            );
          }
        },
        onLeave: () => {
          animate(
            memberCard,
            { y: 0 },
            { type: "spring", stiffness: 320, damping: 25 }
          );
          if (mascotCol) {
            animate(
              mascotCol,
              { rotate: 0, scale: 1 },
              { type: "spring", stiffness: 280, damping: 20 }
            );
          }
          if (ticketBox) {
            animate(
              ticketBox,
              { rotate: 0, scale: 1 },
              { type: "spring", stiffness: 300, damping: 20 }
            );
          }
        }
      });
    }

    // 4. Social & Delivery Channel Cards (Instagram, ShopeeFood, GrabFood)
    const channelCards = Array.from(
      document.querySelectorAll('[data-motion-card="channel"]')
    );
    channelCards.forEach((card, idx) => {
      card.style.opacity = "0";
      const icon = card.querySelector(".channel-icon");
      const cta = card.querySelector(".channel-cta");
      let hovered = false;

      inView(
        card,
        () => {
          const cols = window.innerWidth > 1080 ? 3 : window.innerWidth > 720 ? 2 : 1;
          animate(
            card,
            { opacity: [0, 1], y: [44, 0], scale: [0.95, 1] },
            {
              duration: 0.62,
              delay: (idx % cols) * 0.09,
              ease: [0.22, 1, 0.36, 1]
            }
          );
        },
        { amount: 0.16 }
      );

      bindMotionHoverAndPress(card, {
        onEnter: () => {
          hovered = true;
          animate(
            card,
            { y: -9, scale: 1.02 },
            { type: "spring", stiffness: 350, damping: 23 }
          );
          if (icon) {
            animate(
              icon,
              { scale: 1.14, rotate: -7 },
              { type: "spring", stiffness: 320, damping: 16 }
            );
          }
          if (cta) {
            animate(
              cta,
              { x: 5 },
              { type: "spring", stiffness: 360, damping: 20 }
            );
          }
        },
        onLeave: () => {
          hovered = false;
          animate(
            card,
            { y: 0, scale: 1 },
            { type: "spring", stiffness: 320, damping: 25 }
          );
          if (icon) {
            animate(
              icon,
              { scale: 1, rotate: 0 },
              { type: "spring", stiffness: 300, damping: 20 }
            );
          }
          if (cta) {
            animate(
              cta,
              { x: 0 },
              { type: "spring", stiffness: 340, damping: 22 }
            );
          }
        },
        onPressDown: () => {
          animate(card, { scale: 0.98 }, { duration: 0.12 });
        },
        onPressUp: () => {
          animate(
            card,
            { scale: hovered ? 1.02 : 1 },
            { type: "spring", stiffness: 400, damping: 22 }
          );
        }
      });
    });
  }

  function refreshScrollMetrics() {
    if (lenis) lenis.resize();
    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.refresh();
    }
  }

  function initAll() {
    initLenis();
    initStaticMotionCards();
    initGSAPWordReveals();
  }

  return {
    initAll,
    bindMenuCards,
    animateHeroTitle,
    scrollTo,
    setScrollLocked,
    refreshScrollMetrics
  };
})();
