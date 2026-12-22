/* Four Creeks Retreat · "When are you visiting?" visit-date / season filter (Sand and Stay)
   - Adds verified openMonths (1–12) + bestSeasons to every spot.
   - Season pills + synced month dropdown, persisted in localStorage.
   - Hides spots that are closed for the chosen month/season across guide cards, category counts,
     search results, map pins, list view, Plan My Day picker and Surprise Me. */
(function () {
  "use strict";
  var SPOTS = window.FC_SPOTS || [];
  var ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  var KEY = "sandandstay_four_creeks_visit_v1";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var SEASONS = {
    winter: { label: "Winter", range: "Dec–Mar", months: [12, 1, 2, 3] },
    spring: { label: "Spring", range: "Apr–May", months: [4, 5] },
    summer: { label: "Summer", range: "Jun–Aug", months: [6, 7, 8] },
    fall:   { label: "Fall",   range: "Sep–Nov", months: [9, 10, 11] }
  };
  var SEASON_ORDER = ["winter", "spring", "summer", "fall"];
  function seasonOfMonth(m) { return m === 12 || m <= 3 ? "winter" : m <= 5 ? "spring" : m <= 8 ? "summer" : "fall"; }

  /* ---------- Verified seasonal windows (from the guide's own verified season / when text, PR #26 & #28) ----------
     godfrey     Memorial Day weekend – New Year’s; closed January until Memorial Day weekend  → May–Dec
     castle      early May – early October (2026: opened May 8, last day Oct 3)              → May–Oct
     creamland   spring through early fall; closed for the winter                            → Mar–Oct
     whiteturkey Mother’s Day weekend – Labor Day / late September                           → May–Sep
     saras       April 1 – late September (closed Oct 1, 2026; reopens April 1, 2027)         → Apr–Sep
     waldameer   opens in May (2027 season begins May 8); 2026 season ended Labor Day, Sep 7  → May–Sep
     avalanche   AvalancheXpress 2026/27 season Nov 20, 2026 – Mar 7, 2027                    → Nov–Mar
     flo         public skating November 20 – February 28                                     → Nov–Feb
     peak        ski & tubing season (2025–26 opened Dec 6), snow-dependent                   → Dec–Mar
     otters      OHL regular-season home games, roughly September – March (2026 opener Sep 26) → Sep–Mar
     Everything else is open year-round (parks, creeks, shops, dining). Girard Borough Park is open
     year-round; only its pool is summer-only, so the spot stays visible. */
  var OPEN = {
    godfrey: [5, 6, 7, 8, 9, 10, 11, 12],
    castle: [5, 6, 7, 8, 9, 10],
    creamland: [3, 4, 5, 6, 7, 8, 9, 10],
    whiteturkey: [5, 6, 7, 8, 9],
    saras: [4, 5, 6, 7, 8, 9],
    waldameer: [5, 6, 7, 8, 9],
    avalanche: [11, 12, 1, 2, 3],
    flo: [11, 12, 1, 2],
    peak: [12, 1, 2, 3],
    otters: [9, 10, 11, 12, 1, 2, 3],
    sunflowers: [7, 8, 9],
    /* Girard Borough Pool: summer season early June – late August (the spot is pitched as the
       pool, so it is hidden outside summer so winter guests aren't pitched the outdoor pool). */
    pool: [6, 7, 8]
  };
  /* Concise "closed" labels — shown ONLY on spots that actually close seasonally. */
  var CLOSED_LABEL = {
    godfrey: "Closed Jan – Memorial Day",
    castle: "Closed Nov – April",
    creamland: "Closed Nov – Feb",
    whiteturkey: "Closed Oct – April",
    saras: "Closed Oct – March",
    waldameer: "Closed Oct – April",
    avalanche: "Closed Apr – Oct",
    flo: "Closed Mar – Oct",
    peak: "Closed Apr – Nov",
    otters: "Closed Apr – Aug",
    sunflowers: "Closed Oct – June",
    pool: "Pool closed Sep – May"
  };
  var BEST = {
    godfrey: ["summer", "fall"], castle: ["summer"], creamland: ["spring", "summer"], whiteturkey: ["summer"],
    saras: ["summer"], waldameer: ["summer"], avalanche: ["winter"], flo: ["winter"], peak: ["winter"],
    otters: ["winter"],
    elkbridge: ["fall", "winter", "spring"], waterworks: ["fall", "winter", "spring"], lowerelk: ["fall", "winter", "spring"],
    walnut: ["summer", "fall"], folly: ["fall", "winter", "spring"], poorrichard: ["fall", "winter", "spring"],
    presque: ["summer", "spring", "fall"], eriebluffs: ["spring", "fall", "summer"], lecpark: ["summer", "fall"],
    pool: ["summer"], pleasant: ["winter", "fall", "spring"], splash: ["winter", "spring", "fall"],
    westway: ["winter"], maritime: ["winter", "spring", "fall"], hagen: ["winter", "spring", "fall"],
    mamabears: ["winter", "spring", "summer", "fall"], westside: ["winter", "fall"], niagara: ["summer", "fall"],
    mazza: ["fall", "summer"], southshore: ["fall", "summer"], fullcircle: ["winter", "fall"],
    twistedelk: ["winter", "fall"], olivers: ["winter", "summer", "fall"]
  };
  SPOTS.forEach(function (s) {
    s.openMonths = (OPEN[s.id] || ALL).slice();
    s.seasonalClosure = !!OPEN[s.id];
    s.bestSeasons = (BEST[s.id] || SEASON_ORDER.filter(function (k) {
      return SEASONS[k].months.some(function (m) { return s.openMonths.indexOf(m) >= 0; });
    })).slice();
  });

  /* Winter spots live in their natural categories (Parks & Lake / Family / Beaches & Outdoors);
     the redundant "Winter & Year-Round" category is removed — the visit picker handles seasonality. */
  SPOTS.forEach(function (s) {
    if (s.primary === "winter") s.primary = "parks";
    if (s.scope === "winter") delete s.scope;
    if (s.id === "sunflowers") { var tg = s.tags = s.tags || []; ["outdoors", "family"].forEach(function (x) { if (tg.indexOf(x) < 0) tg.push(x); }); }
  });
  (function () {
    var C = window.FC_CATEGORIES || [];
    for (var i = C.length - 1; i >= 0; i--) if (C[i].id === "winter") C.splice(i, 1);
  })();
  var byId = {};
  SPOTS.forEach(function (s) { byId[s.id] = s; });

  /* ---------- State ---------- */
  var state = { season: "all", month: 0, showClosed: false };
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (raw && typeof raw === "object") {
      if (raw.season === "all" || SEASONS[raw.season]) state.season = raw.season;
      var m = Number(raw.month);
      if (m >= 1 && m <= 12) { state.month = m; state.season = seasonOfMonth(m); }
      state.showClosed = !!raw.showClosed;
    }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function active() { return state.season !== "all"; }
  function monthsInScope() { return state.month ? [state.month] : (SEASONS[state.season] ? SEASONS[state.season].months : ALL); }
  /* A spot is "open" for a month if that month is in openMonths.
     For a season: open if it is open in at least half of the season's months
     (so e.g. Godfrey Run, open only in December, counts as closed for Winter overall,
     while Sara’s, open in April and May, counts as open for Spring). A chosen month is exact. */
  function isOpenFor(s, st) {
    st = st || state;
    if (!s || !s.openMonths) return true;
    if (st.season === "all" && !st.month) return true;
    if (st.month) return s.openMonths.indexOf(st.month) >= 0;
    var ms = SEASONS[st.season].months;
    var n = ms.filter(function (m) { return s.openMonths.indexOf(m) >= 0; }).length;
    return n * 2 >= ms.length;
  }
  function visible(s) { return !active() || state.showClosed || isOpenFor(s); }
  function visibleId(id) { if (id === "passport") return passportVisible(); var s = byId[id]; return !s || visible(s); }
  var CRAWL_IDS = ["mamabears", "godfrey", "castle", "creamland", "whiteturkey"];
  function crawlOpenCount() { return CRAWL_IDS.filter(function (id) { return byId[id] && isOpenFor(byId[id]); }).length; }
  function passportVisible() { return !active() || crawlOpenCount() >= 3; }
  function label() { return state.month ? MONTHS[state.month - 1] : (SEASONS[state.season] ? SEASONS[state.season].label : "All Year"); }
  function closedList() { return active() ? SPOTS.filter(function (s) { return !isOpenFor(s); }) : []; }

  /* Only spots that actually close get a pill; year-round spots show no season label. */
  function cleanSeasonPills() {
    SPOTS.forEach(function (s) { s.seasonalClosure = !!CLOSED_LABEL[s.id]; if (CLOSED_LABEL[s.id]) s.closedLabel = CLOSED_LABEL[s.id]; });
    window.FC_SEASON_PILL = function (s, extraClass) {
      if (!s || !CLOSED_LABEL[s.id]) return "";
      return '<span class="season-pill is-seasonal fc-closed-pill' + (extraClass ? " " + extraClass : "") + '">\u25f7 ' + esc(CLOSED_LABEL[s.id]) + '</span>';
    };
  }
  cleanSeasonPills();

  window.FC_VISIT = {
    isOpenFor: isOpenFor, visible: visible, visibleId: visibleId, active: active,
    get: function () { return { season: state.season, month: state.month, showClosed: state.showClosed }; },
    label: label, setMonth: setMonth, setSeason: setSeason
  };

  /* ---------- Curated top picks ---------- */
  var PICKS = {
    all: [
      ["mamabears", "Espresso & house gelato on Main Street"],
      ["dinor", "Classic Girard diner dating to 1913"],
      ["twistedelk", "Craft beer, cocktails & a full menu"],
      ["fullcircle", "Wine bar just a few doors down"],
      ["presque", "Lake Erie beaches, trails & sunsets"],
      ["elkbridge", "Steelhead Alley creek, a short walk away"]
    ],
    winter: [
      ["mamabears", "Cozy coffee & gelato on Main Street"],
      ["mike", "Mom-and-pop Italian comfort food, steps away"],
      ["twistedelk", "Craft brewery with a warm, full menu"],
      ["mazza", "North East winery tasting room"],
      ["flo", "Public ice skating at the Erie Zoo rink"],
      ["lowerelk", "Watch winter steelhead in the riffles"]
    ],
    spring: [
      ["mamabears", "Coffee & gelato, a 5-minute walk"],
      ["cork", "Relaxed dinner & drinks in downtown Girard"],
      ["twistedelk", "Craft brewery & Sunday brunch in Lake City"],
      ["presque", "Spring trails, birding & bay views"],
      ["lowerelk", "Late steelhead runs in clear water"],
      ["eriebluffs", "Quiet bluff trails above Lake Erie"]
    ],
    summer: [
      ["sunflowers", "Sunflowers in bloom one block down on Walnut St"],
      ["presque", "Sandy Lake Erie beaches & sunsets"],
      ["passport", "All 5 Ice Cream Crawl stops are open"],
      ["waldameer", "Coasters & the Water World water park"],
      ["twistedelk", "Patio-worthy craft brewery in Lake City"],
      ["fullcircle", "Wine bar just a few doors down"]
    ],
    fall: [
      ["sunflowers", "Last of the sunflower blooms, one block away"],
      ["elkbridge", "Peak steelhead season in Steelhead Alley"],
      ["mazza", "Lake Erie wine country harvest in North East"],
      ["twistedelk", "Cozy craft brewery & full menu"],
      ["mamabears", "Warm coffee & gelato on Main Street"],
      ["eriebluffs", "Fall foliage along the bluff trails"]
    ]
  };
  var MONTH_PICKS = {
    1:  ["mamabears", "dinor", "twistedelk", "fullcircle", "flo", "peak"],
    2:  ["mamabears", "mike", "twistedelk", "mazza", "flo", "otters"],
    3:  ["mamabears", "cork", "twistedelk", "southshore", "lowerelk", "splash"],
    4:  ["mamabears", "cork", "twistedelk", "presque", "lowerelk", "eriebluffs"],
    5:  ["mamabears", "dinor", "fullcircle", "presque", "saras", "eriebluffs"],
    6:  ["presque", "waldameer", "passport", "pool", "twistedelk", "fullcircle"],
    7:  ["sunflowers", "presque", "pool", "passport", "saras", "twistedelk"],
    8:  ["sunflowers", "presque", "waldameer", "passport", "lecpark", "mazza"],
    9:  ["sunflowers", "elkbridge", "eriebluffs", "godfrey", "twistedelk", "mamabears"],
    10: ["elkbridge", "lowerelk", "mazza", "eriebluffs", "twistedelk", "mamabears"],
    11: ["elkbridge", "waterworks", "southshore", "twistedelk", "dinor", "avalanche"],
    12: ["mamabears", "mike", "twistedelk", "fullcircle", "flo", "otters"]
  };
  var WHY = {
    mamabears: "Coffee & gelato on Main Street", dinor: "Classic Girard diner dating to 1913",
    mike: "Mom-and-pop Italian comfort food, steps away", cork: "Relaxed dinner & drinks in downtown Girard",
    twistedelk: "Craft brewery with a full menu in Lake City", fullcircle: "Wine bar just a few doors down",
    mazza: "North East winery tasting room", southshore: "Lakeside wine tasting in North East",
    flo: "Public ice skating at the Erie Zoo rink", peak: "Skiing & snow tubing just over the NY line",
    otters: "Junior hockey at Erie Insurance Arena", splash: "Heated indoor water park for cold days",
    avalanche: "Snow tubing with night sessions & lights",
    presque: "Lake Erie beaches, trails & sunsets", eriebluffs: "Bluff trails & overlooks above Lake Erie",
    lecpark: "Kim’s favorite Lake Erie sunset spot", lowerelk: "Watch steelhead move through the riffles",
    elkbridge: "Steelhead Alley creek, a short walk away", waterworks: "Creekside trail & steelhead water",
    sunflowers: "Sunflowers in bloom one block down on Walnut St", passport: "All 5 Ice Cream Crawl stops are open",
    waldameer: "Coasters & the Water World water park", pool: "Borough pool, a 2-minute walk away",
    saras: "Erie soft-serve classic by Presque Isle", godfrey: "Farm market & Berkey Creamery ice cream"
  };

  /* ---------- UI ---------- */
  var esc = function (v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var root = null;

  function buildUI() {
    var anchor = document.getElementById("app") || document.getElementById("calmFiltersWrap");
    if (!anchor || document.getElementById("fcVisit")) return;
    root = document.createElement("section");
    root.id = "fcVisit";
    root.className = "fc-visit";
    root.setAttribute("aria-labelledby", "fcVisitTitle");
    var pills = [{ id: "all", label: "All Year", range: "" }].concat(SEASON_ORDER.map(function (k) { return { id: k, label: SEASONS[k].label, range: SEASONS[k].range }; }));
    root.innerHTML =
      '<div class="fc-visit-card">' +
        '<div class="fc-visit-head">' +
          '<div class="fc-visit-kicker">Plan around the seasons</div>' +
          '<h2 class="fc-visit-title" id="fcVisitTitle">When are you visiting?</h2>' +
          '<p class="fc-visit-sub">Pick your month or season and we’ll hide places that are closed then and highlight what’s best right now.</p>' +
        '</div>' +
        '<div class="fc-visit-controls">' +
          '<div class="fc-visit-pills" role="radiogroup" aria-label="Season of your visit">' +
            pills.map(function (p) {
              return '<button type="button" class="fc-visit-pill" role="radio" aria-checked="false" data-visit-season="' + p.id + '">' +
                '<span>' + p.label + '</span>' + (p.range ? '<small>' + p.range + '</small>' : '') + '</button>';
            }).join("") +
          '</div>' +
          '<label class="fc-visit-month"><span>Or pick a month</span>' +
            '<select id="fcVisitMonth" aria-label="Month of your visit"><option value="0">Any month</option>' +
              MONTHS.map(function (n, i) { return '<option value="' + (i + 1) + '">' + n + '</option>'; }).join("") +
            '</select></label>' +
        '</div>' +
        '<div class="fc-visit-status" id="fcVisitStatus" aria-live="polite"></div>' +
        '<details class="fc-seasonal-drawer" id="fcSeasonalDrawer"><summary class="fc-seasonal-sum"><span>Seasonal Guide &amp; Winter Closures</span><small>What’s open &amp; seasonal windows</small></summary><div id="fcSeasonalDrawerBody" class="fc-seasonal-body"></div></details>' +
      '</div>' +
      '<div class="fc-visit-picks" id="fcVisitPicks"></div>';
    /* v17: season picker sits directly UNDER the locked map preview */
    if (anchor.id === "app") anchor.insertAdjacentElement("afterend", root);
    else anchor.parentNode.insertBefore(root, anchor);
    if (window.FC2 && window.FC2.renderHaps) window.FC2.renderHaps();

    root.addEventListener("click", function (e) {
      var p = e.target.closest("button[data-visit-season]");
      if (p) { setSeason(p.dataset.visitSeason); return; }
      var t = e.target.closest("[data-visit-toggle]");
      if (t) { state.showClosed = !state.showClosed; save(); apply(true); return; }
      if (e.target.closest("[data-show-on-map]")) return;
      var c = e.target.closest("[data-visit-pick]");
      if (c) { openPick(c.dataset.visitPick); }
    });
    var sel = document.getElementById("fcVisitMonth");
    sel.addEventListener("change", function () { setMonth(Number(sel.value) || 0); });
  }

  function setSeason(k) {
    if (k !== "all" && !SEASONS[k]) k = "all";
    state.season = k; state.month = 0; state.showClosed = false; save(); apply(true);
  }
  function setMonth(m) {
    if (!(m >= 1 && m <= 12)) { state.month = 0; }
    else { state.month = m; state.season = seasonOfMonth(m); }
    state.showClosed = false; save(); apply(true);
  }

  function openPick(id) {
    var FC = window.FC; if (!FC) return;
    if (id === "passport") { FC.openPassport(); return; }
    if (byId[id]) FC.openSheet(id);
  }

  function renderControls() {
    if (!root) return;
    root.querySelectorAll("[data-visit-season]").forEach(function (b) {
      var on = b.dataset.visitSeason === state.season;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
    });
    var sel = document.getElementById("fcVisitMonth");
    if (sel) sel.value = String(state.month || 0);
    root.classList.toggle("is-filtered", active());
    root.dataset.season = state.season;

    var st = document.getElementById("fcVisitStatus");
    var closed = closedList();
    if (!active()) {
      st.innerHTML = '<span>Pick a season or month and we’ll tailor the guide to what’s open and best then</span>';
    } else {
      var txt = state.showClosed
        ? 'Tailored for <b>' + esc(label()) + '</b> · showing ' + closed.length + ' seasonal ' + (closed.length === 1 ? 'spot' : 'spots') + ' that ' + (closed.length === 1 ? 'is' : 'are') + ' closed then'
        : 'Tailored for <b>' + esc(label()) + '</b> · ' + closed.length + ' seasonal ' + (closed.length === 1 ? 'spot' : 'spots') + ' hidden';
      if (!closed.length) txt = 'Tailored for <b>' + esc(label()) + '</b> · everything in the guide is open then';
      st.innerHTML = '<span>' + txt + '</span>' + (closed.length ? '<button type="button" class="fc-visit-toggle" data-visit-toggle>' + (state.showClosed ? 'Hide closed spots' : 'Show closed anyway') + '</button>' : '');
    }
  }

  function pickWhy(id, key) {
    var list = PICKS[key] || [];
    for (var i = 0; i < list.length; i++) if (list[i][0] === id) return list[i][1];
    if (WHY[id]) return WHY[id];
    return byId[id] ? byId[id].time + " from home" : "";
  }

  function renderPicks() {
    var host = document.getElementById("fcVisitPicks"); if (!host) return;
    var key = state.season === "all" ? "all" : state.season;
    var ids = state.month ? MONTH_PICKS[state.month] : PICKS[key].map(function (x) { return x[0]; });
    ids = ids.filter(function (id) { return id === "passport" ? passportVisible() || !active() : (byId[id] && (!active() || isOpenFor(byId[id]))); });
    // top up from the season list if a month removed some
    if (ids.length < 4) PICKS[key].forEach(function (x) { if (ids.length < 6 && ids.indexOf(x[0]) < 0 && (x[0] === "passport" || (byId[x[0]] && isOpenFor(byId[x[0]])))) ids.push(x[0]); });
    ids = ids.slice(0, 6);
    var title = state.season === "all" ? "Top Picks for Every Season" : "Top Picks for " + label();
    var note = state.season === "all" ? "Choose when you’re visiting to tailor these picks." : "Open and in season while you’re here · tap a pick for details";
    host.innerHTML = '<div class="fc-picks-head"><h3>' + esc(title) + '</h3><span>' + esc(note) + '</span></div>' +
      '<div class="fc-picks-row">' + ids.map(function (id) {
        var s = id === "passport" ? { name: "Ice Cream Crawl Passport", short: "Ice Cream Crawl Passport", photo: "images/castle-zims.jpg", time: "5 stops" } : byId[id];
        return '<article class="fc-pick" role="button" tabindex="0" data-visit-pick="' + id + '">' +
          '<span class="fc-pick-img"><img loading="lazy" src="' + esc(s.photo) + '" alt="' + esc(s.name) + '"></span>' +
          '<span class="fc-pick-body"><span class="fc-pick-name">' + esc(s.short || s.name) + '</span><span class="fc-pick-why">' + esc(pickWhy(id, key)) + '</span>' +
          (id !== "passport" ? '<button type="button" class="v15-map-btn fc-pick-map" data-show-on-map="' + id + '">Show on Map</button>' : '') +
          '</span></article>';
      }).join("") + '</div>';
  }

  /* ---------- DOM sweep: hide closed spots in every rendered card / row ---------- */
  var SEL = "[data-jump-spot],[data-calm-spot],[data-id],[data-gc-details],[data-dpb-addspot],[data-spot]";
  function containerFor(el) {
    if (el.hasAttribute("data-dpb-addspot")) return el.closest("li") || el;
    if (el.hasAttribute("data-gc-details")) return el.closest(".gcard, article, li") || el.parentNode;
    if (el.hasAttribute("data-spot") && el.id === "grMount") return null;
    return el;
  }
  function sweep() {
    var on = active();
    document.body.classList.toggle("fc-visit-on", on);
    document.body.classList.toggle("fc-visit-showclosed", on && state.showClosed);
    document.body.dataset.fcVisitActive = state.season;
    var seen = [];
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.closest("#fcVisit")) return;
      var id = el.dataset.jumpSpot || el.dataset.calmSpot || el.dataset.id || el.dataset.gcDetails || el.dataset.dpbAddspot || el.dataset.spot;
      if (!id || !byId[id] && id !== "passport") return;
      var c = containerFor(el); if (!c || seen.indexOf(c) >= 0) return;
      seen.push(c);
      var isStop = c.matches("#stops .stop");
      var open = id === "passport" ? passportVisible() : isOpenFor(byId[id]);
      if (isStop) { // Ice Cream Crawl passport: keep stamps, mark closed ones
        c.classList.toggle("fc-season-closed-stop", on && !open);
        var tag = c.querySelector(".fc-closed-tag");
        if (on && !open && !tag) { tag = document.createElement("div"); tag.className = "fc-closed-tag"; c.querySelector(".sbody").appendChild(tag); }
        if (tag) { if (on && !open) tag.textContent = "Closed in " + label() + " · seasonal"; else tag.remove(); }
        return;
      }
      var hide = on && !open && !state.showClosed;
      c.classList.toggle("fc-season-hidden", hide);
      c.classList.toggle("fc-season-closed", on && !open && state.showClosed);
      var badge = c.querySelector(":scope > .fc-closed-badge");
      if (on && !open && state.showClosed) {
        if (!badge && !c.matches(".dstop, .hlink")) { badge = document.createElement("span"); badge.className = "fc-closed-badge"; c.appendChild(badge); }
        if (badge) badge.textContent = "Closed in " + label();
      } else if (badge) badge.remove();
    });
    // Sunflowers on Walnut tip (seasonal, late July – early Sept)
    document.querySelectorAll("#sec-gems .tipcard").forEach(function (t) {
      if (!/Sunflowers/i.test(t.textContent)) return;
      var ms = monthsInScope();
      var open = !active() || ms.some(function (m) { return m === 7 || m === 8 || m === 9; });
      t.classList.toggle("fc-season-hidden", !open && !state.showClosed);
    });
    // result cards & plan-picker rows are re-rendered by their owners; hide closed ones here too
    passportNotes();
    seasonalSections();
    updateMapChipCounts();
    updateResultCount();
  }

  function passportNotes() {
    var alts = document.querySelector(".pp-winter-alts");
    var stops = document.getElementById("stops");
    if (!alts || !stops) return;
    if (window.FC_COFFEE_CRAWL_ACTIVE && window.FC_COFFEE_CRAWL_ACTIVE()) { alts.hidden = true; return; }
    alts.hidden = false;
    var winterish = active() && crawlOpenCount() <= 2;
    alts.classList.toggle("fc-alts-prominent", winterish);
    if (winterish) {
      if (stops.previousElementSibling !== alts) stops.parentNode.insertBefore(alts, stops);
    } else if (stops.nextElementSibling !== alts) {
      stops.parentNode.insertBefore(alts, stops.nextSibling);
    }
    var head = alts.querySelector(".pp-wa-head");
    if (head) head.textContent = winterish ? "\u2744\ufe0f Seasonal stands are closed in " + label() + " \u2014 try these winter-friendly ice cream spots" : "\u2744\ufe0f Visiting in Fall or Winter?";
  }

  /* Seasonal text sections: Ice Cream Crawl strip, Seasonal Guide cards, What's Happening cards */
  var HAP_CLOSED = [
    [/Ice cream stand season/i, "creamland"],
    [/Waldameer/i, "waldameer"],
    [/Municipal Pool/i, "__pool"],
    [/Dan Rice/i, "__jul_aug"],
    [/Sunflowers/i, "__jul_sep"],
    [/steelhead run/i, "__steelhead"],
    [/Wine Country harvest/i, "__harvest"]
  ];
  var PSEUDO = { __pool: [6, 7, 8], __jul_aug: [7, 8], __jul_sep: [7, 8, 9], __steelhead: [10, 11, 12, 1, 2, 3, 4], __harvest: [9, 10] };
  var EV_MONTHS = [
    [/Otters/i, [9, 10, 11, 12, 1, 2, 3]],
    [/Steelhead/i, [10, 11, 12, 1, 2, 3, 4]]
  ];
  function scopeOpen(months) { if (!active()) return true; var ms = monthsInScope(); return ms.some(function (m) { return months.indexOf(m) >= 0; }); }
  function seasonalSections() {
    var on = active(), hide = on && !state.showClosed;
    var crawlOff = on && !passportVisible() && !(window.FC_COFFEE_CRAWL_ACTIVE && window.FC_COFFEE_CRAWL_ACTIVE());
    var strip = document.getElementById("sec-passport-strip");
    if (strip) {
      strip.classList.toggle("fc-crawl-offseason", crawlOff);
      var k = strip.querySelector(".ps-kicker"), sub = strip.querySelector(".ps-sub"), btn = strip.querySelector(".ps-btn");
      if (!strip.dataset.origKicker && k && !/Coffee Crawl|Cozy Season/.test(k.textContent)) { strip.dataset.origKicker = k.textContent; strip.dataset.origSub = sub ? sub.textContent : ""; strip.dataset.origBtn = btn ? btn.textContent : ""; }
      if (k) k.textContent = crawlOff ? "Seasonal stands closed in " + label() : strip.dataset.origKicker;
      if (sub) sub.textContent = crawlOff ? "The Ice Cream Crawl runs May through late September. For ice cream now, try our winter-friendly picks: Mama Bears Coffee & Gelato and Niagara Creamery." : strip.dataset.origSub;
      if (btn) btn.textContent = crawlOff ? "See Winter Ice Cream Picks" : strip.dataset.origBtn;
      if (window.FC_COFFEE_CRAWL_ACTIVE && window.FC_COFFEE_CRAWL_ACTIVE()) {
        if (k) k.textContent = "October – April · Cozy Season";
        var t17 = strip.querySelector(".ps-title"); if (t17) t17.textContent = "Lake Erie Coffee Crawl Passport";
        if (sub) sub.textContent = "Collect 5 stamps at year-round coffee shops, starting with Mama Bears on Main Street in Girard and continuing to four Erie coffee shops.";
        if (btn) btn.textContent = "Open Passport";
      }
    }
    document.querySelectorAll("#fcSeasonalDrawerBody article.hap, #sec-happenings article.hap").forEach(function (a) {
      var h = a.querySelector("h3"); var title = h ? h.textContent : "";
      var closed = false;
      HAP_CLOSED.forEach(function (pair) {
        if (!pair[0].test(title)) return;
        if (PSEUDO[pair[1]]) { if (!scopeOpen(PSEUDO[pair[1]])) closed = true; }
        else if (byId[pair[1]] && !isOpenFor(byId[pair[1]])) closed = true;
      });
      a.classList.toggle("fc-season-hidden", hide && closed);
    });
    document.querySelectorAll("#sec-events article.ev-card").forEach(function (a) {
      var h = a.querySelector("h3"); var title = h ? h.textContent : "";
      var closed = false;
      EV_MONTHS.forEach(function (pair) { if (pair[0].test(title) && !scopeOpen(pair[1])) closed = true; });
      a.classList.toggle("fc-season-hidden", hide && closed);
    });
  }

  /* Map category chips: mirror the season-aware counts used by the guide chips */
  var MAP_GROCERY = ["gianteagle", "walmart", "westside", "godfrey", "dollargeneral", "countryfair", "dollartree"];
  function mapInCat(s, c) {
    var tags = s.tags || [], cats = s.cats || [];
    if (c === "all") return true;
    if (c === "restaurants") return cats.indexOf("food") >= 0;
    if (c === "favorites") return window.FC && FC.isFav(s.id);
    if (c === "essentials") return cats.indexOf("essentials") >= 0 || cats.indexOf("emergency") >= 0 || tags.indexOf("essentials") >= 0;
    if (c === "grocery") return MAP_GROCERY.indexOf(s.id) >= 0;
    if (c === "winter") return window.FC_IS_OPEN_WINTER ? window.FC_IS_OPEN_WINTER(s) : tags.indexOf("winter") >= 0;
    if (c === "walkable") return s.mode === "walk" || tags.indexOf("walkable") >= 0;
    return cats.indexOf(c) >= 0 || tags.indexOf(c) >= 0;
  }
  function updateMapChipCounts() {
    document.querySelectorAll("#chips [data-cat]").forEach(function (b) {
      var n = b.querySelector(".cnt"); if (!n) return;
      n.textContent = String(SPOTS.filter(function (s) { return mapInCat(s, b.dataset.cat) && visible(s); }).length);
    });
  }
  function updateResultCount() {
    var head = document.querySelector("#calmResults .calm-results-head span");
    if (!head || !active() || state.showClosed) return;
    var shown = document.querySelectorAll("#calmResults .calm-card:not(.fc-season-hidden)").length;
    head.textContent = head.textContent.replace(/^\d+/, String(shown));
  }

  /* ---------- Hook existing renderers ---------- */
  function hookFC() {
    var FC = window.FC; if (!FC || FC.__visitHooked) return;
    FC.__visitHooked = true;
    var rm = FC.refreshMarkers;
    FC.refreshMarkers = function () {
      var r = rm.apply(this, arguments);
      SPOTS.forEach(function (s) {
        var mk = FC.markers[s.id]; if (!mk) return;
        if (!visible(s) && FC.map.hasLayer(mk)) FC.map.removeLayer(mk);
      });
      return r;
    };
    var rl = FC.renderList;
    FC.renderList = function () { var r = rl.apply(this, arguments); scheduleSweep(); return r; };
  }

  var sweepQueued = false;
  function scheduleSweep() {
    if (sweepQueued) return;
    sweepQueued = true;
    requestAnimationFrame(function () { sweepQueued = false; sweep(); });
  }

  function rerenderAll() {
    var FC = window.FC;
    document.dispatchEvent(new CustomEvent("fc:visit"));
    // category chips + search results
    document.dispatchEvent(new CustomEvent("fc:change"));
    if (FC) {
      try { FC.refreshMarkers(); } catch (e) {}
      try { FC.renderList(); } catch (e) {}
      try { FC.renderPassport(); } catch (e) {}
    }
    // re-run an active search so result counts refresh
    var cs = document.getElementById("calmSearch");
    if (cs && document.getElementById("calmResults") && !document.getElementById("calmResults").hidden) cs.dispatchEvent(new Event("input", { bubbles: true }));
    var activeCat = document.querySelector("#calmCats .calm-cat.active");
    if (activeCat && cs && document.getElementById("calmResults") && !document.getElementById("calmResults").hidden && !cs.value) {
      // counts in results header handled by sweep
    }
    scheduleSweep();
  }

  function apply() {
    renderControls();
    renderPicks();
    rerenderAll();
  }

  function init() {
    if (root) return;
    if (!window.FC) { if (!init.waiting) { init.waiting = true; window.addEventListener("load", init); } return; }
    buildUI();
    hookFC();
    renderControls();
    renderPicks();
    var mo = new MutationObserver(function () { scheduleSweep(); });
    mo.observe(document.body, { childList: true, subtree: true });
    if (active()) rerenderAll(); else sweep();
    setTimeout(function () { hookFC(); if (window.FC) window.FC.refreshMarkers(); sweep(); }, 300);
  }
  window.addEventListener("load", function () { if (root) { hookFC(); rerenderAll(); } });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
