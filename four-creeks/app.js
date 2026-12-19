/* Four Creeks Retreat · Digital Guidebook · Sand and Stay */
(function () {
  "use strict";
  const D = window.FOURCREEKS;
  const CATS = Object.fromEntries(D.categories.map(c => [c.id, c]));
  const BASE = Object.fromEntries(D.spots.filter(s => !s.ref).map(s => [s.id, s]));
  const SPOTS = D.spots.map(s => s.ref ? Object.assign({}, BASE[s.ref], { id: s.id, cat: s.cat, ref: s.ref }) : s);
  const BY_ID = Object.fromEntries(SPOTS.map(s => [s.id, s]));

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const telHref = p => "tel:" + String(p).replace(/[^\d+]/g, "");
  const ORIGIN = "159 Main St E, Girard, PA 16417";
  const enc = s => encodeURIComponent(s).replace(/%20/g, "+");
  const gmaps = s => "https://www.google.com/maps/dir/?api=1&origin=" + enc(ORIGIN) + "&destination=" + enc(s.address);
  const amaps = s => "https://maps.apple.com/?saddr=" + enc(ORIGIN) + "&daddr=" + enc(s.address) + "&dirflg=" + (/walk/i.test(s.time || "") ? "w" : "d");

  const I = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M5 16V12l1.6-4.2A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.3L19 12v4"/><path d="M3.5 12h17V17h-17z"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>',
    nav: '<svg viewBox="0 0 24 24"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="14" r="4"/><path d="M11 11.5 20 3M16 7l3 3M14 9l2 2"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M3 9.5a13 13 0 0 1 18 0M6 12.8a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".8"/></svg>',
    pool: '<svg viewBox="0 0 24 24"><path d="M3 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/><path d="M3 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M8 15V5.5A1.5 1.5 0 0 1 9.5 4M16 15V5.5A1.5 1.5 0 0 0 14.5 4M8 8h8M8 11.5h8"/></svg>',
    fish: '<svg viewBox="0 0 24 24"><path d="M3 12c3-4.5 7-6 11-6 3 0 5.5 2 7 6-1.5 4-4 6-7 6-4 0-8-1.5-11-6z"/><path d="M3 12 1 8.5v7z"/><circle cx="16.5" cy="10.8" r=".7"/></svg>',
    tree: '<svg viewBox="0 0 24 24"><path d="M12 3 6 11h3l-4 6h14l-4-6h3z"/><path d="M12 17v4"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
    rules: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r=".6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2z"/><path d="M9 4.5v13M15 6.5v13"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>'
  };
  document.querySelectorAll("[data-ico]").forEach(el => { const k = el.getAttribute("data-ico"); if (I[k]) el.innerHTML = I[k]; });

  /* ---------------- Copy buttons ---------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta); ok ? resolve() : reject(new Error("copy failed"));
    });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".copy-btn");
    if (!b) return;
    const t = b.getAttribute("data-copy-target");
    const text = t ? (document.getElementById(t) || {}).textContent : b.getAttribute("data-copy");
    if (!text) return;
    copyText(text.trim()).then(() => {
      const old = b.textContent; b.textContent = "Copied!"; b.classList.add("done");
      setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1600);
    }).catch(() => { b.textContent = "Select & copy"; });
  });

  /* ---------------- Explore list ---------------- */
  const filtersEl = document.getElementById("filters");
  const listEl = document.getElementById("spotList");
  const countEl = document.getElementById("listCount");
  const crawlBanner = document.getElementById("crawlBanner");
  let current = "all";

  filtersEl.innerHTML = [{ id: "all", label: "All", color: "#A68952" }].concat(D.categories).map(c =>
    '<button class="pill" type="button" role="tab" data-cat="' + c.id + '" aria-selected="false"><i style="--c:' + c.color + '"></i>' + esc(c.label) + "</button>"
  ).join("");

  function cardHTML(s) {
    const c = CATS[s.cat];
    const badges = [];
    if (s.badge) badges.push('<span class="badge gold">' + esc(s.badge) + "</span>");
    if (s.tag) badges.push('<span class="badge sage">' + esc(s.tag) + "</span>");
    return '<article class="spot' + (s.photo ? " has-photo" : "") + (s.badge ? " closest" : "") + '" id="spot-' + s.id + '" data-id="' + s.id + '" style="--c:' + c.color + '">' +
      (s.photo ? '<div class="spot-photo"><img src="./img/spots/' + s.photo + '.jpg" alt="' + esc(s.name) + '" loading="lazy" decoding="async"></div>' : "") +
      '<div class="spot-inner"' + (s.photo ? ' style="padding:0 16px 16px"' : "") + ">" +
      '<div class="spot-top"><div class="spot-title"><h3>' + esc(s.name) + (s.price ? '<span class="price">' + esc(s.price) + "</span>" : "") + "</h3>" +
        (badges.length ? '<div class="badges">' + badges.join("") + "</div>" : "") + "</div></div>" +
      (s.season ? '<span class="spot-season' + (s.seasonal ? " seasonal" : "") + '">' + esc(s.season) + "</span>" : "") +
      (s.desc ? '<p class="spot-desc">' + esc(s.desc) + "</p>" : "") +
      '<div class="spot-meta">' +
        '<div class="row">' + I.pin + "<span>" + esc(s.address) + "</span></div>" +
        (s.phone ? '<div class="row">' + I.phone + '<span><a href="' + telHref(s.phone) + '">' + esc(s.phone) + "</a></span></div>" : "") +
        (s.time ? '<div class="row">' + (/walk/i.test(s.time) ? I.pin : I.car) + "<span>" + esc(s.time) + " from Four Creeks Retreat</span></div>" : "") +
      "</div>" +
      (s.hours ? '<p class="spot-hours"><b>Hours:</b> ' + esc(s.hours) + "</p>" : "") +
      '<div class="spot-actions">' +
        (s.phone ? '<a class="primary" href="' + telHref(s.phone) + '">' + I.phone + "Call " + esc(s.phone) + "</a>" : "") +
        '<a href="' + amaps(s) + '" target="_blank" rel="noopener">' + I.nav + "Apple Maps</a>" +
        '<a href="' + gmaps(s) + '" target="_blank" rel="noopener">' + I.nav + "Google Maps Directions</a>" +
      "</div></div>" +
    "</article>";
  }

  function renderList(cat) {
    let html = "";
    let n = 0;
    if (cat === "all") {
      D.categories.forEach(c => {
        const group = SPOTS.filter(s => s.cat === c.id);
        if (!group.length) return;
        html += '<h3 class="group-label">' + esc(c.label) + "</h3>";
        group.forEach(s => { html += cardHTML(s); n++; });
      });
    } else {
      SPOTS.filter(s => s.cat === cat).forEach(s => { html += cardHTML(s); n++; });
    }
    listEl.innerHTML = html;
    countEl.textContent = n + " places · " + (cat === "all" ? "All favorites" : CATS[cat].label);
    crawlBanner.hidden = cat !== "icecream";
  }

  function setFilter(cat, opts) {
    opts = opts || {};
    if (cat !== "all" && !CATS[cat]) cat = "all";
    current = cat;
    filtersEl.querySelectorAll(".pill").forEach(p => {
      const on = p.dataset.cat === cat;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", String(on));
      if (on && opts.scrollPill !== false) p.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });
    renderList(cat);
  }
  filtersEl.addEventListener("click", e => { const b = e.target.closest(".pill"); if (b) setFilter(b.dataset.cat); });

  function highlightCard(id) {
    document.querySelectorAll(".spot.highlight").forEach(el => el.classList.remove("highlight"));
    const card = document.getElementById("spot-" + id);
    if (card) { card.classList.add("highlight"); card.scrollIntoView({ behavior: "smooth", block: "start" }); }
  }
  function focusSpot(id) {
    const s = BY_ID[id];
    if (!s) return;
    if (current !== "all" && current !== s.cat) setFilter(s.cat);
    setTimeout(() => highlightCard(id), 60);
  }
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-focus]");
    if (f) { e.preventDefault(); focusSpot(f.getAttribute("data-focus")); }
  });

  /* ---------------- Plan My Day ---------------- */
  const planList = document.getElementById("planList");
  planList.innerHTML = D.plans.map(p =>
    '<article class="plan ' + (p.tone || "") + '" id="plan-' + p.id + '">' +
      '<div class="plan-head"><div class="plan-kicker">' + esc(p.kicker) + "</div><h3>" + esc(p.title) + '</h3><p class="plan-blurb">' + esc(p.blurb) + "</p></div>" +
      '<ol class="plan-stops">' + p.stops.map(st => {
        const s = st.spot ? BY_ID[st.spot] : null;
        return '<li class="stop"><span class="stop-dot' + (st.home ? " home" : "") + '"></span><div>' +
          '<div class="stop-time">' + esc(st.time) + "</div>" +
          '<div class="stop-text">' + esc(st.text) + "</div>" +
          (s ? '<a class="stop-link" href="#explore" data-focus="' + s.id + '">' + esc(s.name) + (s.time ? " · " + esc(s.time) : "") + "</a>" : (st.home ? '<span class="stop-link">Four Creeks Retreat</span>' : "")) +
        "</div></li>";
      }).join("") + "</ol>" +
      (p.note ? '<p class="plan-note">' + esc(p.note) + "</p>" : "") +
    "</article>"
  ).join("");

  /* ---------------- Navigation ---------------- */
  function topOffset() { return document.getElementById("topbar").getBoundingClientRect().height + 4; }
  function scrollToEl(el, extra) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - topOffset() - (extra || 0);
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  document.querySelectorAll("[data-jump]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const target = a.getAttribute("data-jump");
      const filter = a.getAttribute("data-filter");
      if (target === "explore") {
        setFilter(filter || "all");
        scrollToEl(document.getElementById("explore"));
      } else if (target === "contact") {
        scrollToEl(document.getElementById("contact"));
      } else {
        scrollToEl(document.getElementById(target));
      }
      if (a.closest(".jump") && history.replaceState) history.replaceState(null, "", "#" + target);
    });
  });
  document.querySelectorAll('a[href^="#"]:not([data-jump])').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      scrollToEl(el);
    });
  });

  const sections = [
    { id: "map", key: "map" }, { id: "house", key: "house" }, { id: "explore", key: "explore" }, { id: "plans", key: "plans" }, { id: "contact", key: "contact" }
  ];
  function updateActive() {
    const y = window.scrollY + topOffset() + 40;
    let active = null, best = -1;
    sections.forEach(s => { const el = document.getElementById(s.id); if (!el) return; const t = el.getBoundingClientRect().top + window.scrollY; if (t <= y && t >= best) { best = t; active = s.key; } });
    document.querySelectorAll(".bottomnav a").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === active || (active === "explore" && a.getAttribute("data-jump") === "map")));
    const jumpKey = active === "contact" ? "house" : active;
    document.querySelectorAll(".jump a").forEach(a => a.classList.toggle("active", !a.hasAttribute("data-filter") && a.getAttribute("data-jump") === jumpKey));
  }
  window.addEventListener("scroll", updateActive, { passive: true });

  function measure() {
    const h = document.getElementById("topbar").getBoundingClientRect().height - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat")) || 0);
    document.documentElement.style.setProperty("--topbar-h", Math.round(h) + "px");
  }
  window.addEventListener("resize", measure);

  measure();
  setFilter("all", { scrollPill: false });
  updateActive();
  window.FOURCREEKS_APP = { setFilter, getFilter: () => current };
})();
