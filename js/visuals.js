/**
 * DAHAGA! - Studio Vector Visual Engine
 * -------------------------------------
 * Menghasilkan ilustrasi SVG resolusi tinggi (transparan 100%) untuk:
 * 1. Maskot retro DAHAGA! (sesuai banner asli: mata pie-cut biru, cup oranye, tutup biru muda)
 * 2. 11 Varian Cup Minuman (Tea Series tutup rapat berlapis foam + Coffee Series es batu kristal)
 * 3. Elemen garnis melayang (es batu, daun teh, biji kopi, biskuit Oreo, gula aren, cipratan susu)
 */

window.DahagaVisuals = (function () {
  /**
   * Maskot DAHAGA! (bisa dipakai sebagai logo header maupun stiker di tengah cup)
   */
  function getMascotSVG({ compact = false, idPrefix = "m" } = {}) {
    if (compact) {
      // Stiker logo pada bagian depan cup minuman (lengkap dengan kotak catur & tulisan DAHAGA)
      return `
        <g class="cup-brand-sticker">
          <!-- Aksen catur kiri & kanan seperti di cup asli -->
          <g fill="#181615" opacity="0.88">
            <rect x="-34" y="8" width="5" height="5" rx="0.6"/>
            <rect x="-29" y="13" width="5" height="5" rx="0.6"/>
            <rect x="-34" y="18" width="5" height="5" rx="0.6"/>
            <rect x="29" y="8" width="5" height="5" rx="0.6"/>
            <rect x="24" y="13" width="5" height="5" rx="0.6"/>
            <rect x="29" y="18" width="5" height="5" rx="0.6"/>
          </g>
          <!-- Tutup kubah biru muda -->
          <path d="M-17,-14 C-16,-25 16,-25 17,-14 Z" fill="#C9E2F2" stroke="#181615" stroke-width="2.1"/>
          <ellipse cx="0" cy="-12" rx="22" ry="6.5" fill="#DCECF7" stroke="#181615" stroke-width="2.1"/>
          <!-- Badan cup maskot -->
          <path d="M-18,-9 L-13,18 C-12,23 12,23 13,18 L18,-9 Z" fill="#D45A27" stroke="#181615" stroke-width="2.1"/>
          <ellipse cx="0" cy="17.5" rx="13" ry="4.5" fill="none" stroke="#181615" stroke-width="1.6" opacity="0.7"/>
          <!-- Tangan karet retro -->
          <path d="M-17,2 C-24,-1 -24,-8 -20,-10" fill="none" stroke="#181615" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="-20" cy="-10" r="2.2" fill="#181615"/>
          <path d="M17,2 C24,-1 24,-8 20,-10" fill="none" stroke="#181615" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="20" cy="-10" r="2.2" fill="#181615"/>
          <!-- Mata pie-cut khas DAHAGA! -->
          <ellipse cx="-6.2" cy="-5.5" rx="5.8" ry="9.2" fill="#FFFFFF" stroke="#181615" stroke-width="1.9"/>
          <ellipse cx="6.2" cy="-5.5" rx="5.8" ry="9.2" fill="#FFFFFF" stroke="#181615" stroke-width="1.9"/>
          <path d="M-4.5,-12 A4.2,6.8 0 1,1 -4.5,1 L-7.5,-5.5 Z" fill="#1E438C"/>
          <path d="M7.5,-12 A4.2,6.8 0 1,1 7.5,1 L4.2,-5.5 Z" fill="#1E438C"/>
          <!-- Mulut senyum ceria -->
          <path d="M-5.5,5.5 Q0,8 5.5,5.5 Q4.5,14 0,14 Q-4.5,14 -5.5,5.5 Z" fill="#181615"/>
          <path d="M-3.4,10.2 Q0,8.2 3.4,10.2 Q2.2,13.5 0,13.5 Q-2.2,13.5 -3.4,10.2 Z" fill="#D9483B"/>
          <!-- Kaki kecil -->
          <path d="M-5,22 L-6.5,28 M5,22 L6.5,28" stroke="#181615" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="-8.2" cy="28.5" rx="3.5" ry="1.8" fill="#181615"/>
          <ellipse cx="8.2" cy="28.5" rx="3.5" ry="1.8" fill="#181615"/>
          <!-- Teks DAHAGA di bawah maskot -->
          <text x="0" y="40" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Arial Black', sans-serif" font-weight="900" font-size="11.5" letter-spacing="0.8" fill="#181615">DAHAGA</text>
        </g>
      `;
    }

    // Versi standalone penuh untuk Header / Banner Member
    return `
      <svg viewBox="0 0 140 160" class="mascot-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${idPrefix}-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E46832"/>
            <stop offset="100%" stop-color="#B94116"/>
          </linearGradient>
        </defs>
        <!-- Cipratan merah kiri -->
        <path d="M18,64 C10,58 8,53 13,51 C17,50 22,57 24,63 Z" fill="#A62B22"/>
        <path d="M15,74 C7,72 6,68 10,67 C14,66 18,70 21,74 Z" fill="#A62B22"/>
        <!-- Aksen kotak catur retro di belakang kaki -->
        <g fill="#181615">
          <rect x="14" y="108" width="9" height="9"/>
          <rect x="23" y="117" width="9" height="9"/>
          <rect x="32" y="108" width="9" height="9"/>
          <rect x="99" y="108" width="9" height="9"/>
          <rect x="108" y="117" width="9" height="9"/>
          <rect x="117" y="108" width="9" height="9"/>
        </g>
        <!-- Kubah tutup cup biru muda -->
        <path d="M40,42 C43,16 97,16 100,42 Z" fill="#B9D7EC" stroke="#181615" stroke-width="4"/>
        <ellipse cx="70" cy="47" rx="40" ry="13" fill="#D7EAF7" stroke="#181615" stroke-width="4"/>
        <ellipse cx="70" cy="50" rx="34" ry="9" fill="none" stroke="#181615" stroke-width="2.5"/>
        <!-- Badan cup plastik + cairan oranye -->
        <path d="M36,52 L46,112 C48,123 92,123 94,112 L104,52 Z" fill="#DCECF8" stroke="#181615" stroke-width="4"/>
        <path d="M41,56 L49,109 C51,118 89,118 91,109 L99,56 Z" fill="url(#${idPrefix}-body)"/>
        <ellipse cx="70" cy="109" rx="22" ry="9" fill="none" stroke="#181615" stroke-width="2.6"/>
        <!-- Tangan ceria -->
        <path d="M42,78 C29,74 28,60 35,57" fill="none" stroke="#181615" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="35" cy="57" r="4.2" fill="#181615"/>
        <path d="M98,78 C111,74 112,60 105,57" fill="none" stroke="#181615" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="105" cy="57" r="4.2" fill="#181615"/>
        <!-- Pipi merona -->
        <circle cx="51" cy="72" r="5.5" fill="#B63025" opacity="0.55"/>
        <circle cx="89" cy="71" r="5.5" fill="#B63025" opacity="0.55"/>
        <!-- Mata oval besar retro -->
        <ellipse cx="58" cy="56" rx="11.5" ry="18.5" transform="rotate(4 58 56)" fill="#FFFFFF" stroke="#181615" stroke-width="3.6"/>
        <ellipse cx="81" cy="55" rx="11.5" ry="18.5" transform="rotate(6 81 55)" fill="#FFFFFF" stroke="#181615" stroke-width="3.6"/>
        <!-- Pupil biru pie-cut -->
        <path d="M60,42 A8.5,13 0 1,1 59,70 L53,57 L61,55 Z" fill="#1B3F8B"/>
        <path d="M83,41 A8.5,13 0 1,1 82,69 L76,56 L84,54 Z" fill="#1B3F8B"/>
        <!-- Hidung mungil & mulut tawa -->
        <path d="M67,67 Q71,64 73,68" fill="none" stroke="#181615" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M60,74 Q70,78 80,73 Q79,90 70,90 Q61,90 60,74 Z" fill="#181615"/>
        <path d="M64,83 Q70,79 76,83 Q74,89 70,89 Q66,89 64,83 Z" fill="#D64538"/>
        <!-- Kaki & sepatu -->
        <path d="M62,121 L59,139 M78,121 L81,139" stroke="#181615" stroke-width="3.8" stroke-linecap="round"/>
        <ellipse cx="54" cy="140" rx="7.5" ry="4" fill="#181615"/>
        <ellipse cx="86" cy="140" rx="7.5" ry="4" fill="#181615"/>
      </svg>
    `;
  }

  /**
   * Render SVG Cup Minuman 3D-Shaded sesuai varian menu (Tea Series vs Coffee Series)
   */
  function getDrinkCupSVG(menu, instanceKey = "hero") {
    const uid = `${menu.id}-${instanceKey}`;
    const s = menu.cupStyle;

    if (s.type === "tea") {
      // TEA SERIES: Tall sealed cup dengan lapisan creamy milk foam tebal di atas
      const oreoTopping =
        s.topping === "oreo-crumbs"
          ? `
          <!-- Taburan biskuit Oreo hitam berlimpah di atas foam (persis foto menu OREO) -->
          <g fill="#231F20">
            <ellipse cx="118" cy="56" rx="12" ry="5.5" transform="rotate(-8 118 56)"/>
            <ellipse cx="140" cy="52" rx="15" ry="6.5" transform="rotate(5 140 52)"/>
            <ellipse cx="165" cy="53" rx="14" ry="6" transform="rotate(-4 165 53)"/>
            <ellipse cx="186" cy="56" rx="11" ry="5" transform="rotate(10 186 56)"/>
            <ellipse cx="151" cy="58" rx="16" ry="5.5"/>
            <ellipse cx="129" cy="59" rx="10" ry="4.5"/>
            <ellipse cx="174" cy="59" rx="11" ry="4.5"/>
            <circle cx="105" cy="58" r="3.5"/>
            <circle cx="196" cy="58" r="3.2"/>
          </g>
          <g fill="#3E3838" opacity="0.85">
            <circle cx="135" cy="50" r="3.2"/>
            <circle cx="158" cy="49" r="3.6"/>
            <circle cx="179" cy="53" r="2.8"/>
          </g>
          <!-- Bintik-bintik cookies di dalam cairan -->
          <g fill="#1F1B1A" opacity="0.38">
            <circle cx="108" cy="150" r="2.3"/><circle cx="184" cy="162" r="2.8"/>
            <circle cx="122" cy="230" r="2.1"/><circle cx="174" cy="255" r="2.6"/>
            <circle cx="145" cy="278" r="2.2"/><circle cx="116" cy="295" r="1.9"/>
            <circle cx="190" cy="208" r="2.0"/><circle cx="102" cy="198" r="2.4"/>
          </g>
        `
          : s.topping === "milo-dust"
          ? `
          <g fill="#4E2A17" opacity="0.55">
            <ellipse cx="150" cy="56" rx="34" ry="5"/>
            <circle cx="115" cy="57" r="2.2"/><circle cx="183" cy="57" r="2.2"/>
          </g>
        `
          : "";

      return `
        <svg viewBox="0 0 300 390" class="drink-cup-svg" role="img" aria-label="${menu.name}">
          <defs>
            <linearGradient id="${uid}-liq" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="${s.liquidBottom}"/>
              <stop offset="52%" stop-color="${s.liquidMid}"/>
              <stop offset="76%" stop-color="${s.liquidTop}"/>
              <stop offset="88%" stop-color="${s.swirlColor}"/>
              <stop offset="100%" stop-color="${s.foamColor}"/>
            </linearGradient>
            <linearGradient id="${uid}-gloss" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
              <stop offset="18%" stop-color="#FFFFFF" stop-opacity="0.08"/>
              <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0"/>
              <stop offset="84%" stop-color="#000000" stop-opacity="0.10"/>
              <stop offset="95%" stop-color="#FFFFFF" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#000000" stop-opacity="0.16"/>
            </linearGradient>
            <clipPath id="${uid}-clip">
              <path d="M74,62 L96,322 C98,339 202,339 204,322 L226,62 Z"/>
            </clipPath>
          </defs>

          <!-- Bayangan bawah cup -->
          <ellipse cx="150" cy="356" rx="68" ry="14" fill="#1E1B18" opacity="0.16"/>

          <!-- Isi minuman berlapis di dalam cup -->
          <g clip-path="url(#${uid}-clip)">
            <rect x="68" y="52" width="164" height="300" fill="url(#${uid}-liq)"/>

            <!-- Lapisan foam susu organik bergelombang di bagian atas (ciri khas Tea Series DAHAGA!) -->
            <path d="M68,55 L232,55 L232,126 C206,136 186,118 158,128 C130,138 104,119 68,129 Z" fill="${s.foamColor}" opacity="0.94"/>
            <path d="M68,116 C100,132 132,114 162,130 C188,143 210,124 232,134 L232,158 C202,147 176,164 146,151 C116,139 92,156 68,145 Z" fill="${s.swirlColor}" opacity="0.58"/>

            <!-- Siluet es batu samar di dalam teh dingin -->
            <g fill="#FFFFFF" opacity="0.15">
              <rect x="98" y="138" width="32" height="28" rx="7" transform="rotate(-14 114 152)"/>
              <rect x="158" y="146" width="34" height="30" rx="8" transform="rotate(11 175 161)"/>
              <rect x="126" y="182" width="30" height="26" rx="7" transform="rotate(6 141 195)"/>
            </g>

            <!-- Efek kilau silinder 3D -->
            <rect x="68" y="52" width="164" height="300" fill="url(#${uid}-gloss)"/>
          </g>

          <!-- Dinding plastik luar tipis -->
          <path d="M74,62 L96,322 C98,339 202,339 204,322 L226,62" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2.5"/>
          <path d="M74,62 L96,322 C98,339 202,339 204,322 L226,62" fill="none" stroke="#1E1B18" stroke-opacity="0.14" stroke-width="1.4"/>

          <!-- Garis pantulan cahaya kaca memanjang di sisi kiri -->
          <path d="M86,78 L105,308" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.46"/>
          <path d="M96,84 L112,285" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.28"/>

          <!-- Embun dingin pada dinding cup -->
          <g fill="#FFFFFF" opacity="0.52">
            <circle cx="106" cy="166" r="1.9"/><circle cx="195" cy="188" r="2.2"/>
            <circle cx="112" cy="244" r="1.6"/><circle cx="187" cy="264" r="1.8"/>
            <circle cx="198" cy="138" r="1.5"/>
          </g>

          <!-- Bibir atas & seal film putih-transparan khas cup Tea Series -->
          <ellipse cx="150" cy="61" rx="80" ry="15" fill="#EAECEF" stroke="#D2D6DC" stroke-width="1.6"/>
          <ellipse cx="150" cy="59.5" rx="74" ry="12" fill="${s.foamColor}"/>
          ${oreoTopping}
          <ellipse cx="150" cy="60" rx="79" ry="14.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.85"/>
          <path d="M70,63 C74,77 226,77 230,63" fill="none" stroke="#BFC5CD" stroke-width="2.4" opacity="0.7"/>

          <!-- Stiker Logo Maskot DAHAGA! tepat di tengah depan cup -->
          <g transform="translate(150, 194) scale(1.12)">
            ${getMascotSVG({ compact: true, idPrefix: uid })}
          </g>
        </svg>
      `;
    }

    // COFFEE SERIES: Wider iced-coffee cup dengan tumpukan es batu berkilau di permukaan atas
    let specialPattern = "";
    if (s.pattern === "aren-stripes") {
      // Lelehan tiger-stripe gula aren autentik di dinding cup (persis foto AREN LATTE)
      specialPattern = `
        <g opacity="0.82" fill="#5E2D0C">
          <path d="M80,105 C88,145 84,195 93,265 C96,288 103,305 110,315 L96,315 L76,105 Z"/>
          <path d="M104,112 C108,150 101,182 109,235 C113,262 108,290 115,314 C121,290 119,255 116,226 C112,185 117,145 111,112 Z"/>
          <path d="M188,108 C182,148 190,192 181,244 C177,270 182,294 176,314 C185,296 189,264 192,232 C197,184 195,142 197,108 Z"/>
          <path d="M220,105 L204,315 L191,315 C199,288 203,254 206,216 C210,172 208,136 213,105 Z"/>
          <path d="M142,245 C146,272 140,295 148,316 C155,296 153,270 149,245 Z" opacity="0.65"/>
        </g>
        <ellipse cx="150" cy="312" rx="56" ry="12" fill="#4E2308" opacity="0.85"/>
      `;
    } else if (s.pattern === "spanish-layer") {
      // Gradasi tegas susu kental putih di bawah & espresso pekat di atas (persis foto SPANISH LATTE)
      specialPattern = `
        <path d="M74,226 C104,236 132,218 160,229 C185,238 206,222 226,228 L210,326 L90,326 Z" fill="#F5F1EA" opacity="0.95"/>
        <path d="M74,210 C108,226 138,206 168,220 C192,231 210,214 226,220 L226,244 C198,236 172,250 142,238 C112,226 92,242 74,234 Z" fill="#C99B74" opacity="0.68"/>
      `;
    } else if (s.pattern === "mocha-marble") {
      // Marmer cokelat mocha creamy di bagian atas (persis foto MOCCACHINO)
      specialPattern = `
        <path d="M74,85 L226,85 L222,142 C196,154 172,132 146,146 C118,160 96,136 78,144 Z" fill="#D8C5B8" opacity="0.52"/>
        <path d="M86,120 C115,145 140,118 168,140 C188,155 204,130 218,138" fill="none" stroke="#361912" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
      `;
    }

    return `
      <svg viewBox="0 0 300 390" class="drink-cup-svg" role="img" aria-label="${menu.name}">
        <defs>
          <linearGradient id="${uid}-cliq" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="${s.liquidBottom}"/>
            <stop offset="55%" stop-color="${s.liquidMid}"/>
            <stop offset="100%" stop-color="${s.liquidTop}"/>
          </linearGradient>
          <linearGradient id="${uid}-cgloss" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.44"/>
            <stop offset="18%" stop-color="#FFFFFF" stop-opacity="0.08"/>
            <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0"/>
            <stop offset="85%" stop-color="#000000" stop-opacity="0.14"/>
            <stop offset="95%" stop-color="#FFFFFF" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.18"/>
          </linearGradient>
          <clipPath id="${uid}-cclip">
            <path d="M68,84 L94,318 C97,336 203,336 206,318 L232,84 Z"/>
          </clipPath>
        </defs>

        <!-- Bayangan bawah cup -->
        <ellipse cx="150" cy="352" rx="70" ry="14" fill="#1E1B18" opacity="0.17"/>

        <!-- Isi kopi dingin -->
        <g clip-path="url(#${uid}-cclip)">
          <rect x="62" y="76" width="176" height="268" fill="url(#${uid}-cliq)"/>
          ${specialPattern}

          <!-- Es batu melayang di bagian atas cairan -->
          <g fill="#FFFFFF" opacity="0.22">
            <rect x="88" y="102" width="34" height="28" rx="7" transform="rotate(-12 105 116)"/>
            <rect x="132" y="98" width="38" height="30" rx="8" transform="rotate(8 151 113)"/>
            <rect x="176" y="104" width="32" height="26" rx="7" transform="rotate(-9 192 117)"/>
          </g>

          <!-- Kilau silinder plastik 3D -->
          <rect x="62" y="76" width="176" height="268" fill="url(#${uid}-cgloss)"/>
        </g>

        <!-- Permukaan atas kopi + kilau pecahan es batu (ciri khas Coffee Series DAHAGA!) -->
        <ellipse cx="150" cy="84" rx="82" ry="18" fill="${s.liquidTop}"/>
        <ellipse cx="150" cy="84" rx="77" ry="15" fill="${s.liquidMid}" opacity="0.88"/>
        <!-- Pecahan es batu kristal di permukaan atas -->
        <g stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1">
          <polygon points="96,83 112,75 126,82 110,90" fill="rgba(255,255,255,0.42)"/>
          <polygon points="124,79 144,72 158,80 138,88" fill="rgba(255,255,255,0.48)"/>
          <polygon points="154,84 174,76 190,83 170,92" fill="rgba(255,255,255,0.44)"/>
          <polygon points="182,81 198,76 208,84 192,89" fill="rgba(255,255,255,0.38)"/>
          <polygon points="112,88 130,83 144,90 126,95" fill="rgba(255,255,255,0.34)"/>
        </g>
        <!-- Buih crema kopi halus di tepi permukaan -->
        <ellipse cx="150" cy="84" rx="78" ry="15.5" fill="none" stroke="#E5C8A8" stroke-width="2.2" opacity="0.55"/>

        <!-- Bibir cup plastik bening -->
        <path d="M68,84 L94,318 C97,336 203,336 206,318 L232,84" fill="none" stroke="#FFFFFF" stroke-opacity="0.68" stroke-width="2.5"/>
        <ellipse cx="150" cy="83" rx="85" ry="19" fill="none" stroke="#DCE3EA" stroke-width="3.4"/>
        <ellipse cx="150" cy="82.5" rx="85" ry="19" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>

        <!-- Pantulan cahaya vertikal kaca cup -->
        <path d="M82,104 L103,304" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.45"/>
        <path d="M92,110 L110,282" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.28"/>

        <!-- Stiker Logo Maskot DAHAGA! (pakai halo krem tipis jika cairan sangat gelap seperti Americano) -->
        <g transform="translate(150, 206) scale(1.12)">
          ${
            s.pattern === "americano-black" || s.pattern === "mocha-marble"
              ? `<circle cx="0" cy="8" r="37" fill="#F5EFE4" opacity="0.88"/>`
              : `<circle cx="0" cy="8" r="37" fill="#FAF6EE" opacity="0.32"/>`
          }
          ${getMascotSVG({ compact: true, idPrefix: uid })}
        </g>
      </svg>
    `;
  }

  let garnishCounter = 0;

  /**
   * Elemen Garnis Melayang (Floating Ingredients) untuk efek Parallax seperti di video referensi
   */
  function getGarnishSVG(type) {
    const gid = ++garnishCounter;
    switch (type) {
      case "tea-leaf":
      case "tea-leaf-2":
        return `
          <svg viewBox="0 0 90 90" class="garnish-svg">
            <defs>
              <linearGradient id="g-leaf-${gid}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#8BC34A"/>
                <stop offset="55%" stop-color="#558B2F"/>
                <stop offset="100%" stop-color="#33691E"/>
              </linearGradient>
            </defs>
            <path d="M14,72 C16,34 44,14 78,14 C74,48 54,74 14,72 Z" fill="url(#g-leaf-${gid})"/>
            <path d="M14,72 C36,50 56,32 77,15" fill="none" stroke="#DCEDC8" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
            <path d="M34,54 L28,38 M48,41 L42,26 M60,30 L56,20" fill="none" stroke="#DCEDC8" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
          </svg>
        `;

      case "coffee-bean":
      case "coffee-bean-2":
        return `
          <svg viewBox="0 0 80 80" class="garnish-svg">
            <defs>
              <radialGradient id="g-bean-${gid}" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#7A492B"/>
                <stop offset="60%" stop-color="#472613"/>
                <stop offset="100%" stop-color="#241107"/>
              </radialGradient>
            </defs>
            <g transform="rotate(-24 40 40)">
              <ellipse cx="40" cy="40" rx="22" ry="30" fill="url(#g-bean-${gid})"/>
              <path d="M40,12 C33,26 47,54 40,68" fill="none" stroke="#160903" stroke-width="4" stroke-linecap="round"/>
              <path d="M39,13 C32,27 46,53 39,67" fill="none" stroke="#9C6846" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>
              <ellipse cx="31" cy="28" rx="4" ry="9" fill="#FFFFFF" opacity="0.16"/>
            </g>
          </svg>
        `;

      case "oreo-cookie":
      case "oreo-crumb":
        return `
          <svg viewBox="0 0 86 86" class="garnish-svg">
            <ellipse cx="43" cy="46" rx="28" ry="25" fill="#181515"/>
            <ellipse cx="43" cy="43" rx="28" ry="25" fill="#F4F1EA"/>
            <ellipse cx="43" cy="40" rx="28" ry="25" fill="#282323" stroke="#141111" stroke-width="2"/>
            <ellipse cx="43" cy="40" rx="21" ry="18" fill="none" stroke="#453E3E" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="43" cy="40" r="7" fill="none" stroke="#453E3E" stroke-width="1.8"/>
          </svg>
        `;

      case "taro-cube":
      case "taro-cube-2":
        return `
          <svg viewBox="0 0 80 80" class="garnish-svg">
            <polygon points="40,12 68,26 68,56 40,70 12,56 12,26" fill="#9C7CC4"/>
            <polygon points="40,12 68,26 40,40 12,26" fill="#C7B0E6"/>
            <polygon points="40,40 68,26 68,56 40,70" fill="#7856A1"/>
            <g fill="#5B3B82" opacity="0.45">
              <circle cx="32" cy="27" r="1.8"/><circle cx="46" cy="24" r="1.5"/>
              <circle cx="26" cy="48" r="1.8"/><circle cx="52" cy="46" r="1.6"/>
            </g>
          </svg>
        `;

      case "aren-cube":
      case "choco-chunk":
        return `
          <svg viewBox="0 0 80 80" class="garnish-svg">
            <polygon points="38,14 66,26 64,56 38,68 14,54 16,25" fill="#8C4B1B"/>
            <polygon points="38,14 66,26 38,39 16,25" fill="#B86E32"/>
            <polygon points="38,39 66,26 64,56 38,68" fill="#61310E"/>
            <path d="M22,27 L38,36 L58,26" fill="none" stroke="#E0A165" stroke-width="1.6" opacity="0.65"/>
          </svg>
        `;

      case "milk-splash":
        return `
          <svg viewBox="0 0 110 110" class="garnish-svg">
            <path d="M22,82 C34,64 42,46 66,34 C78,28 88,36 80,46 C70,58 58,64 68,74 C76,82 64,92 50,86 C38,80 28,90 22,82 Z" fill="#FAF6EE" stroke="#E5DEC9" stroke-width="1.5"/>
            <circle cx="88" cy="24" r="6" fill="#FAF6EE"/>
            <circle cx="24" cy="56" r="4.5" fill="#FAF6EE"/>
          </svg>
        `;

      case "ice-cube":
      case "ice-cube-2":
      default:
        return `
          <svg viewBox="0 0 84 84" class="garnish-svg">
            <defs>
              <linearGradient id="g-ice-${gid}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
                <stop offset="55%" stop-color="#E6F2F8" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#C5DCE8" stop-opacity="0.58"/>
              </linearGradient>
            </defs>
            <g transform="rotate(14 42 42)">
              <rect x="16" y="16" width="52" height="52" rx="13" fill="url(#g-ice-${gid})" stroke="#FFFFFF" stroke-width="2.2"/>
              <path d="M24,28 L46,24 L60,34" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
              <rect x="25" y="25" width="18" height="14" rx="4" fill="#FFFFFF" opacity="0.45"/>
            </g>
          </svg>
        `;
    }
  }

  return {
    getMascotSVG,
    getDrinkCupSVG,
    getGarnishSVG
  };
})();
