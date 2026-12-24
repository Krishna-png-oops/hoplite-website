const HOPLITE_CONFIG = {
  brandName: "HOPLITE",
  tagline: "Stand together. Stand strong.",
  city: "Hyderabad",
  currency: "Rs",
  season: {
    mode: "auto",
    christmas: { from: "2026-12-18", to: "2026-12-26" },
    newYear: { from: "2026-12-27", to: "2027-01-03" }
  },
  offer: {
    regularPrice: 799,
    offerPrice: 599,
    endsOn: "2026-12-31"
  },
  phone: {
    e164: "919346180771",
    display: "+91 93461 80771"
  },
  payment: {
    upiId: "9346180771-3@ybl",
    payeeName: "Hoplite",
    qrPath: "/assets/upi-qr.png?v=4",
    qrAlt: "UPI payment QR code for HOPLITE"
  },
  contact: {
    instagramHandle: "",
    instagramUrl: "",
    email: "",
    workingHours: ""
  },
  brand: {
    wordmarkLight: {
      src: "/assets/brand/hoplite_wordmark_black_gold.svg?v=4",
      width: 292,
      height: 69,
      alt: "HOPLITE"
    },
    wordmarkDark: {
      src: "/assets/brand/hoplite_wordmark_white_gold.svg?v=4",
      width: 292,
      height: 69,
      alt: "HOPLITE"
    },
    helmet: {
      src: "/assets/brand/hoplite_helmet_logo.png?v=4",
      width: 596,
      height: 1130,
      alt: "HOPLITE helmet emblem"
    },
    favicon: "/assets/brand/hoplite_favicon_512.png?v=4"
  },
  seo: {
    socialImage: "/assets/og-image.jpg?v=4",
    socialImageAlt: "HOPLITE CHESS KING TEE and helmet emblem",
    socialImageWidth: 1200,
    socialImageHeight: 630
  },
  nav: [
    { label: "Shop", href: "#shop" },
    { label: "The print", href: "#the-print" },
    { label: "Our story", href: "#story" },
    { label: "Size guide", href: "#size-guide" }
  ],
  hero: {
    kicker: "Drop 01",
    title: "Stand together. Stand strong.",
    supporting: "A first release from Hyderabad. 100% pure cotton, 180 GSM, built to stand for something.",
    primaryLabel: "Shop Drop 01",
    secondaryLabel: "Our story"
  },
  marquee: "Drop 01 — CHESS KING TEE — 100% Pure Cotton · 180 GSM — Hyderabad — Stand together",
  products: [
    {
      id: "chess-king-tee",
      available: true,
      soldOut: false,
      name: "CHESS KING TEE",
      placement: "Back print",
      shortDescription: "White T-shirt with a chess king word-art print on the back.",
      details: "100% pure cotton. 180 GSM. Good, comfortable fit. Back print.",
      stockBadge: "LIMITED STOCK",
      stockNote: "Limited stock. Size M only. Once it is gone, it is gone until the next drop.",
      soldOutNote: "Sold out. Ask on WhatsApp for the next drop",
      sizeSummary: 'Size M measurements (label 40): Shoulder 17" · Chest 32" · Length 26"',
      trustFacts: [
        "100% pure cotton",
        "180 GSM",
        "Free delivery in Hyderabad",
        "3 to 4 day exchange"
      ],
      gift: {
        checkboxLabel: "This is a gift",
        noteLabel: "Optional gift note (max 120 characters)",
        maxLength: 120,
        christmasAngle: "Give it to the one who stands beside you."
      },
      images: [
        {
          src: "/assets/products/chess-king-1.jpg?v=4",
          webp: "/assets/products/chess-king-1.webp?v=4",
          width: 1080,
          height: 1350,
          alt: "White T-shirt with a chess king word-art print on the back."
        },
        {
          src: "/assets/products/chess-king-2.jpg?v=4",
          webp: "/assets/products/chess-king-2.webp?v=4",
          width: 1080,
          height: 1080,
          alt: "Close-up square view of the chess king word-art print on the white T-shirt."
        }
      ],
      sizes: [
        { label: "M", available: true },
        { label: "L", available: false, statusText: "Not available right now" },
        { label: "XL", available: false, statusText: "Not available right now" }
      ],
      accordions: [
        {
          title: "Details and fit",
          body: "100% pure cotton. 180 GSM. Good, comfortable fit. Back print."
        },
        {
          title: "Size guide",
          body: 'Size M (label size 40): Shoulder 17", Chest 32", Length 26". L and XL: Not available right now. Garment measurements in inches. Compare with a tee you already own.'
        },
        {
          title: "Delivery",
          body: "Free delivery in Hyderabad. Outside Hyderabad a shipping charge applies, which we confirm on WhatsApp before you pay. Delivery time is confirmed when you order."
        },
        {
          title: "Exchange and care",
          body: "Exchange within 3 to 4 days of delivery. Message us on WhatsApp with your order details and photos. Wash inside-out in cold water; do not iron directly on the print."
        }
      ]
    },
    {
      id: "drop-01-second-tee",
      available: false,
      soldOut: false,
      badge: "COMING SOON",
      name: "Drop 01: second tee is on the way",
      description: "Get a WhatsApp message when the next Drop 01 tee is ready.",
      buttonLabel: "Notify me on WhatsApp",
      notifyMessage: "Hi HOPLITE, please notify me on WhatsApp when the second Drop 01 tee is available."
    }
  ],
  print: {
    eyebrow: "The print",
    words: ["THINK", "ANALYZE", "SACRIFICE", "STRATEGY"],
    line: "Every move is a choice."
  },
  story: {
    eyebrow: "Our story",
    title: "NO ONE STANDS ALONE.",
    paragraphs: [
      "A hoplite was an ordinary citizen who picked up a shield and stood in line. His shield did not only protect him. It protected the man beside him, and that man's shield protected him.",
      "Hoplite began the same way: small, in Hyderabad, started by a student who wanted to build something of his own. Not with a big team or a big budget, but with a simple belief: the people who stand beside you matter more than anything you wear.",
      "Every piece we make is a reminder of them. The friend who pushed you to keep going. The brother who stayed. The ones who showed up when it was hard."
    ],
    christmasLine: "This Christmas, give it to someone like that.",
    signOff: "Stand together. Stand strong.",
    values: ["Discipline", "Grit", "Brotherhood"]
  },
  making: {
    eyebrow: "From press to doorstep",
    title: "How it is made",
    steps: [
      { title: "Pure cotton", description: "100% pure cotton, 180 GSM with a good, comfortable fit." },
      { title: "Checked", description: "Each tee is inspected before packing." },
      { title: "Packed", description: "Your order is prepared with care for dispatch." },
      { title: "Delivered", description: "Free delivery in Hyderabad; confirmed timeline when you order." }
    ]
  },
  ordering: {
    eyebrow: "A clear, direct order",
    title: "How to order",
    steps: [
      { title: "Choose size M", description: "Check the garment measurements and select size M." },
      { title: "Order or pay", description: "Order directly on WhatsApp or open the UPI payment modal." },
      { title: "Share your details", description: "Send your name, full address and pincode with your order." },
      { title: "We confirm", description: "Orders are confirmed manually after payment is verified." }
    ]
  },
  sizeGuide: {
    eyebrow: "Measurements in inches",
    title: "Find your fit",
    columns: ["Size", "Shoulder (in)", "Chest (in)", "Length (in)"],
    rows: [
      { size: "M (label 40)", available: true, shoulder: "17", chest: "32", length: "26" },
      { size: "L", available: false, statusText: "Not available right now" },
      { size: "XL", available: false, statusText: "Not available right now" }
    ],
    note: "Garment measurements in inches. Compare with a tee you already own."
  },
  faq: [
    {
      question: "How do I choose a size?",
      answer: 'Compare a tee you already own against the Size M (label 40) garment measurements: Shoulder 17", Chest 32", Length 26". L and XL are not available right now — tap Ask on WhatsApp if you need them.'
    },
    {
      question: "What are the delivery charges and timelines?",
      answer: "Free delivery in Hyderabad. Outside Hyderabad a shipping charge applies, which we confirm on WhatsApp before you pay. Delivery time is confirmed when you order."
    },
    {
      question: "How do I pay?",
      answer: "Pay by UPI using the QR code or UPI ID for the current price shown on the product card. Send your payment screenshot on WhatsApp; orders are confirmed after we verify payment."
    },
    {
      question: "Can I exchange my tee?",
      answer: "Exchange within 3 to 4 days of delivery. Message us on WhatsApp with your order details and photos."
    },
    {
      question: "How should I wash it?",
      answer: "Wash inside-out in cold water. Do not iron directly on the print."
    }
  ],
  drop02: {
    eyebrow: "Next in Drop 01",
    title: "Second tee is on the way",
    description: "Want a WhatsApp message when the next Drop 01 release is ready?",
    buttonLabel: "Notify me on WhatsApp",
    message: "Hi HOPLITE, please notify me on WhatsApp when the second Drop 01 tee is available."
  },
  footer: {
    note: "Student-founded streetwear from Hyderabad, India.",
    paymentNote: "UPI payments are confirmed manually."
  },
  sectionLabels: {
    shopEyebrow: "01 — First release",
    shopTitle: "Shop Drop 01",
    paymentEyebrow: "Direct UPI payment",
    upiId: "UPI ID",
    instructionOne: "Pay the amount shown using the QR or UPI ID.",
    instructionTwo: "Send your payment screenshot and delivery details on WhatsApp.",
    instructionThree: "We confirm the payment before dispatch.",
    printIndex: "01 / HOPLITE",
    scrollToShop: "Scroll to Shop Drop 01",
    footerNav: "Footer links",
    primaryNav: "Primary navigation",
    quickOrder: "Quick order",
    faqEyebrow: "Good to know",
    faqTitle: "Questions, answered."
  },
  copy: {
    call: "Call",
    order: "Order",
    menu: "Open menu",
    closeMenu: "Close menu",
    selectSize: "Select size",
    askWhatsApp: "Ask on WhatsApp",
    orderWhatsApp: "Order on WhatsApp",
    payUpi: "Pay with UPI",
    close: "Close",
    copyUpi: "Copy UPI ID",
    paid: "I have paid — send screenshot on WhatsApp",
    openUpiApp: "Open UPI app",
    galleryOpen: "Open quick view",
    nextPhoto: "Next photo",
    previousPhoto: "Previous photo",
    skip: "Skip to main content",
    contact: "Contact",
    instagram: "Instagram",
    email: "Email",
    phone: "Phone",
    workingHours: "Working hours",
    copyright: "(c) 2026 Hoplite",
    paymentLabel: "Amount",
    whatsapp: "WhatsApp",
    photoNumber: (index, count) => `Show photo ${index} of ${count}`,
    pleaseSelectSize: "Please select a size",
    copySuccess: (value) => `Copied ${value}`,
    copyFailure: (value) => `Copy failed. UPI ID: ${value}`
  },
  messages: {
    orderPrefix: "Hi {brand}, I want to order:",
    orderProduct: "Product",
    orderPrint: "Print",
    orderSize: "Size",
    orderPrice: "Price",
    customerName: "Name",
    customerAddress: "Address",
    customerPincode: "Pincode",
    paidPrefix: "Hi {brand}, I have paid via UPI. Attaching payment screenshot.",
    paidAddress: "Full Address",
    amount: "Amount",
    unavailableSize: "Hi {brand}, can {product} be made in size {size}?",
    question: "Hi {brand}, I have a question about Drop 01."
  }
};

