/* ==========================================================
   GEAR LIST — edit this file to change the Gear setup page.

   For each item:
     name  : what it is
     use   : a few words on what you use it for
     tag   : small label on the right
     img   : photo file, e.g. "img/gear/sony-a7iii.jpg"  (leave "" for an icon)
     link  : your Shopee affiliate link                  (leave "" if none yet)
     discontinued: true  → shows "No longer sold" instead of a Shopee button
   ========================================================== */

const GEAR = [
  { group: "Camera", icon: "camera", items: [
    { name: "Sony A7 III", use: "Main camera for documentaries and interviews.", tag: "A-cam", img: "img/gear/sony-a7iii.jpg", link: "https://s.shopee.com.my/5qAKI0XZ32" },
    { name: "Canon EOS R50 V", use: "Vlogging and second angle.", tag: "Vlog", img: "img/gear/canon-r50v.jpg", link: "https://s.shopee.com.my/7Kz84p4EvW" },
    { name: "Canon EOS M50 Mark II", use: "Backup body and extra angles.", tag: "B-cam", img: "img/gear/canon-m50ii.jpg", link: "https://s.shopee.com.my/9fN2rBKxqH" },
  ]},
  { group: "Lenses", icon: "lens", items: [
    { name: "Sony FE 12-24mm f/2.8 GM", use: "Ultra-wide landscapes and tight interiors.", tag: "Sony", img: "img/gear/sony-1224gm.jpg", link: "https://s.shopee.com.my/80EosDcdP4" },
    { name: "Sony FE 24-70mm f/2.8 GM", use: "Everyday workhorse zoom.", tag: "Sony", img: "img/gear/sony-2470gm.jpg", link: "https://s.shopee.com.my/4fyMu3XqVI" },
    { name: "Sony FE 85mm f/1.4 GM", use: "Interviews and portraits with soft backgrounds.", tag: "Sony", img: "img/gear/sony-85gm.jpg", link: "https://s.shopee.com.my/5VXTtfSn74" },
    { name: "Canon RF-S 14-30mm", use: "Wide vlogging lens on the R50 V.", tag: "Canon", img: "img/gear/canon-rfs1430.jpg", link: "https://s.shopee.com.my/2BH1vaURF3" },
    { name: "Canon EF 70-200mm f/2.8", use: "Long shots, candid moments and compression.", tag: "Canon", img: "img/gear/canon-70200.jpg", link: "https://s.shopee.com.my/1gKlKjR9Re" },
    { name: "Canon EF 50mm f/1.2", use: "Low light and shallow depth of field.", tag: "Canon", img: "img/gear/canon-50f12.jpg", link: "https://s.shopee.com.my/5VXTtoy4vD" },
  ]},
  { group: "Audio", icon: "mic", items: [
    { name: "DJI Mic Mini", use: "Tiny wireless mic for vlogs.", tag: "Wireless", img: "img/gear/dji-mic-mini.jpg", link: "https://s.shopee.com.my/8fUVfgG0si" },
    { name: "DJI Mic Pro 1", use: "Two-person interviews with backup recording.", tag: "Wireless", img: "img/gear/dji-mic.jpg", link: "", discontinued: true },
    { name: "Hollyland Lark M1", use: "Lightweight wireless lav.", tag: "Wireless", img: "img/gear/hollyland-lark-m1.jpg", link: "", discontinued: true },
    { name: "Sennheiser MKE 200", use: "On-camera mic for ambient sound.", tag: "On-camera", img: "img/gear/sennheiser-mke200.jpg", link: "https://s.shopee.com.my/8KrfHAASVc" },
  ]},
  { group: "Drone", icon: "drone", items: [
    { name: "DJI Mini 5 Pro", use: "Aerials of coastlines, towns and landscapes.", tag: "Aerial", img: "img/gear/dji-mini-5-pro.jpg", link: "https://s.shopee.com.my/4qHn6mWCBg" },
    { name: "DJI Neo 2 (with FPV)", use: "Follow shots and FPV flying.", tag: "FPV", img: "img/gear/dji-neo-2.jpg", link: "https://s.shopee.com.my/20xbjcJI3O" },
  ]},
  { group: "Support", icon: "tripod", items: [
    { name: "Sirui Carbon Traveler 7C", use: "Light carbon tripod for travel.", tag: "Tripod", img: "img/gear/sirui-traveler-7c.jpg", link: "https://s.shopee.com.my/6fjRIF06gD" },
    { name: "Manfrotto monopod with fluid head", use: "Quick, steady moving shots.", tag: "Monopod", img: "", link: "" },
    { name: "Manfrotto tripod", use: "Heavier tripod for interviews.", tag: "Tripod", img: "img/gear/manfrotto-tripod.jpg", link: "" },
  ]},
  { group: "Lighting", icon: "light", items: [
    { name: "Godox SK400", use: "Studio strobe for portraits.", tag: "Strobe", img: "", link: "" },
    { name: "Godox SL60W", use: "Continuous LED for interviews.", tag: "LED", img: "img/gear/godox-sl60w.jpg", link: "" },
  ]},
  { group: "Editing", icon: "screen", items: [
    { name: "Mac mini M4", use: "Main editing machine.", tag: "Computer", img: "img/gear/mac-mini-m4.jpg", link: "" },
    { name: "MacBook Pro 2019", use: "Editing on the road.", tag: "Laptop", img: "img/gear/macbook-pro-2019.jpg", link: "" },
    { name: "Adobe Premiere Pro", use: "Long-form documentary edits.", tag: "Software", img: "", link: "" },
    { name: "CapCut", use: "Fast edits for Reels, Shorts and TikTok.", tag: "Software", img: "", link: "" },
  ]},
];

const GEAR_ICONS = {
  camera: '<path d="M2 9a2 2 0 0 1 2-2h3l1.5-3h7L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><circle cx="12" cy="13.5" r="3.5"/>',
  lens: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
  drone: '<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M7 7l2 2M17 7l-2 2M7 17l2-2M17 17l-2-2"/>',
  tripod: '<rect x="8" y="1.5" width="8" height="4" rx="1"/><path d="M12 5.5v6M12 11.5l-6 10M12 11.5l6 10M12 11.5v10"/>',
  light: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
  screen: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
};

(function renderGear() {
  const root = document.querySelector("#gear-root");
  if (!root) return;
  root.innerHTML = GEAR.map((g) => `
    <div class="gear-group">
      <span class="tag reveal">${g.group}</span>
      <ul class="gear-list">
        ${g.items.map((it) => {
          const thumb = it.img
            ? `<img src="${it.img}" alt="${it.name}" loading="lazy">`
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${GEAR_ICONS[g.icon]}</svg>`;
          const open = it.link ? `<a class="gear-thumb" href="${it.link}" target="_blank" rel="noopener sponsored" aria-label="Buy ${it.name} on Shopee">` : `<span class="gear-thumb">`;
          const close = it.link ? "</a>" : "</span>";
          const shop = it.link
            ? `<a class="small-btn" href="${it.link}" target="_blank" rel="noopener sponsored">Shopee ↗</a>`
            : it.discontinued
              ? `<span class="pill pill-muted">No longer sold</span>`
              : `<span class="pill">${it.tag}</span>`;
          return `<li class="reveal">${open}${thumb}${close}
            <h3>${it.link ? `<a href="${it.link}" target="_blank" rel="noopener sponsored">${it.name}</a>` : it.name}</h3>
            <p class="what">${it.use}</p>${shop}</li>`;
        }).join("")}
      </ul>
    </div>`).join("");
})();
