/* ==========================================================
   HanifZ. — shared header, footer and interactions
   Edit the menu or your links here once; every page updates.
   ========================================================== */

const SITE = {
  email: "mhanifzulkifli@gmail.com",
  calendarUrl: "calendar/",
  socials: {
    instagram: "https://www.instagram.com/khdpnhanif/",
    youtube: "https://www.youtube.com/@khdpnhanif",
    tiktok: "https://www.tiktok.com/@khdpnhanif",
  },
  // Home page music section (Epidemic Sound)
  music: {
    link: "https://share.epidemicsound.com/mvyojs", // your affiliate link
    file: "assets/audio/salt-lake-seagull.mp3", // web copy (128 kbps) of the track from Epidemic Sound
    title: "Salt Lake Seagull",
    artist: "Chris Shards",
    trackUrl: "https://www.epidemicsound.com/music/tracks/c5cbcf1b-c889-3e14-8f43-98fb92c040e2/",
  },
};

const MENU = [
  { label: "Home", href: "index.html", key: "home" },
  { label: "Content Calendar", href: SITE.calendarUrl, key: "calendar" },
  { label: "About", key: "about", children: [
    { label: "About me", href: "about.html", key: "about-me", note: "My story" },
    { label: "Gear setup", href: "gear.html", key: "gear", note: "What I shoot with" },
  ]},
  { label: "Shop", key: "shop", children: [
    { label: "Digital kit", href: "digital-kit.html", key: "digital-kit", note: "LUTs, templates, presets" },
    { label: "Freebies", href: "freebies.html", key: "freebies", note: "Free downloads" },
    { label: "Merchandise", href: "merch.html", key: "merch", note: "Tees, caps & more" },
  ]},
  { label: "Collaborate with me", key: "collab", children: [
    { label: "Rate card", href: "rate-card.html", key: "rate-card", note: "Packages & pricing" },
    { label: "Contact & media kit", href: "contact.html", key: "contact", note: "Say hello" },
  ]},
];

const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.6-.46-5.3a2.8 2.8 0 0 0-1.97-1.98C18.9 4.25 12 4.25 12 4.25s-6.9 0-8.57.47A2.8 2.8 0 0 0 1.46 6.7C1 8.4 1 12 1 12s0 3.6.46 5.3a2.8 2.8 0 0 0 1.97 1.98c1.67.47 8.57.47 8.57.47s6.9 0 8.57-.47a2.8 2.8 0 0 0 1.97-1.98C23 15.6 23 12 23 12zM9.75 15.5v-7l6 3.5-6 3.5z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.6z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
};
const CHEV = '<svg class="chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m1 1 4 4 4-4"/></svg>';

