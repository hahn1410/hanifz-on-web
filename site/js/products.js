/* ==========================================================
   HanifZ. — Digital kit products
   Each product has its own landing page (e.g. lut-cinema-adventure.html).
   Edit the words, price and FAQ here; the page and the shop card update.

   price:   a number in RM (e.g. 25 or 29.90). null = "price coming soon".
   buyUrl:  the product's Stripe Payment Link (https://buy.stripe.com/...).
            The Buy button goes straight to Stripe checkout, and after paying
            the buyer lands on thanks.html. Links starting "test_" are TEST
            mode (no real money): swap in the live links before launch.
            Leave "" to fall back to DuitNow QR (img/pay/duitnow-qr.png).
   DO NOT put the Google Drive link here: this file is public, so anyone
   could open the folder without paying. Send it to buyers after payment.
   ========================================================== */

const PRODUCTS = {
  "cinema-adventure": {
    page: "lut-cinema-adventure.html",
    name: "HanifZ Cinema Adventure",
    kind: "LUT pack",
    price: 25,
    buyUrl: "https://buy.stripe.com/test_3cI6oH1Cg5C23eqgIT0Ba00",
    image: "img/photos/ride-enfield.jpg",
    imagePos: "50% 60%",
    // YouTube films graded with these looks (id = the part after youtu.be/)
    videos: [
      ["u6GMcJSGtAc", "Lopburi: Kingdom of Monkey & Sunflower"],
      ["riKRKW7E7mk", "Etnik Tamil Muslim Kadayanallur & Tenkasi"],
      ["6y6zry4-bTM", "Story of Mangkuk Tingkat"],
    ],
    tagline: "12 cinematic LUTs for travel and documentary footage.",
    intro: "One-click looks for your video: teal and orange, warm and green tones, desaturated grades and two black-and-white looks. Drop them on your clips and spend your time on the story, not the colour wheels.",
    includes: ["12 LUTs in .cube format", "Teal & orange, warm, green and desaturated looks", "2 black-and-white looks", "A skin-tone look for interviews"],
    problem: {
      title: "Grading eats your edit time.",
      points: [
        "Footage straight out of the camera looks flat and grey.",
        "Matching shots from different cameras and light takes hours.",
        "Building a look from zero for every project is slow and inconsistent.",
      ],
    },
    solution: "Cinema Adventure gives you a set of ready looks to start from. Apply one, adjust exposure and white balance, and your whole timeline has one consistent mood.",
    benefits: [
      ["One-click looks", "Get a cinematic starting point in seconds instead of grading every clip from scratch."],
      ["A look for every mood", "Teal & orange, warm or green deep blacks, lifted shadows, desaturated and black-and-white."],
      ["Works in your editor", "Standard .cube files load in Premiere Pro, DaVinci Resolve, Final Cut Pro, CapCut (desktop) and more."],
      ["Consistent series", "Use the same LUT across episodes so a whole series feels like one piece of work."],
    ],
    steps: [
      ["Pay", "Tap Buy and pay with DuitNow QR from any banking app or eWallet."],
      ["Send receipt", "Email or WhatsApp me your payment receipt. I'll reply with the download link for all 12 .cube files."],
      ["Import", "Load the LUTs into your editing app (one-time setup)."],
      ["Apply & tweak", "Drop a LUT on a clip or adjustment layer, then fine-tune exposure and white balance."],
    ],
    faq: [
      ["Which apps does it work with?", "Any app that loads .cube LUTs: Premiere Pro, DaVinci Resolve, Final Cut Pro, CapCut desktop, LumaFusion, VN and many others."],
      ["Does it work with my camera?", "Yes. These are creative looks, so they work on normal footage from any camera or phone. For log footage, convert to Rec.709 first, then add the look."],
      ["How do I pay and receive it?", "Pay with DuitNow QR (works with Malaysian banking apps and eWallets like Touch 'n Go), then send me the receipt by email or WhatsApp (@mhanifzulkifli). I'll check the payment and reply with your download link."],
      ["Can I use it in client work?", "Yes, use it in your personal and client videos. Please don't resell or share the files themselves."],
      ["Refunds?", "Because it's a digital download, sales are final. If a file doesn't work, email me and I'll help."],
    ],
  },

  "timeless-presets": {
    page: "lightroom-timeless.html",
    name: "HanifZ Timeless Lightroom Preset",
    kind: "Lightroom presets",
    price: 25,
    buyUrl: "https://buy.stripe.com/test_7sYeVdgxa7Ka6qC0JV0Ba01",
    image: "img/presets/timeless-05.jpg",
    imagePos: "50% 45%",
    thumb: "img/presets/timeless-01.jpg",
    thumbPos: "60% 40%",
    // Sample photos edited with the presets: family + wildlife, alternating (landscape, shown at 3:2)
    gallery: ["img/presets/timeless-01.jpg", "img/presets/timeless-02.jpg", "img/presets/timeless-03.jpg", "img/presets/timeless-04.jpg", "img/presets/timeless-05.jpg", "img/presets/timeless-06.jpg", "img/presets/timeless-07.jpg", "img/presets/timeless-08.jpg", "img/presets/timeless-09.jpg", "img/presets/timeless-10.jpg", "img/presets/timeless-11.jpg", "img/presets/timeless-12.jpg"],
    galleryShape: "wide",
    galleryTitle: ["Sample photos", "Edited with Timeless."],
    galleryAlt: "Photo edited with the Timeless preset",
    tagline: "The Timeless Collection: my photo look for Lightroom mobile and desktop.",
    intro: "Give your travel and everyday photos a consistent, timeless look in one tap, on your phone or your computer.",
    includes: ["DNG files for Lightroom Mobile (free app)", "XMP files for Lightroom Classic & Lightroom desktop", "LRTemplate files for older Lightroom versions", "Install guide"],
    problem: {
      title: "Your feed doesn't look like one person shot it.",
      points: [
        "Every photo is edited a little differently, so the feed looks messy.",
        "Editing each photo by hand takes far too long.",
        "Most presets only work on desktop, but you edit on your phone.",
      ],
    },
    solution: "The Timeless Collection gives you one look you can apply to a whole trip in seconds, on mobile or desktop, so your photos finally look like a set.",
    benefits: [
      ["One-tap edits", "Apply the look and you're 90% done. Adjust exposure to taste."],
      ["Mobile & desktop", "DNG for the free Lightroom Mobile app, XMP for desktop, and LRTemplate for older versions."],
      ["A consistent feed", "Use the same preset across a trip and your grid looks like one story."],
      ["Built on real travel", "Made for the light you meet on the road: sunsets, deserts, streets and sea."],
    ],
    steps: [
      ["Pay", "Tap Buy and pay with DuitNow QR from any banking app or eWallet."],
      ["Send receipt", "Email or WhatsApp me your payment receipt. I'll reply with the download link."],
      ["Install", "Follow the guide for mobile (DNG) or desktop (XMP)."],
      ["Edit", "Pick a photo, apply the preset, adjust exposure. Done."],
    ],
    faq: [
      ["Do I need a paid Lightroom subscription?", "No. The DNG version works in the free Lightroom Mobile app. The desktop files need Lightroom Classic or Lightroom desktop."],
      ["Will it look exactly like your photos?", "Every photo has different light. The preset gets you most of the way; small exposure and white-balance tweaks finish the job."],
      ["How do I pay and receive it?", "Pay with DuitNow QR (works with Malaysian banking apps and eWallets like Touch 'n Go), then send me the receipt by email or WhatsApp (@mhanifzulkifli). I'll check the payment and reply with your download link."],
      ["Can I share the presets?", "Please don't. The licence is for your own use."],
      ["Refunds?", "Because it's a digital download, sales are final. If something doesn't install, email me and I'll help."],
    ],
  },

  "posing-library": {
    page: "posing-library.html",
    name: "Photographer Posing Guide",
    kind: "PDF guide",
    price: 29.9,
    buyUrl: "https://buy.stripe.com/test_bJeeVd2GkaWm8yKakv0Ba02",
    image: "img/photos/posing-3.jpg",
    imagePos: "50% 22%",
    thumb: "img/photos/posing-1.jpg",
    thumbPos: "50% 35%",
    gallery: ["img/photos/posing-1.jpg", "img/photos/posing-2.jpg", "img/photos/posing-3.jpg"],
    samplePages: [
      ["img/posing/sample-single.jpg", "Single person: kneeling portraits, page 13"],
      ["img/posing/sample-couples.jpg", "Couples: side by side and foreheads together, page 30"],
    ],
    reviews: [
      ["Sekarang mudah nak pose sebab dah ada guide. Sebelum ni pening tak tau nak pose banyak-banyak.", "Diyana Azni"],
      ["Sebagai seorang model, posing guide ni sangat membantu untuk train badan bagi biasa pose. Berguna sangat.", "Shima Nazeera, model"],
      ["Sebelum ni bila outdoor, tak tahu macam mana nak bagi client pose banyak-banyak. Bila ada guide ni, kerja lebih cepat dan idea pun mencurah-curah.", "Ali Wedding Photo"],
    ],
    tagline: "A bilingual posing guide for when your subject asks: “What do I do with my hands?”",
    intro: "A ready reference of poses to use on shoots, so you can direct people with confidence instead of freezing up behind the camera.",
    includes: ["Bilingual PDF posing guide", "Works on phone, tablet or printed", "Use it on set as a quick reference"],
    problem: {
      title: "Stiff poses ruin good light.",
      points: [
        "Most people don't know how to stand in front of a camera.",
        "You run out of pose ideas five minutes into the shoot.",
        "Awkward silence while you think makes your subject even more nervous.",
      ],
    },
    solution: "Keep the posing guide open on your phone. Pick a pose, show your subject, and keep the shoot moving while they relax.",
    benefits: [
      ["Never run out of ideas", "A guide full of poses to flip through whenever you're stuck."],
      ["Direct with confidence", "Show the pose instead of trying to describe it."],
      ["Bilingual", "Written in two languages, so it's easy to share with your subject."],
      ["Always with you", "One PDF on your phone, ready on location."],
    ],
    steps: [
      ["Pay", "Tap Buy and pay with DuitNow QR from any banking app or eWallet."],
      ["Send receipt", "Email or WhatsApp me your payment receipt. I'll reply with the PDF link."],
      ["Save it", "Keep it on your phone or tablet, or print the pages you like."],
      ["Shoot", "Pick a pose, show your subject, take the shot."],
    ],
    faq: [
      ["Who is it for?", "Beginner and intermediate photographers, content creators, and anyone shooting portraits of friends, couples or clients."],
      ["What format is it?", "One PDF file (about 29 MB) that opens on any phone, tablet or computer."],
      ["How do I pay and receive it?", "Pay with DuitNow QR (works with Malaysian banking apps and eWallets like Touch 'n Go), then send me the receipt by email or WhatsApp (@mhanifzulkifli). I'll check the payment and reply with your download link."],
      ["Can I share it?", "Please don't. The licence is for your own use."],
      ["Refunds?", "Because it's a digital download, sales are final. If the file doesn't open, email me and I'll help."],
    ],
  },
};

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

/* ---------- checkout wording ----------
   Products with a buyUrl pay through Stripe; the "Pay" / "Send receipt" steps
   and the "How do I pay" answer below are swapped in for the DuitNow text. */
const CHECKOUT = {
  note: "Secure checkout by Stripe. After paying, I'll email your download link to the address you used at checkout, usually within 24 hours.",
  steps: {
    "Pay": ["Pay", "Tap Buy and pay securely through Stripe checkout."],
    "Send receipt": ["Get your link", "I'll email your download link to the address you used at checkout, usually within 24 hours."],
  },
  faq: ["How do I pay and receive it?", "Tap Buy and pay through Stripe's secure checkout. Stripe emails you a receipt, and I'll email your download link to the same address, usually within 24 hours. Nothing after a day? Check your spam folder, then email me."],
};
function stepsFor(p) {
  return p.buyUrl ? p.steps.map((s) => CHECKOUT.steps[s[0]] || s) : p.steps;
}
function faqFor(p) {
  return p.buyUrl ? p.faq.map((f) => (f[0] === CHECKOUT.faq[0] ? CHECKOUT.faq : f)) : p.faq;
}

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
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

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
      <h2 class="lp-h2 reveal">Four <span class="accent">steps.</span></h2>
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
