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
  function renderCats() {
    catsEl.innerHTML = CATS.map(c => {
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
  function renderResults() {
    const on = filtering();
    results.hidden = !on;
    if (guideMain) guideMain.hidden = on;
    const nav = $("guideNav"); if (nav) nav.hidden = on;
    if (!on) { results.innerHTML = ""; return; }
    const list = SPOTS.filter(s => inCat(s, cat) && matches(s));
    const label = cat === "all" ? "Search results" : ((CATS.find(c => c.id === cat) || {}).label || cat);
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
    refreshMap(focusId || null);
  }
  function showGuide(scrollTarget) {
    const wasMap = mode === "map";
    mode = "guide";
    body.classList.remove("calm-map"); body.classList.add("calm-guide");
    FC.closeSheet();
    setToggle();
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

  /* ---------- Surprise Me (bottom bar) ---------- */
  let lastPick = null;
  function surprise() {
    if (mode === "map") showGuide();
    const pool = SPOTS.filter(s => s.scope !== "emergency");
    let cands = pool.filter(s => !FC.isVisited(s.id) && s.id !== lastPick);
    if (!cands.length) cands = pool.filter(s => s.id !== lastPick);
    const pick = cands[Math.floor(Math.random() * cands.length)];
    lastPick = pick.id;
    const ov = $("surprise"), nm = $("surpriseName");
    if (!ov || !nm) { FC.openSheet(pick.id); return; }
    ov.hidden = false;
    let n = 0;
    const shuffle = setInterval(() => { const c = cands[Math.floor(Math.random() * cands.length)]; nm.textContent = c.short || c.name; n++; }, 90);
    setTimeout(() => {
      clearInterval(shuffle);
      nm.textContent = pick.short || pick.name;
      setTimeout(() => { ov.hidden = true; FC.openSheet(pick.id); }, 900);
    }, 1000);
  }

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
    if (k === "surprise") surprise();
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
    if (saved && saved.offsetTop <= mid && !saved.closest("[hidden]")) cur = "saved";
    else if (plan && plan.offsetTop <= mid && !plan.closest("[hidden]")) cur = "plans";
    bottomItems.forEach(b => b.classList.toggle("active", b.dataset.cb === cur));
  }
  window.addEventListener("scroll", () => syncBottom(), { passive: true });

  /* ---------- init ---------- */
  renderCats(); renderResults(); updateBadge(); setToggle();
  // deep links such as #plan or #saved
  if (location.hash && location.hash.length > 1) {
    const el = $(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 300);
  }
  window.CALM = { showMap, showGuide, getMode: () => mode };
})();
