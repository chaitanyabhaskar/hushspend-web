/* ==========================================================================
   HushSpend Showcase — Dynamic Interactions
   1. 6-Skin Chameleon Theme Engine (+ localStorage & ?skin= param)
   2. Hero Option-R "Noise -> Signal" Canvas (contours + glyphs + pointer ripple)
   3. 3D-Tilt Phone Stage & Activity Tape Switcher
   4. Live 4-Stage On-Device SMS Firewall Simulator
   5. Manifest Permission Inspector & Isolated Architecture Explorer
   6. Scroll Reveal & Accessible "Soon on Google Play" Modal
   ========================================================================== */

(() => {
  "use strict";

  const SKINS = [
    {
      key: "thermal_ledger",
      name: "Thermal Ledger",
      short: "Default · Neo-brutalist receipt",
      subtitle: "Ink stamps · Redacted tape · Acid lime highlights",
      image: "./assets/01_thermal_ledger_overview.png",
      logImage: "./assets/02_activity_tape_filters.png",
      logLabel: "Activity Tape",
      bg: "#F4F1E8",
      accent: "#C6F432",
      fonts: "Barlow Condensed + Space Mono",
      canvas: {
        line: "rgba(20, 20, 20, 0.085)",
        glyph: "rgba(20, 20, 20, 0.22)",
        accent: "rgba(155, 198, 22, 0.45)",
        ripple: "rgba(20, 20, 20, 0.16)",
      },
    },
    {
      key: "contour_atlas",
      name: "Contour Atlas",
      short: "India terrain & Refund Atoll",
      subtitle: "Dynamic elevation peaks · Fog mask · Warm parchment",
      image: "./assets/03_contour_atlas_overview.png",
      logImage: "./assets/02_contour_atlas_log.png",
      logLabel: "Survey Log",
      bg: "#F3EFE3",
      accent: "#CC5538",
      fonts: "DM Sans + JetBrains Mono",
      canvas: {
        line: "rgba(29, 53, 48, 0.105)",
        glyph: "rgba(29, 53, 48, 0.20)",
        accent: "rgba(204, 85, 56, 0.36)",
        ripple: "rgba(43, 111, 123, 0.22)",
      },
    },
    {
      key: "soft_pebble_clay",
      name: "Soft Pebble Clay",
      short: "3D sculpted clay pebbles",
      subtitle: "Matte depth · Dynamic category sizing · Bounce motion",
      image: "./assets/04_soft_pebble_clay_overview.png",
      logImage: "./assets/02_soft_pebble_clay_log.png",
      logLabel: "Activity",
      bg: "#E7ECF3",
      accent: "#5B8BFF",
      fonts: "Nunito + JetBrains Mono",
      canvas: {
        line: "rgba(27, 34, 48, 0.065)",
        glyph: "rgba(91, 139, 255, 0.28)",
        accent: "rgba(92, 208, 158, 0.40)",
        ripple: "rgba(91, 139, 255, 0.22)",
      },
    },
    {
      key: "analog_vault",
      name: "Analog Vault",
      short: "Hardware OLED & tactile switches",
      subtitle: "Recessed LCD readout · Vernier ruler · Equalizer bars",
      image: "./assets/05_analog_vault_overview.png",
      logImage: "./assets/02_analog_vault_log.png",
      logLabel: "Log",
      bg: "#DFDDD4",
      accent: "#F05A22",
      fonts: "JetBrains Mono",
      canvas: {
        line: "rgba(31, 34, 31, 0.095)",
        glyph: "rgba(31, 34, 31, 0.22)",
        accent: "rgba(240, 90, 34, 0.35)",
        ripple: "rgba(31, 34, 31, 0.18)",
      },
    },
    {
      key: "risograph_journal",
      name: "Risograph Journal",
      short: "Editorial print & treemap mosaic",
      subtitle: "Serif masthead · Cobalt & vermilion ink · Warm stock",
      image: "./assets/06_risograph_journal_overview.png",
      logImage: "./assets/02_risograph_journal_log.png",
      logLabel: "Feed",
      bg: "#FBF7F0",
      accent: "#1D3B8B",
      fonts: "Playfair Display + Space Mono",
      canvas: {
        line: "rgba(29, 59, 139, 0.075)",
        glyph: "rgba(31, 27, 24, 0.19)",
        accent: "rgba(226, 91, 69, 0.34)",
        ripple: "rgba(29, 59, 139, 0.18)",
      },
    },
    {
      key: "radar_glyph",
      name: "Radar Glyph",
      short: "Pure OLED dot-matrix & crimson LED",
      subtitle: "360° spend compass · True black #000 · Dot-matrix UI",
      image: "./assets/07_radar_glyph_overview.png",
      logImage: "./assets/02_radar_glyph_log.png",
      logLabel: "Log",
      bg: "#000000",
      accent: "#FF2020",
      fonts: "Doto + JetBrains Mono",
      canvas: {
        line: "rgba(245, 245, 247, 0.095)",
        glyph: "rgba(245, 245, 247, 0.22)",
        accent: "rgba(255, 32, 32, 0.55)",
        ripple: "rgba(255, 32, 32, 0.34)",
      },
    },
  ];

  const SKIN_MAP = Object.fromEntries(SKINS.map((s) => [s.key, s]));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentSkinKey = "thermal_ledger";
  let currentPhoneView = "overview";

  // ------------------------------------------------------------------------
  // 1. Build Skin Strip & Showcase Gallery
  // ------------------------------------------------------------------------
  const skinStrip = document.getElementById("skinStrip");
  const skinsGrid = document.getElementById("skinsGrid");
  const heroOverviewImg = document.getElementById("heroPhoneOverview");
  const heroTapeImg = document.getElementById("heroPhoneTape");
  const phoneCaption = document.getElementById("phoneCaption");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  SKINS.forEach((s) => {
    // Strip pill
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "skin-pill";
    pill.dataset.skinBtn = s.key;
    pill.innerHTML = `
      <span class="swatch-pair" aria-hidden="true">
        <span class="swatch-dot" style="background:${s.bg}"></span>
        <span class="swatch-dot" style="background:${s.accent}"></span>
      </span>
      <span>${s.name}</span>
    `;
    pill.addEventListener("click", () => applySkin(s.key, true));
    skinStrip.appendChild(pill);

    // Gallery card
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card skin-card";
    card.dataset.skinCard = s.key;
    card.innerHTML = `
      <div class="skin-card-media">
        <img src="${s.image}" alt="${s.name} HushSpend Android screenshot" loading="lazy" />
        <span class="skin-card-badge">${s.key === "thermal_ledger" ? "Default" : "Try Live"}</span>
      </div>
      <div class="skin-card-body">
        <div class="skin-card-head">
          <h3 class="skin-card-title">${s.name}</h3>
          <span class="swatch-pair" aria-hidden="true">
            <span class="swatch-dot" style="background:${s.bg};width:14px;height:14px"></span>
            <span class="swatch-dot" style="background:${s.accent};width:14px;height:14px"></span>
          </span>
        </div>
        <p class="skin-card-desc">${s.subtitle}</p>
        <div class="skin-card-meta"><span>Aa</span><span>${s.fonts}</span></div>
      </div>
    `;
    card.addEventListener("click", () => {
      applySkin(s.key, true);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
    skinsGrid.appendChild(card);
  });

  function applySkin(key, persist = false) {
    const skin = SKIN_MAP[key] || SKIN_MAP.thermal_ledger;
    currentSkinKey = skin.key;
    document.documentElement.dataset.skin = skin.key;
    if (themeColorMeta) themeColorMeta.setAttribute("content", skin.bg);

    document.querySelectorAll("[data-skin-btn]").forEach((el) => {
      const isActive = el.dataset.skinBtn === skin.key;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-pressed", String(isActive));
    });
    document.querySelectorAll("[data-skin-card]").forEach((el) => {
      const isActive = el.dataset.skinCard === skin.key;
      el.classList.toggle("active", isActive);
      const badge = el.querySelector(".skin-card-badge");
      if (badge) {
        badge.textContent = isActive
          ? "Active Now"
          : el.dataset.skinCard === "thermal_ledger"
            ? "Default"
            : "Try Live";
      }
    });

    if (heroOverviewImg) {
      heroOverviewImg.src = skin.image;
      heroOverviewImg.alt = `HushSpend ${skin.name} overview screen`;
    }
    if (heroTapeImg) {
      heroTapeImg.src = skin.logImage;
      heroTapeImg.alt = `HushSpend ${skin.name} ${skin.logLabel} screen`;
    }
    const tapeToggleBtn = document.querySelector('[data-phone-view="tape"]');
    if (tapeToggleBtn) {
      tapeToggleBtn.textContent = skin.logLabel;
    }
    if (phoneCaption) {
      phoneCaption.innerHTML =
        currentPhoneView === "overview"
          ? `Active skin: <strong>${skin.name}</strong> · ${skin.short}`
          : `Viewing: <strong>${skin.name} · ${skin.logLabel}</strong> · SQL-paged log &amp; date filters`;
    }

    if (persist) {
      try {
        localStorage.setItem("hushspend_web_skin", skin.key);
      } catch {
        // ignore storage restrictions
      }
    }
    if (typeof window.__hushRedrawHero === "function") {
      window.__hushRedrawHero();
    }
  }

  // Initial skin from ?skin= query or localStorage
  const urlSkin = new URLSearchParams(window.location.search).get("skin");
  let savedSkin = null;
  try {
    savedSkin = localStorage.getItem("hushspend_web_skin");
  } catch {
    savedSkin = null;
  }
  applySkin(SKIN_MAP[urlSkin] ? urlSkin : SKIN_MAP[savedSkin] ? savedSkin : "thermal_ledger", false);

  // ------------------------------------------------------------------------
  // 2. Hero Option-R "Noise -> Signal" Canvas Engine
  // ------------------------------------------------------------------------
  const canvas = document.getElementById("heroCanvas");
  const heroSection = document.getElementById("top");
  if (canvas && heroSection) {
    const ctx = canvas.getContext("2d");
    const GLYPHS = [
      "OTP 482910",
      "Rs.1,140",
      "UPI",
      "AX-HDFCBK-S",
      "REFUND",
      "WIN ₹5L",
      "SPAM",
      "SQLCIPHER",
      "INR 95,000",
      "bit.ly/x9",
      "DLT -T",
      "AES-256",
      "••1234",
      "DECLINED",
      "LOAN 0%",
      "SWIGGY",
      "BLINKIT",
      "ZERO NET",
    ];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let heroVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const ripples = [];

    function seedParticles() {
      const count = Math.max(18, Math.min(34, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, (_, i) => ({
        text: GLYPHS[i % GLYPHS.length],
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -0.10 - Math.random() * 0.16,
        size: 10 + (i % 3) * 1.5,
        isSignal: i % 4 === 0,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(420, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
      drawFrame(performance.now());
    }

    function drawFrame(now) {
      const t = now * 0.00045;
      const pal = (SKIN_MAP[currentSkinKey] || SKIN_MAP.thermal_ledger).canvas;
      ctx.clearRect(0, 0, width, height);

      // Subtle topographic contour lines
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = pal.line;
      const lineCount = 9;
      for (let i = 0; i < lineCount; i++) {
        const baseY = (height / (lineCount + 1)) * (i + 1);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          let y =
            baseY +
            Math.sin(x * 0.0042 + t + i * 0.7) * 26 +
            Math.cos(x * 0.0021 - t * 0.8 + i) * 14;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180) {
              const force = (1 - dist / 180) * 20;
              y += (dy / (dist || 1)) * force;
            }
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Spatial transparent wave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.8;
        r.alpha *= 0.968;
        if (r.alpha < 0.015 || r.radius > 340) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = pal.ripple;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Floating SMS noise -> signal glyphs
      ctx.textBaseline = "middle";
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -24) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -80) p.x = width + 60;
          if (p.x > width + 80) p.x = -60;
        }
        let drawX = p.x;
        let drawY = p.y;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const push = (1 - dist / 150) * 18;
            drawX += (dx / (dist || 1)) * push;
            drawY += (dy / (dist || 1)) * push;
          }
        }
        ctx.font = `700 ${p.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = p.isSignal ? pal.accent : pal.glyph;
        ctx.fillText(p.text, drawX, drawY);
      }
    }

    function loop(now) {
      if (heroVisible && !prefersReducedMotion) {
        drawFrame(now);
      }
      rafId = requestAnimationFrame(loop);
    }

    window.__hushRedrawHero = () => drawFrame(performance.now());
    let lastRippleAt = 0;
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      const now = performance.now();
      if (!prefersReducedMotion && now - lastRippleAt > 260) {
        lastRippleAt = now;
        ripples.push({ x: pointer.x, y: pointer.y, radius: 10, alpha: 0.65 });
        if (ripples.length > 5) ripples.shift();
      }
    });
    heroSection.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0].isIntersecting;
        },
        { threshold: 0.05 },
      );
      io.observe(heroSection);
    }

    window.addEventListener("resize", resize);
    resize();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
    window.addEventListener("pagehide", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // ------------------------------------------------------------------------
  // 3. 3D-Tilt Phone Frame & Screen Switcher
  // ------------------------------------------------------------------------
  const phoneFrame = document.getElementById("phoneFrame");
  if (phoneFrame && !prefersReducedMotion) {
    phoneFrame.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = phoneFrame.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = Math.max(-6, Math.min(6, px * 12));
      const rotX = Math.max(-6, Math.min(6, -py * 12));
      phoneFrame.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });
    phoneFrame.addEventListener("pointerleave", () => {
      phoneFrame.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  document.querySelectorAll("[data-phone-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPhoneView = btn.dataset.phoneView;
      document.querySelectorAll("[data-phone-view]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const showTape = currentPhoneView === "tape";
      heroOverviewImg.classList.toggle("is-hidden", showTape);
      heroTapeImg.classList.toggle("is-hidden", !showTape);
      const skin = SKIN_MAP[currentSkinKey] || SKIN_MAP.thermal_ledger;
      phoneCaption.innerHTML = showTape
        ? `Viewing: <strong>${skin.name} · ${skin.logLabel}</strong> · SQL-paged log &amp; date filters`
        : `Active skin: <strong>${skin.name}</strong> · ${skin.short}`;
    });
  });

  // ------------------------------------------------------------------------
  // 4. Live 4-Stage On-Device SMS Firewall Simulator
  // ------------------------------------------------------------------------
  const PRESETS = [
    {
      label: "HDFC UPI Debit",
      header: "AX-HDFCBK-S",
      body: "Sent Rs.1,140.00 from HDFC Bank A/c XX1234 to SWIGGY on 29-12-26. Ref 436412345678. Avl Bal Rs.48,210.50",
    },
    {
      label: "Amazon Refund",
      header: "VM-HDFCBK-T",
      body: "Refund of Rs.2,450.00 credited to your HDFC Card XX5678 from AMAZON INDIA on 28-12-26. Ref 9981234567.",
    },
    {
      label: "OTP Alert",
      header: "AD-HDFCBK-S",
      body: "482910 is your OTP for online transaction of INR 3,200.00 at FLIPKART. Valid for 10 mins. Do not share.",
    },
    {
      label: "Fake Loan Scam",
      header: "VM-LOANBK-P",
      body: "Congrats! Pre-approved Rs.5,00,000 instant credit to your account. Claim now at http://bit.ly/fast-loan99",
    },
    {
      label: "Pre-Debit Reminder",
      header: "AX-ICICIB-S",
      body: "Alert: Rs.1,499.00 will be debited from your ICICI A/c XX9042 on 05 Jan 2027 towards NETFLIX auto-pay.",
    },
    {
      label: "Salary Credit",
      header: "JX-SBIINB-T",
      body: "NEFT Cr INR 95,000.00 deposited in SBI A/c XX7144 by ACME SALARY PAYROLL on 26-12-26. Avl Bal INR 1,32,616.00",
    },
  ];

  const presetRow = document.getElementById("presetRow");
  const smsHeaderEl = document.getElementById("smsHeader");
  const smsBodyEl = document.getElementById("smsBody");
  const runSimBtn = document.getElementById("runSimBtn");
  const simVerdict = document.getElementById("simVerdict");
  const simJson = document.getElementById("simJson");

  function setStage(idx, state, statusText, detail) {
    const row = document.querySelector(`[data-stage="${idx}"]`);
    const st = document.getElementById(`stageStatus${idx}`);
    const dt = document.getElementById(`stageDetail${idx}`);
    if (!row || !st || !dt) return;
    row.classList.remove("is-running", "is-pass", "is-drop", "is-skip");
    if (state) row.classList.add(state);
    st.textContent = statusText;
    if (detail) dt.textContent = detail;
  }

  function evaluateSms(headerRaw, bodyRaw) {
    const header = (headerRaw || "").trim().toUpperCase();
    const body = (bodyRaw || "").trim();

    // Stage 1: TRAI DLT header gate
    const isPersonalPhone = /^\+?\d{7,}$/.test(header);
    const isPromoOrGov = /-(P|G)$/.test(header);
    const validDlt = /^[A-Z]{2}-[A-Z0-9]{3,10}-(T|S)$/.test(header) || /^[A-Z0-9]{4,10}$/.test(header);
    if (!header || isPersonalPhone || isPromoOrGov || !validDlt) {
      return {
        dropAt: 0,
        reasons: [
          isPersonalPhone
            ? "Personal mobile number blocked"
            : isPromoOrGov
              ? "Promotional/Gov suffix (-P/-G) blocked"
              : "Header failed TRAI DLT (-T / -S) allowlist",
        ],
        verdict: "DROPPED IN MEMORY",
        verdictClass: "out-badge-drop",
        payload: {
          disposition: "DROPPED_IN_MEMORY",
          stage: "1 · TRAI_DLT_HEADER_GATE",
          senderHeader: header || "(empty)",
          reason: isPromoOrGov ? "Non-transactional DLT suffix (-P/-G)" : "Unverified or personal sender",
          rawSmsBody: null,
          storedBytes: 0,
        },
      };
    }

    // Stage 2: Scam / OTP / Future-tense firewall
    const hasOtp = /\b(?:otp|one[\s-]?time[\s-]?password|verification\s+code|do\s+not\s+share)\b/i.test(body);
    const hasUrlScam = /(?:https?:\/\/|bit\.ly|tinyurl\.com|pre-?approved|instant\s+loan|won\s+rs|claim\s+now)/i.test(body);
    const hasFutureDebit = /\b(?:will\s+be|to\s+be)\s+(?:debited|charged|deducted)\b/i.test(body);
    const hasNonFin = /\b(?:returned\s+unpaid|dishonoured|bounced|avoid\s+(?:non-?maintenance\s+)?charges|reward\s+points\s+worth|matures\s+on)\b/i.test(body);

    if (hasOtp || hasUrlScam || hasFutureDebit || hasNonFin) {
      const reason = hasOtp
        ? "OTP / verification code — discarded immediately"
        : hasUrlScam
          ? "Promotional / phishing URL or loan bait blocked"
          : hasFutureDebit
            ? "Pre-debit reminder ('will be / to be debited') stripped"
            : "Non-transaction bank notice ignored";
      return {
        dropAt: 1,
        reasons: ["DLT header passed (-T/-S)", reason],
        verdict: "DROPPED IN MEMORY",
        verdictClass: "out-badge-drop",
        payload: {
          disposition: "DROPPED_IN_MEMORY",
          stage: "2 · SCAM_OTP_TENSE_FIREWALL",
          senderHeader: header,
          reason,
          rawSmsBody: null,
          storedBytes: 0,
        },
      };
    }

    // Stage 3: Issuer template mask + leftmost amount extraction
    const masked = body.replace(
      /(?:avl\.?\s*bal(?:ance)?|avail\.?\s*bal(?:ance)?|updated\s*bal(?:ance)?|available\s*limit)\s*(?:is|:|-)?\s*(?:inr|rs\.?|₹)?\s*[\d,]+(?:\.\d{1,2})?/gi,
      (m) => " ".repeat(m.length),
    );
    const amtMatch = masked.match(/(?:inr|rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i);
    if (!amtMatch) {
      return {
        dropAt: 2,
        reasons: ["DLT header passed", "No OTP / scam / future-tense trigger", "No structural currency amount found"],
        verdict: "UNPARSED COUNTER +1",
        verdictClass: "out-badge-refund",
        payload: {
          disposition: "UNPARSED_BANK_ALERT",
          stage: "3 · ISSUER_TEMPLATE_ENGINE",
          senderHeader: header,
          reason: "No verified amount pattern matched — count incremented only",
          rawSmsBody: null,
          storedBytes: 0,
        },
      };
    }

    const amountNum = Number(amtMatch[1].replace(/,/g, ""));
    const acctMatch = body.match(/(?:a\/c|acct|account|card)\s*(?:no\.?)?\s*(?:xx+|x+|\*+|••)?(\d{4})/i);
    const last4 = acctMatch ? acctMatch[1] : "XXXX";
    const refMatch = body.match(/\b(?:ref|utr|rrn)(?:\s*(?:no\.?|:))?\s*([A-Z0-9]{6,})\b/i);
    const issuerMatch = header.match(/(HDFC|ICICI|SBI|AXIS|KOTAK|IDFC|YES|INDUS|BOB|PNB|FEDERAL|CANARA)/);
    const issuer = issuerMatch ? issuerMatch[1] : header.replace(/^[A-Z]{2}-|-[TS]$/g, "");

    let txType = "EXPENSE_DEBIT";
    let category = "General Spend";
    let badgeClass = "out-badge-store";
    let included = true;
    if (/\b(?:refund|reversal|reversed|cashback\s+reversed)\b/i.test(body)) {
      txType = "REFUND_REVERSAL";
      category = "Refunds (Separate)";
      badgeClass = "out-badge-refund";
      included = false;
    } else if (/\b(?:salary|neft\s+cr|imps\s+cr|credited\s+by|deposited)\b/i.test(body)) {
      txType = "INCOME_CREDIT";
      category = "Credits / Salary";
      badgeClass = "out-badge-credit";
      included = false;
    } else if (/swiggy|zomato|eats|cafe|restaur/i.test(body)) {
      category = "Food & Dining";
    } else if (/blinkit|zepto|bigbasket|dmart|grocer/i.test(body)) {
      category = "Groceries";
    } else if (/amazon|flipkart|myntra|ajio/i.test(body)) {
      category = "Shopping";
    } else if (/uber|ola|rapido|metro|fuel|petrol/i.test(body)) {
      category = "Transport";
    }

    const merchMatch =
      body.match(/\b(?:to|at|towards)\s+([A-Z][A-Z0-9 &.'-]{2,26}?)(?=\s+on\b|\s+ref\b|\.|,|$)/i) ||
      body.match(/\b(?:from|by)\s+([A-Z][A-Z0-9 &.'-]{2,26}?)(?=\s+on\b|\s+ref\b|\.|,|$)/i);
    const merchant = merchMatch ? merchMatch[1].trim() : issuer;
    const instrument = /\bcard\b/i.test(body)
      ? "CREDIT_CARD"
      : /\b(?:upi|sent\s+rs)\b/i.test(body)
        ? "UPI"
        : "BANK_TRANSFER";

    const fakeHmac = "sha256:" + Array.from(`${header}|${amtMatch[1]}|${last4}`)
      .reduce((acc, ch) => ((acc << 5) - acc + ch.charCodeAt(0)) >>> 0, 2166136261)
      .toString(16)
      .padStart(8, "0") + "…";

    return {
      dropAt: -1,
      reasons: [
        `DLT header verified (${header})`,
        "Passed OTP, scam, URL & tense firewall",
        `Parsed ${txType} · ${issuer} ••${last4}`,
        "Saved to SQLCipher · raw SMS wiped",
      ],
      verdict: `STORED · ${txType}`,
      verdictClass: badgeClass,
      payload: {
        disposition: "STORED_ENCRYPTED",
        txType,
        includedInTotalSpend: included,
        amount: `₹${amountNum.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        instrument,
        account: `${issuer} ••${last4}`,
        merchant,
        category,
        dedupeFingerprint: refMatch ? `${fakeHmac} (ref-linked)` : fakeHmac,
        rawSmsBody: null,
        storage: "SQLCipher (AES-256-GCM · Keystore wrapped)",
      },
    };
  }

  let simTimers = [];
  function runSimulator() {
    simTimers.forEach(clearTimeout);
    simTimers = [];
    const res = evaluateSms(smsHeaderEl.value, smsBodyEl.value);
    const delay = prefersReducedMotion ? 0 : 130;

    for (let i = 0; i < 4; i++) {
      setStage(i, "is-running", "Checking…", null);
    }
    simVerdict.textContent = "RUNNING…";
    simVerdict.className = "out-badge-store";

    for (let i = 0; i < 4; i++) {
      const id = setTimeout(() => {
        if (res.dropAt === -1) {
          setStage(i, "is-pass", i === 3 ? "Stored" : "Pass", res.reasons[i]);
        } else if (i < res.dropAt) {
          setStage(i, "is-pass", "Pass", res.reasons[i]);
        } else if (i === res.dropAt) {
          setStage(i, "is-drop", res.dropAt === 2 ? "Unparsed" : "Blocked", res.reasons[i]);
        } else {
          setStage(i, "is-skip", "Skipped", "Never reached — raw SMS already discarded");
        }
        if (i === 3) {
          simVerdict.textContent = res.verdict;
          simVerdict.className = res.verdictClass;
          simJson.textContent = JSON.stringify(res.payload, null, 2);
        }
      }, delay * (i + 1));
      simTimers.push(id);
    }
  }

  PRESETS.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `preset-pill${idx === 0 ? " active" : ""}`;
    btn.textContent = p.label;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".preset-pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      smsHeaderEl.value = p.header;
      smsBodyEl.value = p.body;
      runSimulator();
    });
    presetRow.appendChild(btn);
  });

  smsHeaderEl.value = PRESETS[0].header;
  smsBodyEl.value = PRESETS[0].body;
  runSimBtn.addEventListener("click", runSimulator);
  runSimulator();

  // ------------------------------------------------------------------------
  // 5. Manifest Permission Inspector
  // ------------------------------------------------------------------------
  const manifestCode = document.getElementById("manifestCode");
  const MANIFEST_VIEWS = {
    blocked: `<span class="perm-comment">&lt;!-- Hard compile-time removal in app/src/main/AndroidManifest.xml (v0.1.x) --&gt;</span>
<span class="perm-removed">&lt;uses-permission android:name="android.permission.INTERNET" tools:node="remove" /&gt;</span>
<span class="perm-removed">&lt;uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" tools:node="remove" /&gt;</span>
<span class="perm-removed">&lt;uses-permission android:name="android.permission.ACCESS_WIFI_STATE" tools:node="remove" /&gt;</span>
<span class="perm-removed">&lt;uses-permission android:name="com.google.android.gms.permission.AD_ID" tools:node="remove" /&gt;</span>
<span class="perm-removed">&lt;uses-permission android:name="android.permission.FOREGROUND_SERVICE" tools:node="remove" /&gt;</span>`,
    allowed: `<span class="perm-comment">&lt;!-- Minimal local-only permissions declared in release v0.1.6 --&gt;</span>
<span class="perm-allowed">&lt;uses-permission android:name="android.permission.RECEIVE_SMS" /&gt;</span>
<span class="perm-allowed">&lt;uses-permission android:name="android.permission.READ_SMS" /&gt;</span>
<span class="perm-allowed">&lt;uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" /&gt;</span>
<span class="perm-allowed">&lt;uses-permission android:name="android.permission.USE_BIOMETRIC" /&gt;</span>
<span class="perm-comment">&lt;!-- Zero VIBRATE, zero CAMERA, zero LOCATION, zero CONTACTS --&gt;</span>`,
  };

  function renderManifest(mode) {
    manifestCode.innerHTML = MANIFEST_VIEWS[mode] || MANIFEST_VIEWS.blocked;
  }
  document.querySelectorAll("[data-manifest]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-manifest]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderManifest(tab.dataset.manifest);
    });
  });
  renderManifest("blocked");

  // ------------------------------------------------------------------------
  // 6. Interactive Isolated Layered Architecture Explorer
  // ------------------------------------------------------------------------
  const ARCH_DATA = {
    core: {
      kicker: "Layer 1 · Air-Gapped On-Device Engine",
      title: "Air-Gapped Local Core",
      desc: "Every line of SMS ingestion, anti-spam filtering, issuer template parsing, SQLCipher persistence, and local export lives in modules with zero HTTP, push, billing, or AI SDK dependencies — enforced at compile time.",
      allowTitle: "Modules & Capabilities",
      allow: [
        ":core:sms (BroadcastReceiver, Scanner)",
        ":core:engine (DLT gate, ML, templates)",
        ":core:data (Room + SQLCipher + Keystore)",
        ":core:export (PDF, CSV, .ese.bak)",
        ":core:domain (pure Kotlin models)",
      ],
      blockTitle: "Forbidden Inside Core",
      block: [
        "java.net.* / okhttp3 / ktor",
        "Firebase / push SDKs",
        "Google Play Billing client",
        "Cloud AI / LLM SDKs",
        "Raw SMS body persistence",
      ],
    },
    dto: {
      kicker: "Boundary · Narrow Allowlist Firewall",
      title: "AnonymizedSpendSnapshot DTO",
      desc: "Only when a subscriber explicitly opts in to AI Spend Insights can a pure domain serializer construct a stripped aggregate summary. Raw messages, account numbers, and personal metadata can never cross this wall.",
      allowTitle: "Allowed Fields (Opt-In Only)",
      allow: [
        "Currency code (e.g., INR)",
        "Cycle date range (start–end)",
        "Total spend, refunds & credits",
        "Category % shares & counts",
        "Coarse weekly spend deltas",
      ],
      blockTitle: "Permanently Blocked",
      block: [
        "RawSmsInput / SMS bodies",
        "OTPs, PINs & personal chats",
        "Account maskedLast4 & keys",
        "sourceSmsHmac & refIdHmac",
        "userNote & aliases (by default)",
      ],
    },
    net: {
      kicker: "Layer 2 · Isolated Optional Connected Modules",
      title: "Optional News, Billing & AI Layer",
      desc: "Upcoming connected features sit in completely isolated Gradle modules that cannot depend on :core:sms, :core:engine, or :core:data. Cloud AI keys never ship inside the APK — requests pass through a backend proxy verifying Play Billing entitlement.",
      allowTitle: "Upcoming Modules",
      allow: [
        ":core:updates (News + opt-in push)",
        ":core:billing (Play Billing status)",
        ":core:ai-insights (Opt-in summary AI)",
        "HTTPS/TLS transport only",
        "Pre-use consent gate UI",
      ],
      blockTitle: "Cannot Reference",
      block: [
        "SmsInboxScanner",
        "TransactionEntity / Room DAOs",
        "ProcessedSmsEntry ledger",
        "Hardcoded LLM API keys",
        "AD_ID / ad trackers",
      ],
    },
  };

  function renderArch(key) {
    const d = ARCH_DATA[key] || ARCH_DATA.core;
    document.getElementById("archKicker").textContent = d.kicker;
    document.getElementById("archTitle").textContent = d.title;
    document.getElementById("archDesc").textContent = d.desc;
    document.getElementById("archAllowTitle").textContent = d.allowTitle;
    document.getElementById("archBlockTitle").textContent = d.blockTitle;
    document.getElementById("archAllowList").innerHTML = d.allow.map((i) => `<li>${i}</li>`).join("");
    document.getElementById("archBlockList").innerHTML = d.block.map((i) => `<li>${i}</li>`).join("");
  }
  document.querySelectorAll("[data-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-arch]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderArch(btn.dataset.arch);
    });
  });
  renderArch("core");

  // ------------------------------------------------------------------------
  // 7. Mobile Nav Drawer & Accessible "Soon on Google Play" Modal
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "×" : "☰";
    });
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  const playModal = document.getElementById("playModal");
  const playModalClose = document.getElementById("playModalClose");
  const playModalOk = document.getElementById("playModalOk");
  let lastFocused = null;

  function openPlayModal() {
    lastFocused = document.activeElement;
    playModal.classList.add("open");
    playModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    playModalClose.focus();
  }
  function closePlayModal() {
    playModal.classList.remove("open");
    playModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }
  document.querySelectorAll("[data-open-play-modal]").forEach((btn) => {
    btn.addEventListener("click", openPlayModal);
  });
  playModalClose.addEventListener("click", closePlayModal);
  playModalOk.addEventListener("click", closePlayModal);
  playModal.addEventListener("click", (e) => {
    if (e.target === playModal) closePlayModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && playModal.classList.contains("open")) {
      closePlayModal();
    }
  });

  // ------------------------------------------------------------------------
  // 8. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revIO = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );
    reveals.forEach((el) => revIO.observe(el));
  }
})();
