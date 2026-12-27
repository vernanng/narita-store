(function () {
  "use strict";

  const STORE_CONFIG = {
    whatsappNumber: "", // Isi nomor WA tanpa +, contoh: "6281234567890"
    prices: {
      "500g": 60000,
      "1kg": 120000
    }
  };

  const STORAGE_KEY = "narita_store_v1";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const VALID_SIZES = ["500g", "1kg"];

  const SIZE_LABELS = {
    "500g": "500 g",
    "1kg": "1 kg"
  };

  const VARIETIES = [
    {
      id: "bulat",
      name: { id: "Bulat Original", en: "Original Round" },
      tag: { id: "Favorit", en: "Popular" },
      desc: {
        id: "Klasik, padat, dan renyah di setiap gigitan dengan aroma tenggiri gurih.",
        en: "Classic bite-sized puffs with rich savory mackerel crunch."
      }
    },
    {
      id: "panjang",
      name: { id: "Panjang Original", en: "Original Long" },
      tag: { id: "Klasik", en: "Classic" },
      desc: {
        id: "Bentuk stik renyah memanjang, pas untuk camilan santai atau teman makan.",
        en: "Crisp elongated sticks, ideal for casual snacking or alongside meals."
      }
    },
    {
      id: "warna-bulat",
      name: { id: "Warna-Warni Bulat", en: "Colorful Round" },
      tag: { id: "Ceria", en: "Festive" },
      desc: {
        id: "Varian bulat penuh warna yang disukai anak-anak hingga hantaran keluarga.",
        en: "Cheerful colorful round crackers loved by kids and great for gifting."
      }
    },
    {
      id: "warna-panjang",
      name: { id: "Warna-Warni Panjang", en: "Colorful Long" },
      tag: { id: "Oleh-Oleh", en: "Gift Pick" },
      desc: {
        id: "Stik warna-warni renyah, favorit untuk oleh-oleh khas Moro.",
        en: "Crisp colorful sticks, a favorite Moro souvenir pack."
      }
    }
  ];

  const VALID_VARIETY_IDS = VARIETIES.map(function (v) {
    return v.id;
  });

  const COPY = {
    id: {
      brandSub: "Moro · Kepri",
      bagLabel: "Tas",
      heroBadge: "Asli Moro, Kepulauan Riau",
      heroTitle: "Kerupuk Atom Ikan Tenggiri, Renyah & Gurih Alami",
      heroDesc: "Dibuat segar di Moro dalam 4 varian favorit. Pilih kemasan 500 g atau 1 kg — gratis ambil di tempat atau kirim ke seluruh Indonesia.",
      trust: ["Ikan Tenggiri Asli", "Gratis Ambil di Moro", "Kirim Seluruh Indonesia"],
      ctaPrimary: "Pilih Varian",
      ctaSecondary: "Cara Pesan",
      productsHeading: "4 Varian Pilihan",
      productsSub: "Campur ukuran 500 g dan 1 kg sesuai kebutuhan Anda.",
      addBtn: "+ Tambah",
      otherSizeNote: function (sizeLbl, qty) {
        return "Di tas: " + qty + "× " + sizeLbl;
      },
      howHeading: "Pengambilan & Pengiriman",
      howSub: "Pilih cara terima pesanan — ikut tertulis di ringkasan WhatsApp Anda.",
      pickupTitle: "Ambil di Moro (Gratis)",
      pickupDesc: "Tanpa ongkir. Ambil langsung saat pesanan siap.",
      deliveryTitle: "Kirim Seluruh Indonesia",
      deliveryDesc: "Ongkos kirim dikonfirmasi lewat WhatsApp.",
      modalPickup: "Ambil (Gratis)",
      modalDelivery: "Kirim Paket",
      steps: [
        { num: "1", title: "Pilih varian & ukuran", desc: "Campur kemasan 500 g dan 1 kg." },
        { num: "2", title: "Cek ringkasan & total", desc: "Periksa jumlah dan cara terima." },
        { num: "3", title: "Salin pesan WhatsApp", desc: "Tempel & kirim ke WhatsApp Narita." }
      ],
      packsLabel: function (count) {
        return count + " kemasan";
      },
      reviewBtn: "Lihat Ringkasan",
      modalTitle: "Ringkasan Pesanan",
      emptyTitle: "Tas belanja masih kosong",
      emptyDesc: "Tambahkan varian favorit Anda untuk membuat pesan pesanan WhatsApp.",
      subtotalLabel: "Total Produk",
      shipNotePickup: "Ambil gratis di Moro (tanpa ongkos kirim).",
      shipNoteDelivery: "Ongkos kirim dikonfirmasi lewat WhatsApp sebelum bayar.",
      buyerNameLabel: "Nama (opsional)",
      buyerNamePlaceholder: "Contoh: Rina",
      buyerNoteLabel: "Catatan / Kota (opsional)",
      buyerNotePlaceholder: "Contoh: Batam",
      waPreviewLabel: "Pratinjau Pesan WhatsApp",
      waDirectBtn: "Kirim via WhatsApp",
      copyBtn: "Salin Pesan Pesanan",
      clearBtn: "Kosongkan",
      copiedOk: "Pesan pesanan berhasil disalin!",
      copiedFallback: "Teks pesan sudah dipilih — silakan tekan Salin.",
      faqHeading: "Pertanyaan Umum",
      faqSub: "Info singkat seputar daya tahan, pengambilan, dan pengiriman.",
      faqs: [
        {
          q: "Berapa lama kerupuk tahan renyah?",
          a: "Simpan dalam toples atau kemasan tertutup rapat di tempat sejuk dan kering agar tetap renyah hingga beberapa minggu."
        },
        {
          q: "Bagaimana cara ambil gratis di Moro?",
          a: "Pilih opsi \"Ambil di Moro (Gratis)\" di ringkasan pesanan, lalu kirim pesan WhatsApp untuk menentukan jadwal pengambilan."
        },
        {
          q: "Apakah bisa kirim ke luar Kepulauan Riau?",
          a: "Ya, pengiriman tersedia ke seluruh Indonesia. Ongkos kirim disesuaikan alamat dan dikonfirmasi lewat WhatsApp sebelum pembayaran."
        },
        {
          q: "Bisa campur varian dan ukuran 500 g / 1 kg?",
          a: "Tentu! Anda bebas mencampur keempat varian serta ukuran 500 g dan 1 kg dalam satu pesanan."
        }
      ],
      footer1: "Kerupuk Atom Narita · Moro, Kepulauan Riau",
      footer2: "Gratis ambil di Moro · Kirim ke seluruh Indonesia",
      waHeader: "Halo Kerupuk Atom Narita, saya ingin memesan:",
      waTotal: "Subtotal produk",
      waMethodLabel: "Pengambilan",
      waPickup: "Ambil di Moro (Gratis)",
      waDelivery: "Kirim (cek ongkir)",
      waName: "Nama",
      waNote: "Catatan",
      waClosing: "Mohon info ketersediaan stok. Terima kasih!"
    },
    en: {
      brandSub: "Moro · Kepri",
      bagLabel: "Bag",
      heroBadge: "Handcrafted in Moro, Kepri",
      heroTitle: "Crisp Mackerel Crackers, Freshly Made in Moro",
      heroDesc: "Freshly made in Moro in 4 favorite varieties. Choose 500 g or 1 kg packs — free pickup in Moro or delivery across Indonesia.",
      trust: ["Real Mackerel", "Free Moro Pickup", "Indonesia-Wide Delivery"],
      ctaPrimary: "Choose Varieties",
      ctaSecondary: "How to Order",
      productsHeading: "4 Signature Varieties",
      productsSub: "Mix 500 g and 1 kg packs freely in one order.",
      addBtn: "+ Add",
      otherSizeNote: function (sizeLbl, qty) {
        return "In bag: " + qty + "× " + sizeLbl;
      },
      howHeading: "Pickup & Delivery",
      howSub: "Pick how you want to receive your order — included in your WhatsApp summary.",
      pickupTitle: "Pickup in Moro (Free)",
      pickupDesc: "No shipping fee. Collect when your order is ready.",
      deliveryTitle: "Delivery Across Indonesia",
      deliveryDesc: "Shipping fee confirmed via WhatsApp.",
      modalPickup: "Pickup (Free)",
      modalDelivery: "Delivery",
      steps: [
        { num: "1", title: "Pick variety & size", desc: "Mix 500 g and 1 kg packs." },
        { num: "2", title: "Check total & option", desc: "Review quantities and fulfillment." },
        { num: "3", title: "Copy WhatsApp note", desc: "Paste & send to Narita's WhatsApp." }
      ],
      packsLabel: function (count) {
        return count === 1 ? "1 pack" : count + " packs";
      },
      reviewBtn: "Review Order",
      modalTitle: "Order Summary",
      emptyTitle: "Your bag is empty",
      emptyDesc: "Add your favorite varieties to build a ready-to-send WhatsApp order note.",
      subtotalLabel: "Items Subtotal",
      shipNotePickup: "Free pickup in Moro (no shipping fee).",
      shipNoteDelivery: "Shipping fee will be confirmed via WhatsApp before payment.",
      buyerNameLabel: "Name (optional)",
      buyerNamePlaceholder: "e.g., Rina",
      buyerNoteLabel: "Note / City (optional)",
      buyerNotePlaceholder: "e.g., Batam",
      waPreviewLabel: "WhatsApp Order Message Preview",
      waDirectBtn: "Send via WhatsApp",
      copyBtn: "Copy Order Message",
      clearBtn: "Clear Bag",
      copiedOk: "Order message copied!",
      copiedFallback: "Message selected — please press Copy.",
      faqHeading: "Common Questions",
      faqSub: "Quick info on freshness, Moro pickup, and shipping.",
      faqs: [
        {
          q: "How long do the crackers stay crisp?",
          a: "Store in an airtight container or sealed pack in a cool, dry place to stay crisp for weeks."
        },
        {
          q: "How does free pickup in Moro work?",
          a: "Choose \"Pickup in Moro (Free)\" in your order summary, then send the WhatsApp note to arrange pickup time."
        },
        {
          q: "Do you deliver outside Kepulauan Riau?",
          a: "Yes, delivery is available across Indonesia. Shipping is confirmed via WhatsApp based on your address before payment."
        },
        {
          q: "Can I mix varieties and 500 g / 1 kg sizes?",
          a: "Of course! You can freely mix all four varieties and both 500 g and 1 kg packs in one order."
        }
      ],
      footer1: "Kerupuk Atom Narita · Moro, Kepulauan Riau",
      footer2: "Free pickup in Moro · Delivery across Indonesia",
      waHeader: "Hello Kerupuk Atom Narita, I would like to order:",
      waTotal: "Items subtotal",
      waMethodLabel: "Fulfillment",
      waPickup: "Pickup in Moro (Free)",
      waDelivery: "Delivery (confirm shipping)",
      waName: "Name",
      waNote: "Note",
      waClosing: "Please confirm stock availability. Thank you!"
    }
  };

  function getWhatsappDigits() {
    return String(STORE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  }

  function formatRp(n) {
    return "Rp " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function cartKey(varietyId, sizeKey) {
    return varietyId + ":" + sizeKey;
  }

  function loadState() {
    const defaults = {
      lang: "id",
      activeSize: "500g",
      fulfillment: "pickup",
      cart: {}
    };
    try {
      if (typeof localStorage === "undefined" || !localStorage) {
        return defaults;
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaults;

      const lang = parsed.lang === "en" ? "en" : "id";
      const activeSize = parsed.activeSize === "1kg" ? "1kg" : "500g";
      const fulfillment = parsed.fulfillment === "delivery" ? "delivery" : "pickup";
      const cart = {};

      if (parsed.cart && typeof parsed.cart === "object") {
        Object.keys(parsed.cart).forEach(function (k) {
          const parts = k.split(":");
          if (parts.length !== 2) return;
          const vId = parts[0];
          const sz = parts[1];
          const qty = Number(parsed.cart[k]);
          if (
            VALID_VARIETY_IDS.indexOf(vId) !== -1 &&
            VALID_SIZES.indexOf(sz) !== -1 &&
            Number.isInteger(qty) &&
            qty > 0 &&
            qty <= 999
          ) {
            cart[k] = qty;
          }
        });
      }

      return {
        lang: lang,
        activeSize: activeSize,
        fulfillment: fulfillment,
        cart: cart
      };
    } catch (_err) {
      return defaults;
    }
  }

  function saveState() {
    try {
      if (typeof localStorage === "undefined" || !localStorage) return;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          activeSize: state.activeSize,
          fulfillment: state.fulfillment,
          cart: state.cart
        })
      );
    } catch (_err) {
      // Ignore storage errors in private or sandboxed browsers.
    }
  }

  const persisted = loadState();
  const state = {
    lang: persisted.lang,
    activeSize: persisted.activeSize,
    fulfillment: persisted.fulfillment,
    cart: persisted.cart,
    buyerName: "",
    buyerNote: "",
    modalOpen: false,
    lastTrigger: null
  };

  function getQty(varietyId, sizeKey) {
    return state.cart[cartKey(varietyId, sizeKey)] || 0;
  }

  function setQty(varietyId, sizeKey, qty) {
    const key = cartKey(varietyId, sizeKey);
    if (qty <= 0) {
      delete state.cart[key];
    } else {
      state.cart[key] = Math.min(999, qty);
    }
    saveState();
  }

  function getCartSummary() {
    const items = [];
    let totalPacks = 0;
    let totalPrice = 0;
    VARIETIES.forEach(function (v) {
      VALID_SIZES.forEach(function (sz) {
        const qty = getQty(v.id, sz);
        if (qty > 0) {
          const subtotal = qty * STORE_CONFIG.prices[sz];
          totalPacks += qty;
          totalPrice += subtotal;
          items.push({ variety: v, sizeKey: sz, qty: qty, subtotal: subtotal });
        }
      });
    });
    return { items: items, totalPacks: totalPacks, totalPrice: totalPrice };
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function drawRoundCracker(svg, cx, cy, rx, ry, fillVar, opacity) {
    svg.appendChild(svgEl("ellipse", {
      cx: cx,
      cy: cy + 2.5,
      rx: rx,
      ry: ry,
      fill: "var(--fg)",
      "fill-opacity": "0.1"
    }));
    svg.appendChild(svgEl("ellipse", {
      cx: cx,
      cy: cy,
      rx: rx,
      ry: ry,
      fill: fillVar,
      "fill-opacity": opacity || "0.92",
      stroke: "var(--card)",
      "stroke-width": "1.6"
    }));
    svg.appendChild(svgEl("ellipse", {
      cx: cx - rx * 0.18,
      cy: cy - ry * 0.22,
      rx: rx * 0.42,
      ry: ry * 0.26,
      fill: "var(--card)",
      "fill-opacity": "0.35"
    }));
    svg.appendChild(svgEl("circle", {
      cx: cx + rx * 0.26,
      cy: cy + ry * 0.18,
      r: "1.3",
      fill: "var(--fg)",
      "fill-opacity": "0.22"
    }));
    svg.appendChild(svgEl("circle", {
      cx: cx - rx * 0.3,
      cy: cy + ry * 0.24,
      r: "1.1",
      fill: "var(--fg)",
      "fill-opacity": "0.18"
    }));
  }

  function drawStickCracker(svg, x, y, w, h, angle, fillVar, opacity) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const g = svgEl("g", {
      transform: "rotate(" + angle + " " + cx + " " + cy + ")"
    });
    g.appendChild(svgEl("rect", {
      x: x,
      y: y + 2.5,
      width: w,
      height: h,
      rx: h / 2,
      fill: "var(--fg)",
      "fill-opacity": "0.1"
    }));
    g.appendChild(svgEl("rect", {
      x: x,
      y: y,
      width: w,
      height: h,
      rx: h / 2,
      fill: fillVar,
      "fill-opacity": opacity || "0.92",
      stroke: "var(--card)",
      "stroke-width": "1.6"
    }));
    g.appendChild(svgEl("rect", {
      x: x + 8,
      y: y + 3.5,
      width: w - 18,
      height: h * 0.24,
      rx: h * 0.12,
      fill: "var(--card)",
      "fill-opacity": "0.36"
    }));
    g.appendChild(svgEl("circle", {
      cx: x + w * 0.28,
      cy: y + h * 0.65,
      r: "1.2",
      fill: "var(--fg)",
      "fill-opacity": "0.2"
    }));
    g.appendChild(svgEl("circle", {
      cx: x + w * 0.72,
      cy: y + h * 0.58,
      r: "1.1",
      fill: "var(--fg)",
      "fill-opacity": "0.2"
    }));
    svg.appendChild(g);
  }

  function buildProductSvg(varietyId) {
    const svg = svgEl("svg", {
      viewBox: "0 0 220 120",
      class: "product-svg",
      "aria-hidden": "true"
    });

    svg.appendChild(svgEl("ellipse", {
      cx: 110,
      cy: 92,
      rx: 68,
      ry: 13,
      fill: "var(--fg)",
      "fill-opacity": "0.08"
    }));

    if (varietyId === "bulat") {
      drawRoundCracker(svg, 72, 66, 22, 19, "var(--cracker-1)", "0.86");
      drawRoundCracker(svg, 148, 66, 22, 19, "var(--cracker-5)", "0.86");
      drawRoundCracker(svg, 95, 50, 23, 20, "var(--cracker-5)", "0.94");
      drawRoundCracker(svg, 128, 52, 22, 19, "var(--cracker-1)", "0.94");
      drawRoundCracker(svg, 110, 72, 24, 20, "var(--cracker-1)", "0.98");
    } else if (varietyId === "panjang") {
      drawStickCracker(svg, 48, 42, 74, 17, -18, "var(--cracker-1)", "0.84");
      drawStickCracker(svg, 98, 40, 74, 17, 16, "var(--cracker-5)", "0.88");
      drawStickCracker(svg, 68, 58, 78, 18, -6, "var(--cracker-5)", "0.94");
      drawStickCracker(svg, 78, 73, 76, 17, 7, "var(--cracker-1)", "0.98");
    } else if (varietyId === "warna-bulat") {
      drawRoundCracker(svg, 70, 68, 22, 19, "var(--cracker-2)", "0.88");
      drawRoundCracker(svg, 150, 67, 22, 19, "var(--cracker-4)", "0.88");
      drawRoundCracker(svg, 96, 48, 22, 19, "var(--cracker-3)", "0.94");
      drawRoundCracker(svg, 130, 50, 22, 19, "var(--cracker-5)", "0.9");
      drawRoundCracker(svg, 111, 71, 24, 20, "var(--cracker-1)", "0.96");
    } else {
      drawStickCracker(svg, 46, 42, 74, 17, -20, "var(--cracker-2)", "0.88");
      drawStickCracker(svg, 98, 41, 74, 17, 18, "var(--cracker-4)", "0.88");
      drawStickCracker(svg, 64, 57, 78, 18, -7, "var(--cracker-3)", "0.94");
      drawStickCracker(svg, 82, 72, 76, 17, 6, "var(--cracker-1)", "0.98");
    }

    return svg;
  }

  function buildWaMessage(summary) {
    const c = COPY[state.lang];
    const lines = [c.waHeader];
    summary.items.forEach(function (it) {
      lines.push(
        "- " + it.variety.name[state.lang] + " (" + SIZE_LABELS[it.sizeKey] + ") x" + it.qty + " = " + formatRp(it.subtotal)
      );
    });
    lines.push("");
    lines.push(c.waTotal + ": " + formatRp(summary.totalPrice));
    lines.push(c.waMethodLabel + ": " + (state.fulfillment === "pickup" ? c.waPickup : c.waDelivery));
    if (state.buyerName.trim()) {
      lines.push(c.waName + ": " + state.buyerName.trim());
    }
    if (state.buyerNote.trim()) {
      lines.push(c.waNote + ": " + state.buyerNote.trim());
    }
    lines.push("");
    lines.push(c.waClosing);
    return lines.join("\n");
  }

  const els = {
    brandSubtitle: document.getElementById("brand-subtitle"),
    langId: document.getElementById("lang-id"),
    langEn: document.getElementById("lang-en"),
    headerBagBtn: document.getElementById("header-bag-btn"),
    headerBagLabel: document.getElementById("header-bag-label"),
    headerBagCount: document.getElementById("header-bag-count"),
    heroBadge: document.getElementById("hero-badge"),
    heroTitle: document.getElementById("hero-title"),
    heroDesc: document.getElementById("hero-desc"),
    heroTrust: document.getElementById("hero-trust"),
    heroCtaPrimary: document.getElementById("hero-cta-primary"),
    heroCtaSecondary: document.getElementById("hero-cta-secondary"),
    productsHeading: document.getElementById("products-heading"),
    productsSub: document.getElementById("products-sub"),
    size500g: document.getElementById("size-500g"),
    size1kg: document.getElementById("size-1kg"),
    productsGrid: document.getElementById("products-grid"),
    howHeading: document.getElementById("how-heading"),
    howSub: document.getElementById("how-sub"),
    fulfillPickup: document.getElementById("fulfill-pickup"),
    fulfillDelivery: document.getElementById("fulfill-delivery"),
    fulfillPickupTitle: document.getElementById("fulfill-pickup-title"),
    fulfillPickupDesc: document.getElementById("fulfill-pickup-desc"),
    fulfillDeliveryTitle: document.getElementById("fulfill-delivery-title"),
    fulfillDeliveryDesc: document.getElementById("fulfill-delivery-desc"),
    stepsList: document.getElementById("steps-list"),
    faqHeading: document.getElementById("faq-heading"),
    faqSub: document.getElementById("faq-sub"),
    faqItems: [
      { q: document.getElementById("faq-q-0"), a: document.getElementById("faq-a-0") },
      { q: document.getElementById("faq-q-1"), a: document.getElementById("faq-a-1") },
      { q: document.getElementById("faq-q-2"), a: document.getElementById("faq-a-2") },
      { q: document.getElementById("faq-q-3"), a: document.getElementById("faq-a-3") }
    ],
    footerLine1: document.getElementById("footer-line1"),
    footerLine2: document.getElementById("footer-line2"),
    floatingBar: document.getElementById("floating-bar"),
    floatingSummary: document.getElementById("floating-summary"),
    floatingTotal: document.getElementById("floating-total"),
    floatingOpenBtn: document.getElementById("floating-open-btn"),
    orderModal: document.getElementById("order-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalClose: document.getElementById("modal-close"),
    modalEmpty: document.getElementById("modal-empty"),
    modalEmptyTitle: document.getElementById("modal-empty-title"),
    modalEmptyDesc: document.getElementById("modal-empty-desc"),
    modalItemsWrap: document.getElementById("modal-items-wrap"),
    modalItems: document.getElementById("modal-items"),
    modalFulfillPickup: document.getElementById("modal-fulfill-pickup"),
    modalFulfillDelivery: document.getElementById("modal-fulfill-delivery"),
    modalSubtotalLabel: document.getElementById("modal-subtotal-label"),
    modalSubtotalVal: document.getElementById("modal-subtotal-val"),
    modalShippingNote: document.getElementById("modal-shipping-note"),
    buyerNameLabel: document.getElementById("buyer-name-label"),
    buyerName: document.getElementById("buyer-name"),
    buyerNoteLabel: document.getElementById("buyer-note-label"),
    buyerNote: document.getElementById("buyer-note"),
    waPreviewLabel: document.getElementById("wa-preview-label"),
    waPreview: document.getElementById("wa-preview"),
    waDirectBtn: document.getElementById("wa-direct-btn"),
    copyOrderBtn: document.getElementById("copy-order-btn"),
    copyStatus: document.getElementById("copy-status"),
    clearBagBtn: document.getElementById("clear-bag-btn")
  };

  function clearEl(el) {
    el.textContent = "";
  }

  function setCopyStatus(msg, isWarn) {
    els.copyStatus.textContent = msg;
    els.copyStatus.className = "copy-status" + (isWarn ? " is-warn" : "");
  }

  function renderTrustBadges(c) {
    clearEl(els.heroTrust);
    c.trust.forEach(function (label) {
      const chip = document.createElement("span");
      chip.className = "trust-chip";
      const dot = document.createElement("span");
      dot.className = "trust-dot";
      dot.setAttribute("aria-hidden", "true");
      const txt = document.createElement("span");
      txt.textContent = label;
      chip.appendChild(dot);
      chip.appendChild(txt);
      els.heroTrust.appendChild(chip);
    });
  }

  function renderSteps(c) {
    clearEl(els.stepsList);
    c.steps.forEach(function (st) {
      const li = document.createElement("li");
      li.className = "step-item";

      const badge = document.createElement("span");
      badge.className = "step-num";
      badge.textContent = st.num;

      const copy = document.createElement("div");
      copy.className = "step-copy";

      const title = document.createElement("p");
      title.className = "step-title";
      title.textContent = st.title;

      const desc = document.createElement("p");
      desc.className = "step-desc";
      desc.textContent = st.desc;

      copy.appendChild(title);
      copy.appendChild(desc);
      li.appendChild(badge);
      li.appendChild(copy);
      els.stepsList.appendChild(li);
    });
  }

  function renderProducts(c) {
    clearEl(els.productsGrid);
    const sz = state.activeSize;
    const otherSz = sz === "500g" ? "1kg" : "500g";
    const priceStr = formatRp(STORE_CONFIG.prices[sz]);

    VARIETIES.forEach(function (v) {
      const qty = getQty(v.id, sz);
      const otherQty = getQty(v.id, otherSz);

      const card = document.createElement("article");
      card.className = "product-card" + (qty > 0 ? " has-qty" : "");

      const stage = document.createElement("div");
      stage.className = "product-stage";

      const stageTop = document.createElement("div");
      stageTop.className = "stage-top";

      const tag = document.createElement("span");
      tag.className = "tag-badge";
      tag.textContent = v.tag[state.lang];
      stageTop.appendChild(tag);

      if (otherQty > 0) {
        const otherBadge = document.createElement("span");
        otherBadge.className = "other-size-badge";
        otherBadge.textContent = c.otherSizeNote(SIZE_LABELS[otherSz], otherQty);
        stageTop.appendChild(otherBadge);
      }

      stage.appendChild(stageTop);
      stage.appendChild(buildProductSvg(v.id));

      const body = document.createElement("div");
      body.className = "product-body";

      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = v.name[state.lang];

      const desc = document.createElement("p");
      desc.className = "product-desc";
      desc.textContent = v.desc[state.lang];

      copy.appendChild(title);
      copy.appendChild(desc);

      const foot = document.createElement("div");
      foot.className = "product-foot";

      const priceWrap = document.createElement("div");
      priceWrap.className = "price-wrap";

      const priceEl = document.createElement("span");
      priceEl.className = "price-val";
      priceEl.textContent = priceStr;

      const unitEl = document.createElement("span");
      unitEl.className = "price-unit";
      unitEl.textContent = SIZE_LABELS[sz];

      priceWrap.appendChild(priceEl);
      priceWrap.appendChild(unitEl);
      foot.appendChild(priceWrap);

      if (qty === 0) {
        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "add-btn";
        addBtn.textContent = c.addBtn;
        addBtn.setAttribute("aria-label", c.addBtn.replace("+ ", "") + " " + v.name[state.lang] + " " + SIZE_LABELS[sz]);
        addBtn.addEventListener("click", function () {
          setQty(v.id, sz, 1);
          setCopyStatus("", false);
          render();
        });
        foot.appendChild(addBtn);
      } else {
        const stepper = document.createElement("div");
        stepper.className = "stepper";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "stepper-btn";
        minusBtn.textContent = "−";
        minusBtn.setAttribute("aria-label", "Decrease " + v.name[state.lang] + " " + SIZE_LABELS[sz]);
        minusBtn.addEventListener("click", function () {
          setQty(v.id, sz, qty - 1);
          setCopyStatus("", false);
          render();
        });

        const countSpan = document.createElement("span");
        countSpan.className = "stepper-count";
        countSpan.textContent = String(qty);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "stepper-btn";
        plusBtn.textContent = "+";
        plusBtn.setAttribute("aria-label", "Increase " + v.name[state.lang] + " " + SIZE_LABELS[sz]);
        plusBtn.addEventListener("click", function () {
          setQty(v.id, sz, qty + 1);
          setCopyStatus("", false);
          render();
        });

        stepper.appendChild(minusBtn);
        stepper.appendChild(countSpan);
        stepper.appendChild(plusBtn);
        foot.appendChild(stepper);
      }

      body.appendChild(copy);
      body.appendChild(foot);
      card.appendChild(stage);
      card.appendChild(body);
      els.productsGrid.appendChild(card);
    });
  }

  function renderModal(c, summary) {
    els.modalTitle.textContent = c.modalTitle;
    els.modalEmptyTitle.textContent = c.emptyTitle;
    els.modalEmptyDesc.textContent = c.emptyDesc;
    els.modalFulfillPickup.textContent = c.modalPickup;
    els.modalFulfillDelivery.textContent = c.modalDelivery;
    els.modalSubtotalLabel.textContent = c.subtotalLabel;
    els.buyerNameLabel.textContent = c.buyerNameLabel;
    els.buyerName.setAttribute("placeholder", c.buyerNamePlaceholder);
    els.buyerNoteLabel.textContent = c.buyerNoteLabel;
    els.buyerNote.setAttribute("placeholder", c.buyerNotePlaceholder);
    els.waPreviewLabel.textContent = c.waPreviewLabel;
    els.waDirectBtn.textContent = c.waDirectBtn;
    els.copyOrderBtn.textContent = c.copyBtn;
    els.clearBagBtn.textContent = c.clearBtn;

    const isPickup = state.fulfillment === "pickup";
    els.modalFulfillPickup.setAttribute("aria-pressed", isPickup ? "true" : "false");
    els.modalFulfillDelivery.setAttribute("aria-pressed", isPickup ? "false" : "true");
    els.modalFulfillPickup.className = "modal-toggle" + (isPickup ? " is-active" : "");
    els.modalFulfillDelivery.className = "modal-toggle" + (!isPickup ? " is-active" : "");

    if (summary.totalPacks === 0) {
      els.modalEmpty.className = "modal-empty";
      els.modalItemsWrap.className = "modal-items-wrap hidden";
      els.waPreview.value = "";
      els.waDirectBtn.className = "btn btn-primary modal-action-main hidden";
      els.waDirectBtn.setAttribute("href", "#");
      return;
    }

    els.modalEmpty.className = "modal-empty hidden";
    els.modalItemsWrap.className = "modal-items-wrap";

    clearEl(els.modalItems);
    summary.items.forEach(function (it) {
      const li = document.createElement("li");
      li.className = "modal-item";

      const info = document.createElement("div");
      info.className = "modal-item-info";

      const nameEl = document.createElement("p");
      nameEl.className = "modal-item-name";
      nameEl.textContent = it.variety.name[state.lang];

      const metaEl = document.createElement("p");
      metaEl.className = "modal-item-meta";
      metaEl.textContent = SIZE_LABELS[it.sizeKey] + " · " + formatRp(it.subtotal);

      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const stepper = document.createElement("div");
      stepper.className = "modal-stepper";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "stepper-btn";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", "Decrease " + it.variety.name[state.lang] + " " + SIZE_LABELS[it.sizeKey]);
      minusBtn.addEventListener("click", function () {
        setQty(it.variety.id, it.sizeKey, it.qty - 1);
        setCopyStatus("", false);
        render();
      });

      const countEl = document.createElement("span");
      countEl.className = "stepper-count";
      countEl.textContent = String(it.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "stepper-btn";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", "Increase " + it.variety.name[state.lang] + " " + SIZE_LABELS[it.sizeKey]);
      plusBtn.addEventListener("click", function () {
        setQty(it.variety.id, it.sizeKey, it.qty + 1);
        setCopyStatus("", false);
        render();
      });

      stepper.appendChild(minusBtn);
      stepper.appendChild(countEl);
      stepper.appendChild(plusBtn);

      li.appendChild(info);
      li.appendChild(stepper);
      els.modalItems.appendChild(li);
    });

    const waMsg = buildWaMessage(summary);
    const waDigits = getWhatsappDigits();

    els.modalSubtotalVal.textContent = formatRp(summary.totalPrice);
    els.modalShippingNote.textContent = isPickup ? c.shipNotePickup : c.shipNoteDelivery;
    els.waPreview.value = waMsg;

    if (waDigits) {
      els.waDirectBtn.setAttribute("href", "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(waMsg));
      els.waDirectBtn.className = "btn btn-primary modal-action-main";
      els.copyOrderBtn.className = "btn btn-secondary";
    } else {
      els.waDirectBtn.setAttribute("href", "#");
      els.waDirectBtn.className = "btn btn-primary modal-action-main hidden";
      els.copyOrderBtn.className = "btn btn-primary modal-action-main";
    }
  }

  function render() {
    const c = COPY[state.lang];
    const summary = getCartSummary();

    document.documentElement.setAttribute("lang", state.lang);
    els.brandSubtitle.textContent = c.brandSub;
    els.headerBagLabel.textContent = c.bagLabel;
    els.headerBagCount.textContent = String(summary.totalPacks);

    const isId = state.lang === "id";
    els.langId.setAttribute("aria-pressed", isId ? "true" : "false");
    els.langEn.setAttribute("aria-pressed", isId ? "false" : "true");
    els.langId.className = "lang-btn" + (isId ? " is-active" : "");
    els.langEn.className = "lang-btn" + (!isId ? " is-active" : "");

    els.heroBadge.textContent = c.heroBadge;
    els.heroTitle.textContent = c.heroTitle;
    els.heroDesc.textContent = c.heroDesc;
    els.heroCtaPrimary.textContent = c.ctaPrimary;
    els.heroCtaSecondary.textContent = c.ctaSecondary;
    renderTrustBadges(c);

    els.productsHeading.textContent = c.productsHeading;
    els.productsSub.textContent = c.productsSub;
    els.size500g.textContent = "500 g · " + formatRp(STORE_CONFIG.prices["500g"]);
    els.size1kg.textContent = "1 kg · " + formatRp(STORE_CONFIG.prices["1kg"]);

    const is500 = state.activeSize === "500g";
    els.size500g.setAttribute("aria-selected", is500 ? "true" : "false");
    els.size1kg.setAttribute("aria-selected", is500 ? "false" : "true");
    els.size500g.className = "size-tab" + (is500 ? " is-active" : "");
    els.size1kg.className = "size-tab" + (!is500 ? " is-active" : "");

    renderProducts(c);

    els.howHeading.textContent = c.howHeading;
    els.howSub.textContent = c.howSub;
    els.fulfillPickupTitle.textContent = c.pickupTitle;
    els.fulfillPickupDesc.textContent = c.pickupDesc;
    els.fulfillDeliveryTitle.textContent = c.deliveryTitle;
    els.fulfillDeliveryDesc.textContent = c.deliveryDesc;

    const isPickup = state.fulfillment === "pickup";
    els.fulfillPickup.setAttribute("aria-pressed", isPickup ? "true" : "false");
    els.fulfillDelivery.setAttribute("aria-pressed", isPickup ? "false" : "true");
    els.fulfillPickup.className = "fulfill-card" + (isPickup ? " is-selected" : "");
    els.fulfillDelivery.className = "fulfill-card" + (!isPickup ? " is-selected" : "");

    renderSteps(c);

    els.faqHeading.textContent = c.faqHeading;
    els.faqSub.textContent = c.faqSub;
    c.faqs.forEach(function (item, idx) {
      if (els.faqItems[idx] && els.faqItems[idx].q && els.faqItems[idx].a) {
        els.faqItems[idx].q.textContent = item.q;
        els.faqItems[idx].a.textContent = item.a;
      }
    });

    els.footerLine1.textContent = c.footer1;
    els.footerLine2.textContent = c.footer2;

    if (summary.totalPacks > 0) {
      els.floatingBar.className = "floating-bar";
      els.floatingSummary.textContent = c.packsLabel(summary.totalPacks);
      els.floatingTotal.textContent = formatRp(summary.totalPrice);
      els.floatingOpenBtn.textContent = c.reviewBtn;
    } else {
      els.floatingBar.className = "floating-bar hidden";
    }

    renderModal(c, summary);
  }

  function restoreModalFocus() {
    if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
      state.lastTrigger.focus();
    }
  }

  function openModal(triggerEl) {
    state.lastTrigger = triggerEl || null;
    state.modalOpen = true;
    setCopyStatus("", false);
    render();
    if (!els.orderModal.open) {
      if (typeof els.orderModal.showModal === "function") {
        els.orderModal.showModal();
      } else {
        els.orderModal.setAttribute("open", "");
      }
    }
    if (els.modalClose && typeof els.modalClose.focus === "function") {
      els.modalClose.focus();
    }
  }

  function closeModal() {
    if (!state.modalOpen && !els.orderModal.open) return;
    if (els.orderModal.open && typeof els.orderModal.close === "function") {
      els.orderModal.close();
      return;
    }
    state.modalOpen = false;
    if (typeof els.orderModal.removeAttribute === "function") {
      els.orderModal.removeAttribute("open");
    }
    restoreModalFocus();
  }

  function copyOrderMessage() {
    const c = COPY[state.lang];
    const text = els.waPreview.value || "";
    if (!text) return;

    function fallbackCopy() {
      try {
        if (typeof els.waPreview.select === "function") {
          els.waPreview.select();
        }
        if (typeof document.execCommand === "function" && document.execCommand("copy")) {
          setCopyStatus(c.copiedOk, false);
        } else {
          setCopyStatus(c.copiedFallback, true);
        }
      } catch (_err) {
        setCopyStatus(c.copiedFallback, true);
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          setCopyStatus(c.copiedOk, false);
        },
        fallbackCopy
      );
    } else {
      fallbackCopy();
    }
  }

  els.langId.addEventListener("click", function () {
    state.lang = "id";
    saveState();
    setCopyStatus("", false);
    render();
  });
  els.langEn.addEventListener("click", function () {
    state.lang = "en";
    saveState();
    setCopyStatus("", false);
    render();
  });

  els.size500g.addEventListener("click", function () {
    state.activeSize = "500g";
    saveState();
    render();
  });
  els.size1kg.addEventListener("click", function () {
    state.activeSize = "1kg";
    saveState();
    render();
  });

  els.fulfillPickup.addEventListener("click", function () {
    state.fulfillment = "pickup";
    saveState();
    setCopyStatus("", false);
    render();
  });
  els.fulfillDelivery.addEventListener("click", function () {
    state.fulfillment = "delivery";
    saveState();
    setCopyStatus("", false);
    render();
  });
  els.modalFulfillPickup.addEventListener("click", function () {
    state.fulfillment = "pickup";
    saveState();
    setCopyStatus("", false);
    render();
  });
  els.modalFulfillDelivery.addEventListener("click", function () {
    state.fulfillment = "delivery";
    saveState();
    setCopyStatus("", false);
    render();
  });

  els.headerBagBtn.addEventListener("click", function () {
    openModal(els.headerBagBtn);
  });
  els.floatingOpenBtn.addEventListener("click", function () {
    openModal(els.floatingOpenBtn);
  });
  els.modalClose.addEventListener("click", closeModal);
  els.orderModal.addEventListener("close", function () {
    state.modalOpen = false;
    restoreModalFocus();
  });
  els.orderModal.addEventListener("click", function (e) {
    if (e.target === els.orderModal) {
      closeModal();
    }
  });

  els.buyerName.addEventListener("input", function () {
    state.buyerName = els.buyerName.value;
    renderModal(COPY[state.lang], getCartSummary());
  });
  els.buyerNote.addEventListener("input", function () {
    state.buyerNote = els.buyerNote.value;
    renderModal(COPY[state.lang], getCartSummary());
  });

  els.copyOrderBtn.addEventListener("click", copyOrderMessage);
  els.clearBagBtn.addEventListener("click", function () {
    state.cart = {};
    saveState();
    setCopyStatus("", false);
    render();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.modalOpen && typeof els.orderModal.showModal !== "function") {
      closeModal();
    }
  });

  render();
})();