const page = document.body.dataset.page || "";
// Pages in a sub-folder (e.g. calendar/) set <body data-base="../"> so menu links still work.
const BASE = document.body.dataset.base || "";
const u = (href) => (/^(https?:|mailto:|#|\/)/.test(href) ? href : BASE + href);

function isActive(item) {
  if (item.key === page) return true;
  return (item.children || []).some((c) => c.key === page);
}

function renderHeader() {
  const items = MENU.map((item) => {
    const active = isActive(item) ? " active" : "";
    if (item.children) {
      const sub = item.children
        .map((c) => `<li><a href="${u(c.href)}" class="${c.key === page ? "current" : ""}">${c.label}<small>${c.note || ""}</small></a></li>`)
        .join("");
      return `<li class="has-drop${active}"><button type="button" aria-expanded="false">${item.label} ${CHEV}</button><ul class="dropdown">${sub}</ul></li>`;
    }
    const ext = item.external ? ' target="_blank" rel="noopener"' : "";
    const mark = item.external ? ' <span class="ext">↗</span>' : "";
    return `<li class="${active.trim()}"><a href="${u(item.href)}"${ext}>${item.label}${mark}</a></li>`;
  }).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap nav">
      <a class="logo" href="${u("index.html")}" aria-label="HanifZ. home">HanifZ<span>.</span></a>
      <ul class="menu">${items}</ul>
      <div class="nav-right">
        <a class="btn nav-cta" href="${u("contact.html")}">Let's talk</a>
        <button class="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  document.body.prepend(header);

  // mobile menu + tap-to-open dropdowns
  header.querySelector(".burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  header.querySelectorAll(".has-drop > button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const li = btn.parentElement;
      const open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function socialButtons() {
  return Object.entries(SITE.socials)
    .map(([k, url]) => `<a class="icon-btn" href="${url}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a>`)
    .join("");
}

function renderFooter() {
  const cols = MENU.filter((m) => m.children).map((m) =>
    `<div><h4>${m.label}</h4><ul>${m.children.map((c) => `<li><a href="${u(c.href)}">${c.label}</a></li>`).join("")}</ul></div>`
  );
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-brand">
          <a class="logo" href="${u("index.html")}">HanifZ<span>.</span></a>
          <p>Documentary filmmaker and visual storyteller from Penang, Malaysia.</p>
          <div class="socials">${socialButtons()}</div>
        </div>
        ${cols.join("")}
        <div class="foot-card">
          <b>Working on a story?</b>
          <p>Documentaries, commissioned films and social content for media teams.</p>
          <a class="small-btn solid" href="${u("contact.html")}">Get in touch →</a>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© ${new Date().getFullYear()} Hanif Zulkifli · @khdpnhanif</span>
        <span class="live">Penang, Malaysia · <span data-clock="short"></span> MYT</span>
      </div>
    </div>`;
  document.body.append(footer);
}

/* Live Penang clock (Malaysia time) */
function startClock() {
  const tz = "Asia/Kuala_Lumpur";
  const tick = () => {
    const now = new Date();
    const hm = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
    const sec = new Intl.DateTimeFormat("en-GB", { timeZone: tz, second: "2-digit" }).format(now).padStart(2, "0");
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "2-digit", month: "short" }).format(now).toUpperCase();
    document.querySelectorAll("[data-clock]").forEach((el) => {
      const kind = el.dataset.clock;
      if (kind === "short") el.textContent = hm;
      else if (kind === "date") el.textContent = date + " · GMT+8";
      else el.innerHTML = `${hm}<small>:${sec}</small>`;
    });
  };
  tick();
  setInterval(tick, 1000);
}

/* Fade things in as you scroll */
function reveals() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((e) => io.observe(e));
}

/* Count numbers up when they appear: <b data-count="588" data-suffix="+"> */
function counters() {
  const els = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = (Number.isInteger(end) ? Math.round(v) : v.toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach((e) => io.observe(e));
}

/* Big name in the hero: letters rise in one by one */
function heroName() {
  const el = document.querySelector(".hero-name");
  if (!el) return;
  const html = [...el.textContent].map((c, i) =>
    `<span class="ch${c === "." ? " dot" : ""}" style="animation-delay:${0.15 + i * 0.06}s">${c}</span>`).join("");
  el.innerHTML = html;
  const dot = el.querySelector(".dot"); if (dot) dot.style.color = "var(--accent)";
}

/* Click a work card -> play the YouTube video in a pop-up */
function lightbox() {
  const cards = document.querySelectorAll("[data-yt], [data-yt-list]");
  if (!cards.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<button class="close" aria-label="Close">×</button><div class="frame"></div>';
  document.body.append(box);
  const frame = box.querySelector(".frame");
  const close = () => { box.classList.remove("open"); frame.innerHTML = ""; };
  cards.forEach((c) => c.addEventListener("click", () => {
    const src = c.dataset.ytList
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${c.dataset.ytList}&autoplay=1&rel=0`
      : `https://www.youtube-nocookie.com/embed/${c.dataset.yt}?autoplay=1&rel=0`;
    frame.innerHTML = `<iframe src="${src}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    box.classList.add("open");
  }));
  box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("close")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* Contact form: opens the visitor's email app with the message filled in */
function contactForm() {
  const form = document.querySelector("#enquiry");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Project enquiry — ${d.get("company") || d.get("name")}`;
    const body = [
      `Name: ${d.get("name")}`, `Company: ${d.get("company")}`, `Email: ${d.get("email")}`,
      `Project type: ${d.get("type")}`, `Budget: ${d.get("budget")}`, `Timeline: ${d.get("timeline")}`, "", d.get("message"),
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* Mini calendar decoration on the home page */
function miniCal() {
  const el = document.querySelector(".mini-cal");
  if (!el) return;
  let html = "";
  for (let i = 0; i < 35; i++) {
    const r = (i * 37) % 11;
    html += `<i class="${r < 6 ? "on" : ""}${i === 23 ? " hot" : ""}"></i>`;
  }
  el.innerHTML = html;
}

renderHeader();
renderFooter();
heroName();
startClock();
reveals();
counters();
lightbox();
contactForm();
miniCal();
document.querySelectorAll("[data-email]").forEach((a) => { a.href = "mailto:" + SITE.email; a.textContent ||= SITE.email; });


/* ---------- Home page music player (SITE.music) ---------- */
(function musicPlayer() {
  const box = document.querySelector("[data-player]");
  if (!box) return;
  const M = SITE.music || {};
  document.querySelectorAll("[data-music-link]").forEach((a) => { if (M.link) a.href = M.link; });
  const $ = (s) => box.querySelector(s);
  if (!M.file) {               // no track yet: show the placeholder, disable controls
    $(".player-missing").hidden = false;
    box.classList.add("no-track");
    box.querySelectorAll("button").forEach((b) => (b.disabled = true));
    $("[data-music-title]").textContent = M.title || "Your track here";
    $(".player-missing").textContent = "Placeholder: add the MP3 file in js/main.js → SITE.music.file";
    $("[data-music-artist]").textContent = M.artist || "Artist";
    return;
  }
  $("[data-music-title]").textContent = M.title || "Untitled";
  $("[data-music-artist]").textContent = M.artist || "";

  const audio = new Audio();
  audio.preload = "metadata";
  audio.src = M.file;
  const fmt = (t) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");
  const playBtn = $("[data-play]"), bar = $("[data-seek]"), fill = $("[data-progress]");

  // Small floating "now playing" button so visitors can pause from anywhere on the page
  const mini = document.createElement("button");
  mini.type = "button"; mini.className = "music-mini"; mini.setAttribute("aria-label", "Pause music");
  mini.innerHTML = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mm-dot" aria-hidden="true"></span>`;
  document.body.appendChild(mini);

  const sync = () => {
    const on = !audio.paused;
    box.classList.toggle("playing", on);
    mini.classList.toggle("playing", on);
    playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
    mini.setAttribute("aria-label", on ? "Pause music" : "Play music");
  };
  const toggle = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  playBtn.addEventListener("click", toggle);
  mini.addEventListener("click", toggle);
  $("[data-back]").addEventListener("click", () => (audio.currentTime = Math.max(0, audio.currentTime - 10)));
  $("[data-fwd]").addEventListener("click", () => (audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10)));
  // Only show the floating button once music has started AND the main player is off screen
  let started = false, playerVisible = true;
  const showMini = () => mini.classList.toggle("show", started && !playerVisible);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { playerVisible = e.isIntersecting; showMini(); }).observe(box);
  } else playerVisible = false;
  audio.addEventListener("play", () => { started = true; sync(); showMini(); });
  audio.addEventListener("pause", sync);
  audio.addEventListener("ended", () => { audio.currentTime = 0; sync(); });
  audio.addEventListener("loadedmetadata", () => ($("[data-dur]").textContent = fmt(audio.duration)));
  audio.addEventListener("timeupdate", () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    fill.style.width = pct + "%";
    bar.setAttribute("aria-valuenow", Math.round(pct));
    $("[data-cur]").textContent = fmt(audio.currentTime);
  });
  const seekTo = (x) => {
    const r = bar.getBoundingClientRect();
    if (audio.duration) audio.currentTime = Math.min(1, Math.max(0, (x - r.left) / r.width)) * audio.duration;
  };
  bar.addEventListener("click", (e) => seekTo(e.clientX));
  bar.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
    if (e.key === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - 5);
  });
})();
