/* Palm Drive · Calm Guide-first preview controller (Sand and Stay) */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;
  const SPOTS = FC.SPOTS;
  const CATS = window.FC_CATEGORIES || [];
  const body = document.body;

  let mode = "guide"; // guide | map
  let cat = "all";
  let query = "";
  let guideScrollY = 0;
  let pendingFocus = null;

  const normQ = t => String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function inCat(s, c) {
    const tags = s.tags || [];
    if (c === "all") return true;
    if (c === "restaurants") return (s.cats || []).includes("food");
    if (c === "favorites") return FC.isFav(s.id);
    if (c === "essentials") return (s.cats || []).includes("essentials") || (s.cats || []).includes("emergency") || tags.includes("essentials");
    if (c === "kids") return isKidSpot(s);
    return (s.cats || []).includes(c) || tags.includes(c);
  }
  function matches(s) {
    const q = normQ(query).trim();
    if (!q) return true;
    const blob = normQ([s.name, s.short, s.desc, s.cat, (s.cats || []).join(" "), (s.tags || []).join(" "), s.address, s.price, s.hours, s.keywords, s.rateNote].join(" "));
    return q.split(/\s+/).every(tok => blob.includes(tok));
  }
  const filtering = () => cat !== "all" || query.trim() !== "";

  /* ---------- category pills ---------- */
  const catsEl = $("calmCats");
  /* v5: the chip row under Search shows exactly these 9 buttons, in this order (guide sections below are untouched) */
  const CHIP_CATS = [
    { id: "all", label: "All" },
    { id: "restaurants", label: "Restaurants" },
    { id: "essentials", label: "Essentials" },
    { id: "parks", label: "Beaches & Parks" },
    { id: "coffee", label: "Coffee & Sweets" },
    { id: "kids", label: "Kid Fun" },
    { id: "drinks", label: "Bars & Breweries" },
    { id: "golf", label: "Golf" },
    { id: "favorites", label: "Favorites" }
  ];
  // same pool as Surprise Me → Kid-Friendly
  function isKidSpot(s) {

    const tags = s.tags || [];
    return (KID_IDS.includes(s.id) || KID_EXTRA_IDS.includes(s.id)) && tags.includes("family") && !isAdultBar(s);
  }
  function renderCats() {
    catsEl.innerHTML = CHIP_CATS.map(c => {
      const n = SPOTS.filter(s => inCat(s, c.id)).length;
      return '<button type="button" class="calm-cat' + (c.id === cat ? " active" : "") + '" role="tab" aria-selected="' + (c.id === cat) + '" data-calm-cat="' + c.id + '">' +
        esc(c.label) + '<span class="n">' + n + "</span></button>";
    }).join("");
  }
  catsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-calm-cat]"); if (!b) return;
    cat = b.dataset.calmCat;
    renderCats(); renderResults();
    b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    if (filtering()) $("calmResults").scrollIntoView({ block: "start" });
  });

  /* ---------- results ---------- */
  const results = $("calmResults");
  const guideMain = $("guide");
  function hookFor(s) { return s.desc || ""; }
  function card(s) {
    return '<button type="button" class="calm-card" data-calm-spot="' + s.id + '">' +
      '<div class="cc-img"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
      '<span class="cc-badge">' + esc(((window.FC_CAT_META || {})[s.primary] || {}).label || "") + '</span>' +
      '<span class="cc-time">' + esc(s.time) + '</span>' +
      (s.price ? '<span class="cc-img-price">' + esc(s.price) + "</span>" : "") +
      (FC.isFav(s.id) ? '<span class="cc-heart"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg></span>' : "") +
      "</div>" +
      '<div class="cc-body"><div class="cc-name">' + esc(s.name) + "</div>" +
      '<div class="cc-meta"><span>' + esc(s.time) + " from home</span>" + (s.price ? '<span class="dot">·</span><span class="cc-price">' + esc(s.price) + "</span>" : "") + "</div>" +
      '<div class="cc-hook">' + esc(hookFor(s)) + "</div></div></button>";
  }
  let renderResults = function () {
    const on = filtering();
    results.hidden = !on;
    if (guideMain) guideMain.hidden = on;
    const nav = $("guideNav"); if (nav) nav.hidden = on;
    if (!on) { results.innerHTML = ""; return; }
    let list = SPOTS.filter(s => inCat(s, cat) && matches(s));
    // v6: in Restaurants, spots with a verified Book a Reservation link come first (stable within each group)
    if (cat === "restaurants") list = list.filter(s => RESERVATIONS[s.id]).concat(list.filter(s => !RESERVATIONS[s.id]));
    const label = cat === "all" ? "Search results" : ((CHIP_CATS.find(c => c.id === cat) || CATS.find(c => c.id === cat) || {}).label || cat);
    let h = '<div class="calm-results-head"><h2>' + esc(label.replace(/^⛳\s*/, "")) + "</h2><span>" + list.length + (list.length === 1 ? " place" : " places") +
      (query.trim() ? " matching “" + esc(query.trim()) + "”" : "") + '</span></div>';
    if (!list.length) {
      h += '<div class="calm-empty">' + (cat === "favorites" && !query.trim() ? "No favorites yet. Open any place and tap <b>Save favorite</b> to keep it here." : "No places match. Try another word or category.") + "</div>";
    } else {
      h += '<div class="calm-grid">' + list.map(card).join("") + "</div>";
    }
    h += '<div style="text-align:center;margin-top:18px"><button type="button" class="calm-clear-filter" id="calmClearFilter">Show the full guide</button></div>';
    results.innerHTML = h;
  }
  results.addEventListener("click", e => {
    if (e.target.closest("#calmClearFilter")) { resetFilters(); return; }
    const c = e.target.closest("[data-calm-spot]");
    if (c) FC.openSheet(c.dataset.calmSpot);
  });
  function resetFilters() {
    cat = "all"; query = "";
    $("calmSearch").value = ""; $("calmSearchClear").hidden = true;
    syncMapSearch();
    renderCats(); renderResults();
  }

  /* ---------- search (shared with the map search) ---------- */
  const search = $("calmSearch"), clearBtn = $("calmSearchClear"), mapSearch = $("mapSearch");
  function syncMapSearch() {
    if (!mapSearch) return;
    if (mapSearch.value !== query) {
      mapSearch.value = query;
      mapSearch.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  search.addEventListener("input", () => {
    query = search.value; clearBtn.hidden = !query;
    syncMapSearch(); renderResults();
  });
  clearBtn.addEventListener("click", () => { search.value = ""; query = ""; clearBtn.hidden = true; syncMapSearch(); renderResults(); search.focus(); });
  if (mapSearch) mapSearch.addEventListener("input", () => {
    if (mode !== "map") return;
    query = mapSearch.value; search.value = query; clearBtn.hidden = !query; renderResults();
  });
  document.addEventListener("click", e => {
    if (e.target.closest("[data-search-reset]")) { query = ""; search.value = ""; clearBtn.hidden = true; renderResults(); }
  });

  /* ---------- Guide | Map views ---------- */
  function setToggle() {
    [["calmTogGuide", "guide"], ["calmTogMap", "map"]].forEach(([id, v]) => {
      const b = $(id); b.classList.toggle("active", mode === v); b.setAttribute("aria-selected", String(mode === v));
    });
    document.querySelectorAll(".calm-map-switch button").forEach(b => b.classList.toggle("active", b.dataset.calmView === mode));
    document.querySelectorAll(".cb-item[data-cb]").forEach(b => b.classList.toggle("active", mode === "guide" && b.dataset.cb === "guide"));
  }
  function refreshMap(focusId) {
    const map = FC.map;
    map.invalidateSize();
    FC.refreshMarkers();
    setTimeout(() => {
      map.invalidateSize();
      FC.refreshMarkers();
      if (focusId && byId[focusId]) {
        const s = byId[focusId];
        map.setView([s.lat, s.lng], Math.max(map.getZoom(), 15), { animate: false });
        FC.openSheet(focusId);
      }
    }, 120);
  }
  function showMap(focusId) {
    if (mode !== "map") guideScrollY = window.scrollY;
    mode = "map";
    body.classList.remove("calm-guide"); body.classList.add("calm-map");
    window.scrollTo(0, 0);
    setToggle();
    try { FC.setView("map"); } catch (e) {}
    unlockMap();
    refreshMap(focusId || null);
  }
  function showGuide(scrollTarget) {
    const wasMap = mode === "map";
    mode = "guide";
    body.classList.remove("calm-map"); body.classList.add("calm-guide");
    FC.closeSheet();
    setToggle();
    lockMap();
    setTimeout(framePreview, 80);
    setTimeout(framePreview, 420);
    if (scrollTarget) {
      const el = typeof scrollTarget === "string" ? $(scrollTarget) : scrollTarget;
      requestAnimationFrame(() => { if (el) el.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0); });
    } else if (wasMap) {
      window.scrollTo(0, guideScrollY);
    }
  }
  $("calmTogGuide").addEventListener("click", () => showGuide());
  $("calmTogMap").addEventListener("click", () => showMap());

  // Map-screen switcher inside the existing map top bar
  const topRow = document.querySelector("#topbar .top-row");
  if (topRow) {
    topRow.classList.add("calm-top-row");
    const sw = document.createElement("div");
    sw.className = "calm-map-switch";
    sw.setAttribute("role", "tablist");
    sw.innerHTML = '<button type="button" data-calm-view="guide">Guide</button><button type="button" class="active" data-calm-view="map">Map</button>';
    topRow.insertBefore(sw, topRow.firstChild);
    sw.addEventListener("click", e => {
      const b = e.target.closest("[data-calm-view]"); if (!b) return;
      if (b.dataset.calmView === "guide") showGuide(); else showMap();
    });
  }

  /* ---------- Keep spot taps in the Guide on the detail sheet (no map movement) ---------- */
  function wantsMap(el) {
    if (!el) return false;
    // Cards carry a "View on map" label, but tapping a card opens its detail sheet.
    if (el.matches(".gcard, .tcard, .dn-step, .adv-stop, .emg-row, .dstop, .bp-chip, .hlink, article, li")) return false;
    const txt = (el.textContent || "").trim().toLowerCase();
    return /map/.test(txt) && el.matches("button, a");
  }
  document.addEventListener("click", e => {
    if (mode !== "guide") return;
    if (e.target.closest("#app") || e.target.closest("#sheet") || e.target.closest("#passport")) return;
    const planMap = e.target.closest("#planShowMap");
    if (planMap) {
      e.preventDefault(); e.stopImmediatePropagation();
      showMap();
      const ids = Array.from(document.querySelectorAll("#planOut [data-jump-spot]")).map(x => x.dataset.jumpSpot);
      const pts = ids.map(id => byId[id]).filter(Boolean).map(s => [s.lat, s.lng]);
      pts.push([FC.HOME.lat, FC.HOME.lng]);
      setTimeout(() => { FC.map.invalidateSize(); if (pts.length > 1) FC.map.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 15 }); }, 200);
      return;
    }
    const t = e.target.closest("[data-jump-spot]");
    if (!t) return;
    if (e.target.closest("a")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const id = t.dataset.jumpSpot;
    if (id === "passport") { FC.openPassport(); return; }
    if (wantsMap(t)) { showMap(id); return; }
    if (byId[id]) FC.openSheet(id);
  }, true);

  // Surprise picker "View Spot & Directions" and other programmatic jumps
  if (window.FC2 && FC2.jumpToSpot) {
    const orig = FC2.jumpToSpot;
    FC2.jumpToSpot = function (id) {
      if (mode === "guide" && id !== "passport") { if (byId[id]) FC.openSheet(id); return; }
      return orig.apply(this, arguments);
    };
  }

  /* ---------- "Show on Map" inside the detail sheet ---------- */
  const sheetScroll = $("sheetScroll");
  function addShowOnMap() {
    if (!sheetScroll) return;
    const mount = sheetScroll.querySelector(".sheet-body");
    if (!mount || sheetScroll.querySelector(".calm-showmap")) return;
    const title = sheetScroll.querySelector("#sheetTitle");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "calm-showmap";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></svg><span>Show on Map</span>';
    btn.dataset.title = title ? title.textContent : "";
    const anchor = mount.querySelector(".actions");
    if (anchor) anchor.insertAdjacentElement("afterend", btn); else mount.appendChild(btn);
    if (mode === "map") btn.querySelector("span").textContent = "Center on Map";
  }
  if (sheetScroll) new MutationObserver(addShowOnMap).observe(sheetScroll, { childList: true });
  document.addEventListener("click", e => {
    const b = e.target.closest(".calm-showmap"); if (!b) return;
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    let id = null;
    if (title === FC.HOME.name) id = "home";
    else { const s = SPOTS.find(x => x.name === title); if (s) id = s.id; }
    if (!id) return;
    if (mode !== "map") showMap(id);
    else {
      const s = id === "home" ? FC.HOME : byId[id];
      FC.map.invalidateSize();
      FC.map.setView([s.lat, s.lng], Math.max(FC.map.getZoom(), 15), { animate: true });
    }
  });

  /* ---------- Surprise Me (Day Plans) · v3 vibe picker ---------- */
  const lastPickByVibe = {};
  const hasCat = (s, c) => (s.cats || []).includes(c);
  const hasTag = (s, t) => (s.tags || []).includes(t);
  const idsOf = list => (list || []).map(x => x.id);
  const DATE_IDS = idsOf(window.FC_SURPRISE_DATE);
  const KID_IDS = idsOf(window.FC_SURPRISE_KID);
  // Scenic sunset spots (tagged "sunset" in data.js) that round out a romantic evening
  const SUNSET_IDS = ["delraybeach", "oceanfront", "spanishriver", "inlet", "greencay", "morikami"];
  // Extra kid-friendly spots beyond the curated Surprise Kid Fun list (all tagged "family")
  const KID_EXTRA_IDS = ["atlanticdunes", "oceanfront", "spanishriver", "inlet", "greencay", "morikami", "koco", "garyrack"];
  const isAdultBar = s => hasCat(s, "drinks") && !hasTag(s, "family");

  const VIBES = [
    { id: "general", label: "General Surprise Pick", short: "General", roll: "general", desc: "Anything and everything around Palm Drive", tone: "featured",
      icon: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="2.6"/>',
      pool: () => SPOTS.slice() },
    { id: "date", label: "Surprise Date Night", short: "Date Night", roll: "Date Night", desc: "Romantic dinners, wine & cocktails, sunset spots", tone: "coral",
      icon: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
      pool: () => SPOTS.filter(s => DATE_IDS.includes(s.id) || SUNSET_IDS.includes(s.id)) },
    { id: "kids", label: "Surprise Kid-Friendly Spot", short: "Kid-Friendly", roll: "Kid-Friendly", desc: "Beaches, playgrounds, nature, arcades & sweet treats", tone: "teal",
      icon: '<circle cx="12" cy="12" r="8.5"/><path d="M8.8 13.5a3.6 3.6 0 0 0 6.4 0"/><circle cx="9.3" cy="10" r=".9"/><circle cx="14.7" cy="10" r=".9"/><path d="M12 3.5c.3-1 1.2-1.6 2.2-1.4"/>',
      pool: () => SPOTS.filter(s => (KID_IDS.includes(s.id) || KID_EXTRA_IDS.includes(s.id)) && hasTag(s, "family") && !isAdultBar(s)) },
    { id: "dinner", label: "Surprise Dinner & Eats", short: "Dinner & Eats", roll: "Dinner", desc: "Restaurants from Atlantic Ave to the waterfront", tone: "teal",
      icon: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11"/><path d="M16.5 3c-1.4 1.2-2 3-2 5.5 0 1.7.7 2.7 2 3V21"/>',
      pool: () => SPOTS.filter(s => hasCat(s, "food")) },
    { id: "beach", label: "Surprise Beach & Outdoors", short: "Beach & Outdoors", roll: "Beach & Outdoors", desc: "Beaches, parks, wetlands, gardens & public golf", tone: "teal",
      icon: '<circle cx="12" cy="8" r="3.2"/><path d="M12 2.2v1.3M12 12.5v1.3M6.2 8H4.9M19.1 8h-1.3M7.9 3.9l.9.9M16.1 3.9l-.9.9"/><path d="M3 17.5c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0M3 21c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0"/>',
      pool: () => SPOTS.filter(s => hasCat(s, "parks") || hasCat(s, "golf")) },
    { id: "treats", label: "Surprise Coffee & Treats", short: "Coffee & Treats", roll: "Coffee & Treats", desc: "Cafés, bakeries, ice cream & Italian ice", tone: "coral",
      icon: '<path d="M4.5 9h12v5.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5z"/><path d="M16.5 10.5H18a2.25 2.25 0 0 1 0 4.5h-1.5"/><path d="M8 3.5v2.5M11 3v3M14 3.5v2.5"/>',
      pool: () => SPOTS.filter(s => hasCat(s, "coffee")) }
  ];
  const vibeById = id => VIBES.find(v => v.id === id);

  const picker = $("calmSurprisePicker");
  const pickerGrid = $("cspGrid");
  let pickerReturnFocus = null;

  function renderPicker() {
    if (!pickerGrid) return;
    pickerGrid.innerHTML = VIBES.map(v => {
      const n = v.pool().length;
      return '<button type="button" class="csp-tile tone-' + v.tone + (v.id === "general" ? " featured" : "") + '" data-csp-vibe="' + v.id + '">' +
        '<span class="csp-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + v.icon + "</svg></span>" +
        '<span class="csp-txt"><span class="csp-label">' + esc(v.label) + '</span><span class="csp-desc">' + esc(v.desc) + "</span></span>" +
        '<span class="csp-count">' + n + (n === 1 ? " spot" : " spots") + "</span>" +
        (v.id === "general" ? '<span class="csp-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' : "") +
        "</button>";
    }).join("");
  }
  function openPicker() {
    if (!picker) return;
    renderPicker();
    pickerReturnFocus = document.activeElement;
    picker.hidden = false;
    requestAnimationFrame(() => picker.classList.add("open"));
    body.classList.add("csp-lock");
    const first = pickerGrid && pickerGrid.querySelector(".csp-tile");
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 60);
  }
  function closePicker() {
    if (!picker || picker.hidden) return;
    picker.classList.remove("open");
    body.classList.remove("csp-lock");
    setTimeout(() => { picker.hidden = true; }, 280);
  }
  if (picker) {
    picker.addEventListener("click", e => {
      if (e.target.closest("[data-csp-close]")) { closePicker(); return; }
      const t = e.target.closest("[data-csp-vibe]"); if (!t) return;
      closePicker();
      rollVibe(t.dataset.cspVibe);
    });
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePicker(); });

  /* pick + reveal */
  let surpriseSession = null; // { vibe, spotId } while the detail sheet was opened by Surprise Me
  function pickFrom(vibe) {
    const pool = vibe.pool();
    if (!pool.length) return null;
    const last = lastPickByVibe[vibe.id];
    let cands = pool.length > 1 ? pool.filter(s => s.id !== last) : pool;
    if (!cands.length) cands = pool;
    const pick = cands[Math.floor(Math.random() * cands.length)];
    lastPickByVibe[vibe.id] = pick.id;
    return pick;
  }
  let rolling = false;
  function rollVibe(vibeId) {
    const vibe = vibeById(vibeId); if (!vibe || rolling) return;
    const pick = pickFrom(vibe); if (!pick) return;
    if (mode === "map") { /* stay on the Map screen; the detail sheet opens above it */ }
    const pool = vibe.pool();
    const ov = $("surprise"), nm = $("surpriseName");
    const reveal = () => {
      surpriseSession = { vibe: vibe.id, spotId: pick.id };
      FC.openSheet(pick.id);
      addSurpriseBar();
    };
    if (!ov || !nm) { reveal(); return; }
    rolling = true;
    const kick = ov.querySelector(".surprise-kicker");
    if (kick) kick.textContent = "✦ " + vibe.label + " ✦";
    ov.classList.add("calm-surprise-ov");
    ov.hidden = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shuffle = reduce ? null : setInterval(() => { const c = pool[Math.floor(Math.random() * pool.length)]; nm.textContent = c.short || c.name; }, 90);
    setTimeout(() => {
      if (shuffle) clearInterval(shuffle);
      nm.textContent = pick.short || pick.name;
      setTimeout(() => { ov.hidden = true; rolling = false; reveal(); }, reduce ? 500 : 900);
    }, reduce ? 100 : 1000);
  }

  /* surprise banner inside the detail sheet (only when opened via Surprise Me) */
  function addSurpriseBar() {
    if (!sheetScroll) return;
    const existing = sheetScroll.querySelector(".csp-bar");
    if (!surpriseSession) { if (existing) existing.remove(); return; }
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    const s = byId[surpriseSession.spotId];
    if (!s || s.name !== title) { if (existing) existing.remove(); return; }
    if (existing) return;
    const vibe = vibeById(surpriseSession.vibe);
    const bar = document.createElement("div");
    bar.className = "csp-bar";
    bar.innerHTML = '<div class="csp-bar-top"><span class="csp-bar-kicker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="2.6"/></svg>Your ' + esc(vibe.short) + ' surprise</span></div>' +
      '<div class="csp-bar-actions">' +
      '<button type="button" class="csp-bar-btn roll" data-csp-again="' + vibe.id + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/></svg>Roll another ' + esc(vibe.roll) + ' pick</button>' +
      '<button type="button" class="csp-bar-btn change" data-csp-change>Change vibe</button>' +
      "</div>";
    const mount = sheetScroll.querySelector(".sheet-body");
    if (mount) mount.insertBefore(bar, mount.firstChild); else sheetScroll.appendChild(bar);
  }
  if (sheetScroll) new MutationObserver(() => {
    // a newly rendered sheet that is not the current surprise pick ends the surprise session
    if (surpriseSession) {
      const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
      const s = byId[surpriseSession.spotId];
      if (!s || s.name !== title) surpriseSession = null;
    }
    addSurpriseBar();
  }).observe(sheetScroll, { childList: true });
  document.addEventListener("click", e => {
    const again = e.target.closest("[data-csp-again]");
    if (again) { rollVibe(again.dataset.cspAgain); return; }
    if (e.target.closest("[data-csp-change]")) { FC.closeSheet(); surpriseSession = null; setTimeout(openPicker, 260); }
  });

  /* ---------- Bottom bar ---------- */
  function updateBadge() {
    const n = FC.getFavs().filter(id => byId[id]).length;
    const b = $("calmSavedBadge");
    b.textContent = n; b.hidden = n === 0;
  }
  document.addEventListener("fc:change", () => { updateBadge(); renderCats(); if (filtering()) renderResults(); });
  $("calmBottom").addEventListener("click", e => {
    const b = e.target.closest("[data-cb]"); if (!b) return;
    const k = b.dataset.cb;
    if (k === "book") return;
    if (k === "guide") { if (filtering()) resetFilters(); showGuide(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    if (k === "plans") { if (filtering()) resetFilters(); showGuide("plan"); }
    if (k === "saved") { if (filtering()) resetFilters(); showGuide("saved"); }
    if (k === "happenings") {
      if (filtering()) resetFilters();
      if (mode !== "guide") showGuide();
      if (window.FC_V2_CONCIERGE && FC_V2_CONCIERGE.openHappenings) FC_V2_CONCIERGE.openHappenings();
      else {
        const el = $("sec-happening");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
  document.addEventListener("click", e => {
    if (e.target.closest("[data-open-surprise]")) openPicker();
  });

  /* ---------- Card labels: tapping a card opens its details, so say "Details" instead of "View on map" ---------- */
  function relabelCards() {
    document.querySelectorAll("main.guide .gmeta .go, main.guide .dn-links .go").forEach(el => {
      if (/view on map/i.test(el.textContent)) el.childNodes.forEach(n => { if (n.nodeType === 3 && /view on map/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/view on map/i, "Details"); });
    });
    document.querySelectorAll("main.guide .hlink").forEach(el => { if (/on the map/i.test(el.textContent)) el.textContent = el.textContent.replace(/on the map/i, "details"); });
    document.querySelectorAll("main.guide .bp-btn[data-jump-spot]").forEach(el => { if (/map pin/i.test(el.textContent)) el.textContent = "Details"; });
  }
  const gm = $("guide");
  if (gm) new MutationObserver(() => relabelCards()).observe(gm, { childList: true, subtree: true });
  relabelCards();

  /* ---------- v2: Home Base resort card + frosted time badges on guide cards ---------- */
  document.addEventListener("click", e => {
    if (e.target.closest("[data-calm-home]")) { FC.openSheet("home"); }
  });
  function decorateCards() {
    document.querySelectorAll("main.guide .gcard[data-jump-spot]").forEach(cardEl => {
      const s = byId[cardEl.dataset.jumpSpot];
      const img = cardEl.querySelector(".gimg");
      if (!s || !img || img.querySelector(".cc-time")) return;
      const t = document.createElement("span");
      t.className = "cc-time";
      t.textContent = s.time;
      img.appendChild(t);
    });
  }
  const guideRoot = $("guide");
  if (guideRoot) new MutationObserver(() => decorateCards()).observe(guideRoot, { childList: true, subtree: true });
  decorateCards();
  // keep bottom bar highlight in sync with the section in view
  const bottomItems = Array.from(document.querySelectorAll(".cb-item[data-cb]"));
  function syncBottom() {
    if (mode !== "guide") return;
    const plan = $("plan"), saved = $("saved"), happen = $("sec-happening");
    const mid = window.scrollY + window.innerHeight * 0.45;
    let cur = "guide";
    if (saved && saved.offsetTop <= mid && !saved.closest("[hidden]")) cur = "saved";
    else if (happen && !happen.closest("[hidden]") && happen.getBoundingClientRect().top + window.scrollY <= mid && happen.getBoundingClientRect().bottom + window.scrollY > mid) cur = "happenings";
    else if (plan && plan.offsetTop <= mid && !plan.closest("[hidden]")) cur = "plans";
    bottomItems.forEach(b => b.classList.toggle("active", b.dataset.cb === cur));
  }
  window.addEventListener("scroll", () => syncBottom(), { passive: true });

  /* ---------- v3: locked focal-point map preview on the Guide screen ---------- */
  const LOCKABLE = ["dragging", "touchZoom", "scrollWheelZoom", "doubleClickZoom", "boxZoom", "keyboard", "tap", "tapHold"];
  function lockMap() {
    const m = FC.map;
    LOCKABLE.forEach(h => { try { if (m[h] && m[h].disable) m[h].disable(); } catch (e) {} });
    const c = m.getContainer();
    c.setAttribute("tabindex", "-1");
    c.style.touchAction = "pan-y";
  }
  function unlockMap() {
    const m = FC.map;
    LOCKABLE.forEach(h => { try { if (m[h] && m[h].enable) m[h].enable(); } catch (e) {} });
    const c = m.getContainer();
    c.style.touchAction = "";
  }
  const previewPts = () => SPOTS.filter(s => s.mins <= 15 && s.scope !== "emergency").map(s => [s.lat, s.lng]).concat([[FC.HOME.lat, FC.HOME.lng]]);
  function framePreview() {
    if (mode !== "guide") return;
    const m = FC.map;
    m.invalidateSize({ pan: false });
    const wide = window.innerWidth >= 760;
    m.fitBounds(L.latLngBounds(previewPts()), { padding: wide ? [48, 40] : [30, 34], maxZoom: 14, animate: false });
    FC.refreshMarkers();
  }
  // results live below the search + chips (which now sit under the map preview)
  const filtersWrap = $("calmFiltersWrap");
  if (filtersWrap && results && results.parentNode !== filtersWrap) filtersWrap.appendChild(results);
  const _renderResults = renderResults;
  renderResults = function () {
    _renderResults();
    body.classList.toggle("calm-filtering", filtering());
    if (!filtering()) setTimeout(framePreview, 60);
  };

  const lockEl = $("calmLock");
  if (lockEl) {
    // only a real tap opens the full map; swipes that scroll the page never do
    let lx = 0, ly = 0, movedPx = 0, multi = false;
    lockEl.addEventListener("pointerdown", e => { lx = e.clientX; ly = e.clientY; movedPx = 0; multi = !e.isPrimary; });
    lockEl.addEventListener("pointermove", e => { movedPx = Math.max(movedPx, Math.hypot(e.clientX - lx, e.clientY - ly)); });
    lockEl.addEventListener("pointercancel", () => { movedPx = 99; });
    lockEl.addEventListener("click", e => {
      const kb = e.detail === 0;
      if (!kb && (movedPx > 8 || multi)) { movedPx = 0; return; }
      if (mode === "guide") showMap();
    });
    lockEl.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && mode === "guide") { e.preventDefault(); showMap(); } });
  }
  // prominent Back to Guide on the full map
  if (topRow) {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "calm-close-map";
    back.id = "calmCloseMap";
    back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Back to Guide</span>';
    topRow.insertBefore(back, topRow.firstChild);
    back.addEventListener("click", () => showGuide());
  }

  /* ---------- v3 polish: Back to Top ---------- */
  const backTop = $("calmBackTop");
  if (backTop) {
    const syncTop = () => {
      const show = mode === "guide" && window.scrollY > 300;
      if (show && backTop.hidden) backTop.hidden = false;
      backTop.classList.toggle("show", show);
      if (!show && !backTop.hidden) setTimeout(() => { if (!backTop.classList.contains("show")) backTop.hidden = true; }, 260);
    };
    window.addEventListener("scroll", syncTop, { passive: true });
    backTop.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    const _showMapT = showMap, _showGuideT = showGuide;
    // re-sync visibility whenever the view changes
    document.addEventListener("click", () => setTimeout(syncTop, 350));
    syncTop();
  }

  /* ---------- v3: verified OpenTable / Resy reservation links (restaurants) ---------- */
  const RESERVATIONS = {
    selini:     { platform: "OpenTable", url: "https://www.opentable.com/r/selini-delray-beach" },
    amar:       { platform: "OpenTable", url: "https://www.opentable.com/r/amar-mediterranean-kitchen-and-bar-delray-beach" },
    wineroom:   { platform: "OpenTable", url: "https://www.opentable.com/r/the-wine-room-kitchen-and-bar-delray-beach" },
    bourbon:    { platform: "OpenTable", url: "https://www.opentable.com/r/bourbon-steak-delray-beach" },
    primecatch: { platform: "OpenTable", url: "https://www.opentable.com/prime-catch-on-the-waterfront" },
    bananaboat: { platform: "OpenTable", url: "https://www.opentable.com/r/banana-boat-on-the-intracoastal-waterway-boyton-beach" },
    garyrack:   { platform: "Resy", url: "https://resy.com/cities/delray-beach-fl/venues/gary-racks-farmhouse-delray" },
    lesorelle:  { platform: "Resy", url: "https://resy.com/cities/delray-beach-fl/venues/le-sorelle-delray" },
    /* v6: verified on each restaurant's official site / booking page (Dec 21, 2026) */
    deck84:     { platform: "SevenRooms", url: "https://www.sevenrooms.com/explore/deck84/reservations/create/search" },
    tramonti:   { platform: "SevenRooms", url: "https://www.sevenrooms.com/explore/tramonti/reservations/create/search" },
    sweetwater: { platform: "Sweetwater", url: "https://www.sweetwater33.com/reservations-waitlist" }
  };
  function addReservation() {
    if (!sheetScroll) return;
    const mount = sheetScroll.querySelector(".sheet-body");
    if (!mount || sheetScroll.querySelector(".calm-reserve")) return;
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    const s = SPOTS.find(x => x.name === title);
    const r = s && RESERVATIONS[s.id];
    if (!r) return;
    const a = document.createElement("a");
    a.className = "calm-reserve";
    a.href = r.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m8.5 15 2.2 2.2 4.3-4.4"/></svg><span>Book a Reservation <small>· ' + esc(r.platform) + '</small></span><i aria-hidden="true">↗</i>';
    const anchor = mount.querySelector(".actions");
    if (anchor) anchor.insertAdjacentElement("beforebegin", a); else mount.appendChild(a);
  }
  if (sheetScroll) new MutationObserver(addReservation).observe(sheetScroll, { childList: true });

  /* ---------- v3: verified tee-time booking links (public golf) ---------- */
  const TEE_TIMES = {
    delraygolf:   { url: "https://delray-beach-golf-club.book-v2.teeitup.golf/", label: "Book a Tee Time" },
    linksboynton: { url: "https://player.eagleclubsystems.online/#/tee-slot?dbname=labb20241201", label: "Book a Tee Time" },
    redreefgolf:  { url: "https://www.myboca.us/2495/Reserve-a-Tee-Time", label: "Book a Tee Time" },
    bocagolf:     { url: "https://www.myboca.us/2492/Reserve-a-Tee-Time", label: "Book a Tee Time" },
    ospreypoint:  { url: "https://foreupsoftware.com/index.php/booking/21262#/teetimes", label: "Book a Tee Time" }
    // lakeviewgolf: no official course website / tee-time page could be verified, so no button
  };
  const GOLF_IDS = SPOTS.filter(s => (s.cats || []).includes("golf")).map(s => s.id);
  const HOUSE_MANUAL = "https://sandandstay.github.io/Guides/palm-drive/";
  const BOOK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m8.5 15 2.2 2.2 4.3-4.4"/></svg>';
  const MANUAL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M8 7.5h8M8 11h6"/></svg>';

  function addTeeTime() {
    if (!sheetScroll) return;
    const mount = sheetScroll.querySelector(".sheet-body");
    if (!mount || sheetScroll.querySelector(".calm-tee")) return;
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    const s = SPOTS.find(x => x.name === title);
    const t = s && TEE_TIMES[s.id];
    if (!t) return;
    const a = document.createElement("a");
    a.className = "calm-reserve calm-tee";
    a.href = t.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.innerHTML = BOOK_ICON + '<span>' + esc(t.label) + '</span><i aria-hidden="true">↗</i>';
    const anchor = mount.querySelector(".actions");
    if (anchor) anchor.insertAdjacentElement("beforebegin", a); else mount.appendChild(a);
  }
  function addHomeManual() {
    if (!sheetScroll) return;
    const mount = sheetScroll.querySelector(".sheet-body");
    if (!mount || sheetScroll.querySelector(".calm-sheet-manual")) return;
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    if (title !== FC.HOME.name) return;
    const a = document.createElement("a");
    a.className = "calm-reserve calm-sheet-manual";
    a.href = HOUSE_MANUAL; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.innerHTML = MANUAL_ICON + '<span>House Manual</span><i aria-hidden="true">↗</i>';
    const showMap = mount.querySelector(".calm-showmap");
    const anchor = showMap || mount.querySelector(".actions");
    if (anchor) anchor.insertAdjacentElement("afterend", a); else mount.appendChild(a);
  }
  /* golf courses: hide Yelp links/buttons and price tiers on cards and detail sheets */
  function golfCleanCards() {
    document.querySelectorAll("[data-jump-spot], [data-calm-spot], [data-id], [data-spot]").forEach(el => {
      const id = el.dataset.jumpSpot || el.dataset.calmSpot || el.dataset.id || el.dataset.spot;
      if (GOLF_IDS.includes(id)) el.classList.add("calm-golf");
    });
  }
  function golfCleanSheet() {
    if (!sheetScroll) return;
    const title = (sheetScroll.querySelector("#sheetTitle") || {}).textContent || "";
    const s = SPOTS.find(x => x.name === title);
    sheetScroll.classList.toggle("calm-golf-sheet", !!(s && GOLF_IDS.includes(s.id)));
  }
  if (sheetScroll) new MutationObserver(() => { addTeeTime(); addHomeManual(); golfCleanSheet(); }).observe(sheetScroll, { childList: true });
  new MutationObserver(() => golfCleanCards()).observe(document.body, { childList: true, subtree: true });
  golfCleanCards();
  // Home Base card is a div[role=button]; support keyboard activation
  document.addEventListener("keydown", e => {
    const c = e.target.closest && e.target.closest('.calm-home-card[role="button"]');
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); FC.openSheet("home"); }
  });


  /* ---------- v4: golf cards get Book a Tee Time / Call + Details action row ---------- */
  function telFor(p) { return "tel:+1" + String(p || "").replace(/\D/g, ""); }
  function golfCardActions() {
    document.querySelectorAll("main.guide .gcard[data-jump-spot], #calmResults .calm-card[data-calm-spot]").forEach(cardEl => {
      const id = cardEl.dataset.jumpSpot || cardEl.dataset.calmSpot;
      if (!GOLF_IDS.includes(id) || cardEl.querySelector(".gc-actions")) return;
      const s = byId[id]; if (!s) return;
      const body = cardEl.querySelector(".gbody, .cc-body"); if (!body) return;
      const name = body.querySelector(".gnm, .cc-name"); if (!name) return;
      cardEl.classList.add("gc-golf-card");
      const tee = TEE_TIMES[id];
      const row = document.createElement("div");
      row.className = "gc-actions";
      let h = "";
      if (tee) {
        h += '<a class="gc-btn tee" href="' + tee.url + '" target="_blank" rel="noopener noreferrer" data-gc-stop><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m8.5 15 2.2 2.2 4.3-4.4"/></svg>Book a Tee Time</a>';
      } else if (s.phone) {
        h += '<a class="gc-btn call" href="' + telFor(s.phone) + '" data-gc-stop aria-label="Call ' + esc(s.name) + ' at ' + esc(s.phone) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</a>';
      }
      h += '<button type="button" class="gc-btn details" data-gc-details="' + id + '">Details <i aria-hidden="true">→</i></button>';
      row.innerHTML = h;
      name.insertAdjacentElement("afterend", row);
    });
  }
  // capture phase: booking / call links act directly and never open the detail sheet
  document.addEventListener("click", e => {
    const stop = e.target.closest("[data-gc-stop]");
    if (stop) { e.stopPropagation(); return; }
    const d = e.target.closest("[data-gc-details]");
    if (d) { e.preventDefault(); e.stopPropagation(); FC.openSheet(d.dataset.gcDetails); }
  }, true);
/* ---------- v5: restaurant cards get Book a Reservation (OpenTable / Resy) + Details action row ---------- */
  function restaurantCardActions() {
    document.querySelectorAll("main.guide .gcard[data-jump-spot], #calmResults .calm-card[data-calm-spot], #savedGrid .gcard[data-jump-spot]").forEach(cardEl => {
      const id = cardEl.dataset.jumpSpot || cardEl.dataset.calmSpot;
      const r = RESERVATIONS[id];
      if (!r || cardEl.querySelector(".gc-actions")) return;
      const body = cardEl.querySelector(".gbody, .cc-body"); if (!body) return;
      cardEl.classList.add("gc-rest-card");
      const row = document.createElement("div");
      row.className = "gc-actions gc-rest-actions";
      row.innerHTML = '<a class="gc-btn tee reserve" href="' + r.url + '" target="_blank" rel="noopener noreferrer" data-gc-stop aria-label="Book a Reservation at ' + esc((byId[id] || {}).name || "") + ' on ' + esc(r.platform) + '">' + BOOK_ICON + 'Book a Reservation</a>' +
        '<button type="button" class="gc-btn details" data-gc-details="' + id + '">Details <i aria-hidden="true">→</i></button>';
      body.appendChild(row);
    });
  }
  new MutationObserver(() => { golfCardActions(); restaurantCardActions(); }).observe(document.body, { childList: true, subtree: true });
  golfCardActions();
  restaurantCardActions();


  /* ---------- v5: chip row scroll affordances (right-edge fade + › / ‹ chevrons) ---------- */
  (function chipScrollHints() {
    if (!catsEl || catsEl.parentElement.classList.contains("calm-cats-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "calm-cats-wrap";
    catsEl.parentNode.insertBefore(wrap, catsEl);
    wrap.appendChild(catsEl);
    const mk = (dir) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "calm-cats-chev " + dir;
      b.setAttribute("aria-label", dir === "right" ? "Scroll categories right" : "Scroll categories left");
      b.innerHTML = dir === "right" ? "&#8250;" : "&#8249;";
      b.addEventListener("click", () => catsEl.scrollBy({ left: dir === "right" ? 180 : -180, behavior: "smooth" }));
      wrap.appendChild(b);
      return b;
    };
    const fadeR = document.createElement("span"); fadeR.className = "calm-cats-fade right"; fadeR.setAttribute("aria-hidden", "true"); wrap.appendChild(fadeR);
    const fadeL = document.createElement("span"); fadeL.className = "calm-cats-fade left"; fadeL.setAttribute("aria-hidden", "true"); wrap.appendChild(fadeL);
    const right = mk("right"), left = mk("left");
    const sync = () => {
      const max = catsEl.scrollWidth - catsEl.clientWidth;
      const atEnd = catsEl.scrollLeft >= max - 4;
      const atStart = catsEl.scrollLeft <= 4;
      wrap.classList.toggle("can-right", max > 4 && !atEnd);
      wrap.classList.toggle("can-left", max > 4 && !atStart);
      right.hidden = !(max > 4 && !atEnd);
      left.hidden = !(max > 4 && !atStart);
    };
    catsEl.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", () => setTimeout(sync, 120));
    new MutationObserver(sync).observe(catsEl, { childList: true });
    sync(); setTimeout(sync, 400);
  })();

  /* ---------- init ---------- */
  renderCats(); renderResults(); updateBadge(); setToggle(); lockMap(); setTimeout(framePreview, 60); setTimeout(framePreview, 500); window.addEventListener("resize", () => setTimeout(framePreview, 220));
  // deep links such as #plan or #saved
  if (location.hash && location.hash.length > 1) {
    const el = $(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 300);
  }
  window.CALM = { showMap, showGuide, getMode: () => mode, framePreview, isLocked: () => !FC.map.dragging.enabled(), openSurprise: openPicker };
})();
