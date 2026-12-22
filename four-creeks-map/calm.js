/* Four Creeks Retreat · Calm Guide-first preview controller (Sand and Stay) */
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
  const GROCERY_IDS = ["gianteagle", "walmart", "westside", "godfrey", "dollargeneral", "countryfair", "dollartree"];
  const seasonOk = s => (window.FC_VISIT ? window.FC_VISIT.visible(s) : true);
  function inCat(s, c) {
    const tags = s.tags || [];
    if (c === "all") return true;
    if (c === "restaurants") return (s.cats || []).includes("food");
    if (c === "favorites") return FC.isFav(s.id);
    if (c === "essentials") return (s.cats || []).includes("essentials") || (s.cats || []).includes("emergency") || tags.includes("essentials");
    if (c === "grocery") return GROCERY_IDS.includes(s.id);
    if (c === "winter") return window.FC_IS_OPEN_WINTER ? window.FC_IS_OPEN_WINTER(s) : tags.includes("winter");
    if (c === "walkable") return s.mode === "walk" || tags.includes("walkable");
    if (c === "kids") return isKidSpot(s);
    return (s.cats || []).includes(c) || tags.includes(c);
  }
  function matches(s) {
    const q = normQ(query).trim();
    if (!q) return true;
    const blob = normQ([s.name, s.short, s.desc, s.season, s.when, s.cat, (s.cats || []).join(" "), (s.tags || []).join(" "), s.address, s.price, s.hours, s.keywords].join(" "));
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
    { id: "parks", label: "Parks & Lake" },
    { id: "fishing", label: "Fishing & Creeks" },
    { id: "icecream", label: "Ice Cream Crawl" },
    { id: "wine", label: "Wineries & Brews" },
    { id: "walkable", label: "Walkable" },
    { id: "favorites", label: "Favorites" }
  ];
  // Verified kid-friendly & family spots around Four Creeks Retreat
  function isKidSpot(s) {
    const tags = s.tags || [];
    const cats = s.cats || [];
    if (cats.includes("wine") || isAdultBar(s)) return false;
    return tags.includes("family") || KID_IDS.includes(s.id) || KID_EXTRA_IDS.includes(s.id);
  }
  const EXTRA_CAT_LABELS = { grocery: "Grocery Stores & Markets", kids: "Kid-Friendly Activities" };
  function renderCats() {
    catsEl.innerHTML = CHIP_CATS.map(c => {
      const n = SPOTS.filter(s => inCat(s, c.id) && seasonOk(s)).length;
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
    return '<article class="calm-card" role="button" tabindex="0" data-calm-spot="' + s.id + '">' +
      '<div class="cc-img"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
      '<span class="cc-badge">' + esc(((window.FC_CAT_META || {})[s.primary] || {}).label || "") + '</span>' +
      '<span class="cc-time">' + esc(s.time) + '</span>' +
      (s.price ? '<span class="cc-img-price">' + esc(s.price) + "</span>" : "") +
      (FC.isFav(s.id) ? '<span class="cc-heart"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg></span>' : "") +
      "</div>" +
      '<div class="cc-body"><div class="cc-name">' + esc(s.name) + "</div>" +
      (window.FC_SEASON_PILL && s.season ? '<div class="cc-season">' + window.FC_SEASON_PILL(s, "in-cc") + '</div>' : "") +
      '<div class="cc-meta"><span>' + esc(s.time) + " from home</span>" + (s.price ? '<span class="dot">·</span><span class="cc-price">' + esc(s.price) + "</span>" : "") + "</div>" +
      '<div class="cc-hook">' + esc(hookFor(s)) + '</div>' +
      '<div class="cc-foot"><span class="cc-det">Details ›</span><button type="button" class="v15-map-btn" data-show-on-map="' + s.id + '">Show on Map</button></div>' +
      "</div></article>";
  }
  let renderResults = function () {
    const on = filtering();
    results.hidden = !on;
    if (guideMain) guideMain.hidden = on;
    const nav = $("guideNav"); if (nav) nav.hidden = on;
    if (!on) { results.innerHTML = ""; return; }
    let list = SPOTS.filter(s => inCat(s, cat) && matches(s) && seasonOk(s));
    // v6: in Restaurants, spots with a verified Book a Reservation link come first (stable within each group)
    if (cat === "restaurants") list = list.filter(s => RESERVATIONS[s.id]).concat(list.filter(s => !RESERVATIONS[s.id]));
    if (cat === "winter") list = list.filter(s => (s.tags || []).includes("winter")).concat(list.filter(s => !(s.tags || []).includes("winter")));
    const label = cat === "all" ? "Search results" : (EXTRA_CAT_LABELS[cat] || (CHIP_CATS.find(c => c.id === cat) || CATS.find(c => c.id === cat) || {}).label || cat);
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
    if (e.target.closest("[data-show-on-map]")) return;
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
    document.querySelectorAll(".cb-item[data-cb]").forEach(b => b.classList.toggle("active", (mode === "guide" && b.dataset.cb === "guide") || (mode === "map" && b.dataset.cb === "map")));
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
    if (e.target.closest("[data-show-on-map]")) return;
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

  /* ---------- 6-Category Guide Navigation (#fcSixNav) ---------- */
  function filterToCat(c) {
    if (mode !== "guide") showGuide();
    cat = c;
    renderCats();
    renderResults();
    const res = $("calmResults");
    if (res && !res.hidden) res.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function jumpToSection(secId) {
    if (filtering()) resetFilters();
    if (mode !== "guide") { showGuide(secId); return; }
    const el = $(secId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const SIX_NAV = {
    explore: [
      { label: "Restaurants", action: () => filterToCat("restaurants") },
      { label: "Local’s Picks", action: () => jumpToSection("sec-picks") },
      { label: "Hidden Gems", action: () => jumpToSection("sec-gems") },
      { label: "Interactive Map", action: () => showMap() }
    ],
    outdoors: [
      { label: "Beaches", action: () => jumpToSection("sec-beach") },
      { label: "Fishing & Creeks", action: () => filterToCat("fishing") },
      { label: "Sunsets", action: () => jumpToSection("sec-sunset") },
      { label: "Scenic Routes", action: () => jumpToSection("sec-drives") }
    ],
    family: [
      { label: "Family Activities", action: () => jumpToSection("sec-family") },
      { label: "Ice Cream Crawl", action: () => FC.openPassport() },
      { label: "Kid-Friendly Activities", action: () => filterToCat("kids") }
    ],
    experiences: [
      { label: "Date Night", action: () => jumpToSection("sec-datenight") },
      { label: "Half-Day Adventures", action: () => jumpToSection("sec-adventures") },
      { label: "Plan My Day", action: () => jumpToSection("plan") },
      { label: "Surprise Me", action: () => openPicker() }
    ],
    seasonal: [
      { label: "Rainy Day", action: () => jumpToSection("sec-rainy") },
      { label: "Local Events", action: () => jumpToSection("sec-events") }
    ],
    essentials: [
      { label: "Emergency Information", action: () => jumpToSection("sec-emergency") },
      { label: "Grocery Stores", action: () => filterToCat("grocery") },
      { label: "House Manual ↗", href: "https://sandandstay.github.io/Guides/four-creeks/" }
    ]
  };
  let activeSixGroup = "explore";
  const sixTabs = $("fcSixTabs");
  const sixTray = $("fcSixTray");
  function renderSixTray() {
    if (!sixTray) return;
    const items = SIX_NAV[activeSixGroup] || [];
    sixTray.innerHTML = items.map((it, idx) => {
      if (it.href) {
        return '<a class="fc-six-pill ext" href="' + it.href + '" target="_blank" rel="noopener noreferrer">' + esc(it.label) + '</a>';
      }
      return '<button type="button" class="fc-six-pill" data-six-idx="' + idx + '">' + esc(it.label) + '</button>';
    }).join("");
  }
  if (sixTabs) {
    sixTabs.addEventListener("click", e => {
      const btn = e.target.closest("[data-six-group]"); if (!btn) return;
      activeSixGroup = btn.dataset.sixGroup;
      sixTabs.querySelectorAll("[data-six-group]").forEach(b => {
        const on = b.dataset.sixGroup === activeSixGroup;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderSixTray();
    });
  }
  if (sixTray) {
    sixTray.addEventListener("click", e => {
      const btn = e.target.closest("[data-six-idx]"); if (!btn) return;
      const items = SIX_NAV[activeSixGroup] || [];
      const item = items[Number(btn.dataset.sixIdx)];
      if (item && item.action) item.action();
    });
  }
  renderSixTray();

  /* Handle winter-friendly ice cream "Details" button inside Passport modal */
  const passportModalEl = $("passport");
  if (passportModalEl) {
    passportModalEl.addEventListener("click", e => {
      const btn = e.target.closest(".pp-winter-alts [data-open]");
      if (!btn) return;
      const id = btn.dataset.open;
      if (!byId[id]) return;
      const closeBtn = $("passportClose");
      if (closeBtn) closeBtn.click();
      setTimeout(() => FC.openSheet(id), 180);
    });
  }

  /* ---------- Surprise Me · 6-Category Random Recommender ---------- */
  const lastPickByVibe = {};
  const hasCat = (s, c) => (s.cats || []).includes(c);
  const hasTag = (s, t) => (s.tags || []).includes(t);
  const idsOf = list => (list || []).map(x => x.id);
  const DATE_IDS = idsOf(window.FC_SURPRISE_DATE);
  const KID_IDS = idsOf(window.FC_SURPRISE_KID);
  const SUNSET_IDS = ["lecpark", "presque", "eriebluffs", "olivers"];
  const KID_EXTRA_IDS = ["pool", "waldameer", "castle", "saras", "mamabears", "waterworks", "presque", "splash", "pleasant", "avalanche", "flo", "westway", "otters"];
  const ATTRACTION_IDS = ["waldameer", "maritime", "hagen", "presque", "eriebluffs", "niagara", "westside", "splash", "otters", "peak", "avalanche", "fullcircle", "mazza", "southshore", "saras"];
  const RAINY_IDS = ["fullcircle", "mamabears", "westside", "twistedelk", "hagen", "maritime", "mazza", "splash", "westway", "flo", "otters"];
  const DATE_EXTRA_IDS = ["olivers", "cork", "fullcircle", "twistedelk", "mazza", "southshore", "lecpark", "eriebluffs", "presque", "peak", "mike"];
  const isAdultBar = s => hasCat(s, "drinks") && !hasTag(s, "family");

  const VIBES = [
    { id: "restaurant", label: "Restaurant", short: "Restaurant", roll: "Restaurant", desc: "Girard diners, Italian comfort food, coffee & Erie waterfront", tone: "teal",
      icon: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11"/><path d="M16.5 3c-1.4 1.2-2 3-2 5.5 0 1.7.7 2.7 2 3V21"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => hasCat(s, "food")) },
    { id: "family", label: "Family Activity", short: "Family Activity", roll: "Family", desc: "Beaches, pool, coasters, ice cream, tubing & kid favorites", tone: "teal",
      icon: '<circle cx="12" cy="12" r="8.5"/><path d="M8.8 13.5a3.6 3.6 0 0 0 6.4 0"/><circle cx="9.3" cy="10" r=".9"/><circle cx="14.7" cy="10" r=".9"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => isKidSpot(s)) },
    { id: "outdoors", label: "Outdoor Adventure", short: "Outdoor Adventure", roll: "Outdoor", desc: "Presque Isle, Lake Erie bluffs, Steelhead creeks & winter trails", tone: "teal",
      icon: '<circle cx="12" cy="8" r="3.2"/><path d="M3 17.5c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0M3 21c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => (hasCat(s, "parks") || hasCat(s, "fishing") || hasTag(s, "outdoors") || hasTag(s, "w-hike") || hasTag(s, "w-tubing") || hasTag(s, "w-sled")) && !hasCat(s, "emergency")) },
    { id: "attraction", label: "Nearby Attraction", short: "Nearby Attraction", roll: "Attraction", desc: "Museums, wineries, Waldameer, Erie Otters & iconic Erie stops", tone: "coral",
      icon: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => ATTRACTION_IDS.includes(s.id)) },
    { id: "rainy", label: "Rainy Day Activity", short: "Rainy Day", roll: "Rainy Day", desc: "Cozy indoor spots, museums, markets, bowling & tasting rooms", tone: "teal",
      icon: '<path d="M7 16a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 9a3.5 3.5 0 0 1 .5 7H7z"/><path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => hasTag(s, "rainy") || hasTag(s, "w-indoor") || RAINY_IDS.includes(s.id)) },
    { id: "date", label: "Date Night", short: "Date Night", roll: "Date Night", desc: "Rooftop dining, Lake Erie sunsets, wineries & cozy evenings", tone: "coral",
      icon: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
      pool: () => SPOTS.filter(seasonOk).filter(s => DATE_IDS.includes(s.id) || DATE_EXTRA_IDS.includes(s.id) || SUNSET_IDS.includes(s.id) || hasTag(s, "w-date")) }
  ];
  const vibeById = id => VIBES.find(v => v.id === id);

  const picker = $("calmSurprisePicker");
  const pickerGrid = $("cspGrid");
  const pickerResult = $("cspResult");
  const pickerHead = $("cspHead");
  const pickerFoot = $("cspFoot");

  function showPickerCategories() {
    if (pickerHead) pickerHead.hidden = false;
    if (pickerGrid) pickerGrid.hidden = false;
    if (pickerFoot) pickerFoot.hidden = false;
    if (pickerResult) { pickerResult.hidden = true; pickerResult.innerHTML = ""; }
  }

  function renderPicker() {
    if (!pickerGrid) return;
    pickerGrid.innerHTML = VIBES.map(v => {
      const n = v.pool().length;
      return '<button type="button" class="csp-tile tone-' + v.tone + '" data-csp-vibe="' + v.id + '">' +
        '<span class="csp-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + v.icon + "</svg></span>" +
        '<span class="csp-txt"><span class="csp-label">' + esc(v.label) + '</span><span class="csp-desc">' + esc(v.desc) + "</span></span>" +
        '<span class="csp-count">' + n + (n === 1 ? " spot" : " spots") + "</span>" +
        "</button>";
    }).join("");
    showPickerCategories();
  }

  function openPicker() {
    if (!picker) return;
    renderPicker();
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

  function renderSurpriseResult(vibe, s) {
    if (!pickerResult) return;
    const gUrl = "https://www.google.com/maps/dir/?api=1&destination=" + s.lat + "," + s.lng;
    const aUrl = "https://maps.apple.com/?daddr=" + s.lat + "," + s.lng + "&dirflg=d";
    const seasonPill = (window.FC_SEASON_PILL && s.season) ? window.FC_SEASON_PILL(s, "in-csp") : "";
    pickerResult.innerHTML =
      '<div class="cspr-top">' +
        '<button type="button" class="cspr-back" data-csp-back>← All categories</button>' +
        '<span class="cspr-cat-tag">' + esc(vibe.label) + '</span>' +
      '</div>' +
      '<div class="cspr-card">' +
        '<div class="cspr-photo">' +
          '<img src="' + esc(s.photo) + '" alt="' + esc(s.name) + '">' +
          '<span class="cspr-time-badge">' + esc(s.time) + ' from Four Creeks</span>' +
        '</div>' +
        '<div class="cspr-body">' +
          '<h3 class="cspr-name">' + esc(s.name) + '</h3>' +
          (seasonPill ? '<div class="cspr-season">' + seasonPill + '</div>' : '') +
          '<p class="cspr-desc">' + esc(s.desc) + '</p>' +
          '<div class="cspr-meta">' +
            '<div class="cspr-meta-row"><strong>Address:</strong> ' + esc(s.address) + '</div>' +
            '<div class="cspr-meta-row"><strong>Drive / Walk Time:</strong> ' + esc(s.time) + ' from Four Creeks Retreat</div>' +
            (s.hours ? '<div class="cspr-meta-row"><strong>Hours:</strong> ' + esc(s.hours) + '</div>' : '') +
          '</div>' +
          '<div class="cspr-dirs">' +
            '<a class="cspr-btn primary" href="' + gUrl + '" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>' +
            '<a class="cspr-btn secondary" href="' + aUrl + '" target="_blank" rel="noopener noreferrer">Apple Maps ↗</a>' +
          '</div>' +
          '<div class="cspr-more">' +
            (s.website ? '<a class="cspr-link" href="' + esc(s.website) + '" target="_blank" rel="noopener noreferrer">Official Website ↗</a>' : '') +
            '<button type="button" class="cspr-link" data-csp-details="' + s.id + '">Full Details</button>' +
            '<button type="button" class="cspr-link" data-csp-map="' + s.id + '">Show on Map</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cspr-foot">' +
        '<button type="button" class="cspr-spin" data-csp-again="' + vibe.id + '">🎲 Another ' + esc(vibe.roll) + ' Pick</button>' +
      '</div>';
    if (pickerHead) pickerHead.hidden = true;
    if (pickerGrid) pickerGrid.hidden = true;
    if (pickerFoot) pickerFoot.hidden = true;
    pickerResult.hidden = false;
  }

  function rollVibe(vibeId) {
    const vibe = vibeById(vibeId); if (!vibe) return;
    const pick = pickFrom(vibe); if (!pick) return;
    renderSurpriseResult(vibe, pick);
  }

  if (picker) {
    picker.addEventListener("click", e => {
      if (e.target.closest("[data-csp-close]")) { closePicker(); return; }
      if (e.target.closest("[data-csp-back]")) { showPickerCategories(); return; }
      const again = e.target.closest("[data-csp-again]");
      if (again) { rollVibe(again.dataset.cspAgain); return; }
      const det = e.target.closest("[data-csp-details]");
      if (det) { const id = det.dataset.cspDetails; closePicker(); setTimeout(() => FC.openSheet(id), 200); return; }
      const mp = e.target.closest("[data-csp-map]");
      if (mp) { const id = mp.dataset.cspMap; closePicker(); setTimeout(() => showMap(id), 200); return; }
      const t = e.target.closest("[data-csp-vibe]");
      if (t) { rollVibe(t.dataset.cspVibe); return; }
    });
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePicker(); });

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
    if (k === "map") { showMap(); }
    if (k === "happenings") {
      if (filtering()) resetFilters();
      if (mode !== "guide") showGuide();
      const ev = $("sec-events");
      if (ev) setTimeout(() => ev.scrollIntoView({ behavior: "smooth", block: "start" }), mode === "guide" ? 0 : 80);
    }
    if (k === "plans") { if (filtering()) resetFilters(); showGuide("plan"); }
    if (k === "saved") { if (filtering()) resetFilters(); showGuide("saved"); }
    if (k === "surprise") openPicker();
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
    const plan = $("plan"), saved = $("saved");
    const mid = window.scrollY + window.innerHeight * 0.45;
    let cur = "guide";
    const happen = $("sec-events");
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
      const show = mode === "guide" && window.scrollY > 520;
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
    olivers: { platform: "OpenTable", url: "https://www.opentable.com/r/olivers-rooftop-erie" },
    cork:    { platform: "OpenTable", url: "https://www.opentable.com/restaurant/profile/1024588" }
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
  const TEE_TIMES = {};
  const GOLF_IDS = SPOTS.filter(s => (s.cats || []).includes("golf")).map(s => s.id);
  const HOUSE_MANUAL = "https://sandandstay.github.io/Guides/four-creeks/";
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
  if (sheetScroll) new MutationObserver(() => { addHomeManual(); }).observe(sheetScroll, { childList: true });
  // Home Base card is a div[role=button]; support keyboard activation
  document.addEventListener("keydown", e => {
    const c = e.target.closest && e.target.closest('.calm-home-card[role="button"]');
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); FC.openSheet("home"); }
  });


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
  new MutationObserver(() => { restaurantCardActions(); }).observe(document.body, { childList: true, subtree: true });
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
  window.CALM = { showMap, showGuide, getMode: () => mode, framePreview, isLocked: () => !FC.map.dragging.enabled(), openSurprise: openPicker, filterToCat, jumpToSection };

  /* ---------- v15: Global "Show on Map" & "Surprise Me" handlers ---------- */
  document.addEventListener("click", e => {
    const mapBtn = e.target.closest("[data-show-on-map]");
    if (mapBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = mapBtn.dataset.showOnMap;
      if (id && byId[id]) {
        showMap(id);
      } else {
        showMap();
      }
      return;
    }
    const surpBtn = e.target.closest("[data-open-surprise]");
    if (surpBtn) {
      e.preventDefault();
      openPicker();
    }
  }, true);

  window.FC_CALM = { showMap, showGuide, openPicker, resetFilters };
})();
