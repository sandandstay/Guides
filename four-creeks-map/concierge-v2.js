/* Four Creeks Retreat · Girard, PA & Lake Erie Concierge Modules
   (Lake Erie Shores & Parks Planner, Half-Day Adventures, Erie County Events, Date Night, Emergency Drawer) */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;
  const HOME = FC.HOME;

  function jump(id) {
    if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id);
    else FC.openSheet(id);
  }

  function dirLinks(lat, lng) {
    const o = HOME.lat + "," + HOME.lng, d = lat + "," + lng;
    return {
      google: "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=driving",
      apple: "https://maps.apple.com/?saddr=" + o + "&daddr=" + d + "&dirflg=d"
    };
  }

  /* =========================================================================
     1. UNIFIED DATE NIGHT CONCIERGE (Browse Spots + Ready-Made Evenings)
     ========================================================================= */
  const dnModeTabs = $("dnModeTabs");
  const dnPaneBrowse = $("dnPaneBrowse");
  const dnPanePlans = $("dnPanePlans");

  function renderDateBrowse() {
    const grid = $("dnBrowseGrid");
    if (!grid) return;
    const secs = window.FC_SECTIONS || [];
    const dn = secs.find(s => s.id === "datenight");
    const items = (dn && dn.items) ? dn.items : [
      { id: "olivers", badge: "Waterfront", why: "Lake Erie bayfront views, craft cocktails, and upscale dinner on Erie’s waterfront (open year-round)." },
      { id: "cork", badge: "Date Night", why: "Wood-fired steaks, creative small plates, and craft cocktails in a stylish Erie setting (open year-round)." },
      { id: "fullcircle", badge: "Walkable", why: "Cozy family-owned winery & wine bar just a 2-minute walk down Main Street (open year-round)." },
      { id: "mike", badge: "Local Favorite", why: "Warm neighborhood Italian comfort food in Girard — easy walk or 2-minute drive (open year-round)." },
      { id: "twistedelk", badge: "Craft Brews", why: "Craft beer, flatbreads, and cozy pub atmosphere right in Girard (open year-round)." },
      { id: "lecpark", badge: "Sunset", why: "Dramatic Lake Erie bluff overlooks just 7 minutes away — stunning sunsets all four seasons." }
    ];
    grid.innerHTML = items.map(it => {
      const s = byId[it.id]; if (!s) return "";
      const pill = window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s, "in-gcard") : "";
      return '<button class="gcard" type="button" data-jump-spot="' + s.id + '">' +
        '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.short || s.name) + '">' +
        '<span class="gtag' + (it.badge ? ' pick' : '') + '">' + esc(it.badge || 'Date Night') + '</span></div>' +
        '<div class="gbody"><div class="gnm">' + esc(s.short || s.name) + '</div>' +
        (pill ? '<div class="gseason">' + pill + '</div>' : '') +
        '<div class="gwhy">' + esc(it.why || s.desc) + '</div>' +
        '<div class="gmeta"><span>' + esc(s.time) + ' from home</span><span class="go">View on map ›</span></div></div></button>';
    }).join("");
  }
  renderDateBrowse();

  if (dnModeTabs) {
    dnModeTabs.addEventListener("click", e => {
      const btn = e.target.closest("[data-dn-mode]"); if (!btn) return;
      const mode = btn.dataset.dnMode;
      dnModeTabs.querySelectorAll("[data-dn-mode]").forEach(b => {
        const on = b.dataset.dnMode === mode;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on);
      });
      if (dnPaneBrowse) dnPaneBrowse.hidden = mode !== "browse";
      if (dnPanePlans) dnPanePlans.hidden = mode !== "plans";
    });
  }

  document.addEventListener("click", e => {
    const j = e.target.closest("#dnBrowseGrid [data-jump-spot]");
    if (j) jump(j.dataset.jumpSpot);
  });

  /* =========================================================================
     2. LAKE ERIE SHORES & PARKS PLANNER (Year-Round & Seasonal Guidance)
     ========================================================================= */
  const BEACHES = [
    {
      id: "presque",
      tag: "Signature · 7 Miles of Sandy Beaches & Winter Ice Views",
      access: "301 Peninsula Dr, Erie — PA’s iconic 3,200-acre sandy peninsula jutting into Lake Erie. Open year-round 5 AM–sunset.",
      parking: "Free state park parking lots at all 11 beaches, trails, and Perry Monument — no entrance fee.",
      facilities: "Restrooms, bathhouses, paved 13.5-mile multi-use trail, Tom Ridge Environmental Center, and seasonal kayak/bike rentals.",
      rentals: "Lifeguarded swimming beaches & kayak/pontoon/bike rentals run Memorial Day – Labor Day. In winter, trails & ice-dune overlooks stay open.",
      nearby: ["saras", "olivers", "maritime"],
      sunset: "Sunset Point or Beach 10 for panoramic Lake Erie sunsets year-round. In summer (Apr–Sept), stop at Sara’s on the way out."
    },
    {
      id: "lecpark",
      tag: "Closest · 7 Min from Home · Bluff Overlooks",
      access: "10192 Lake Rd, Lake City — peaceful Lake Erie bluff park just 7 minutes from Four Creeks Retreat. Open year-round.",
      parking: "Free public parking right near the lake overlook and picnic pavilions.",
      facilities: "Bluff overlooks, walking paths, playground, picnic shelters, and seasonal access down to the rocky shoreline.",
      rentals: "No rentals on site — bring a blanket, warm thermos in winter, or folding chairs for sunset.",
      nearby: ["godfrey", "twistedelk", "mamabears"],
      sunset: "One of the easiest, least-crowded sunset spots on Lake Erie — 7 minutes back to Four Creeks Retreat."
    },
    {
      id: "eriebluffs",
      tag: "Wild & Quiet · 90-Foot Lake Erie Bluffs",
      access: "11100 W Lake Rd, Lake City — PA’s largest undeveloped stretch of Lake Erie shoreline with towering 90-foot bluffs and wooded trails.",
      parking: "Free gravel state park lots off Route 5 (West Lake Rd). Open year-round sunrise–sunset.",
      facilities: "Primitive natural state park — wooded trails, Elk Creek mouth views, and bald eagle spotting (bring sturdy shoes in winter).",
      rentals: "Natural preserve — no rentals or concessions; pack water and layers.",
      nearby: ["elkbridge", "folly", "dinor"],
      sunset: "Walk the bluff trail for quiet, dramatic views over Lake Erie and the mouth of Elk Creek."
    },
    {
      id: "pool",
      tag: "2-Min Walk · Pool Summer Only (Jun–Aug) · Park Year-Round",
      access: "400 Park Ave, Girard — Girard Borough Park is a 2-minute walk from Four Creeks Retreat. Park open year-round; pool is summer-only.",
      parking: "Walk straight from the house in 2 minutes, or free street/park parking.",
      facilities: "Shady park, playground, pavilions (year-round), plus the municipal swimming pool (early June – late August only).",
      rentals: "Municipal pool admission at the gate during summer public swim (1–7 PM) and adult swim (7–8 PM). Closed fall & winter.",
      nearby: ["mamabears", "dinor", "cakery"],
      sunset: "Pair an afternoon park stroll with gelato at Mama Bears (weekdays, year-round) or dinner at Mike N’ Dangelo’s."
    }
  ];

  let activeBeach = BEACHES[0].id;
  function renderBeachPlanner() {
    const tabs = $("beachTabs"), panel = $("beachPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = BEACHES.map(b => {
      const s = byId[b.id]; if (!s) return "";
      const on = b.id === activeBeach;
      return '<button type="button" class="bp-tab' + (on ? ' active' : '') + '" role="tab" aria-selected="' + on + '" data-beach="' + b.id + '">' +
        '<b>' + esc(s.short || s.name) + '</b><span>' + esc(s.time) + '</span></button>';
    }).join("");
    const cur = BEACHES.find(b => b.id === activeBeach) || BEACHES[0];
    const s = byId[cur.id]; if (!s) return;
    const d = dirLinks(s.lat, s.lng);
    const pill = window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s) : "";
    const nearHtml = cur.nearby.map(nid => {
      const ns = byId[nid]; if (!ns) return "";
      return '<button type="button" class="bp-near-chip" data-jump-spot="' + ns.id + '">' + esc(ns.short || ns.name) + ' · ' + esc(ns.time) + '</button>';
    }).join("");
    panel.innerHTML =
      '<div class="bp-card">' +
        '<div class="bp-hero">' +
          '<img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
          '<div class="bp-hero-ov">' +
            '<span class="bp-tag">' + esc(cur.tag) + '</span>' +
            '<h3>' + esc(s.name) + '</h3>' +
            '<div class="bp-hero-meta">' + esc(s.time) + ' from Four Creeks Retreat · ' + esc(s.address) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bp-body">' +
          (pill ? '<div style="margin-bottom:10px">' + pill + '</div>' : '') +
          '<div class="bp-grid">' +
            '<div class="bp-cell"><div class="bp-lbl">Access &amp; Seasonality</div><p>' + esc(cur.access) + '</p></div>' +
            '<div class="bp-cell"><div class="bp-lbl">Parking</div><p>' + esc(cur.parking) + '</p></div>' +
            '<div class="bp-cell"><div class="bp-lbl">Facilities &amp; Trails</div><p>' + esc(cur.facilities) + '</p></div>' +
            '<div class="bp-cell"><div class="bp-lbl">Summer vs. Winter Notes</div><p>' + esc(cur.rentals) + '</p></div>' +
          '</div>' +
          '<div class="bp-sunset"><b>Lake Erie Sunset &amp; Tips:</b> ' + esc(cur.sunset) + '</div>' +
          '<div class="bp-near"><span class="bp-lbl">Nearby Food &amp; Stops</span><div class="bp-near-row">' + nearHtml + '</div></div>' +
          '<div class="bp-acts">' +
            '<a class="bp-btn primary" href="' + d.google + '" target="_blank" rel="noopener">Google Maps Directions</a>' +
            '<a class="bp-btn" href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
            '<button type="button" class="bp-btn ghost" data-jump-spot="' + s.id + '">Full Spot Card →</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  renderBeachPlanner();

  if ($("beachTabs")) {
    $("beachTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-beach]"); if (!b) return;
      activeBeach = b.dataset.beach;
      renderBeachPlanner();
    });
  }
  if ($("beachPanel")) {
    $("beachPanel").addEventListener("click", e => {
      const j = e.target.closest("[data-jump-spot]");
      if (j) jump(j.dataset.jumpSpot);
    });
  }

  /* =========================================================================
     3. HALF-DAY ADVENTURES (Girard, Steelhead Alley, Presque Isle & Winter)
     ========================================================================= */
  const ADVENTURES = [
    {
      id: "steelhead-morning",
      title: "Steelhead Alley & Elk Creek",
      duration: "3–4 hours",
      kicker: "Oct–Apr Peak Run · Walkable & Local",
      blurb: "Gear up at the closest tackle shop, fish or watch the steelhead run along Elk Creek, and warm up with breakfast at the Girard Dinor.",
      gRoute: "https://www.google.com/maps/dir/159+Main+St+E,+Girard,+PA+16417/8600+US-20,+Girard,+PA+16417/West+Main+St+Bridge,+Girard,+PA+16417/102+E+Main+St,+Girard,+PA+16417",
      stops: [
        { id: "folly", leg: "5-min drive from Four Creeks Retreat", stay: "25 min", note: "Pick up fresh bait, flies, and local creek reports (call ahead for seasonal hours)." },
        { id: "elkbridge", leg: "5-min drive / 10-min walk from home", stay: "2 hrs", note: "Elk Creek public access — peak fall & winter steelhead run runs October through April." },
        { id: "dinor", leg: "3-min walk to Main Street", stay: "45 min", note: "Warm up with classic Girard Dinor breakfast or lunch (open year-round; closed Tue)." }
      ]
    },
    {
      id: "winter-snow-cozy",
      title: "Winter Trails, Bowling & Fireside",
      duration: "3–4 hours",
      kicker: "100% Winter-Ready · Open All Season",
      blurb: "An easy cold-weather outing: wooded winter hike or sledding at Pleasant Ridge, duckpin bowling at Westway Lanes, and a cozy glass of wine steps from home.",
      gRoute: "https://www.google.com/maps/dir/159+Main+St+E,+Girard,+PA+16417/8271+Barker+Rd,+Girard,+PA+16417/8674+W+Ridge+Rd,+Girard,+PA+16417/118+Main+St+E,+Girard,+PA+16417",
      stops: [
        { id: "pleasant", leg: "7-min drive from Four Creeks Retreat", stay: "60 min", note: "80-acre wooded trails open year-round dawn to dusk — great for winter hiking or sledding." },
        { id: "westway", leg: "5-min drive east on W Ridge Rd", stay: "75 min", note: "Neighborhood regular & duckpin bowling indoors (open year-round; call ahead for league hours)." },
        { id: "fullcircle", leg: "4-min drive back to Main St (2-min walk home)", stay: "60 min", note: "Your one winery stop of the day — cozy tasting room just doors from Four Creeks (Thu–Fri)." }
      ]
    },
    {
      id: "presque-sunset",
      title: "Presque Isle & Bayfront Loop",
      duration: "3.5–4.5 hours",
      kicker: "Lake Erie Peninsula · All Four Seasons",
      blurb: "Explore Presque Isle’s beaches or dramatic winter ice dunes, then pair with Sara’s in warm weather (Apr–Sept) or bayfront dining at Oliver’s year-round.",
      gRoute: "https://www.google.com/maps/dir/159+Main+St+E,+Girard,+PA+16417/301+Peninsula+Dr,+Erie,+PA+16505/25+Peninsula+Dr,+Erie,+PA+16505/130+E+Bayfront+Pkwy,+Erie,+PA+16507",
      stops: [
        { id: "presque", leg: "25-min drive from Four Creeks Retreat", stay: "2 hrs", note: "Open year-round: sandy beaches Memorial–Labor Day, scenic drives & ice views in winter." },
        { id: "saras", leg: "5-min drive to Peninsula gateway", stay: "30 min", note: "Seasonal bonus stop (open Apr–Sept, closed for winter) — orange-vanilla twist & onion rings." },
        { id: "olivers", leg: "12-min drive to Erie bayfront", stay: "90 min", note: "Open year-round waterfront dining overlooking Presque Isle Bay." }
      ]
    },
    {
      id: "girard-walkable",
      title: "Walkable Main Street & Brews",
      duration: "3 hours",
      kicker: "No Car Needed · Year-Round Favorites",
      blurb: "Park the car and enjoy historic Girard on foot — coffee & gelato, Elk Creek trails, craft beer, and local Italian dinner.",
      gRoute: "https://www.google.com/maps/dir/159+Main+St+E,+Girard,+PA+16417/108+Main+St+W,+Girard,+PA+16417/256+Main+St+W,+Girard,+PA+16417/227+Main+St+W,+Girard,+PA+16417",
      stops: [
        { id: "mamabears", leg: "2-min walk from Four Creeks Retreat", stay: "30 min", note: "Year-round coffee & gelato on weekdays — our favorite winter ice cream stop." },
        { id: "waterworks", leg: "6-min walk to Elk Creek Trail", stay: "60 min", note: "Scenic creek trail year-round, steelhead spotting Oct–Apr, sledding after snowfall." },
        { id: "twistedelk", leg: "4-min walk back to Main St", stay: "60 min", note: "Craft brews and warm pub plates (open year-round; closed Tuesdays)." }
      ]
    }
  ];

  let activeAdv = ADVENTURES[0].id;
  function renderAdventures() {
    const tabs = $("advTabs"), panel = $("advPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = ADVENTURES.map(a => {
      const on = a.id === activeAdv;
      return '<button type="button" class="adv-tab' + (on ? ' active' : '') + '" role="tab" aria-selected="' + on + '" data-adv="' + a.id + '">' +
        '<b>' + esc(a.title) + '</b><span>' + esc(a.duration) + '</span></button>';
    }).join("");
    const cur = ADVENTURES.find(a => a.id === activeAdv) || ADVENTURES[0];
    panel.innerHTML =
      '<div class="adv-card">' +
        '<div class="adv-head">' +
          '<div><div class="adv-kicker">' + esc(cur.kicker) + ' · ' + esc(cur.duration) + '</div><h3>' + esc(cur.title) + '</h3><p>' + esc(cur.blurb) + '</p></div>' +
          '<a class="adv-route-btn" href="' + cur.gRoute + '" target="_blank" rel="noopener">Open Full Route in Google Maps ↗</a>' +
        '</div>' +
        '<ol class="adv-stops">' + cur.stops.map((st, idx) => {
          const s = byId[st.id]; if (!s) return "";
          const pill = window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s, "in-gcard") : "";
          return '<li class="adv-stop" data-jump-spot="' + s.id + '" role="button" tabindex="0">' +
            '<div class="adv-num">0' + (idx + 1) + '</div>' +
            '<img class="adv-thumb" loading="lazy" src="' + s.photo + '" alt="' + esc(s.short || s.name) + '">' +
            '<div class="adv-info">' +
              '<div class="adv-top"><b>' + esc(s.short || s.name) + '</b><span class="adv-stay">~' + esc(st.stay) + '</span></div>' +
              '<div class="adv-leg">' + esc(st.leg) + '</div>' +
              (pill ? '<div style="margin:4px 0">' + pill + '</div>' : '') +
              '<p>' + esc(st.note) + '</p>' +
            '</div>' +
          '</li>';
        }).join("") + '</ol>' +
      '</div>';
  }
  renderAdventures();

  if ($("advTabs")) {
    $("advTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-adv]"); if (!b) return;
      activeAdv = b.dataset.adv;
      renderAdventures();
    });
  }
  if ($("advPanel")) {
    $("advPanel").addEventListener("click", e => {
      const j = e.target.closest("[data-jump-spot]");
      if (j) jump(j.dataset.jumpSpot);
    });
  }

  /* =========================================================================
     4. WHAT'S HAPPENING IN ERIE COUNTY & LIVE CALENDARS
     ========================================================================= */
  const DATED_EVENTS = [
    {
      title: "Christmas at the Warner",
      when: "Tue, Dec 22, 2026 · 5:30 PM ET",
      expires: "2026-12-22",
      where: "Warner Theatre · 811 State St, Erie, PA",
      distance: "~25 min from Four Creeks",
      desc: "Free family Christmas celebration at historic Warner Theatre in downtown Erie featuring creative moments, music, and festive fun.",
      url: "https://www.visiterie.com/events/",
      tag: "Family · Free",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Otters vs. Brantford Bulldogs — New Year’s Rockin’ Eve",
      when: "Thu, Dec 31, 2026 · 6:00 PM ET",
      expires: "2026-12-31",
      where: "Erie Insurance Arena · Downtown Erie",
      distance: "~25 min from Four Creeks",
      desc: "OHL home hockey game celebrating New Year’s Eve, followed by a post-game public skate on the ice with Otters players.",
      url: "https://www.erieevents.com/events",
      tag: "Hockey · NYE",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Otters vs. Brampton Steelheads",
      when: "Wed, Jan 6, 2027 · 7:00 PM ET",
      expires: "2027-01-06",
      where: "Erie Insurance Arena · Downtown Erie",
      distance: "~25 min from Four Creeks",
      desc: "Midweek OHL home matchup under the lights in downtown Erie — pair with dinner on State Street or Oliver’s Rooftop.",
      url: "https://www.erieevents.com/events",
      tag: "Hockey",
      verified: "Dec 21, 2026"
    },
    {
      title: "The Fab Four: A Hard Day’s Night",
      when: "Sat, Jan 9, 2027",
      expires: "2027-01-09",
      where: "Warner Theatre · 811 State St, Erie, PA",
      distance: "~25 min from Four Creeks",
      desc: "Acclaimed Beatles tribute concert live on the gilded stage of Erie’s historic Warner Theatre.",
      url: "https://www.erieevents.com/venues/detail/warner-theatre",
      tag: "Live Music",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Otters vs. Niagara IceDogs — Red Jersey Night",
      when: "Sat, Jan 9, 2027 · 6:00 PM ET",
      expires: "2027-01-09",
      where: "Erie Insurance Arena · Downtown Erie",
      distance: "~25 min from Four Creeks",
      desc: "Saturday night OHL hockey featuring the throwback Red Jersey Night theme at Erie Insurance Arena.",
      url: "https://www.erieevents.com/events",
      tag: "Hockey",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Otters vs. Oshawa Generals — Youth Sports Night",
      when: "Sat, Jan 16, 2027 · 6:00 PM ET",
      expires: "2027-01-16",
      where: "Erie Insurance Arena · Downtown Erie",
      distance: "~25 min from Four Creeks",
      desc: "Family-friendly Saturday evening OHL game celebrating Youth Sports Night in downtown Erie.",
      url: "https://www.erieevents.com/events",
      tag: "Family · Hockey",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Restaurant Week",
      when: "Jan 22 – Jan 31, 2027",
      expires: "2027-01-31",
      where: "Participating Erie County Restaurants",
      distance: "~20–25 min from Four Creeks",
      desc: "Ten days of special prix-fixe menus and local culinary features across dozens of Erie County restaurants.",
      url: "https://www.visiterie.com/events/",
      tag: "Dining",
      verified: "Dec 21, 2026"
    },
    {
      title: "Erie Philharmonic: Symphonic Series — The Four Seasons",
      when: "Sat, Jan 23, 2027",
      expires: "2027-01-23",
      where: "Warner Theatre · 811 State St, Erie, PA",
      distance: "~25 min from Four Creeks",
      desc: "An evening of Vivaldi’s The Four Seasons performed by the Erie Philharmonic in downtown Erie’s landmark concert hall.",
      url: "https://www.erieevents.com/venues/detail/warner-theatre",
      tag: "Symphony",
      verified: "Dec 21, 2026"
    }
  ];

  const LIVE_CALENDARS = [
    { label: "VisitErie Events Calendar ↗", url: "https://www.visiterie.com/events/" },
    { label: "Erie Events & Warner Theatre ↗", url: "https://www.erieevents.com/events" },
    { label: "Presque Isle State Park Calendar ↗", url: "https://events.dcnr.pa.gov/presque_isle_state_park" },
    { label: "Borough of Girard Community ↗", url: "https://girardborough.com/" }
  ];

  function todayIsoLocal() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function renderHappening() {
    const grid = $("happeningGrid"), cals = $("happeningCals");
    if (!grid) return;
    const today = todayIsoLocal();
    const activeEvents = DATED_EVENTS.filter(ev => ev.expires >= today);
    if (activeEvents.length) {
      grid.innerHTML = activeEvents.map(ev =>
        '<article class="ev-card">' +
          '<div class="ev-top"><span class="ev-tag">' + esc(ev.tag) + '</span><span class="ev-when">' + esc(ev.when) + '</span></div>' +
          '<h3>' + esc(ev.title) + '</h3>' +
          '<div class="ev-where">' + esc(ev.where) + (ev.distance ? ' · <span>' + esc(ev.distance) + '</span>' : '') + '</div>' +
          '<p>' + esc(ev.desc) + '</p>' +
          '<div class="ev-foot">' +
            '<a class="ev-link" href="' + esc(ev.url) + '" target="_blank" rel="noopener">Official event info ↗</a>' +
            (ev.verified ? '<span class="ev-ver">Verified ' + esc(ev.verified) + '</span>' : '') +
          '</div>' +
        '</article>'
      ).join("");
    } else {
      grid.innerHTML =
        '<article class="ev-card ev-fallback">' +
          '<div class="ev-top"><span class="ev-tag">Live Event Finder</span><span class="ev-when">Updated by Local Venues</span></div>' +
          '<h3>Discover What’s On During Your Stay</h3>' +
          '<div class="ev-where">Girard, Presque Isle &amp; Greater Erie County</div>' +
          '<p>All previously scheduled events in this window have passed. Browse the verified official local calendars below for concerts, Erie Otters hockey, Warner Theatre shows, Presque Isle programs, and Girard community happenings.</p>' +
          '<div class="ev-fallback-links">' +
            LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("") +
          '</div>' +
        '</article>';
    }
    if (cals) {
      cals.innerHTML = LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("");
    }
  }
  renderHappening();

  /* =========================================================================
     5. COMPACT ICE CREAM CRAWL PASSPORT STRIP
     ========================================================================= */
  const openPassportInline = $("openPassportInline");
  if (openPassportInline) openPassportInline.addEventListener("click", () => FC.openPassport());

  function syncCompactPassport() {
    const cnt = $("compactPassportCount"), dots = $("compactPassportDots");
    if (!cnt) return;
    let n = 0;
    try {
      const saved = JSON.parse(localStorage.getItem("sandandstay_four_creeks_crawl_v1") || "[]");
      n = saved.filter(id => byId[id] && byId[id].crawl).length;
    } catch (e) {}
    cnt.textContent = n + " of 5 stamped";
    if (dots) dots.innerHTML = [0, 1, 2, 3, 4].map(i => '<i class="' + (i < n ? 'on' : '') + '"></i>').join("");
  }
  syncCompactPassport();
  const progObsTarget = $("progressLabel");
  if (progObsTarget && window.MutationObserver) {
    new MutationObserver(syncCompactPassport).observe(progObsTarget, { childList: true, characterData: true, subtree: true });
  }

  /* =========================================================================
     6. FLOATING EMERGENCY & ESSENTIALS QUICK-ACCESS DRAWER
     ========================================================================= */
  const emgFloatBtn = $("emgFloatBtn");
  const emgModal = $("emgModal");
  const emgModalClose = $("emgModalClose");
  const emgModalBackdrop = $("emgModalBackdrop");

  function buildEmgDrawerContent() {
    const mount = $("emgDrawerSpots");
    if (!mount) return;
    const ids = ["lecom", "upmchamot", "ahnurgent", "gohealth", "pharmacy", "gianteagle", "walmart"];
    mount.innerHTML = ids.map(id => {
      const s = byId[id]; if (!s) return "";
      const d = dirLinks(s.lat, s.lng);
      return '<div class="emd-spot">' +
        '<div><b>' + esc(s.name) + '</b><small>' + esc(s.time) + ' · ' + esc(s.address) + '</small></div>' +
        '<div class="emd-spot-acts">' +
          (s.phone ? '<a href="tel:+1' + s.phone.replace(/\D/g, "") + '">Call</a>' : '') +
          '<a href="' + d.google + '" target="_blank" rel="noopener">Directions</a>' +
        '</div>' +
      '</div>';
    }).join("");
  }
  buildEmgDrawerContent();

  function openEmgModal() {
    if (!emgModal) return;
    emgModal.hidden = false;
    requestAnimationFrame(() => emgModal.classList.add("open"));
  }
  function closeEmgModal() {
    if (!emgModal) return;
    emgModal.classList.remove("open");
    setTimeout(() => { emgModal.hidden = true; }, 220);
  }
  if (emgFloatBtn) emgFloatBtn.addEventListener("click", openEmgModal);
  document.addEventListener("click", e => { if (e.target.closest("[data-open-emg-modal]")) { e.preventDefault(); openEmgModal(); } });
  if (emgModalClose) emgModalClose.addEventListener("click", closeEmgModal);
  if (emgModalBackdrop) emgModalBackdrop.addEventListener("click", closeEmgModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && emgModal && !emgModal.hidden) closeEmgModal(); });

  /* =========================================================================
     7. HERO QUICK ACTIONS + SMOOTH ANCHORS
     ========================================================================= */
  const heroJumpMap = {
    qaWinter: "sec-winter",
    qaBeach: "sec-beach",
    qaDateNight: "sec-datenight",
    qaAdventures: "sec-adventures"
  };
  Object.keys(heroJumpMap).forEach(btnId => {
    const btn = $(btnId);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const target = $(heroJumpMap[btnId]);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.FC_V2_CONCIERGE = { openEmgModal, closeEmgModal, todayIsoLocal, DATED_EVENTS };
})();
