/* Four Creeks Retreat · v2 — editorial guide, Surprise Me, Plan My Day, Saved Favorites */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const META = window.FC_CAT_META;
  const byId = FC.byId;
  const esc = FC.esc, svg = FC.svg;
  const $ = id => document.getElementById(id);

  /* extra illustrated icons */
  const X = {
    flag: '<path d="M5 3v18M5 4h11l-2.5 4L16 12H5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
    rain: '<path d="M7 15.5a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 8.2a3.7 3.7 0 0 1 .3 7.3z"/><path d="M8.5 18.5 7.7 21M12 18.5l-.8 2.5M15.5 18.5l-.8 2.5"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 5-0 11M15 4l-3 5"/>',
    family: '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><path d="M4 20v-5a4 4 0 0 1 8 0v5M12 20v-5a4 4 0 0 1 8 0v5"/>',
    sunset: '<path d="M3 18h18M6 18a6 6 0 0 1 12 0"/><path d="M12 5v3M5 9l1.8 1.5M19 9l-1.8 1.5M2.5 21h19"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2.5L15 21M8.5 12.5 11 9l3 1 2 3M11 9l1 6"/>',
    fish: '<path d="M3 12c3-4.5 7-6.5 11-6.5 3.5 0 6 2.5 7 6.5-1 4-3.5 6.5-7 6.5-4 0-8-2-11-6.5z"/><path d="M3 12 1.5 8.5M3 12l-1.5 3.5"/>',
    wine: '<path d="M7 3h10l-.6 6.2A4.4 4.4 0 0 1 12 13a4.4 4.4 0 0 1-4.4-3.8z"/><path d="M12 13v7M8.5 20.5h7"/>',
    icecream: '<path d="M8 10a4 4 0 0 1 8 0z"/><path d="M7.5 10h9L12 21z"/>',
    sunflower: '<circle cx="12" cy="9" r="2.6"/><path d="M12 6.4c-.6-1.6.6-3 .6-3s1.2 1.4.6 3M12 11.6c-.6 1.6.6 3 .6 3s1.2-1.4.6-3M9.4 9c-1.6-.6-3 .6-3 .6s1.4 1.2 3 .6M14.6 9c1.6-.6 3 .6 3 .6s-1.4 1.2-3 .6M10.2 7.2C8.9 6.2 7.2 6.8 7.2 6.8s.6 1.7 2 2M13.8 10.8c1.3 1 3 .4 3 .4s-.6-1.7-2-2M13.8 7.2c1.3-1 3-.4 3-.4s-.6 1.7-2 2M10.2 10.8c-1.3 1-3 .4-3 .4s.6-1.7 2-2"/><path d="M12 14.5V21M12 17.5c-1.8 0-3.2-1-3.6-2.4 1.7-.3 3.1.6 3.6 2.4zM12 18.8c1.8 0 3.2-1 3.6-2.4-1.7-.3-3.1.6-3.6 2.4z"/>',
    tree: '<path d="M12 3 6.5 11h3L5 17h14l-4.5-6h3z"/><path d="M12 17v4"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    wave: '<path d="M2 9c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/><path d="M2 14c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/><path d="M2 19c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-1.8 5-1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    nav: '<path d="M12 3 20 20l-8-4-8 4z"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    spark: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'
  };
  const xsvg = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (X[n] || X.compass) + '</svg>';
  document.querySelectorAll(".k-ico[data-ico]").forEach(el => { el.innerHTML = xsvg(el.dataset.ico); });

  const app = $("app");
  function scrollToMap() {
    const y = app.getBoundingClientRect().top + window.scrollY - 0;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  function jumpToSpot(id) {
    if (id === "passport") { FC.openPassport(); return; }
    const s = byId[id]; if (!s) return;
    scrollToMap();
    // make sure the pin is visible under current filter
    if (id !== "home" && s.scope && FC.getCat() !== s.scope && !(FC.getCat() === "favorites" && FC.isFav(id))) FC.setCat(s.scope);
    else if (id !== "home" && FC.getCat() !== "all") {
      const cat = FC.getCat();
      const visible = cat === "walkable" ? s.walkable : cat === "favorites" ? FC.isFav(id) : (s.cats.includes(cat) || (s.tags || []).includes(cat));
      if (!visible) FC.setCat("all");
    }
    FC.setView("map");
    setTimeout(() => {
      FC.map.flyTo([s.lat, s.lng], Math.max(FC.map.getZoom(), 15), { duration: 0.7 });
      FC.openSheet(id);
    }, 350);
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-jump-spot]");
    if (!t) return;
    if (e.target.closest("a")) return; // direction links inside cards
    e.preventDefault();
    jumpToSpot(t.dataset.jumpSpot);
  });

  /* ---------- guide cards ---------- */
  function tipcard(it) {
    return '<div class="gcard tipcard"><div class="gimg"><img loading="lazy" src="images/four-creeks-home.jpg" alt="Sunflowers in bloom">' + '<span class="gtag pick">' + esc(it.badge || "Local tip") + '</span></div>' +
      '<div class="gbody"><div class="gnm">' + esc(it.title) + '</div><div class="gwhy">' + esc(it.why) + '</div>' +
      '<div class="gmeta"><span>' + esc(it.meta || "") + '</span><span class="go tipnote">Kim’s local tip</span></div></div></div>';
  }
  function marks(id) {
    let h = "";
    if (FC.isFav(id)) h += '<span class="fav">' + xsvg("heart") + '</span>';
    if (FC.isVisited(id)) h += '<span class="vis">' + xsvg("check") + '</span>';
    return h ? '<span class="gmarks">' + h + '</span>' : "";
  }
  function gcard(id, why, badge) {
    if (id === "passport") {
      return '<button class="gcard" type="button" data-jump-spot="passport"><div class="gimg"><img loading="lazy" src="images/castle-zims.jpg" alt="Ice Cream Crawl Passport">' + '<span class="gtag">Seasonal · May–Sept</span></div>' +
        '<div class="gbody"><div class="gnm">Ice Cream Crawl Passport</div><div class="gseason"><span class="season-pill is-seasonal">⚠ Seasonal · Closes for Winter (May–Sept)</span></div><div class="gwhy">' + esc(why) + '</div><div class="gmeta"><span>5 stands + Sara’s</span><span class="go">Open passport ' + xsvg("arrow") + '</span></div></div></button>';
    }
    const s = byId[id]; if (!s) return "";
    const m = META[s.primary] || META.parks;
    const img = s.photo
      ? '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.short || s.name) + '"><span class="gtag' + (badge ? ' pick' : '') + '">' + esc(badge || m.label) + '</span>' + (s.price ? '<span class="gimg-price">' + esc(s.price) + '</span>' : '') + marks(id) + '</div>'
      : '<div class="gimg ill" style="--c:' + m.color + '">' + svg(m.icon) + '<span class="gtag' + (badge ? ' pick' : '') + '">' + esc(badge || m.label) + '</span>' + marks(id) + '</div>';
    return '<button class="gcard" type="button" data-jump-spot="' + id + '">' + img +
      '<div class="gbody"><div class="gnm">' + esc(s.short || s.name) + '</div>' + (window.FC_SEASON_PILL && s.season ? '<div class="gseason">' + window.FC_SEASON_PILL(s, "in-gcard") + '</div>' : '') + '<div class="gwhy">' + esc(why || s.desc) + '</div>' +
      '<div class="gmeta"><span>' + esc(s.time) + ' from home</span><span class="go">View on map ' + xsvg("arrow") + '</span></div></div></button>';
  }
  function renderSections() {
    const host = $("guideSections");
    host.innerHTML = (window.FC_SECTIONS || []).filter(sec => sec.id !== "datenight").map(sec =>
      '<section class="gsec" id="sec-' + sec.id + '" aria-labelledby="t-' + sec.id + '">' +
      '<div class="gsec-head"><div class="gsec-kicker"><span class="k-ico">' + xsvg(sec.icon) + '</span>' + esc(sec.kicker) + '</div>' +
      '<h2 id="t-' + sec.id + '">' + esc(sec.title) + '</h2><p>' + esc(sec.intro) + '</p></div>' +
      '<div class="hscroll">' + sec.items.map(it => it.tip ? tipcard(it) : gcard(it.id, it.why, it.badge)).join("") + '</div></section>'
    ).join("");
  }

  /* ---------- scenic drives ---------- */
  function sceneSvg(kind) {
    if (kind === "wine") return '<svg class="scene" viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 70c60-30 120-30 190-8s140 10 210-14v62H0z" fill="rgba(255,255,255,.10)"/><g fill="none" stroke="rgba(211,183,126,.75)" stroke-width="1.4">' +
      Array.from({ length: 9 }, (_, i) => '<path d="M' + (10 + i * 45) + ' 104c10-14 20-26 34-34"/>').join("") +
      '<path d="M0 80c80-8 160 4 240-6s120-8 160-4"/></g><circle cx="330" cy="32" r="14" fill="rgba(255,255,255,.18)"/></svg>';
    if (kind === "icecream") return '<svg class="scene" viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 62c70-10 130 6 210-4s130-10 190-2v54H0z" fill="rgba(255,255,255,.10)"/><path d="M0 84c60-12 120 8 200-2s140-10 200 0" fill="none" stroke="rgba(211,183,126,.8)" stroke-width="2" stroke-dasharray="10 8"/><circle cx="70" cy="30" r="13" fill="rgba(255,255,255,.18)"/></svg>';
    return '<svg class="scene" viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 50h400v60H0z" fill="rgba(255,255,255,.08)"/><g fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.4"><path d="M0 66c25-6 50-6 75 0s50 6 75 0 50-6 75 0 50 6 75 0 50-6 75 0 25 3 25 3"/><path d="M0 80c25-6 50-6 75 0s50 6 75 0 50-6 75 0 50 6 75 0 50-6 75 0 25 3 25 3"/><path d="M0 94c25-6 50-6 75 0s50 6 75 0 50-6 75 0 50 6 75 0 50-6 75 0 25 3 25 3"/></g><circle cx="320" cy="28" r="15" fill="rgba(211,183,126,.55)"/></svg>';
  }
  function renderDrives() {
    const el = $("sec-drives");
    el.innerHTML = '<div class="gsec-head"><div class="gsec-kicker"><span class="k-ico">' + xsvg("compass") + '</span>Day trips worth the drive</div>' +
      '<h2 id="drivesTitle">Take the Scenic Route</h2><p>Three scenic drives from Four Creeks Retreat, each with verified stops along the way. Tap a stop to see its card.</p></div>' +
      '<div class="drives">' + (window.FC_DRIVES || []).map(d =>
        '<article class="drive"><div class="drive-art">' + sceneSvg(d.icon) + '<span class="d-ico">' + xsvg(d.icon) + '</span></div>' +
        '<div class="drive-body"><h3>' + esc(d.title) + '</h3><div class="dsub">' + esc(d.sub) + '</div><p>' + esc(d.text) + '</p>' +
        '<div class="drive-stops">' + d.stops.map((id, i) => { const s = byId[id]; return s ? '<button class="dstop" type="button" data-jump-spot="' + id + '"><i>' + (i + 1) + '</i>' + esc(s.short || s.name) + '</button>' : ""; }).join("") + '</div>' +
        '<div class="drive-links"><a class="apple" href="' + d.a + '" target="_blank" rel="noopener">' + xsvg("nav") + 'Apple Maps</a>' +
        '<a class="google" href="' + d.g + '" target="_blank" rel="noopener">' + xsvg("pin") + 'Google Maps</a></div></div></article>'
      ).join("") + '</div>';
  }

  /* ---------- happenings ---------- */
  function renderHaps() {
    const el = $("sec-happenings");
    el.innerHTML = '<div class="gsec-head"><div class="gsec-kicker"><span class="k-ico">' + xsvg("star") + '</span>Through the seasons</div>' +
      '<h2 id="hapTitle">Seasonal Guide &amp; Winter Closures</h2><p>Plan around Lake Erie’s four seasons — what closes for the winter, when the steelhead run in Elk Creek, summer-only favorites, and fall wine harvest.</p></div>' +
      '<div class="hap-note">' + xsvg("info") + '<span><b>Seasonal highlights — check local event calendars for exact current dates.</b> Dates shift from year to year, so confirm before planning around them.</span></div>' +
      '<div class="haps">' + (window.FC_HAPPENINGS || []).map(h =>
        '<article class="hap"><div class="h-ico">' + xsvg(h.icon) + '</div><div><h3>' + esc(h.title) + '</h3><span class="when">' + esc(h.when) + '</span><p>' + esc(h.text) + '</p>' +
        (h.spot && byId[h.spot] ? '<button class="hlink" type="button" data-jump-spot="' + h.spot + '">See ' + esc(byId[h.spot].short || byId[h.spot].name) + ' on the map →</button>' : '') +
        '</div></article>').join("") + '</div>';
  }

  /* ---------- Plan My Day ---------- */
  const PLANS = window.FC_PLANS || [];
  let vibe = null;
  try { vibe = localStorage.getItem("sandandstay_four_creeks_plan_v1"); } catch (e) {}
  if (!PLANS.some(p => p.id === vibe)) vibe = PLANS[0] && PLANS[0].id;
  function renderVibes() {
    $("vibes").innerHTML = PLANS.map(p => '<button class="vibe' + (p.id === vibe ? ' active' : '') + '" role="tab" aria-selected="' + (p.id === vibe) + '" data-vibe="' + p.id + '">' + xsvg(p.icon) + esc(p.title) + '</button>').join("");
  }
  function routeLinks(p) {
    const ids = [];
    p.steps.forEach(st => { if (ids[ids.length - 1] !== st.id) ids.push(st.id); });
    const pts = ids.map(id => byId[id]).filter(Boolean);
    const dest = pts[pts.length - 1];
    const mids = pts.slice(0, -1);
    const o = FC.HOME.lat + "," + FC.HOME.lng;
    const g = "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + dest.lat + "," + dest.lng +
      (mids.length ? "&waypoints=" + mids.map(s => s.lat + "," + s.lng).join("%7C") : "") + "&travelmode=driving";
    const a = "https://maps.apple.com/?saddr=" + o + "&daddr=" + pts.map(s => s.lat + "," + s.lng).join("+to:") + "&dirflg=d";
    return { g, a };
  }
  function renderPlan() {
    const p = PLANS.find(x => x.id === vibe); if (!p) return;
    const rl = routeLinks(p);
    $("planOut").innerHTML =
      '<div class="plan-title"><div class="pt-k">Your day · ' + esc(p.title) + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.blurb) + '</p></div>' +
      '<ol class="timeline">' + p.steps.map((st, i) => {
        const s = byId[st.id]; if (!s) return "";
        const m = META[s.primary] || META.parks;
        const d = FC.directions(s);
        const img = s.photo ? '<div class="timg"><img loading="lazy" src="' + s.photo + '" alt=""></div>' : '<div class="timg ill" style="--c:' + m.color + '">' + svg(m.icon) + '</div>';
        return '<li class="tstep"><div class="slot">' + esc(st.slot) + '</div><div class="node"><span>' + (i + 1) + '</span></div>' +
          '<div class="tcard" role="button" tabindex="0" data-jump-spot="' + s.id + '">' + img +
          '<div class="tbody"><div class="tnm">' + esc(s.short || s.name) + (FC.isVisited(s.id) ? '<span class="vi" title="Visited">' + xsvg("check") + '</span>' : '') + (FC.isFav(s.id) ? '<span class="fv" title="Favorite">' + xsvg("heart") + '</span>' : '') + '</div>' +
          '<div class="tleg">' + esc(st.leg) + '</div><div class="ttip">' + esc(st.tip) + '</div></div>' +
          '<div class="tdir"><a href="' + d.apple + '" target="_blank" rel="noopener" aria-label="Apple Maps directions to ' + esc(s.short || s.name) + '">' + xsvg("nav") + '</a>' +
          '<a href="' + d.google + '" target="_blank" rel="noopener" aria-label="Google Maps directions to ' + esc(s.short || s.name) + '">' + xsvg("pin") + '</a></div></div></li>';
      }).join("") + '</ol>' +
      '<div class="plan-actions"><a class="pa-btn primary" href="' + rl.g + '" target="_blank" rel="noopener">' + xsvg("pin") + 'Full route in Google Maps</a>' +
      '<a class="pa-btn" href="' + rl.a + '" target="_blank" rel="noopener">' + xsvg("nav") + 'Apple Maps</a>' +
      '<button class="pa-btn" type="button" id="planShowMap">' + xsvg("compass") + 'Show these stops on the map</button></div>' +
      '<p class="plan-note">Travel times are approximate and hours vary by season — tap any stop for details, and check ahead for seasonal closures.</p>';
  }
  $("vibes")?.addEventListener("click", e => {
    const b = e.target.closest("[data-vibe]"); if (!b) return;
    vibe = b.dataset.vibe;
    try { localStorage.setItem("sandandstay_four_creeks_plan_v1", vibe); } catch (err) {}
    renderVibes(); renderPlan();
    b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });
  $("planOut")?.addEventListener("click", e => {
    if (!e.target.closest("#planShowMap")) return;
    const p = PLANS.find(x => x.id === vibe);
    FC.setCat("all"); FC.setView("map");
    const pts = p.steps.map(st => byId[st.id]).filter(Boolean).map(s => [s.lat, s.lng]);
    pts.push([FC.HOME.lat, FC.HOME.lng]);
    scrollToMap();
    setTimeout(() => { FC.closeSheet(); FC.map.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 15 }); }, 400);
  });
  $("planOut")?.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".tcard")) { e.preventDefault(); jumpToSpot(e.target.dataset.jumpSpot); }
  });

  /* ---------- Saved ---------- */
  let savedTab = "fav";
  function renderSaved() {
    const favs = FC.getFavs().filter(id => byId[id]);
    const vis = FC.getVisited().filter(id => byId[id]);
    $("savedFavN").textContent = favs.length;
    $("savedVisN").textContent = vis.length;
    $("qaFavCount").textContent = favs.length;
    const ids = savedTab === "fav" ? favs : vis;
    const grid = $("savedGrid");
    if (!ids.length) {
      grid.innerHTML = '<div class="saved-empty">' + (savedTab === "fav" ? "No favorites yet. Open any place and tap <b>Save favorite</b> to keep it here." : "Nothing marked visited yet. Open any place and tap <b>Mark visited</b> after you go.") + '</div>';
    } else {
      grid.innerHTML = ids.map(id => gcard(id)).join("");
    }
  }
  document.querySelector(".saved-tabs")?.addEventListener("click", e => {
    const b = e.target.closest("[data-saved]"); if (!b) return;
    savedTab = b.dataset.saved;
    document.querySelectorAll(".stab").forEach(x => { const on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-selected", String(on)); });
    renderSaved();
  });

  /* ---------- Surprise Me ---------- */
  let lastPick = null;
  function surprise() {
    const pool = FC.SPOTS.filter(s => s.id !== "niagara" && s.scope !== "emergency");
    let cands = pool.filter(s => !FC.isVisited(s.id) && s.id !== lastPick);
    if (!cands.length) cands = pool.filter(s => s.id !== lastPick);
    // weight toward local favorites: walkable and photographed spots a bit more likely
    const weighted = [];
    cands.forEach(s => { const w = 1 + (s.walkable ? 1 : 0) + (s.photo ? 1 : 0) + (FC.isFav(s.id) ? 1 : 0); for (let i = 0; i < w; i++) weighted.push(s); });
    const pick = weighted[Math.floor(Math.random() * weighted.length)];
    lastPick = pick.id;
    const ov = $("surprise"), nm = $("surpriseName");
    ov.hidden = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    const shuffle = reduce ? null : setInterval(() => { nm.textContent = cands[Math.floor(Math.random() * cands.length)].short || ""; n++; }, 90);
    scrollToMap();
    setTimeout(() => {
      if (shuffle) clearInterval(shuffle);
      nm.textContent = pick.short || pick.name;
      setTimeout(() => {
        ov.hidden = true;
        FC.setView("map");
        if (FC.getCat() !== "all") FC.setCat("all");
        FC.map.flyTo([pick.lat, pick.lng], 15, { duration: 0.8 });
        setTimeout(() => FC.openSheet(pick.id), 500);
      }, 900);
    }, reduce ? 100 : 1000);
  }

  /* ---------- quick actions ---------- */
  $("qaSurprise")?.addEventListener("click", surprise);
  $("qaPassport")?.addEventListener("click", () => FC.openPassport());
  $("qaPlan")?.addEventListener("click", () => $("plan").scrollIntoView({ behavior: "smooth", block: "start" }));
  $("qaSaved")?.addEventListener("click", () => $("saved").scrollIntoView({ behavior: "smooth", block: "start" }));

  /* ---------- guide nav ---------- */
  const nav = $("guideNav");
  nav?.addEventListener("click", e => {
    const a = e.target.closest("a[data-jump]"); if (!a) return;
    e.preventDefault();
    const id = a.dataset.jump;
    if (id === "explore") { scrollToMap(); return; }
    const el = $("sec-" + id.replace(/^sec-/, "")) || $(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const navLinks = Array.from(nav.querySelectorAll("a[data-jump]"));
  function spy() {
    const y = window.scrollY + 90;
    let cur = "explore";
    if (app.getBoundingClientRect().bottom + window.scrollY < y) {
      navLinks.forEach(a => {
        const id = a.dataset.jump; if (id === "explore") return;
        const el = $(id); if (el && el.offsetTop <= y) cur = id;
      });
    }
    navLinks.forEach(a => a.classList.toggle("active", a.dataset.jump === cur));
  }
  window.addEventListener("scroll", () => { spy(); }, { passive: true });

  /* ---------- refresh on changes ---------- */
  function refreshAll() {
    renderSections(); renderPlan(); renderSaved();
    const n = FC.getCrawl().filter(id => byId[id] && byId[id].crawl).length;
    if ($("qaCrawlCount")) $("qaCrawlCount").textContent = n + "/5";
  }
  document.addEventListener("fc:change", refreshAll);

  renderSections(); renderDrives(); renderHaps(); renderVibes(); renderPlan(); renderSaved();
  FC.renderPassport();
  spy();

  // deep links: #plan, #saved, #sec-...
  if (location.hash && location.hash.length > 1) {
    const el = $(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 600);
  }
  // map size may change because the stage is no longer full-screen
  setTimeout(() => { FC.map.invalidateSize(); FC.refreshMarkers(); }, 200);

  window.FC2 = { surprise, jumpToSpot, renderPlan };
})();
