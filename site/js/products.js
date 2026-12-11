/* ==========================================================
   HanifZ. — shop rendering (digital kits, freebies, merch)
   The items themselves are edited in the admin panel (Pages CMS) and
   built into js/shop-data.js (PRODUCTS, FREEBIES, MERCH) by
   scripts/build-shop.js. Load js/shop-data.js before this file.
   A kit with a Stripe link (buyUrl) sells through Stripe checkout;
   without one it falls back to DuitNow QR (img/pay/duitnow-qr.png).
   DO NOT put download (Google Drive) links for paid kits anywhere:
   the repo is public. Send them to buyers after payment.
   ========================================================== */

const PAY = {
  qr: "img/pay/duitnow-qr.png",
  payee: "MOHD HANIF BIN ZULKIFLI",
  whatsapp: "@mhanifzulkifli",
  whatsappUrl: "https://wa.me/mhanifzulkifli", // tap-to-chat link; leave "" to show the username as text only
};

const PROOF = {
  stats: [["595+", "Videos published"], ["360K+", "Views on YouTube"], ["15", "Years making content"]],
  // Buyer reviews go on each product as  reviews: [["Quote…", "Name"], …]
};

/* ---------- payment wording (added to every kit automatically) ---------- */
const CHECKOUT = {
  note: "Secure checkout by Stripe. After paying, I'll email your download link to the address you used at checkout, usually within 24 hours.",
  stripeSteps: [
    ["Pay", "Tap Buy and pay securely through Stripe checkout."],
    ["Get your link", "I'll email your download link to the address you used at checkout, usually within 24 hours."],
  ],
  duitnowSteps: [
    ["Pay", "Tap Buy and pay with DuitNow QR from any banking app or eWallet."],
    ["Send receipt", "Email or WhatsApp me your payment receipt. I'll reply with your download link."],
  ],
  faqQ: "How do I pay and receive it?",
  stripeFaq: "Tap Buy and pay through Stripe's secure checkout. Stripe emails you a receipt, and I'll email your download link to the same address, usually within 24 hours. Nothing after a day? Check your spam folder, then email me.",
  duitnowFaq: "Pay with DuitNow QR (works with Malaysian banking apps and eWallets like Touch 'n Go), then send me the receipt by email or WhatsApp (@mhanifzulkifli). I'll check the payment and reply with your download link.",
};
function stepsFor(p) {
  return [...(p.buyUrl ? CHECKOUT.stripeSteps : CHECKOUT.duitnowSteps), ...(p.steps || [])];
}
function faqFor(p) {
  const faq = (p.faq || []).filter((f) => f[0] !== CHECKOUT.faqQ);
  faq.splice(Math.min(2, faq.length), 0, [CHECKOUT.faqQ, p.buyUrl ? CHECKOUT.stripeFaq : CHECKOUT.duitnowFaq]);
  return faq;
}
const NUM_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/* ---------- helpers ---------- */
function rm(price) {
  if (price == null) return null;
  return "RM " + (Number.isInteger(price) ? price : price.toFixed(2));
}
function receiptHref(p) {
  const email = (typeof SITE !== "undefined" && SITE.email) || "mhanifzulkifli@gmail.com";
  const subject = `Payment: ${p.name} (${rm(p.price)})`;
  const body = `Hi Hanif,\n\nI've paid ${rm(p.price)} by DuitNow QR for ${p.name}.\nMy payment receipt is attached.\n\nName:\nPayment reference / time:\n\nPlease send the download link to this email. Thank you!`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function buyHref(p) {
  if (p.buyUrl) return p.buyUrl;
  const email = (typeof SITE !== "undefined" && SITE.email) || "mhanifzulkifli@gmail.com";
  const subject = `Order: ${p.name}${p.price != null ? " (" + rm(p.price) + ")" : ""}`;
  const body = `Hi Hanif,\n\nI'd like to buy ${p.name}.\n\nMy name:\n\nPlease send me the payment details. Thank you!`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function buyButton(p, cls = "btn") {
  if (p.price == null) return `<a class="${cls} disabled" aria-disabled="true">Price coming soon</a>`;
  if (!p.buyUrl) return `<button type="button" class="${cls}" data-pay>Buy now · ${rm(p.price)} <span class="arrow">→</span></button>`;
  return `<a class="${cls}" href="${p.buyUrl}">Buy now · ${rm(p.price)} <span class="arrow">→</span></a>`;
}
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- landing page ---------- */
(function renderProduct() {
  const root = document.getElementById("product-root");
  if (!root) return;
  const p = PRODUCTS[root.dataset.product];
  if (!p) return;
  document.title = `${p.name} · HanifZ.`;
  const priceTxt = rm(p.price) || "RM __";
  const how = p.buyUrl ? `<p class="buy-note">${esc(CHECKOUT.note)}</p>` : `<p class="buy-note">Pay with DuitNow QR, then send me the receipt by email or WhatsApp. I'll send your download link.</p>`;

  root.innerHTML = `
  <section class="lp-hero">
    <div class="lp-hero-bg"><img src="${p.image}" alt="" style="object-position:${p.imagePos}"></div>
    <div class="wrap lp-hero-inner">
      <div class="crumbs"><a href="index.html">Home</a> / <a href="digital-kit.html">Digital kit</a> / ${esc(p.kind)}</div>
      <span class="pill">${esc(p.kind)}</span>
      <h1 class="reveal">${esc(p.name)}<span class="accent">.</span></h1>
      <p class="lead reveal d1">${esc(p.tagline)}</p>
      <div class="lp-buy reveal d2">
        <span class="lp-price${p.price == null ? " ph" : ""}">${priceTxt}</span>
        ${buyButton(p)}
      </div>
      ${how}
    </div>
  </section>

  <section class="section">
    <div class="wrap lp-split">
      <div class="reveal">
        <div class="tag">The problem</div>
        <h2 class="lp-h2">${esc(p.problem.title)}</h2>
        <ul class="lp-problems">${p.problem.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
      <div class="lp-solution reveal d1">
        <div class="tag">The fix</div>
        <p class="lp-solution-text">${esc(p.solution)}</p>
        <p class="lp-intro">${esc(p.intro)}</p>
        <div class="lp-includes"><b>What you get</b><ul>${p.includes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div>
    </div>
  </section>

  ${p.gallery && p.gallery.length ? `
  <section class="section" style="padding-top:0">
    <div class="wrap">
      ${p.galleryTitle ? `<div class="tag reveal">${esc(p.galleryTitle[0])}</div><h2 class="lp-h2 reveal">${esc(p.galleryTitle[1])}</h2>` : ""}
      <div class="lp-gallery${p.galleryShape === "wide" ? " wide" : ""}">${p.gallery.map((src, i) => `<figure class="reveal d${i % 3}"><img src="${src}" alt="${esc(p.galleryAlt || "Portrait pose")} ${i + 1}" loading="lazy"></figure>`).join("")}</div>
    </div>
  </section>` : ""}

  ${p.videos && p.videos.length ? `
  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="tag reveal">See it in my films</div>
      <h2 class="lp-h2 reveal">Graded with these looks.</h2>
      <div class="lp-videos">${p.videos.map(([id, title], i) => `<figure class="reveal d${i % 3}">
        <button type="button" class="yt" data-yt="${id}" aria-label="Play: ${esc(title)}">
          <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
          <span class="yt-play" aria-hidden="true"></span>
        </button>
        <figcaption>${esc(title)}</figcaption>
      </figure>`).join("")}</div>
    </div>
  </section>` : ""}

  ${p.samplePages && p.samplePages.length ? `
  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="tag reveal">Look inside</div>
      <h2 class="lp-h2 reveal">Sample <span class="accent">pages.</span></h2>
      <p class="lp-sample-note reveal">Every page has four poses, each with a short tip in English and Bahasa Melayu. Tap a page to see it full size.</p>
      <div class="lp-samples">${p.samplePages.map(([src, cap], i) => `<figure class="reveal d${i % 3}">
        <a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="Sample page from the posing guide. ${esc(cap)}" loading="lazy"></a>
        <figcaption>${esc(cap)}</figcaption>
      </figure>`).join("")}</div>
    </div>
  </section>` : ""}

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="tag reveal">Key benefits</div>
      <h2 class="lp-h2 reveal">Why you'll <span class="accent">use it.</span></h2>
      <div class="lp-benefits">${p.benefits.map(([h, t], i) => `<div class="lp-benefit reveal d${i % 4}"><span class="n">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="tag reveal">How it works</div>
      <h2 class="lp-h2 reveal">${NUM_WORDS[stepsFor(p).length] || stepsFor(p).length} <span class="accent">step${stepsFor(p).length === 1 ? "" : "s"}.</span></h2>
      <div class="steps">${stepsFor(p).map(([h, t], i) => `<div class="step reveal d${i}"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="tag reveal">Made by a working filmmaker</div>
      <h2 class="lp-h2 reveal">From someone who <span class="accent">shoots every week.</span></h2>
      <div class="lp-proof">
        <div class="lp-maker reveal">
          <img src="img/photos/drone-hands.jpg" alt="Hanif holding a drone on location" loading="lazy">
          <div><b>Hanif Zulkifli</b><p>Documentary filmmaker from Penang. Made in the field, on real shoots, not in a lab.</p><a class="small-btn" href="about.html">About me →</a></div>
        </div>
        <div class="lp-stats">${PROOF.stats.map(([n, l]) => `<div class="reveal"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
      </div>
      ${p.reviews && p.reviews.length
        ? `<h3 class="lp-reviews-h reveal">What buyers say</h3><div class="lp-reviews" lang="ms">${p.reviews.map(([q, w], i) => `<blockquote class="reveal d${i % 3}">“${esc(q)}”<cite>${esc(w)}</cite></blockquote>`).join("")}</div>`
        : ""}
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="cta reveal">
        <span class="tag">${esc(p.kind)}</span>
        <h2>Get ${esc(p.name.replace(/^HanifZ /, ""))}<br><em>${priceTxt}.</em></h2>
        <p>${esc(p.tagline)}</p>
        <div class="cta-row">${buyButton(p)}<a class="btn-ghost" href="digital-kit.html">See all products</a></div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap lp-faq-wrap">
      <div><div class="tag reveal">FAQ</div><h2 class="lp-h2 reveal">Questions.</h2><p class="lp-intro reveal">Something else? <a data-email></a></p></div>
      <div class="lp-faq">${faqFor(p).map(([q, a]) => `<details class="reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>

  <div class="lp-sticky">${buyButton(p, "btn")}</div>`;

  // DuitNow QR payment window
  if (!p.buyUrl && p.price != null) {
    root.insertAdjacentHTML("beforeend", `
    <dialog class="pay" aria-labelledby="pay-title">
      <button type="button" class="pay-close" aria-label="Close">×</button>
      <div class="tag">Pay with DuitNow QR</div>
      <h2 id="pay-title">${esc(p.name)}</h2>
      <p class="pay-amount">Amount: <b>${rm(p.price)}</b></p>
      <img class="pay-qr" src="${PAY.qr}" alt="DuitNow QR code for ${esc(PAY.payee)}" width="360" height="404">
      <ol class="pay-steps">
        <li><b>Scan & pay ${rm(p.price)}</b> with any Malaysian banking app or eWallet (Touch 'n Go, Maybank, CIMB…). Payee: ${esc(PAY.payee)}.</li>
        <li class="pay-phone"><b>On your phone?</b> Save the QR, then in your banking app choose “Scan from gallery”. <a class="pay-save" href="${PAY.qr}" download="HanifZ-DuitNow-QR.png">Save QR image ↓</a></li>
        <li><b>Screenshot your receipt.</b></li>
        <li><b>Send me the receipt</b> by email or WhatsApp (<b>${esc(PAY.whatsapp)}</b>) and I'll reply with your download link.</li>
      </ol>
      <a class="btn pay-send" href="${receiptHref(p)}">I've paid · email my receipt <span class="arrow">→</span></a>
      ${PAY.whatsappUrl
        ? `<a class="btn-ghost pay-send pay-wa" href="${PAY.whatsappUrl}?text=${encodeURIComponent(`Hi Hanif, I've paid ${rm(p.price)} for ${p.name}. Receipt attached.`)}" target="_blank" rel="noopener">Send on WhatsApp</a>`
        : `<p class="pay-wa-note">Prefer WhatsApp? Send the receipt to <b>${esc(PAY.whatsapp)}</b>.</p>`}
      <p class="pay-small">I check each payment by hand, then send your download link. Questions? <a data-email></a></p>
    </dialog>`);
    const dlg = root.querySelector("dialog.pay");
    root.querySelectorAll("[data-pay]").forEach((b) => b.addEventListener("click", () => { dlg.showModal(); document.body.classList.add("pay-open"); }));
    dlg.querySelector(".pay-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => document.body.classList.remove("pay-open"));
  }

  // YouTube samples: show a thumbnail first, load the player only when tapped (keeps the page fast).
  root.querySelectorAll("button.yt").forEach((b) => b.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
    f.title = b.getAttribute("aria-label");
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    b.replaceWith(f);
  }));

  // Phone-only bottom Buy bar: show it once the hero's Buy button has scrolled away.
  const sticky = root.querySelector(".lp-sticky"), heroBuy = root.querySelector(".lp-buy");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => sticky.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroBuy);
  } else sticky.classList.add("show");
})();

/* ---------- shop cards on digital-kit.html ---------- */
(function renderShopCards() {
  const root = document.getElementById("kit-cards");
  if (!root) return;
  root.innerHTML = Object.values(PRODUCTS).map((p, i) => `
    <article class="card reveal d${i % 3}">
      <a class="thumb photo" href="${p.page}"><img src="${p.thumb || p.image}" alt="" loading="lazy" style="object-position:${p.thumbPos || p.imagePos}"><span class="badge pill">${esc(p.kind)}</span></a>
      <div class="body"><h3><a href="${p.page}">${esc(p.name)}</a></h3><p>${esc(p.tagline)}</p>
        <div class="row"><span class="price${p.price == null ? " ph" : ""}">${rm(p.price) || "RM __"}</span><a class="small-btn solid" href="${p.page}">View →</a></div></div>
    </article>`).join("");
})();

/* ---------- freebies and merch cards ---------- */
const CARD_ICONS = {
  templates: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
  pdf: '<path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5M9 12h8M9 16h8"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
  lut: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" opacity=".35"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
  audio: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  file: '<path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5"/>',
  tee: '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
  cap: '<path d="M3 15a9 9 0 0 1 18 0zM12 6V4M21 15h2"/>',
  tote: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  stickers: '<path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/>',
  other: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/>',
};
function cardThumb(item, badge) {
  const pic = item.image
    ? `<img src="${esc(item.image)}" alt="" loading="lazy">`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">${CARD_ICONS[item.icon] || CARD_ICONS.file}</svg>`;
  return `<div class="thumb${item.image ? " photo" : ""}"><span class="badge pill">${esc(badge)}</span>${pic}</div>`;
}
function emptyNote(what) {
  return `<p class="lead" style="grid-column:1/-1">New ${what} coming soon.</p>`;
}
(function renderFreebies() {
  const root = document.getElementById("freebie-cards");
  if (!root || typeof FREEBIES === "undefined") return;
  root.innerHTML = FREEBIES.length ? FREEBIES.map((f, i) => `
    <article class="card reveal d${i % 3}">${cardThumb(f, "Free" + (f.type ? " · " + f.type : ""))}
      <div class="body"><h3>${esc(f.name)}</h3><p>${esc(f.description)}</p>
      <div class="row"><span class="price">Free</span>${f.downloadUrl
        ? `<a class="small-btn solid" href="${esc(f.downloadUrl)}" target="_blank" rel="noopener">Download ↓</a>`
        : `<span class="small-btn disabled">Coming soon</span>`}</div></div></article>`).join("") : emptyNote("freebies");
})();
(function renderMerch() {
  const root = document.getElementById("merch-cards");
  if (!root || typeof MERCH === "undefined") return;
  root.innerHTML = MERCH.length ? MERCH.map((m, i) => {
    const btn = m.status === "sold-out" ? `<span class="small-btn disabled">Sold out</span>`
      : m.status === "available" && m.buyUrl ? `<a class="small-btn solid" href="${esc(m.buyUrl)}" target="_blank" rel="noopener">Buy →</a>`
      : `<span class="small-btn disabled">Coming soon</span>`;
    return `
    <article class="card reveal d${i % 3}">${cardThumb(m, m.type || "Merch")}
      <div class="body"><h3>${esc(m.name)}</h3><p>${esc(m.description)}</p>
      <div class="row"><span class="price${m.price == null ? " ph" : ""}">${rm(m.price) || "RM __"}</span>${btn}</div></div></article>`;
  }).join("") : emptyNote("merch");
})();
