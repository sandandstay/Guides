/* Four Creeks Retreat · Lake Erie · Interactive Guest Map — Sand and Stay */
(function () {
  "use strict";
  const HOME = window.FC_HOME;
  const SPOTS = window.FC_SPOTS;
  /* v15: Unified category strip shared 1-to-1 with Guide (#calmCats) */
  const UNIFIED_CATS = [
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
  window.FC_UNIFIED_CATS = UNIFIED_CATS;
  const CATS = UNIFIED_CATS;
  const META = window.FC_CAT_META;
  const byId = Object.fromEntries(SPOTS.map(s => [s.id, s]));
  byId.home = HOME;

  const ICONS = {
    utensils: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11M16 3c-1.5 1.5-2 3.5-2 6 0 1.5.8 2.5 2 2.5V21M16 3v8.5"/>',
    icecream: '<path d="M8 10a4 4 0 0 1 8 0z"/><path d="M7.5 10h9L12 21z"/>',
    wine: '<path d="M7 3h10l-.6 6.2A4.4 4.4 0 0 1 12 13a4.4 4.4 0 0 1-4.4-3.8z"/><path d="M12 13v7M8.5 20.5h7"/>',
    fish: '<path d="M3 12c3-4.5 7-6.5 11-6.5 3.5 0 6 2.5 7 6.5-1 4-3.5 6.5-7 6.5-4 0-8-2-11-6.5z"/><path d="M3 12 1.5 8.5M3 12l-1.5 3.5"/><circle cx="16.5" cy="11" r=".6" fill="#fff"/>',
    tree: '<path d="M12 3 6.5 11h3L5 17h14l-4.5-6h3z"/><path d="M12 17v4"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2.5L15 21M8.5 12.5 11 9l3 1 2 3M11 9l1 6"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7" cy="16.5" r="1"/><circle cx="17" cy="16.5" r="1"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.4"/>',
    nav: '<path d="M12 3 20 20l-8-4-8 4z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    ext: '<path d="M7 17 17 7M9 7h8v8"/>',
    cross: '<path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
    wave: '<path d="M2 9c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/><path d="M2 14c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/><path d="M2 19c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2l-5-4.9 6.9-1z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
    snow: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8"/><path d="M9.8 4.2 12 6.2l2.2-2M9.8 19.8 12 17.8l2.2 2M4.6 10.4l2.8-.6-.6-2.8M19.4 13.6l-2.8.6.6 2.8M4.6 13.6l2.8.6-.6 2.8M19.4 10.4l-2.8-.6.6-2.8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
    flag: '<path d="M5 3v18M5 4h11l-2.5 4L16 12H5"/>',
    boat: '<path d="M3 18c2 1.2 4 1.2 6 0s4-1.2 6 0 4 1.2 6 0"/><path d="M5 15l2-6h10l2 6"/><path d="M12 4v5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h10.8l2-8H6.5"/>'
  };
  const svg = (name, cls) => '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : '') + '>' + (ICONS[name] || ICONS.pin) + '</svg>';
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- state ---------- */
  let activeCat = "all";
  let view = "map";
  let selectedId = null;
  const CRAWL_KEY = "sandandstay_four_creeks_passport_v1";
  let crawl = loadCrawl();
  function loadCrawl() { try { const v = JSON.parse(localStorage.getItem(CRAWL_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  const CRAWL_IDS = SPOTS.filter(s => s.crawl || s.bonus).map(s => s.id);
  function pruneCrawl() {
    const next = crawl.filter(id => CRAWL_IDS.includes(id));
    if (next.length !== crawl.length) { crawl = next; saveCrawl(); }
  }
  function saveCrawl() { try { localStorage.setItem(CRAWL_KEY, JSON.stringify(crawl)); } catch (e) {} }

  /* v2: favorites + visited (persisted) */
  const FAV_KEY = "sandandstay_four_creeks_fav_v1", VIS_KEY = "sandandstay_four_creeks_visited_v1";
  function loadArr(k) { try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  let favs = loadArr(FAV_KEY), visited = loadArr(VIS_KEY);
  // Crawl stamps from v1 count as visited.
  pruneCrawl();
  crawl.forEach(id => { if (!visited.includes(id)) visited.push(id); });
  const isFav = id => favs.includes(id);
  const isVisited = id => visited.includes(id);
  function saveArr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function emitChange() { document.dispatchEvent(new CustomEvent("fc:change")); }
  function toggleFav(id) { favs = isFav(id) ? favs.filter(x => x !== id) : favs.concat(id); saveArr(FAV_KEY, favs); emitChange(); }
  function toggleVisited(id) {
    visited = isVisited(id) ? visited.filter(x => x !== id) : visited.concat(id);
    saveArr(VIS_KEY, visited);
    const sp = byId[id];
    if (sp && (sp.crawl || sp.bonus)) { // keep passport in sync
      if (isVisited(id) && !crawl.includes(id)) crawl.push(id);
      if (!isVisited(id) && crawl.includes(id)) crawl = crawl.filter(x => x !== id);
      saveCrawl();
    }
    emitChange();
  }

  const ALIAS = { parks: "outdoors" };
  let winterSub = "all";
  const inCat = (s, cat) => {
    const tags = s.tags || [];
    const cats = s.cats || [];
    if (cat === "all") return true;
    if (cat === "walkable") return s.mode === "walk" || !!s.walkable || tags.includes("walkable");
    if (cat === "restaurants") return cats.includes("food");
    if (cat === "essentials") return cats.includes("essentials") || cats.includes("emergency") || tags.includes("essentials");
    if (cat === "favorites") return isFav(s.id);
    if (cat === "winter") return tags.includes("winter") && (winterSub === "all" || tags.includes(winterSub));
    return cats.includes(cat) || tags.includes(cat);
  };
  let searchQuery = "";
  const normQ = t => String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function searchBlob(s) {
    if (s._blob) return s._blob;
    s._blob = normQ([s.name, s.short, s.desc, s.cat, (s.cats || []).join(" "), (s.tags || []).join(" "), s.address, s.price, s.hours, s.keywords, s.rateNote, (META[s.primary] || {}).label].join(" "));
    return s._blob;
  }
  function matchesSearch(s) {
    const q = normQ(searchQuery).trim();
    if (!q) return true;
    const blob = searchBlob(s);
    return q.split(/\s+/).every(tok => blob.includes(tok));
  }
  const inView = s => inCat(s, activeCat) && matchesSearch(s) && (window.FC_VISIT ? window.FC_VISIT.visible(s) : true);
  const filtered = () => SPOTS.filter(inView);

  /* ---------- map ---------- */
  const map = L.map("map", { zoomControl: false, attributionControl: true, minZoom: 6, maxZoom: 19, tap: true });
  /* Basemap: CARTO Voyager (as designed). Since Sep 2025 CARTO watermarks keyless raster tiles
     ("API KEY REQUIRED"), so if a tile comes back as the watermark placeholder we transparently fall back
     to Esri World Topographic (keyless, similar soft palette). Add ?cartokey=... to force CARTO with a key. */
  const cartoKey = new URLSearchParams(location.search).get("cartokey") || window.FC_CARTO_KEY || "";
  const carto = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" + (cartoKey ? "?key=" + encodeURIComponent(cartoKey) : ""), {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd", maxZoom: 20, detectRetina: true
  });
  const esri = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, NPS',
    maxZoom: 19
  });
  // Verified Dec 2026: keyless CARTO raster tiles come back as the "API KEY REQUIRED" placeholder, so without a key
  // go straight to the Esri fallback (also used automatically if CARTO tiles fail to load).
  if (cartoKey) { carto.addTo(map); carto.on("tileerror", () => { if (map.hasLayer(carto)) map.removeLayer(carto); esri.addTo(map); }); }
  else { esri.addTo(map); }

  const markers = {};
  const homeIcon = L.divIcon({
    className: "marker-wrap", iconSize: [52, 52], iconAnchor: [26, 26],
    html: '<div class="home-pin"><div class="pulse"></div><div class="pulse p2"></div><div class="core">' + svg("home") + '</div><div class="lbl">Four Creeks Retreat</div></div>'
  });
  const homeMarker = L.marker([HOME.lat, HOME.lng], { icon: homeIcon, zIndexOffset: 1000, title: HOME.name }).addTo(map);
  homeMarker.on("click", () => openSheet("home"));

  function pinIcon(s, selected) {
    const m = META[s.primary];
    const done = isVisited(s.id);
    const fav = isFav(s.id) ? '<span class="favdot"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg></span>' : '';
    const bonus = s.bonus && activeCat === "icecream" ? '<span class="num bonus">★</span>' : ''; 
    const num = s.crawl && (activeCat === "icecream" || activeCat === "walkable") ? '<span class="num">' + s.crawl + '</span>' : '';
    const walk = s.walkable && activeCat !== "walkable" ? '' : '';
    return L.divIcon({
      className: "marker-wrap", iconSize: [36, 36], iconAnchor: [18, 36],
      html: '<div class="pin' + (selected ? ' sel' : '') + (done ? ' done' : '') + '" style="--c:' + m.color + '"><span class="tip"></span><span class="bub">' + svg(done ? "check" : m.icon) + '</span>' + num + bonus + fav + walk + '</div>'
    });
  }

  SPOTS.forEach(s => {
    const mk = L.marker([s.lat, s.lng], { icon: pinIcon(s, false), title: s.name, riseOnHover: true });
    mk.on("click", () => openSheet(s.id));
    markers[s.id] = mk;
  });

  /* Declutter: nudge overlapping pins apart in screen space (keeps true coordinates for directions). */
  function declutter() {
    const z = map.getZoom();
    const vis = filtered().filter(s => map.hasLayer(markers[s.id]));
    // Work in "visual centre" coordinates (pin anchor is bottom-centre, so centre is ~18px above anchor).
    const pts = vis.map(s => { const a = map.latLngToContainerPoint([s.lat, s.lng]); return { s, base: a, c: L.point(a.x, a.y - 18), o: L.point(0, 0) }; });
    const hp = map.latLngToContainerPoint([HOME.lat, HOME.lng]);
    const obstacles = [{ c: hp, r: 29 }];
    if (homeLabelBox) obstacles.push({ rect: homeLabelBox });
    const R = 18, MIN = 38;
    const rectPush = (c, rect) => {
      const ex = R + 2;
      const L0 = rect.left - ex, R0 = rect.right + ex, T0 = rect.top - ex, B0 = rect.bottom + ex;
      if (c.x <= L0 || c.x >= R0 || c.y <= T0 || c.y >= B0) return null;
      const dl = c.x - L0, dr = R0 - c.x, dt = c.y - T0, db = B0 - c.y;
      const m = Math.min(dl, dr, dt, db);
      if (m === dt) return L.point(0, -dt - 0.5);
      if (m === db) return L.point(0, db + 0.5);
      if (m === dl) return L.point(-dl - 0.5, 0);
      return L.point(dr + 0.5, 0);
    };
    for (let iter = 0; iter < 80; iter++) {
      let moved = false;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (const ob of obstacles) {
          const cc = a.c.add(a.o);
          if (ob.rect) {
            const push = rectPush(cc, ob.rect);
            if (push) { a.o = a.o.add(push); moved = true; }
          } else {
            const d = cc.subtract(ob.c);
            const dist = Math.sqrt(d.x * d.x + d.y * d.y);
            const need = ob.r + R + 2;
            if (dist < need) {
              const dir = dist < 0.5 ? L.point(-0.7, -0.7) : L.point(d.x / dist, d.y / dist);
              a.o = a.o.add(dir.multiplyBy(need - dist + 0.5)); moved = true;
            }
          }
        }
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = b.c.add(b.o).subtract(a.c.add(a.o));
          const dist = Math.sqrt(d.x * d.x + d.y * d.y);
          if (dist < MIN) {
            let dir;
            if (dist < 0.5) { const ang = (i * 2.4 + j); dir = L.point(Math.cos(ang), Math.sin(ang)); }
            else dir = L.point(d.x / dist, d.y / dist);
            const push = (MIN - dist) / 2 + 0.3;
            a.o = a.o.subtract(dir.multiplyBy(push));
            b.o = b.o.add(dir.multiplyBy(push));
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
    pts.forEach(({ s, base, o }) => { markers[s.id].setLatLng(map.containerPointToLatLng(base.add(o))); });
  }
  let homeLabelBox = null;
  function measureHomeLabel() {
    const lbl = document.querySelector(".home-pin .lbl");
    if (!lbl) { homeLabelBox = null; return; }
    const mc = map.getContainer().getBoundingClientRect();
    const r = lbl.getBoundingClientRect();
    homeLabelBox = { left: r.left - mc.left, right: r.right - mc.left, top: r.top - mc.top, bottom: r.bottom - mc.top };
  }

  function refreshMarkers() {
    SPOTS.forEach(s => {
      const mk = markers[s.id];
      const show = inView(s);
      if (show && !map.hasLayer(mk)) mk.addTo(map);
      if (!show && map.hasLayer(mk)) map.removeLayer(mk);
      mk.setLatLng([s.lat, s.lng]);
      mk.setIcon(pinIcon(s, s.id === selectedId));
      mk.setZIndexOffset(s.id === selectedId ? 800 : (s.crawl ? 200 : 0));
    });
    declutter();
  }

  function topPad() {
    const tb = document.getElementById("topbar").getBoundingClientRect();
    const mr = map.getContainer().getBoundingClientRect();
    // Measure from the top of the map, not the viewport (the map sits below the editorial header)
    let edge = tb.bottom - mr.top;
    const sb = document.getElementById("subBar");
    if (sb && !sb.hidden) edge = Math.max(edge, sb.getBoundingClientRect().bottom - mr.top);
    return Math.max(14, Math.round(edge + 14));
  }
  function fitSpots(list, opts) {
    opts = opts || {};
    const pts = list.map(s => [s.lat, s.lng]);
    pts.push([HOME.lat, HOME.lng]);
    const bottom = opts.bottom || 90;
    const b = L.latLngBounds(pts);
    if (pts.length === 1) { map.setView(pts[0], 16); return; }
    map.fitBounds(b, { paddingTopLeft: [36, topPad()], paddingBottomRight: [36, bottom], maxZoom: opts.maxZoom || 17, animate: opts.animate !== false });
  }
  function initialView(animate) {
    // Girard home + nearby spots
    fitSpots(SPOTS.filter(s => s.mins <= 15 && s.scope !== "emergency"), { animate: !!animate, maxZoom: 14, bottom: 100 });
  }

  /* ---------- chips ---------- */
  const chipsEl = document.getElementById("chips");
  function renderChips() {
    chipsEl.innerHTML = CATS.map(c => {
      const n = SPOTS.filter(s => inCat(s, c.id) && (window.FC_VISIT ? window.FC_VISIT.visible(s) : true)).length;
      const color = c.id === "all" ? "#0D5C63" : (META[c.id] || META[c.id === "restaurants" ? "food" : c.id] || { color: "#0D5C63", label: c.label, icon: "pin" }).color;
      return '<button class="chip' + (c.id === activeCat ? ' active' : '') + (c.id === "golf" ? ' golf-chip' : '') + '" data-cat="' + c.id + '" role="tab" aria-selected="' + (c.id === activeCat) + '" style="--c:' + color + '"><span class="dot"></span>' + esc(c.label) + '<span class="cnt">' + n + '</span></button>';
    }).join("");
  }
  chipsEl.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    setCat(b.dataset.cat);
    b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });
  function setCat(cat) {
    activeCat = cat;
    renderChips();
    refreshMarkers();
    renderList();
    renderSubBar();
    document.dispatchEvent(new CustomEvent("fc:cat", { detail: cat }));
    if (selectedId && selectedId !== "home" && !inView(byId[selectedId])) closeSheet();
    if (cat === "all") initialView(true);
    else fitSpots(filtered(), { bottom: view === "list" ? 90 : 100 });
  }

  /* ---------- winter sub-filters + emergency notice on the map ---------- */
  const subBar = document.getElementById("subBar");
  function renderSubBar() {
    if (!subBar) return;
    if (activeCat === "winter") {
      subBar.hidden = false;
      subBar.className = "subbar winter";
      subBar.innerHTML = (window.FC_WINTER_SUBS || []).map(w => '<button type="button" class="subchip' + (w.id === winterSub ? ' active' : '') + '" data-wsub="' + w.id + '">' + esc(w.label) + '</button>').join("");
    } else if (activeCat === "emergency") {
      subBar.hidden = false;
      subBar.className = "subbar emergency";
      subBar.innerHTML = emergNoticeHtml() + '<div class="subscroll">' + (window.FC_EMERG_GROUPS || []).map(g => '<button type="button" class="subchip" data-egjump="' + g.id + '">' + esc(g.label) + '</button>').join("") + '</div>';
    } else {
      subBar.hidden = true;
      subBar.innerHTML = "";
    }
    document.body.classList.toggle("has-subbar", activeCat === "winter" || activeCat === "emergency");
  }
  if (subBar) subBar?.addEventListener("click", e => {
    const w = e.target.closest("[data-wsub]");
    if (w) {
      winterSub = w.dataset.wsub;
      renderSubBar(); refreshMarkers(); renderList();
      if (selectedId && selectedId !== "home" && !inCat(byId[selectedId], "winter")) closeSheet();
      fitSpots(filtered(), { bottom: 100 });
      w_scroll(w.dataset.wsub);
      return;
    }
    const g = e.target.closest("[data-egjump]");
    if (g) {
      setView("list");
      const el = document.getElementById("emg-" + g.dataset.egjump);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  function w_scroll(id) { const b = subBar && subBar.querySelector('[data-wsub="' + id + '"]'); if (b) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }
  window.FC_setWinterSub = function (id) { winterSub = id; if (activeCat !== "winter") setCat("winter"); else { renderSubBar(); refreshMarkers(); renderList(); } };

  /* ---------- list view ---------- */
  const listView = document.getElementById("listView");
  const listInner = document.getElementById("listInner");
  function thumbHtml(s) {
    const m = META[s.primary];
    const num = s.crawl ? '<span class="cnum">#' + s.crawl + '</span>' : '';
    if (s.photo) return '<div class="thumb"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.short || s.name) + '">' + num + '</div>';
    return '<div class="thumb ph" style="--c:' + m.color + '">' + svg(m.icon) + num + '</div>';
  }
  function badgesHtml(s) {
    const m = META[s.primary];
    let h = '<span class="pill cat" style="--c:' + m.color + '">' + esc(m.label) + '</span>';
    h += '<span class="pill time">' + svg(s.mode === "walk" ? "walk" : "car") + esc(s.time) + '</span>';
    if (s.walkable && s.mode !== "walk") h += '<span class="pill walk">' + svg("walk") + 'Walking distance</span>';
    if (s.crawl) h += '<span class="pill crawl">Ice Cream Crawl stop #' + s.crawl + '</span>';
    if (s.bonus) h += '<span class="pill crawl bonus">Ice Cream Crawl · Bonus Stop</span>';
    if (s.season) h += (window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s) : '<span class="pill season">' + esc(s.season) + '</span>');
    if (s.price) h += '<span class="pill price">' + esc(s.price) + '</span>';
    if (s.yelp) h += '<a class="pill yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener" aria-label="View ' + esc(s.name) + ' on Yelp">Yelp ↗</a>';
    if (s.walkable && s.mode !== "walk") h += '';
    if (s.highlight) h += '<span class="pill hl">' + esc(s.highlight) + '</span>';
    return h;
  }
  function cardHtml(s) {
    const marks = (isFav(s.id) ? '<span class="mark fav" title="Saved favorite">' + svg("heart") + '</span>' : '') + (isVisited(s.id) ? '<span class="mark vis" title="Visited">' + svg("check") + '</span>' : '');
    return '<article class="card' + (isVisited(s.id) ? ' was-visited' : '') + '" data-id="' + s.id + '">' + (function(){ var t = thumbHtml(s); return t.slice(0, t.lastIndexOf("</div>")) + marks + "</div>"; })() +
      '<div class="body"><div class="nm">' + esc(s.name) + '</div><div class="meta">' + badgesHtml(s) + '</div>' +
      '<div class="ds">' + esc(s.desc) + '</div><div class="ad">' + esc(s.address) + '</div></div></article>';
  }
  function renderList() {
    const list = filtered();
    const catLabel = CATS.find(c => c.id === activeCat).label;
    let html = '<div class="list-head"><h2>' + esc(activeCat === "all" ? "All places" : catLabel) + '</h2><span>' + list.length + ' places near Four Creeks Retreat</span></div>';
    // home card
    html += '<article class="card" data-id="home"><div class="thumb"><img loading="lazy" src="' + HOME.photo + '" alt="Four Creeks Retreat home base in Lake Erie"></div><div class="body"><div class="nm">Four Creeks Retreat · Beachside Escape &amp; Private Yard Oasis</div><div class="meta"><span class="pill hl">Your home base</span></div><div class="ds">' + esc(HOME.desc) + '</div><div class="ad">' + esc(HOME.address) + '</div></div></article>';
    if (activeCat === "favorites" && !list.length) {
      html += '<div class="empty-fav">' + svg("heart") + '<b>No favorites yet</b><span>Tap the heart on any place card to save it here. Your favorites stay on this device.</span></div>';
    }
    if (activeCat === "emergency") {
      html = emergencyListHtml(list);
    } else if (activeCat === "winter") {
      html += winterHeadHtml();
      if (!list.length) html += '<div class="empty-fav"><b>No spots in this filter</b><span>Try switching to All walking spots.</span></div>';
      else html += list.map(cardHtml).join("");
    } else if (activeCat === "icecream") {
      html += list.slice().sort((a, b) => (a.crawl || 99) - (b.crawl || 99)).map(cardHtml).join("");
    } else if (activeCat === "all") {
      ["restaurants", "food", "parks", "fishing", "icecream", "wine", "winter", "essentials", "emergency"].forEach(c => {
        const grp = list.filter(s => s.primary === c);
        if (!grp.length) return;
        html += '<div class="list-group"><h3>' + esc(META[c].label) + '</h3>' + grp.map(cardHtml).join("") + '</div>';
      });
    } else {
      html += list.map(cardHtml).join("");
    }
    if (searchQuery.trim() && !list.length) {
      html += '<div class="empty-fav search-empty"><b>No places match “' + esc(searchQuery.trim()) + '”</b><span>Try another name, cuisine, or keyword — or clear the search.</span><button type="button" class="search-reset" data-search-reset>Clear search</button></div>';
    }
    html += '<div class="sheet-foot">Four Creeks Retreat · Hosted by <b>Michael &amp; Vittoria Bean</b> · Sand and Stay</div>';
    listInner.innerHTML = html;
  }
  function winterHeadHtml() {
    return '<div class="list-head"><h2>❄️ Winter Adventures &amp; Essentials</h2><span>' + filtered().length + ' winter ideas near Four Creeks Retreat</span></div>' +
      '<p class="sub-note">Winter activities depend on snow, ice, and weather. Seasonal ice cream stands and summer attractions close for the winter — use this view to see winter outings and year-round favorites.</p>';
  }
  function emergNoticeHtml() {
    return '<div class="emg-notice" role="note"><div class="emg-911"><a href="tel:911">IN AN EMERGENCY, CALL 911.</a></div>' +
      '<div class="emg-poison">Poison Control: <a href="tel:18002221222">1-800-222-1222</a></div></div>';
  }
  function emergencyListHtml(list) {
    let html = '<div class="list-head"><h2>Emergency &amp; Essentials</h2><span>Help nearby, plus groceries, fuel, and everyday needs</span></div>';
    html += emergNoticeHtml();
    html += '<div class="nonemerg"><div class="nonemerg-h">Non-emergency police contacts</div>' + (window.FC_NONEMERG || []).map(n =>
      '<a class="nonemerg-row" href="tel:+1' + n.phone.replace(/\D/g, "") + '"><span>' + esc(n.label) + '<small>' + esc(n.src) + '</small></span><b>' + esc(n.phone) + '</b></a>').join("") + '</div>';
    (window.FC_EMERG_GROUPS || []).forEach(g => {
      const grp = list.filter(s => s.egroup === g.id || (s.egroups || []).includes(g.id));
      if (!grp.length) return;
      html += '<div class="list-group emg-group" id="emg-' + g.id + '"><h3>' + esc(g.label) + '</h3>' + grp.map(cardHtml).join("") + '</div>';
    });
    html += '<div class="sheet-foot">Four Creeks Retreat · Hosted by <b>Michael &amp; Vittoria Bean</b> · Sand and Stay</div>';
    return html;
  }
  listInner.addEventListener("click", e => {
    if (e.target.closest("a")) return;
    const c = e.target.closest(".card[data-id]"); if (!c) return;
    openSheet(c.dataset.id);
  });

  const viewMapBtn = document.getElementById("viewMap");
  const viewListBtn = document.getElementById("viewList");
  function placeListPad() {
    const lv = document.getElementById("listView"); if (!lv) return;
    const sb = document.getElementById("subBar");
    if (sb && !sb.hidden) {
      const tb = document.getElementById("topbar").getBoundingClientRect();
      lv.style.paddingTop = Math.round(sb.getBoundingClientRect().bottom - document.getElementById("app").getBoundingClientRect().top + 14) + "px";
    } else lv.style.paddingTop = "";
  }
  function setView(v) {
    view = v;
    const isList = v === "list";
    listView.hidden = !isList;
    viewMapBtn.classList.toggle("active", !isList);
    viewListBtn.classList.toggle("active", isList);
    viewMapBtn.setAttribute("aria-selected", String(!isList));
    viewListBtn.setAttribute("aria-selected", String(isList));
    document.getElementById("controls").style.display = isList ? "none" : "";
    document.body.classList.toggle("is-list", isList);
    if (typeof placeListPad === "function") placeListPad();
    if (!isList) setTimeout(() => map.invalidateSize(), 50);
  }
  viewMapBtn?.addEventListener("click", () => setView("map"));
  viewListBtn?.addEventListener("click", () => { closeSheet(); setView("list"); });

  /* ---------- bottom sheet ---------- */
  const sheet = document.getElementById("sheet");
  const scrim = document.getElementById("scrim");
  const sheetScroll = document.getElementById("sheetScroll");

  function directions(s) {
    const d = s.lat + "," + s.lng;
    const o = HOME.lat + "," + HOME.lng;
    const mode = s.mode === "walk" ? "w" : "d";
    return {
      apple: "https://maps.apple.com/?saddr=" + o + "&daddr=" + d + "&dirflg=" + mode,
      google: "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=" + (s.mode === "walk" ? "walking" : "driving")
    };
  }
  function telHref(p) { return "tel:+1" + p.replace(/\D/g, ""); }

  function sheetHtml(s) {
    const isHome = s.id === "home";
    const m = isHome ? META.home : META[s.primary];
    let h = "";
    if (s.photo) {
      h += '<div class="hero"><img src="' + s.photo + '" alt="' + esc(s.name) + '"><div class="hero-cap"></div>' + (s.crawl ? '<div class="crawlnum">Ice Cream Crawl · Stop ' + s.crawl + ' of 5</div>' : s.bonus ? '<div class="crawlnum">Ice Cream Crawl · Bonus Stop</div>' : '') + '</div>';
    } else {
      h += '<div class="hero banner' + (isHome ? ' homebg' : '') + '" style="--c:' + m.color + '"><div class="big">' + svg(m.icon) + '</div>' + (s.crawl ? '<div class="crawlnum">Ice Cream Crawl · Stop ' + s.crawl + ' of 5</div>' : s.bonus ? '<div class="crawlnum">Ice Cream Crawl · Bonus Stop</div>' : '') + '</div>';
    }
    h += '<div class="sheet-body">';
    h += '<div class="badges">' + (isHome ? '<span class="pill hl">Your home base</span><span class="pill">Lake Erie · Four Creeks Retreat</span>' : badgesHtml(s)) + '</div>';
    h += '<h2 id="sheetTitle">' + esc(s.name) + '</h2>';
    if (!isHome) h += '<div class="why-lbl">' + svg("compass") + 'Why it’s worth visiting</div>';
    h += '<p class="desc">' + esc(s.desc) + '</p>';
    if (s.photo2) h += '<figure class="photo2"><img loading="lazy" src="' + s.photo2 + '" alt="' + esc(s.photo2cap || s.name) + '">' + (s.photo2cap ? '<figcaption>' + esc(s.photo2cap) + '</figcaption>' : '') + '</figure>';
    if (s.note) h += '<div class="note">' + svg("info") + '<span>' + esc(s.note) + '</span></div>';
    const dir = directions(s);
    h += '<div class="addr">' + svg("pin") + '<span>' + esc(s.address) + (s.phone ? '<small>' + esc(s.phone) + '</small>' : '') + '</span></div>';
    if (!isHome && (s.when || s.season || s.hours)) {
      const sk = window.FC_SEASON_KIND ? window.FC_SEASON_KIND(s) : "";
      h += '<div class="openbox' + (sk ? ' is-' + sk : '') + '">' +
        (s.closedLabel ? '<div class="openbox-r"><span>Seasonality</span><b>' + esc(s.closedLabel + (s.when ? ' · ' + s.when : '')) + '</b></div>' : '') +
        (s.hours ? '<div class="openbox-r"><span>Hours</span><b>' + esc(s.hours) + '</b></div>' : '') +
        '</div>';
    }
    if (isHome) {
      h += '<div class="hosts">' +
        '<div class="row"><span class="lbl">Fastest Support</span><span>Message Michael &amp; Vittoria directly through the booking platform you booked on (Airbnb, Vrbo, or Sand and Stay direct).</span></div>' +
        '<div class="row"><span class="lbl">Concierge Email</span><a href="mailto:hello@sandandstay.com">hello@sandandstay.com</a></div></div>';
    }
    
    const nActs = 2 + (s.yelp ? 1 : 0) + (s.website ? 1 : 0) + (s.phone ? 1 : 0);
    h += '<div class="actions n' + nActs + '">';
    h += '<a class="act apple" href="' + dir.apple + '" target="_blank" rel="noopener">' + svg("nav") + 'Apple Maps</a>';
    h += '<a class="act google" href="' + dir.google + '" target="_blank" rel="noopener">' + svg("pin") + 'Google Maps</a>';
    if (s.yelp) h += '<a class="act yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">' + svg("star") + 'Yelp</a>';
    if (s.website) h += '<a class="act web" href="' + esc(s.website) + '" target="_blank" rel="noopener">' + svg("globe") + 'Website</a>';
    if (s.phone) h += '<a class="act call" href="' + telHref(s.phone) + '">' + svg("phone") + 'Call</a>';
    h += '</div>';
    if (!isHome) {
      const f = isFav(s.id), v = isVisited(s.id);
      h += '<div class="save-row">' +
        '<button class="sv-btn fav' + (f ? ' on' : '') + '" data-fav="' + s.id + '" aria-pressed="' + f + '">' + svg("heart") + '<span>' + (f ? 'Saved favorite' : 'Save favorite') + '</span></button>' +
        '<button class="sv-btn vis' + (v ? ' on' : '') + '" data-vis="' + s.id + '" aria-pressed="' + v + '"><span class="box">' + svg("check") + '</span><span>' + (v ? 'Visited' : 'Mark visited') + '</span></button>' +
        '</div>';
    }
    if (s.crawl || s.bonus) {
      const checked = crawl.includes(s.id);
      const lbl = s.bonus ? 'Bonus Stop' : 'Ice Cream Crawl stop #' + s.crawl;
      h += '<button class="check-crawl' + (checked ? ' checked' : '') + '" data-crawl="' + s.id + '"><span class="box">' + svg("check") + '</span>' + (checked ? 'Stamped · ' + lbl : 'Stamp my passport · ' + lbl) + '</button>';
    }
    if (isHome) {
      h += '<div style="margin-top:10px"><a class="act outline full" style="display:flex" href="https://sandandstay.com/properties/four-creeks-retreat-girard-pa" target="_blank" rel="noopener">Planning a return trip? Book direct at sandandstay.com</a></div>';
    }
    if (!isHome) h += '<div class="gr-mount" id="grMount" data-spot="' + s.id + '"></div>';
    h += '<div class="sheet-foot">Four Creeks Retreat · Hosted by <b>Michael &amp; Vittoria Bean</b> · Sand and Stay</div>';
    h += '</div>';
    return h;
  }

  function openSheet(id) {
    const s = byId[id]; if (!s) return;
    const prev = selectedId;
    selectedId = id;
    sheetScroll.innerHTML = sheetHtml(s);
    sheetScroll.scrollTop = 0;
    sheet.classList.toggle("noimg", !s.photo);
    sheet.hidden = false;
    scrim.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add("open"); scrim.classList.add("show"); });
    if (prev && prev !== "home" && markers[prev]) markers[prev].setIcon(pinIcon(byId[prev], false));
    if (id !== "home" && markers[id]) { markers[id].setIcon(pinIcon(s, true)); markers[id].setZIndexOffset(800); }
    if (view === "map") panToVisible(s);
  }
  function panToVisible(s) {
    // keep the pin visible above the sheet
    setTimeout(() => {
      if (!sheet.classList.contains("open")) return;
      const size = map.getSize();
      const sheetH = sheet.getBoundingClientRect().height;
      const p = map.latLngToContainerPoint(markers[s.id] ? markers[s.id].getLatLng() : [s.lat, s.lng]);
      const top = topPad();
      const visibleBottom = size.y - sheetH - 30;
      let dy = 0;
      if (p.y > visibleBottom) dy = p.y - (top + visibleBottom) / 2;
      else if (p.y < top + 20) dy = p.y - (top + visibleBottom) / 2;
      let dx = 0;
      if (window.innerWidth >= 760) { dx = 0; }
      if (dy || dx) map.panBy([dx, dy], { animate: true });
    }, 380);
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove("open");
    scrim.classList.remove("show");
    const prev = selectedId; selectedId = null;
    if (prev && prev !== "home" && markers[prev]) { markers[prev].setIcon(pinIcon(byId[prev], false)); markers[prev].setZIndexOffset(byId[prev].crawl ? 200 : 0); }
    setTimeout(() => { sheet.hidden = true; scrim.hidden = true; sheet.style.transform = ""; }, 360);
  }
  document.getElementById("sheetClose")?.addEventListener("click", closeSheet);
  scrim?.addEventListener("click", closeSheet);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSheet(); closePassport(); } });

  // drag-to-dismiss
  (function () {
    const handle = document.getElementById("sheetHandle");
    let startY = null, dy = 0;
    const start = y => { startY = y; dy = 0; sheet.classList.add("dragging"); };
    const move = y => { if (startY == null) return; dy = Math.max(0, y - startY); sheet.style.transform = "translateY(" + dy + "px)"; };
    const end = () => { if (startY == null) return; sheet.classList.remove("dragging"); sheet.style.transform = ""; if (dy > 90) closeSheet(); startY = null; };
    [handle, sheet.querySelector(".sheet-close")].forEach(() => {});
    sheet?.addEventListener("touchstart", e => { if (sheetScroll.scrollTop <= 0 || e.target.closest(".sheet-handle")) start(e.touches[0].clientY); }, { passive: true });
    sheet?.addEventListener("touchmove", e => { if (startY != null) { if (e.touches[0].clientY - startY > 0 && sheetScroll.scrollTop <= 0) { move(e.touches[0].clientY); } } }, { passive: true });
    sheet?.addEventListener("touchend", end);
    handle?.addEventListener("mousedown", e => { start(e.clientY); });
    window.addEventListener("mousemove", e => move(e.clientY));
    window.addEventListener("mouseup", end);
  })();

  sheetScroll.addEventListener("click", e => {
    const fb = e.target.closest("[data-fav]");
    if (fb) { toggleFav(fb.dataset.fav); refreshSheetButtons(); refreshMarkers(); renderList(); return; }
    const vb = e.target.closest("[data-vis]");
    if (vb) { toggleVisited(vb.dataset.vis); refreshSheetButtons(); refreshMarkers(); renderList(); renderPassport(); return; }
    const b = e.target.closest("[data-crawl]"); if (!b) return;
    toggleCrawl(b.dataset.crawl);
    refreshSheetButtons();
    const s = byId[b.dataset.crawl];
    const checked = crawl.includes(s.id);
    b.classList.toggle("checked", checked);
    b.innerHTML = '<span class="box">' + svg("check") + '</span>' + (checked ? 'Stamped · ' : 'Stamp my passport · ') + (s.bonus ? 'Bonus Stop' : 'Ice Cream Crawl stop #' + s.crawl);
  });
  function refreshSheetButtons() {
    if (!selectedId || sheet.hidden) return;
    const id = selectedId;
    const f = isFav(id), v = isVisited(id);
    const fb = sheetScroll.querySelector("[data-fav]");
    if (fb) { fb.classList.toggle("on", f); fb.setAttribute("aria-pressed", String(f)); fb.querySelector("span").textContent = f ? "Saved favorite" : "Save favorite"; }
    const vb = sheetScroll.querySelector("[data-vis]");
    if (vb) { vb.classList.toggle("on", v); vb.setAttribute("aria-pressed", String(v)); vb.querySelectorAll("span")[1].textContent = v ? "Visited" : "Mark visited"; }
    const cb = sheetScroll.querySelector("[data-crawl]");
    if (cb) { const s = byId[id]; const checked = crawl.includes(id); cb.classList.toggle("checked", checked); cb.innerHTML = '<span class="box">' + svg("check") + '</span>' + (checked ? 'Stamped · ' : 'Stamp my passport · ') + (s.bonus ? 'Bonus Stop' : 'Ice Cream Crawl stop #' + s.crawl); }
  }

  /* ---------- controls ---------- */
  document.getElementById("ctlHome")?.addEventListener("click", () => {
    if (view !== "map") setView("map");
    map.flyTo([HOME.lat, HOME.lng], 16, { duration: 0.8 });
  });
  document.getElementById("ctlFit")?.addEventListener("click", () => {
    if (activeCat === "all") initialView(true); else fitSpots(filtered());
  });
  let meMarker = null, meCircle = null;
  document.getElementById("ctlLoc")?.addEventListener("click", function () {
    if (!navigator.geolocation) { toast("Location isn’t available on this device."); return; }
    const btn = this; btn.classList.add("busy");
    navigator.geolocation.getCurrentPosition(pos => {
      btn.classList.remove("busy");
      const ll = [pos.coords.latitude, pos.coords.longitude];
      if (meMarker) map.removeLayer(meMarker);
      if (meCircle) map.removeLayer(meCircle);
      meMarker = L.marker(ll, { icon: L.divIcon({ className: "marker-wrap", iconSize: [18, 18], iconAnchor: [9, 9], html: '<div class="me-dot"></div>' }), zIndexOffset: 900, interactive: false }).addTo(map);
      meCircle = L.circle(ll, { radius: pos.coords.accuracy || 30, color: "#2F80ED", weight: 1, fillOpacity: 0.08, interactive: false }).addTo(map);
      map.flyTo(ll, Math.max(map.getZoom(), 15), { duration: 0.8 });
    }, err => {
      btn.classList.remove("busy");
      toast(err && err.code === 1 ? "Location permission was denied." : "Couldn’t get your location right now.");
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  });

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  /* ---------- Ice Cream Crawl passport ---------- */
  const passport = document.getElementById("passport");
  const stopsEl = document.getElementById("stops");
  const crawlStops = SPOTS.filter(s => s.crawl).sort((a, b) => a.crawl - b.crawl);
  const bonusStops = SPOTS.filter(s => s.bonus);
  /* Unique hand-drawn-style passport stamps, one per stop */
  const STAMPS = {
    mamabears: { c: "#8C5A3C", art: '<path d="M20 30h20v9a10 10 0 0 1-20 0z"/><path d="M40 32h4a4 4 0 0 1 0 8h-4"/><path d="M25 26c-2-3 2-4 0-7M31 26c-2-3 2-4 0-7M36 26c-2-3 2-4 0-7"/><path d="M17 46h26"/>' },
    godfrey: { c: "#3E6650", art: '<path d="M22 40c-6-2-7-10-3-14 1-6 9-8 12-4 4-3 11 0 10 6 4 3 2 11-4 12z"/><path d="M30 40V28M30 33l-4-3M30 31l4-3"/><path d="M18 46h24"/>' },
    castle: { c: "#285473", art: '<path d="M19 44V26l4 3 3-5 4 5 4-5 3 5 4-3v18z"/><path d="M27 44v-7a3 3 0 0 1 6 0v7"/><path d="M30 24v-6l6 2-6 2"/>' },
    creamland: { c: "#B5564A", art: '<path d="M20 27h22l-3 17H23z"/><path d="M18 27h26"/><path d="M31 27c0-6 4-9 9-8"/><circle cx="27" cy="34" r="1.4"/><circle cx="34" cy="37" r="1.4"/>' },
    whiteturkey: { c: "#6B4E37", art: '<path d="M24 40c-5-8 1-17 8-15 5 1 7 7 4 12l4 3h-5"/><path d="M22 40h18"/><path d="M26 40v4M36 40v4"/><circle cx="33" cy="29" r=".9"/>' },
    saras: { c: "#B59150", art: '<circle cx="30" cy="25" r="8"/><path d="M22 25a8 8 0 0 1 16 0"/><path d="M21 41c3-2 5-2 8 0s5 2 8 0 4-1 5-1"/><path d="M30 17V12M30 12l5 1.5-5 1.5"/>' }
  };
  function stampSvg(id, on) {
    const st = STAMPS[id] || STAMPS.saras;
    return '<svg class="pstamp' + (on ? ' on' : '') + '" viewBox="0 0 60 60" style="--sc:' + st.c + '" aria-hidden="true">' +
      '<circle cx="30" cy="30" r="27" class="ring"/><circle cx="30" cy="30" r="22.5" class="ring2"/>' +
      '<g class="art">' + st.art + '</g>' +
      '<text x="30" y="15.5" class="t1">ICE CREAM</text><text x="30" y="55" class="t2">CRAWL</text></svg>';
  }
  function renderPassport() {
    const row = (s, i) => {
      const checked = crawl.includes(s.id);
      const thumb = s.photo ? '<img loading="lazy" src="' + s.photo + '" alt="' + esc(s.short) + '">' : '<span class="ph">' + svg("icecream") + '</span>';
      return '<li class="stop' + (checked ? ' checked' : '') + (s.bonus ? ' bonus' : '') + '" data-id="' + s.id + '">' +
        '<button class="stampbtn" data-toggle="' + s.id + '" aria-pressed="' + checked + '" aria-label="' + (checked ? 'Remove stamp for ' : 'Stamp ') + esc(s.short) + '">' + stampSvg(s.id, checked) + '<span class="stamp-hint">' + (checked ? 'Stamped' : 'Tap to stamp') + '</span></button>' +
        '<div class="sbody" data-open="' + s.id + '"><div class="snum">' + (s.bonus ? '★ Ice Cream Crawl · Bonus Stop' : 'Stop 0' + s.crawl) + '</div><div class="snm">' + esc(s.passportName || s.name) + '</div><div class="smeta">' + esc(s.address) + ' · ' + esc(s.time) + '</div><div class="sthumb-mini">' + thumb + '</div></div>' +
        '</li>';
    };
    stopsEl.innerHTML = crawlStops.map(row).join("") +
      (bonusStops.length ? '<li class="bonus-divider" aria-hidden="true"><span>Bonus Stop</span></li>' + bonusStops.map(row).join("") : '');
    const n = crawlStops.filter(s => crawl.includes(s.id)).length;
    const b = bonusStops.filter(s => crawl.includes(s.id)).length;
    document.getElementById("progressFill").style.width = (n / 5 * 100) + "%";
    document.getElementById("progressFill").classList.toggle("complete", n === 5);
    document.getElementById("progressLabel").textContent = n + " of 5";
    const dots = document.getElementById("ppDots");
    if (dots) [...dots.children].forEach((d, i) => d.classList.toggle("on", i < n));
    const bb = document.getElementById("bonusBadge"); if (bb) { bb.hidden = !b; }
    document.getElementById("crawlMini").textContent = n === 5 ? "Complete · 5 of 5" : "Passport · " + n + " of 5";
    const mini2 = document.getElementById("qaCrawlCount"); if (mini2) mini2.textContent = n + "/5";
    document.getElementById("celebrate").hidden = n !== 5;
    const celBonus = document.getElementById("celBonus"); if (celBonus) celBonus.hidden = !(n === 5 && b);
    return n;
  }
  function toggleCrawl(id) {
    const was = crawlStops.filter(s => crawl.includes(s.id)).length;
    const adding = !crawl.includes(id);
    if (adding) crawl.push(id); else crawl = crawl.filter(x => x !== id);
    saveCrawl();
    if (adding && !visited.includes(id)) { visited.push(id); saveArr(VIS_KEY, visited); }
    if (!adding && visited.includes(id)) { visited = visited.filter(x => x !== id); saveArr(VIS_KEY, visited); }
    const n = renderPassport();
    refreshMarkers();
    renderList();
    if (adding) {
      const el = stopsEl.querySelector('.stop[data-id="' + id + '"] .pstamp');
      if (el) { el.classList.remove("slam"); void el.getBoundingClientRect(); el.classList.add("slam"); }
    }
    if (n === 5 && was < 5) { confetti(); passport.classList.add("won"); }
    emitChange();
  }
  stopsEl?.addEventListener("click", e => {
    const t = e.target.closest("[data-toggle]");
    if (t) { toggleCrawl(t.dataset.toggle); return; }
    const o = e.target.closest("[data-open]");
    if (o) { closePassport(); if (view !== "map") setView("map"); openSheet(o.dataset.open); }
  });
  function openPassport() {
    closeSheet();
    renderPassport();
    passport.hidden = false;
    requestAnimationFrame(() => passport.classList.add("show"));
  }
  function closePassport() {
    if (passport.hidden) return;
    passport.classList.remove("show");
    const rc = document.getElementById("resetConfirm"); if (rc) rc.hidden = true;
    setTimeout(() => { passport.hidden = true; }, 300);
  }
  document.getElementById("crawlBtn")?.addEventListener("click", openPassport);
  document.getElementById("passportClose")?.addEventListener("click", closePassport);
  passport?.addEventListener("click", e => { if (e.target === passport) closePassport(); });
  document.getElementById("crawlReset")?.addEventListener("click", () => {
    const rc = document.getElementById("resetConfirm");
    if (rc) { rc.hidden = false; rc.querySelector("[data-reset-yes]").focus(); }
    else { crawl = []; saveCrawl(); renderPassport(); refreshMarkers(); }
  });
  const resetConfirm = document.getElementById("resetConfirm");
  if (resetConfirm) {
    resetConfirm?.addEventListener("click", e => {
      if (e.target.closest("[data-reset-yes]")) {
        const ids = crawl.slice();
        crawl = []; saveCrawl();
        visited = visited.filter(x => !ids.includes(x)); saveArr(VIS_KEY, visited);
        resetConfirm.hidden = true; passport.classList.remove("won");
        renderPassport(); refreshMarkers(); renderList(); emitChange();
        toast("Ice Cream Crawl reset — happy exploring!");
      } else if (e.target.closest("[data-reset-no]")) { resetConfirm.hidden = true; }
    });
  }

  function confetti() {
    const box = document.getElementById("confetti");
    const colors = ["#A68952", "#C2557A", "#1B2A3D", "#C9B184", "#3E7A55", "#fff"];
    box.innerHTML = "";
    for (let i = 0; i < 70; i++) {
      const el = document.createElement("i");
      el.style.left = Math.random() * 100 + "%";
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
      el.style.animationDelay = (Math.random() * 0.6) + "s";
      el.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      box.appendChild(el);
    }
    setTimeout(() => { box.innerHTML = ""; }, 5000);
  }

  /* ---------- init ---------- */
  renderChips();
  renderList();
  renderSubBar();
  renderPassport();
  map.setView([HOME.lat, HOME.lng], 15);
  initialView(false);
  refreshMarkers();
  setTimeout(() => { measureHomeLabel(); refreshMarkers(); }, 300);
  map.on("zoomend moveend", declutter);
  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { map.invalidateSize(); declutter(); }, 150); });

  // Deep link: ?spot=fullcircle or ?crawl=1 or ?cat=walkable or ?view=list
  const q = new URLSearchParams(location.search);
  const qc = ALIAS[q.get("cat")] || q.get("cat");
  if (qc && CATS.some(c => c.id === qc)) setCat(qc);
  if (q.get("view") === "list") setView("list");
  if (q.get("spot") && byId[q.get("spot")]) setTimeout(() => openSheet(q.get("spot")), 500);
  if (q.get("crawl") === "1") setTimeout(openPassport, 400);

  /* ---------- v3 instant search ---------- */
  const searchInput = document.getElementById("mapSearch");
  const searchClear = document.getElementById("mapSearchClear");
  const searchStatus = document.getElementById("mapSearchStatus");
  function applySearch() {
    searchQuery = searchInput ? searchInput.value : "";
    const q = searchQuery.trim();
    if (searchClear) searchClear.hidden = !q;
    refreshMarkers();
    renderList();
    const n = filtered().length;
    if (searchStatus) {
      searchStatus.hidden = !q;
      searchStatus.innerHTML = n
        ? '<span><b>' + n + '</b> ' + (n === 1 ? "place matches" : "places match") + ' “' + esc(q) + '”</span>'
        : '<span>No places match “' + esc(q) + '”</span><button type="button" data-search-reset>Reset</button>';
    }
    if (selectedId && selectedId !== "home" && byId[selectedId] && !inView(byId[selectedId])) closeSheet();
    if (view === "map") { if (q) fitSpots(filtered(), { bottom: 100 }); else if (activeCat === "all") initialView(true); else fitSpots(filtered(), { bottom: 100 }); }
  }
  function clearSearch() {
    if (searchInput) searchInput.value = "";
    applySearch();
  }
  if (searchInput) {
    searchInput.addEventListener("input", applySearch);
    searchInput.addEventListener("keydown", e => { if (e.key === "Escape") { clearSearch(); searchInput.blur(); } if (e.key === "Enter") searchInput.blur(); });
  }
  if (searchClear) searchClear.addEventListener("click", () => { clearSearch(); if (searchInput) searchInput.focus(); });
  document.addEventListener("click", e => { if (e.target.closest("[data-search-reset]")) clearSearch(); });

  /* ---------- v3 Restaurants shortcuts (hero + sticky nav) ---------- */
  function openRestaurants() {
    clearSearch();
    setCat("restaurants");
    const appEl = document.getElementById("app");
    if (appEl) window.scrollTo({ top: Math.max(0, appEl.getBoundingClientRect().top + window.scrollY - 4), behavior: "smooth" });
    setTimeout(() => map.invalidateSize(), 350);
  }
  ["qaRestaurants", "navRestaurants"].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.addEventListener("click", e => { e.preventDefault(); openRestaurants(); });
  });

  window.FC_CONFETTI = confetti;
  window.FC = { map, markers, openSheet, closeSheet, setCat, setView, openPassport, closePassport, refreshMarkers, renderList, renderPassport,
    toggleFav, toggleVisited, isFav, isVisited, getFavs: () => favs.slice(), getVisited: () => visited.slice(), getCrawl: () => crawl.slice(),
    getCat: () => activeCat, byId, svg, esc, toast, directions, SPOTS, HOME, setWinterSub: (id) => window.FC_setWinterSub(id), getWinterSub: () => winterSub };
})();