(function initHopliteStorefront() {
  "use strict";

  const c = HOPLITE_CONFIG;
  const selectedSize = { value: "" };
  const giftState = { enabled: false, note: "" };
  let activeState = null;
  let modalTrigger = null;
  let galleryIndex = 0;
  let globalKeysBound = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const esc = (value) => String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const wa = (message) => `https://wa.me/${c.phone.e164}?text=${encodeURIComponent(message)}`;

  function primaryProduct() {
    return c.products.find((p) => p.available !== false) || c.products[0];
  }

  function comingSoonProduct() {
    return c.products.find((p) => p.available === false) || null;
  }

  function activeImages(product) {
    return Array.isArray(product && product.images) ? product.images : [];
  }

  function giftLines() {
    if (!giftState.enabled) return [];
    const lines = ["Gift: yes"];
    const trimmed = giftState.note.trim();
    if (trimmed) lines.push(`Gift note: ${trimmed}`);
    return lines;
  }

  function orderMessage(product, size) {
    return [
      c.messages.orderPrefix.replace("{brand}", c.brandName),
      `${c.messages.orderProduct}: ${product.name}`,
      `${c.messages.orderPrint}: ${product.placement}`,
      `${c.messages.orderSize}: ${size}`,
      `${c.messages.orderPrice}: ${c.currency} ${activeState.activePrice}`,
      ...giftLines(),
      "",
      `${c.messages.customerName}: `,
      `${c.messages.customerAddress}: `,
      `${c.messages.customerPincode}: `
    ].join("\n");
  }

  function paidMessage(product, size) {
    return [
      c.messages.paidPrefix.replace("{brand}", c.brandName),
      `${c.messages.orderProduct}: ${product.name}`,
      `${c.messages.orderPrint}: ${product.placement}`,
      `${c.messages.orderSize}: ${size}`,
      `${c.messages.amount}: ${c.currency} ${activeState.activePrice}`,
      ...giftLines(),
      "",
      `${c.messages.customerName}: `,
      `${c.messages.paidAddress}: `,
      `${c.messages.customerPincode}: `
    ].join("\n");
  }

  function unavailableMessage(product, size) {
    return c.messages.unavailableSize
      .replace("{brand}", c.brandName)
      .replace("{product}", product.name)
      .replace("{size}", size);
  }

  function wordmarkMarkup(variant, className, loading) {
    const asset = variant === "dark" ? c.brand.wordmarkDark : c.brand.wordmarkLight;
    const loadAttr = loading === "eager" ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    return `<img class="${esc(className)}" src="${esc(asset.src)}" width="${asset.width}" height="${asset.height}" alt="${esc(asset.alt)}" ${loadAttr} decoding="async">`;
  }

  function helmetMarkup(className, loading) {
    const h = c.brand.helmet;
    const loadAttr = loading === "eager" ? 'loading="eager"' : 'loading="lazy"';
    return `<img class="${esc(className)}" src="${esc(h.src)}" width="${h.width}" height="${h.height}" alt="" ${loadAttr} decoding="async">`;
  }

  function imageMarkup(image, className, loading) {
    const alt = esc(image.alt || primaryProduct().name);
    const picture = image.webp ? `<source srcset="${esc(image.webp)}" type="image/webp">` : "";
    const priority = loading === "eager" ? ' fetchpriority="high"' : "";
    return `<picture>${picture}<img class="${esc(className)}" src="${esc(image.src)}" alt="${alt}" width="${Number(image.width) || 1080}" height="${Number(image.height) || 1350}" loading="${loading}" decoding="async"${priority}></picture>`;
  }

  function seasonalDividerMarkup() {
    if (activeState.seasonKey === "none") return "";
    return `<div class="season-divider" aria-hidden="true">
      <svg viewBox="0 0 120 20" width="120" height="20" focusable="false">
        <line x1="0" y1="10" x2="46" y2="10" stroke="currentColor" stroke-width="1"/>
        <polygon points="60,2 62.4,7.6 68,10 62.4,12.4 60,18 57.6,12.4 52,10 57.6,7.6" fill="currentColor"/>
        <line x1="74" y1="10" x2="120" y2="10" stroke="currentColor" stroke-width="1"/>
      </svg>
    </div>`;
  }

  function headerMarkup() {
    const bar = activeState.announcement
      ? `<div class="announcement-bar" role="region" aria-label="Store announcement"><p>${esc(activeState.announcement)}</p></div>`
      : "";
    return `${bar}
      <header class="site-header" id="site-header">
        <div class="header-inner container">
          <a class="brand" href="#top" aria-label="${esc(c.brandName)} home">
            ${helmetMarkup("brand-helmet", "eager")}
            ${wordmarkMarkup("light", "brand-wordmark", "eager")}
          </a>
          <nav class="site-nav" id="primary-nav" aria-label="${esc(c.sectionLabels.primaryNav)}">
            <div class="mobile-nav-brand">${helmetMarkup("brand-helmet", "lazy")}${wordmarkMarkup("light", "brand-wordmark", "lazy")}</div>
            <ul>${c.nav.map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`).join("")}</ul>
          </nav>
          <div class="header-actions">
            <a class="header-call" href="tel:+${esc(c.phone.e164)}">${esc(c.copy.call)}</a>
            <a class="header-order" href="#shop">${esc(c.copy.order)}</a>
            <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="${esc(c.copy.menu)}">
              <span></span><span></span>
            </button>
          </div>
        </div>
        <div class="season-garland" aria-hidden="true"></div>
      </header>`;
  }

  function priceBlockMarkup() {
    if (activeState.isOfferActive) {
      return `<div class="product-price" aria-label="Price">
        <span class="price-phase">${esc(activeState.priceLabel)}</span>
        <div class="price-figures">
          <strong>${esc(c.currency)} ${activeState.activePrice}</strong>
          <del>${esc(c.currency)} ${activeState.regularPrice}</del>
          <span class="price-save">Save ${esc(c.currency)} ${activeState.savings}</span>
        </div>
      </div>`;
    }
    return `<div class="product-price" aria-label="Price">
      <div class="price-figures">
        <strong>${esc(c.currency)} ${activeState.activePrice}</strong>
      </div>
    </div>`;
  }

  function productMarkup() {
    const product = primaryProduct();
    const images = activeImages(product);
    const isSoldOut = Boolean(product.soldOut);
    const coming = comingSoonProduct();

    const sizes = product.sizes.map((size) => {
      if (size.available && !isSoldOut) {
        return `<button class="size-option${selectedSize.value === size.label ? " is-selected" : ""}" type="button" data-size="${esc(size.label)}" aria-pressed="${selectedSize.value === size.label}">${esc(size.label)}</button>`;
      }
      const statusLabel = isSoldOut ? "Sold out" : (size.statusText || "Not available right now");
      return `<div class="size-unavailable">
        <button class="size-option" type="button" disabled aria-label="${esc(`Size ${size.label}: ${statusLabel}`)}">${esc(size.label)}</button>
        <span class="size-status">${esc(statusLabel)}</span>
        <a href="${esc(wa(unavailableMessage(product, size.label)))}" target="_blank" rel="noopener">${esc(c.copy.askWhatsApp)}</a>
      </div>`;
    }).join("");

    const accordionIds = ["details-fit", "product-size-guide", "delivery", "exchange-care"];
    const accordions = product.accordions.map((item, index) => `
      <details class="accordion" id="${accordionIds[index] || `product-info-${index + 1}`}">
        <summary>${esc(item.title)}<span aria-hidden="true"></span></summary>
        <p>${esc(item.body)}</p>
      </details>`).join("");

    const thumbs = images.length > 1
      ? `<div class="gallery-thumbs" role="group" aria-label="Product gallery">${images.map((image, index) =>
        `<button type="button" class="gallery-thumb${index === galleryIndex ? " is-active" : ""}" data-gallery-index="${index}" aria-label="${esc(c.copy.photoNumber(index + 1, images.length))}">${imageMarkup(image, "gallery-thumb-img", "lazy")}</button>`
      ).join("")}</div>`
      : "";

    const stockBlock = isSoldOut
      ? `<div class="stock-block is-sold-out">
          <span class="stock-badge">SOLD OUT</span>
          <p>${esc(product.soldOutNote)}</p>
        </div>`
      : `<div class="stock-block">
          <span class="stock-badge">${esc(product.stockBadge)}</span>
          <p>${esc(product.stockNote)}</p>
        </div>`;

    const giftBlock = isSoldOut
      ? ""
      : `<div class="gift-box">
          ${activeState.seasonKey === "christmas" ? `<p class="gift-angle">${esc(product.gift.christmasAngle)}</p>` : ""}
          <label class="gift-toggle" for="gift-checkbox">
            <input type="checkbox" id="gift-checkbox"${giftState.enabled ? " checked" : ""}>
            <span>${esc(product.gift.checkboxLabel)}</span>
          </label>
          <div class="gift-note-wrap" id="gift-note-wrap"${giftState.enabled ? "" : " hidden"}>
            <label class="gift-note-label" for="gift-note-input">${esc(product.gift.noteLabel)}</label>
            <input type="text" id="gift-note-input" maxlength="${product.gift.maxLength}" value="${esc(giftState.note)}">
            <span class="gift-char-count" id="gift-char-count">${giftState.note.length}/${product.gift.maxLength}</span>
          </div>
        </div>`;

    const actionButtons = isSoldOut
      ? `<button class="button button-dark" id="order-button" type="button" disabled>${esc(c.copy.orderWhatsApp)}</button>
         <a class="button button-outline" id="soldout-ask-button" href="${esc(wa(`Hi ${c.brandName}, please let me know when ${product.name} is restocked.`))}" target="_blank" rel="noopener">${esc(c.copy.askWhatsApp)}</a>`
      : `<button class="button button-dark" id="order-button" type="button">${esc(c.copy.orderWhatsApp)}</button>
         <button class="button button-outline" id="upi-button" type="button">${esc(c.copy.payUpi)}</button>`;

    const trustStrip = `<ul class="trust-strip" aria-label="Product guarantees">
      ${product.trustFacts.map((fact) => `<li>${esc(fact)}</li>`).join("")}
    </ul>`;

    const comingCard = coming
      ? `<article class="coming-card">
          <div class="coming-card-media">
            ${helmetMarkup("coming-helmet", "lazy")}
            <span class="coming-badge">${esc(coming.badge)}</span>
          </div>
          <div class="coming-card-body">
            <span class="eyebrow">${esc(coming.badge)}</span>
            <h3>${esc(coming.name)}</h3>
            <p>${esc(coming.description)}</p>
          </div>
          <a class="button button-outline" href="${esc(wa(coming.notifyMessage))}" target="_blank" rel="noopener">${esc(coming.buttonLabel)}</a>
        </article>`
      : "";

    const activePhoto = images[galleryIndex] || images[0];
    return `
      <div class="product-layout">
        <div class="product-gallery">
          <button type="button" class="gallery-main" id="gallery-open" aria-label="${esc(c.copy.galleryOpen)}">
            ${imageMarkup(activePhoto, "product-image", "lazy")}
            <span class="gallery-badge">${esc(isSoldOut ? "SOLD OUT" : product.stockBadge)}</span>
            <span class="gallery-hint">${esc(c.copy.galleryOpen)}</span>
          </button>
          ${thumbs}
        </div>
        <div class="product-info">
          <span class="eyebrow">${esc(product.placement)}</span>
          <h3>${esc(product.name)}</h3>
          <p class="product-description">${esc(product.shortDescription)}</p>
          ${priceBlockMarkup()}
          ${stockBlock}
          <div class="size-block">
            <p class="field-label">${esc(c.copy.selectSize)}</p>
            <div class="size-options" role="group" aria-label="${esc(c.copy.selectSize)}">${sizes}</div>
            <p class="size-summary-line">${esc(product.sizeSummary)}</p>
          </div>
          ${giftBlock}
          <div class="product-actions" id="product-actions">
            ${actionButtons}
            <p class="inline-message" id="size-message" role="status" aria-live="polite"></p>
          </div>
          ${trustStrip}
          <div class="product-accordions">${accordions}</div>
        </div>
      </div>
      ${comingCard}`;
  }

  function listSteps(steps, className) {
    return `<ol class="${className}">${steps.map((step, index) => `
      <li class="step-card reveal">
        <span class="step-number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.description)}</p>
      </li>`).join("")}</ol>`;
  }

  function accordionsMarkup(items) {
    return items.map((item) => `<details class="accordion"><summary>${esc(item.question)}<span aria-hidden="true"></span></summary><p>${esc(item.answer)}</p></details>`).join("");
  }

  function footerContactItems() {
    const items = [
      `<li><a href="#shop">${esc(c.nav[0].label)}</a></li>`,
      `<li><a href="#story">${esc(c.nav[2].label)}</a></li>`,
      `<li><a href="#size-guide">${esc(c.nav[3].label)}</a></li>`,
      `<li><a href="#delivery">Delivery</a></li>`,
      `<li><a href="#exchange-care">Exchange and care</a></li>`,
      `<li><a href="tel:+${esc(c.phone.e164)}">${esc(c.copy.call)} ${esc(c.phone.display)}</a></li>`,
      `<li><a href="${esc(wa(c.messages.question.replace("{brand}", c.brandName)))}" target="_blank" rel="noopener">${esc(c.copy.whatsapp)}</a></li>`
    ];
    if (c.contact.instagramUrl) {
      items.push(`<li><a href="${esc(c.contact.instagramUrl)}" target="_blank" rel="noopener">${esc(c.copy.instagram)}</a></li>`);
    }
    if (c.contact.email) {
      items.push(`<li><a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a></li>`);
    }
    return items.join("");
  }

  function siteMarkup() {
    const product = primaryProduct();
    const heroPhoto = activeImages(product)[0];
    const hoursLine = c.contact.workingHours ? `<br>${esc(c.copy.workingHours)}: ${esc(c.contact.workingHours)}` : "";
    const stickyBar = product.soldOut
      ? ""
      : `<div class="sticky-order" id="sticky-order" aria-label="${esc(c.sectionLabels.quickOrder)}">
          <span>${esc(c.currency)} ${activeState.activePrice}</span>
          <button type="button" id="sticky-order-button">${esc(c.copy.orderWhatsApp)}</button>
        </div>`;

    return `${headerMarkup()}
      <main id="main-content">
        <section class="hero" id="top" aria-labelledby="hero-title">
          <div class="container hero-grid">
            <div class="hero-copy">
              <div class="hero-brand-lockup">${wordmarkMarkup("light", "hero-wordmark", "eager")}</div>
              <span class="eyebrow hero-season-label">${esc(activeState.heroLabel)}</span>
              <h1 id="hero-title">${esc(c.hero.title)}</h1>
              <p>${esc(c.hero.supporting)}</p>
              <div class="hero-actions"><a class="button button-dark" href="#shop">${esc(c.hero.primaryLabel)}</a><a class="text-link" href="#story">${esc(c.hero.secondaryLabel)} <span aria-hidden="true">↗</span></a></div>
            </div>
            <div class="hero-visual">
              <div class="hero-photo-frame" id="hero-photo">${imageMarkup(heroPhoto, "product-image", "eager")}</div>
              <span class="hero-index">${esc(c.sectionLabels.printIndex)}</span>
            </div>
          </div>
          <a class="hero-scroll" href="#shop" aria-label="${esc(c.sectionLabels.scrollToShop)}"><span></span></a>
        </section>
        <div class="marquee" aria-label="${esc(c.marquee)}"><div class="marquee-track"><span>${esc(c.marquee)}</span><span aria-hidden="true">${esc(c.marquee)}</span></div></div>

        <section class="section shop-section" id="shop" aria-labelledby="shop-title"><div class="container">
          <div class="section-heading reveal"><span class="eyebrow">${esc(c.sectionLabels.shopEyebrow)}</span><h2 id="shop-title">${esc(c.sectionLabels.shopTitle)}</h2></div>
          ${productMarkup()}
        </div></section>
        ${seasonalDividerMarkup()}

        <section class="print-section" id="the-print" aria-labelledby="print-title"><div class="container print-layout">
          <div class="print-heading reveal">
            <div class="dark-brand-mark">${wordmarkMarkup("dark", "dark-wordmark", "lazy")}</div>
            <span class="eyebrow">${esc(c.print.eyebrow)}</span>
            <h2 id="print-title">${esc(c.print.line)}</h2>
          </div>
          <div class="print-words reveal" aria-label="${esc(c.print.words.join(", "))}">${c.print.words.map((word, i) => `<span class="print-word print-word-${i + 1}">${esc(word)}</span>`).join("")}</div>
        </div></section>

        <section class="section story-section" id="story" aria-labelledby="story-title"><div class="container story-grid">
          <div class="story-mark reveal">${helmetMarkup("story-helmet-img", "lazy")}</div>
          <div class="story-copy reveal">
            <span class="eyebrow">${esc(c.story.eyebrow)}</span>
            <h2 id="story-title">${esc(c.story.title)}</h2>
            <div class="story-lines">
              ${c.story.paragraphs.map((line) => `<p>${esc(line)}</p>`).join("")}
              ${activeState.seasonKey === "christmas" ? `<p class="story-christmas-line">${esc(c.story.christmasLine)}</p>` : ""}
              <p class="story-signoff">${esc(c.story.signOff)}</p>
            </div>
            <ol class="values-list">${c.story.values.map((value, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span>${esc(value)}</li>`).join("")}</ol>
          </div>
        </div></section>
        ${seasonalDividerMarkup()}

        <section class="section making-section" id="making" aria-labelledby="making-title"><div class="container">
          <div class="section-heading reveal"><span class="eyebrow">${esc(c.making.eyebrow)}</span><h2 id="making-title">${esc(c.making.title)}</h2></div>
          ${listSteps(c.making.steps, "steps-grid making-grid")}
        </div></section>

        <section class="section order-section" id="how-to-order" aria-labelledby="order-title"><div class="container">
          <div class="section-heading reveal"><span class="eyebrow">${esc(c.ordering.eyebrow)}</span><h2 id="order-title">${esc(c.ordering.title)}</h2></div>
          ${listSteps(c.ordering.steps, "steps-grid")}
        </div></section>

        <section class="section size-section" id="size-guide" aria-labelledby="size-title"><div class="container">
          <div class="section-heading reveal"><span class="eyebrow">${esc(c.sizeGuide.eyebrow)}</span><h2 id="size-title">${esc(c.sizeGuide.title)}</h2></div>
          <div class="size-table-wrap"><table><thead><tr>${c.sizeGuide.columns.map((column, index) => `<th scope="col"${index === 0 ? ' class="size-col"' : ""}>${esc(column)}</th>`).join("")}</tr></thead>
            <tbody>${c.sizeGuide.rows.map((row) => row.available
              ? `<tr><th scope="row">${esc(row.size)}</th><td>${esc(row.shoulder)}</td><td>${esc(row.chest)}</td><td>${esc(row.length)}</td></tr>`
              : `<tr class="size-row-unavailable"><th scope="row">${esc(row.size)}</th><td colspan="3">${esc(row.statusText)}</td></tr>`
            ).join("")}</tbody>
          </table></div>
          <p class="measure-note">${esc(c.sizeGuide.note)}</p>
        </div></section>
        ${seasonalDividerMarkup()}

        <section class="section faq-section" id="faq" aria-labelledby="faq-title"><div class="container faq-layout">
          <div class="section-heading reveal"><span class="eyebrow">${esc(c.sectionLabels.faqEyebrow)}</span><h2 id="faq-title">${esc(c.sectionLabels.faqTitle)}</h2></div>
          <div class="faq-list reveal">${accordionsMarkup(c.faq)}</div>
        </div></section>

        <section class="drop-callout" id="drop-02"><div class="container drop-callout-inner reveal">
          <div>
            <div class="dark-brand-mark">${wordmarkMarkup("dark", "dark-wordmark", "lazy")}</div>
            <span class="eyebrow">${esc(c.drop02.eyebrow)}</span>
            <h2>${esc(c.drop02.title)}</h2>
            <p>${esc(c.drop02.description)}</p>
          </div>
          <a class="button button-light" href="${esc(wa(c.drop02.message))}" target="_blank" rel="noopener">${esc(c.drop02.buttonLabel)}</a>
        </div></section>
      </main>
      <footer class="site-footer" id="contact"><div class="container">
        <a class="footer-wordmark-link" href="#top" aria-label="${esc(c.brandName)} — back to top">
          ${wordmarkMarkup("light", "footer-wordmark-img", "lazy")}
        </a>
        <div class="footer-row">
          <p>${esc(c.footer.note)}<br>${esc(c.copy.phone)}: ${esc(c.phone.display)}${hoursLine}</p>
          <nav aria-label="${esc(c.sectionLabels.footerNav)}"><ul>${footerContactItems()}</ul></nav>
        </div>
        <div class="footer-bottom"><span>${esc(c.copy.copyright)}</span><span>${esc(c.footer.paymentNote)}</span></div>
      </div></footer>
      ${stickyBar}
      ${modalMarkup()}`;
  }

  function modalMarkup() {
    const product = primaryProduct();
    return `
      <div class="modal" id="lightbox" role="dialog" aria-modal="true" aria-label="${esc(product.name)} photos" hidden>
        <button class="modal-backdrop" type="button" data-close-modal aria-label="${esc(c.copy.close)}"></button>
        <div class="lightbox-panel">
          <button class="modal-close" type="button" data-close-modal aria-label="${esc(c.copy.close)}">×</button>
          <button class="gallery-nav gallery-prev" type="button" id="gallery-prev" aria-label="${esc(c.copy.previousPhoto)}">←</button>
          <div id="lightbox-image"></div>
          <button class="gallery-nav gallery-next" type="button" id="gallery-next" aria-label="${esc(c.copy.nextPhoto)}">→</button>
          <p class="lightbox-caption" id="lightbox-caption"></p>
        </div>
      </div>
      <div class="modal" id="upi-modal" role="dialog" aria-modal="true" aria-labelledby="upi-title" hidden>
        <button class="modal-backdrop" type="button" data-close-modal aria-label="${esc(c.copy.close)}"></button>
        <div class="upi-panel">
          <button class="modal-close" type="button" data-close-modal aria-label="${esc(c.copy.close)}">×</button>
          <span class="eyebrow">${esc(c.sectionLabels.paymentEyebrow)}</span><h2 id="upi-title">${esc(c.copy.payUpi)}</h2>
          <p class="upi-summary" id="upi-summary"></p>
          <div class="upi-qr-box"><img src="${esc(c.payment.qrPath)}" alt="${esc(c.payment.qrAlt)}" width="460" height="460" loading="lazy"><p>${esc(c.copy.paymentLabel)}: <strong id="upi-amount">${esc(c.currency)} ${activeState.activePrice}</strong></p></div>
          <div class="upi-id-row"><div><span>${esc(c.sectionLabels.upiId)}</span><strong id="upi-id">${esc(c.payment.upiId)}</strong></div><button class="button button-outline" id="copy-upi" type="button">${esc(c.copy.copyUpi)}</button></div>
          <p class="inline-message" id="copy-status" role="status" aria-live="polite"></p>
          <a class="button button-outline upi-open-app" id="upi-app" href="#">${esc(c.copy.openUpiApp)}</a>
          <ol class="upi-instructions"><li>${esc(c.sectionLabels.instructionOne)}</li><li>${esc(c.sectionLabels.instructionTwo)}</li><li>${esc(c.sectionLabels.instructionThree)}</li></ol>
          <a class="button button-dark" id="upi-paid" href="#" target="_blank" rel="noopener">${esc(c.copy.paid)}</a>
          <p class="upi-note">${esc(c.footer.paymentNote)}</p>
        </div>
      </div>`;
  }

  function render(nowOverride) {
    const product = primaryProduct();
    const images = activeImages(product);
    activeState = window.HOPLITE_SEASON
      ? window.HOPLITE_SEASON.resolve(c, nowOverride)
      : {
          seasonKey: "none",
          isOfferActive: false,
          activePrice: c.offer.regularPrice,
          regularPrice: c.offer.regularPrice,
          offerEndsOn: c.offer.endsOn,
          savings: 0,
          priceLabel: "",
          heroLabel: c.hero.kicker,
          announcement: ""
        };

    document.title = `${c.brandName} — ${c.tagline} | ${c.city} Streetwear`;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[name="twitter:title"]').content = document.title;
    const description = `HOPLITE is a student-founded streetwear label from ${c.city}. Shop ${product.name} — 100% pure cotton, 180 GSM, ${c.currency} ${activeState.activePrice}.`;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[name="twitter:description"]').content = description;
    document.querySelector('meta[property="og:image"]').content = c.seo.socialImage;
    document.querySelector('meta[property="og:image:width"]').content = String(c.seo.socialImageWidth);
    document.querySelector('meta[property="og:image:height"]').content = String(c.seo.socialImageHeight);
    document.querySelector('meta[property="og:image:alt"]').content = c.seo.socialImageAlt;
    document.querySelector('meta[name="twitter:image"]').content = c.seo.socialImage;
    document.querySelector('link[rel="icon"]').href = c.brand.favicon;
    document.querySelector(".skip-link").textContent = c.copy.skip;
    document.getElementById("storefront").innerHTML = siteMarkup();

    const productSchema = document.getElementById("product-schema");
    const offerObj = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: String(activeState.activePrice),
      availability: product.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock"
    };
    if (activeState.isOfferActive) {
      offerObj.priceValidUntil = activeState.offerEndsOn;
    }
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: `${product.shortDescription} ${product.details}`,
      brand: { "@type": "Brand", name: c.brandName },
      image: images.map((image) => new URL(image.src, window.location.href).href),
      offers: offerObj
    };
    productSchema.textContent = JSON.stringify(schema);

    if (window.HOPLITE_SEASON) {
      window.HOPLITE_SEASON.initSnow(activeState.seasonKey);
    }
    wireInteractions();
  }

  function chosenSize() {
    return selectedSize.value;
  }

  function selectSize(size) {
    selectedSize.value = size;
    document.querySelectorAll(".size-option:not(:disabled)").forEach((button) => {
      const selected = button.dataset.size === size;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    const msg = document.getElementById("size-message");
    if (msg) msg.textContent = "";
  }

  function orderOnWhatsApp() {
    const product = primaryProduct();
    if (product.soldOut) return;
    if (!chosenSize()) {
      document.getElementById("size-message").textContent = c.copy.pleaseSelectSize;
      document.querySelector(".size-block").scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
      return;
    }
    window.open(wa(orderMessage(product, chosenSize())), "_blank", "noopener");
  }

  function focusableElements(container) {
    return Array.from(container.querySelectorAll('a[href], button:not([disabled]):not(.modal-backdrop), input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((element) => !element.hidden && element.getClientRects().length);
  }

  function openModal(modal, trigger) {
    modalTrigger = trigger;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const first = focusableElements(modal)[0];
    if (first) first.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (document.querySelector(".modal:not([hidden])")) return;
    document.body.classList.remove("modal-open");
    if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus();
    modalTrigger = null;
  }

  function showGalleryImage(index) {
    const product = primaryProduct();
    const images = activeImages(product);
    if (!images.length) return;
    galleryIndex = (index + images.length) % images.length;
    const image = images[galleryIndex];
    const main = document.getElementById("gallery-open");
    if (main) {
      const badgeText = product.soldOut ? "SOLD OUT" : product.stockBadge;
      main.innerHTML = `${imageMarkup(image, "product-image", "lazy")}<span class="gallery-badge">${esc(badgeText)}</span><span class="gallery-hint">${esc(c.copy.galleryOpen)}</span>`;
      document.querySelectorAll(".gallery-thumb").forEach((thumb, thumbIndex) => {
        thumb.classList.toggle("is-active", thumbIndex === galleryIndex);
      });
    }
    document.getElementById("lightbox-image").innerHTML = imageMarkup(image, "lightbox-image", "eager");
    document.getElementById("lightbox-caption").textContent = image.alt || product.name;
    document.getElementById("gallery-prev").hidden = images.length < 2;
    document.getElementById("gallery-next").hidden = images.length < 2;
  }

  function upiLink(product, size) {
    const params = new URLSearchParams({
      pa: c.payment.upiId,
      pn: c.payment.payeeName,
      am: String(activeState.activePrice),
      cu: "INR",
      tn: `${product.name} (${size})`
    });
    return `upi://pay?${params.toString()}`;
  }

  function openUpiModal(trigger) {
    const product = primaryProduct();
    if (product.soldOut) return;
    if (!chosenSize()) {
      document.getElementById("size-message").textContent = c.copy.pleaseSelectSize;
      document.querySelector(".size-block").scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
      return;
    }
    const size = chosenSize();
    document.getElementById("upi-summary").textContent = `${product.name} · ${product.placement} · Size ${size}`;
    document.getElementById("upi-amount").textContent = `${c.currency} ${activeState.activePrice}`;
    document.getElementById("upi-app").href = upiLink(product, size);
    document.getElementById("upi-paid").href = wa(paidMessage(product, size));
    openModal(document.getElementById("upi-modal"), trigger);
  }

  function copyUpi() {
    const status = document.getElementById("copy-status");
    const markCopied = () => {
      status.textContent = c.copy.copySuccess(c.payment.upiId);
    };
    const fallbackCopy = () => {
      const input = document.createElement("textarea");
      input.value = c.payment.upiId;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        if (document.execCommand("copy")) {
          markCopied();
        } else {
          status.textContent = c.copy.copyFailure(c.payment.upiId);
        }
      } catch {
        status.textContent = c.copy.copyFailure(c.payment.upiId);
      } finally {
        input.remove();
      }
    };
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      fallbackCopy();
      return;
    }
    navigator.clipboard.writeText(c.payment.upiId).then(markCopied).catch(fallbackCopy);
  }

  function toggleMenu(forceClose) {
    const button = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    const open = button.getAttribute("aria-expanded") === "true";
    const next = forceClose ? false : !open;
    button.setAttribute("aria-expanded", String(next));
    button.setAttribute("aria-label", next ? c.copy.closeMenu : c.copy.menu);
    document.body.classList.toggle("menu-open", next);
    if (next) {
      const firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    } else {
      button.focus();
    }
  }

  function wireInteractions() {
    document.querySelectorAll(".size-option:not(:disabled)").forEach((button) => {
      button.addEventListener("click", () => selectSize(button.dataset.size));
    });

    const giftCheck = document.getElementById("gift-checkbox");
    const giftWrap = document.getElementById("gift-note-wrap");
    const giftInput = document.getElementById("gift-note-input");
    const giftCount = document.getElementById("gift-char-count");
    if (giftCheck && giftWrap) {
      giftCheck.addEventListener("change", () => {
        giftState.enabled = giftCheck.checked;
        giftWrap.hidden = !giftState.enabled;
        if (giftState.enabled && giftInput) giftInput.focus();
      });
    }
    if (giftInput && giftCount) {
      giftInput.addEventListener("input", () => {
        giftState.note = giftInput.value.slice(0, primaryProduct().gift.maxLength);
        giftCount.textContent = `${giftState.note.length}/${primaryProduct().gift.maxLength}`;
      });
    }

    const orderBtn = document.getElementById("order-button");
    const stickyOrderBtn = document.getElementById("sticky-order-button");
    const upiBtn = document.getElementById("upi-button");
    if (orderBtn) orderBtn.addEventListener("click", orderOnWhatsApp);
    if (stickyOrderBtn) stickyOrderBtn.addEventListener("click", orderOnWhatsApp);
    if (upiBtn) upiBtn.addEventListener("click", (event) => openUpiModal(event.currentTarget));
    document.getElementById("copy-upi").addEventListener("click", copyUpi);

    const lightbox = document.getElementById("lightbox");
    const galleryOpen = document.getElementById("gallery-open");
    if (galleryOpen) {
      galleryOpen.addEventListener("click", (event) => {
        showGalleryImage(galleryIndex);
        openModal(lightbox, event.currentTarget);
      });
      document.querySelectorAll("[data-gallery-index]").forEach((button) => {
        button.addEventListener("click", () => showGalleryImage(Number(button.dataset.galleryIndex)));
      });
    }
    document.getElementById("gallery-prev").addEventListener("click", () => showGalleryImage(galleryIndex - 1));
    document.getElementById("gallery-next").addEventListener("click", () => showGalleryImage(galleryIndex + 1));

    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.closest(".modal")));
    });
    document.querySelectorAll(".modal-close").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.closest(".modal")));
    });
    document.getElementById("nav-toggle").addEventListener("click", () => toggleMenu(false));
    document.querySelectorAll("#primary-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        if (document.body.classList.contains("menu-open")) toggleMenu(true);
      });
    });

    if (!globalKeysBound) {
      initGlobalKeyboard();
      globalKeysBound = true;
    }
    initScrollEffects();
    initGallerySwipe(lightbox);
  }

  function initGlobalKeyboard() {
    document.addEventListener("keydown", (event) => {
      const activeModal = document.querySelector(".modal:not([hidden])");
      if (activeModal) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal(activeModal);
          return;
        }
        if (event.key === "ArrowLeft" && activeModal.id === "lightbox") showGalleryImage(galleryIndex - 1);
        if (event.key === "ArrowRight" && activeModal.id === "lightbox") showGalleryImage(galleryIndex + 1);
        if (event.key === "Tab") {
          const items = focusableElements(activeModal);
          const first = items[0];
          const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        toggleMenu(true);
        return;
      }
      if (document.body.classList.contains("menu-open") && event.key === "Tab") {
        const nav = document.getElementById("primary-nav");
        const items = focusableElements(nav);
        const button = document.getElementById("nav-toggle");
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          button.focus();
        } else if (event.shiftKey && document.activeElement === button) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === button) {
          event.preventDefault();
          first.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          button.focus();
        }
      }
    });
  }

  function initScrollEffects() {
    const header = document.getElementById("site-header");
    const sticky = document.getElementById("sticky-order");
    const footer = document.querySelector(".site-footer");
    const actions = document.getElementById("product-actions");
    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (sticky && actions && footer) {
      const updateStickyOrder = () => {
        const actionsPassed = window.scrollY > actions.getBoundingClientRect().bottom + window.scrollY;
        const footerRect = footer.getBoundingClientRect();
        const footerIsVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;
        sticky.classList.toggle("is-footer", footerIsVisible);
        sticky.classList.toggle("is-visible", actionsPassed && !footerIsVisible);
      };
      window.addEventListener("scroll", updateStickyOrder, { passive: true });
      updateStickyOrder();
    }

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    } else {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    }
  }

  function initGallerySwipe(lightbox) {
    let lightboxStartX = null;
    const product = primaryProduct();
    const images = activeImages(product);
    lightbox.addEventListener("touchstart", (event) => {
      lightboxStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (event) => {
      if (lightboxStartX === null || images.length < 2) return;
      const distance = event.changedTouches[0].clientX - lightboxStartX;
      if (Math.abs(distance) > 48) showGalleryImage(galleryIndex + (distance < 0 ? 1 : -1));
      lightboxStartX = null;
    }, { passive: true });
    const gallery = document.querySelector(".gallery-main");
    if (gallery && images.length > 1) {
      let galleryStartX = null;
      gallery.addEventListener("touchstart", (event) => {
        galleryStartX = event.changedTouches[0].clientX;
      }, { passive: true });
      gallery.addEventListener("touchend", (event) => {
        if (galleryStartX === null) return;
        const distance = event.changedTouches[0].clientX - galleryStartX;
        if (Math.abs(distance) > 48) showGalleryImage(galleryIndex + (distance < 0 ? 1 : -1));
        galleryStartX = null;
      }, { passive: true });
    }
  }

  window.HOPLITE_APP = { render };
  document.addEventListener("DOMContentLoaded", () => render());
})();
