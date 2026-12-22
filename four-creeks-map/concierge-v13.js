/* Four Creeks Retreat · v13 Boutique Digital Concierge Module · Sand and Stay */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;
  const HOME = FC.HOME;

  function jumpSpot(id) {
    if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id);
    else if (FC.openSheet) FC.openSheet(id);
  }

  function gmapsDir(s) {
    const o = HOME.lat + "," + HOME.lng;
    const d = s.lat + "," + s.lng;
    const mode = s.mode === "walk" ? "walking" : "driving";
    return "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=" + mode;
  }

  function seasonBadge(s) {
    return window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s, "in-gcard") : "";
  }

  /* =========================================================================
     1. FOUR PRIMARY GUEST DESTINATIONS (Editorial Hero Grid)
     ========================================================================= */
  const destGrid = $("v13DestGrid");
  if (destGrid) {
    destGrid.addEventListener("click", e => {
      const card = e.target.closest("[data-dest]");
      if (!card) return;
      const dest = card.dataset.dest;
      if (dest === "explore") {
        const target = $("calmFiltersWrap") || $("guideSections");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (dest === "family") {
        const target = $("sec-passport-strip") || $("sec-beach");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (dest === "datenight") {
        const target = $("sec-datenight");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (dest === "upgrades") {
        const target = $("sec-upgrades");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* =========================================================================
     2. CONSOLIDATED TRIP PLANNING HUB (Custom Builder + Half-Day + Full-Day)
     ========================================================================= */
  const tripTabs = $("v13TripTabs");
  function setTripTab(tabId) {
    if (!tripTabs) return;
    tripTabs.querySelectorAll("[data-trip-tab]").forEach(btn => {
      const on = btn.dataset.tripTab === tabId;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll("[data-trip-pane]").forEach(pane => {
      pane.hidden = pane.dataset.tripPane !== tabId;
    });
  }

  // Move #dpbArea (created by day-plan-builder.js) into the Custom Day Builder pane once ready
  function adoptDayPlanBuilder() {
    const dpb = $("dpbArea");
    const slot = $("v13CustomBuilderSlot");
    if (dpb && slot && dpb.parentElement !== slot) {
      slot.appendChild(dpb);
    }
  }
  adoptDayPlanBuilder();
  setTimeout(adoptDayPlanBuilder, 200);
  setTimeout(adoptDayPlanBuilder, 700);

  if (tripTabs) {
    tripTabs.addEventListener("click", e => {
      const btn = e.target.closest("[data-trip-tab]");
      if (!btn) return;
      setTripTab(btn.dataset.tripTab);
    });
    // Default to Half-Day Adventures if user hasn't picked yet, or Custom Day Builder
    setTripTab("custom");
  }

  // Wire bottom nav "Day Plans" and top nav links smoothly to the consolidated hub
  const bottomPlansBtn = document.querySelector('#calmBottom [data-cb="plans"]');
  if (bottomPlansBtn) {
    bottomPlansBtn.addEventListener("click", () => {
      const hub = $("sec-trip-planning");
      if (hub) setTimeout(() => hub.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    });
  }
  const navHalfDay = document.querySelector('#guideNav a[href="#sec-adventures"]');
  if (navHalfDay) {
    navHalfDay.addEventListener("click", e => {
      e.preventDefault();
      setTripTab("halfday");
      const hub = $("sec-trip-planning");
      if (hub) hub.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  const navPlan = document.querySelector('#guideNav a[href="#plan"]');
  if (navPlan) {
    navPlan.addEventListener("click", e => {
      e.preventDefault();
      setTripTab("fullday");
      const hub = $("sec-trip-planning");
      if (hub) hub.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* =========================================================================
     3. FOUR NEW / ELEVATED VERIFIED EXPERIENCES
        A. Steelhead Alley Fishing Guide
        B. Sunset Finder
        C. Rainy Day Planner
        D. Winery & Brewery Trail (STRICT MAX 1 WINERY PER DAY)
     ========================================================================= */
  const EXP_TABS = [
    { id: "steelhead", label: "Steelhead Alley Fishing" },
    { id: "sunsets", label: "Sunset Finder" },
    { id: "rainy", label: "Rainy Day Planner" },
    { id: "trail", label: "Winery & Brewery Trail" }
  ];
  let activeExp = "steelhead";

  function renderSpotCard(id, badge, extraNote) {
    const s = byId[id];
    if (!s) return "";
    const pill = seasonBadge(s);
    const dir = gmapsDir(s);
    return '<article class="v13-spot-card">' +
      '<div class="v13-spot-img">' +
        '<img loading="lazy" src="' + esc(s.photo) + '" alt="' + esc(s.short || s.name) + '">' +
        '<span class="v13-spot-badge">' + esc(badge) + '</span>' +
      '</div>' +
      '<div class="v13-spot-body">' +
        '<h4 class="v13-spot-title">' + esc(s.short || s.name) + '</h4>' +
        '<div class="v13-spot-meta">' + esc(s.time || "") + (s.price ? ' · ' + esc(s.price) : '') + '</div>' +
        (pill ? '<div style="margin-bottom:8px">' + pill + '</div>' : '') +
        '<p class="v13-spot-desc">' + esc(s.desc || "") + '</p>' +
        (extraNote ? '<div class="v13-spot-note">' + esc(extraNote) + '</div>' : '') +
        '<div class="v13-spot-acts">' +
          '<a class="v13-btn primary" href="' + esc(dir) + '" target="_blank" rel="noopener">Directions ↗</a>' +
          '<button type="button" class="v13-btn" data-v13-spot="' + esc(s.id) + '">Details &amp; Map</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderSteelhead() {
    return '<div class="v13-exp-banner">' +
        '<h3>Steelhead Alley Fishing Guide</h3>' +
        '<p>Four Creeks Retreat sits minutes from Erie County’s premier Lake Erie steelhead tributaries. The main steelhead run runs <b>October through April</b> (peaking late fall through early spring after rain raises creek flows). Always carry a valid Pennsylvania fishing license with the Lake Erie permit.</p>' +
        '<div class="v13-exp-links">' +
          '<a class="v13-pill-link" href="https://www.pa.gov/agencies/fishandboat/fishing/all-about-fish/catch-pa-fish/steelhead" target="_blank" rel="noopener">PA Fish &amp; Boat Steelhead Guide ↗</a>' +
          '<a class="v13-pill-link" href="https://www.pa.gov/agencies/fishandboat/fishing/regulations" target="_blank" rel="noopener">PA Fishing Regulations ↗</a>' +
          '<a class="v13-pill-link" href="https://www.huntfish.pa.gov/" target="_blank" rel="noopener">Buy PA License Online (HuntFishPA) ↗</a>' +
        '</div>' +
      '</div>' +
      '<div class="v13-exp-subhead">Verified Creek Accesses &amp; Parking</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("elkbridge", "Walkable · Elk Creek", "Parking & Access: Easy 10-min walk from Four Creeks or pull-off near West Main St Bridge. Great first stop to check water clarity.") +
        renderSpotCard("waterworks", "Public Park · Elk Creek", "Parking & Access: Free park lot on Main St W with direct trail access down to Elk Creek pools and riffles.") +
        renderSpotCard("lowerelk", "Nature Reserve", "Parking & Access: Dedicated reserve parking off Route 5; scenic wooded walk to lower Elk Creek gravel bars.") +
        renderSpotCard("walnut", "Marina & Breakwall", "Parking & Access: Large PFBC paved lot at Walnut Creek Access — restrooms, boat launch, and shoreline casting.") +
      '</div>' +
      '<div class="v13-exp-subhead">Local Bait, Tackle &amp; Stream Reports</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("folly", "Closest Fly & Bait", "5 min from home — fresh skein, egg sacs, flies, and up-to-the-minute Elk Creek conditions.") +
        renderSpotCard("fishusa", "Pro Shop", "10 min away in Fairview — massive selection of steelhead rods, waders, beads, and Lake Erie tackle.") +
        renderSpotCard("poorrichard", "Classic Bait Shop", "10 min away near Walnut Creek — local favorite for live bait, licenses, and daily bite updates.") +
      '</div>';
  }

  function renderSunsets() {
    return '<div class="v13-exp-banner">' +
        '<h3>Lake Erie Sunset Finder</h3>' +
        '<p>Lake Erie faces west-northwest, giving our shoreline some of the most dramatic sunsets in the Northeast all four seasons. Arrive 20–30 minutes before sundown for golden hour over the bluffs and bay.</p>' +
      '</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("lecpark", "7 Min · Closest Bluff", "Parking: Free paved bluff-top lot right off Route 5. Wide-open unobstructed western horizon over Lake Erie.") +
        renderSpotCard("eriebluffs", "10 Min · Wild Shoreline", "Parking: Free state park trailhead lot off Route 5; short scenic trail to 90-foot bluffs overlooking the lake.") +
        renderSpotCard("walnut", "10 Min · Breakwall", "Parking: Free PFBC lot right beside the marina — walk out along the channel wall for water-level reflections.") +
        renderSpotCard("presque", "25 Min · Iconic Peninsula", "Parking: Free state park beach lots (Sunset Point & Beach 10 are classics) with panoramic open-lake views.") +
        renderSpotCard("olivers", "25 Min · Rooftop Cocktails", "Parking: Bayfront garage/lot steps away. Pair golden hour over Presque Isle Bay with dinner or cocktails.") +
      '</div>';
  }

  function renderRainyDay() {
    return '<div class="v13-exp-banner">' +
        '<h3>Rainy &amp; Cozy Indoor Day Planner</h3>' +
        '<p>Lake-effect showers or snow squalls? Every spot below is 100% indoors, verified open year-round, and an easy drive or stroll from Four Creeks Retreat.</p>' +
      '</div>' +
      '<div class="v13-exp-subhead">Indoor Attractions &amp; Family Fun</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("splash", "Indoor Water Park", "84°F year-round tropical indoor water park resort — slides, wave pool, and lazy river for all ages.") +
        renderSpotCard("westway", "Bowling · 5 Min", "Classic neighborhood regular & duckpin bowling right on W Ridge Rd — call ahead for open-lane times.") +
        renderSpotCard("flo", "Ice Skating", "Indoor public skating sessions (seasonal Nov–Feb) right next to the Erie Zoo.") +
      '</div>' +
      '<div class="v13-exp-subhead">Museums &amp; Local History</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("maritime", "Bayfront Museum", "Explore Lake Erie’s War of 1812 naval history and the U.S. Brig Niagara exhibits indoors.") +
        renderSpotCard("hagen", "Historic Campus", "Beautifully restored 1890s Watson-Curtze Mansion and Erie County history galleries on Millionaire’s Row.") +
      '</div>' +
      '<div class="v13-exp-subhead">Cozy Coffee, Craft Brews &amp; Dining</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("mamabears", "2-Min Walk · Coffee", "Warm up with espresso, pastries, and small-batch gelato just steps down Main Street.") +
        renderSpotCard("twistedelk", "Local Craft Brewery", "Cozy Girard taproom with house-brewed beers, wood-fired flatbreads, and pub comfort food.") +
        renderSpotCard("cork", "Upscale Dining", "Wood-fired steaks, creative small plates, and craft cocktails in a warm, stylish Erie dining room.") +
      '</div>';
  }

  function renderTrail() {
    return '<div class="v13-exp-banner">' +
        '<h3>Lake Erie Winery &amp; Brewery Trail</h3>' +
        '<p>Girard sits on the western gateway to Lake Erie Wine Country. To keep every day relaxed and unhurried, our suggested routes pair <b>at most one winery per day</b> with craft brews, great local food, and scenic lake stops.</p>' +
      '</div>' +
      '<div class="v13-exp-subhead">Verified Local Wineries &amp; Craft Brewery</div>' +
      '<div class="v13-exp-grid">' +
        renderSpotCard("fullcircle", "Winery · 2-Min Walk", "Family-owned tasting room right on Main Street in Girard — zero driving required.") +
        renderSpotCard("twistedelk", "Craft Brewery · 3 Min", "Girard’s hometown craft brewery with rotating taps and hearty pub fare.") +
        renderSpotCard("mazza", "Lake Erie Wine Country", "Flagship North East PA winery with Lake Erie vineyard views, tastings, and estate wines.") +
        renderSpotCard("southshore", "Historic Stone Cavern", "Atmospheric 1860s stone wine cellar in North East PA — one of the region’s most memorable tasting rooms.") +
      '</div>' +
      '<div class="v13-exp-subhead">Curated Day Routes (Strictly 1 Winery Per Day)</div>' +
      '<div class="v13-route-grid">' +
        '<div class="v13-route-card">' +
          '<div class="v13-route-kicker">Route 1 · Walkable Girard (No Car)</div>' +
          '<h4>Main Street Sip &amp; Stroll</h4>' +
          '<ol class="v13-route-stops">' +
            '<li><b>Full Circle Winery</b> (1 winery stop) — 2-min walk for a relaxed tasting flight.</li>' +
            '<li><b>Twisted Elk Brewery</b> — craft pint &amp; flatbreads right in town.</li>' +
            '<li><b>Mike N’ Dangelo’s</b> — homemade Italian dinner a short walk back to Four Creeks.</li>' +
          '</ol>' +
        '</div>' +
        '<div class="v13-route-card">' +
          '<div class="v13-route-kicker">Route 2 · Scenic Eastbound Loop</div>' +
          '<h4>Mazza Vineyards &amp; Bayfront Dinner</h4>' +
          '<ol class="v13-route-stops">' +
            '<li><b>Route 5 Lake Road</b> — scenic lakeside drive east toward North East PA.</li>' +
            '<li><b>Mazza Vineyards</b> (1 winery stop) — afternoon tasting overlooking the vineyards.</li>' +
            '<li><b>Oliver’s Rooftop</b> — sunset cocktails &amp; bayfront dinner on the return leg.</li>' +
          '</ol>' +
        '</div>' +
        '<div class="v13-route-card">' +
          '<div class="v13-route-kicker">Route 3 · Historic Cellar &amp; Bluffs</div>' +
          '<h4>South Shore Cavern &amp; Lake Sunset</h4>' +
          '<ol class="v13-route-stops">' +
            '<li><b>South Shore Wine Company</b> (1 winery stop) — tasting inside the historic 1860s stone cavern.</li>' +
            '<li><b>The Cork 1794</b> — wood-fired dinner in Erie on your way back west.</li>' +
            '<li><b>Lake Erie Community Park</b> — quick bluff-top sunset stop 7 min from home.</li>' +
          '</ol>' +
        '</div>' +
      '</div>' +
      '<div class="v13-callout"><b>Responsible Transportation Note:</b> Please designate a sober driver before heading east to North East Wine Country (~40 min from Girard). Rideshare (Uber &amp; Lyft) is generally available around downtown Erie, but late-night pickups in Girard and North East can be limited — plan your ride in advance, or enjoy <b>Full Circle Winery</b> right on Main Street just a 2-minute walk from Four Creeks Retreat.</div>';
  }

  function renderExperiences() {
    const tabsEl = $("v13ExpTabs");
    const panelEl = $("v13ExpPanel");
    if (!tabsEl || !panelEl) return;
    tabsEl.innerHTML = EXP_TABS.map(t =>
      '<button type="button" class="v13-exp-tab' + (t.id === activeExp ? ' active' : '') + '" role="tab" aria-selected="' + (t.id === activeExp) + '" data-exp-tab="' + t.id + '">' + esc(t.label) + '</button>'
    ).join("");
    if (activeExp === "steelhead") panelEl.innerHTML = renderSteelhead();
    else if (activeExp === "sunsets") panelEl.innerHTML = renderSunsets();
    else if (activeExp === "rainy") panelEl.innerHTML = renderRainyDay();
    else panelEl.innerHTML = renderTrail();
  }

  const expTabsEl = $("v13ExpTabs");
  const expPanelEl = $("v13ExpPanel");
  if (expTabsEl) {
    expTabsEl.addEventListener("click", e => {
      const b = e.target.closest("[data-exp-tab]");
      if (!b) return;
      activeExp = b.dataset.expTab;
      renderExperiences();
    });
  }
  if (expPanelEl) {
    expPanelEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-v13-spot]");
      if (btn) jumpSpot(btn.dataset.v13Spot);
    });
  }
  renderExperiences();
  // Re-render experience cards if guest changes season so closed-only pills stay in sync
  window.addEventListener("fc:seasonchange", renderExperiences);

  /* =========================================================================
     4. VACATION UPGRADES CONCIERGE INQUIRY MODAL
     ========================================================================= */
  const upgModal = $("v13UpgModal");
  const upgForm = $("v13UpgForm");
  const upgConfirm = $("v13UpgConfirm");
  const upgConfirmText = $("v13UpgConfirmText");
  const upgMailtoLink = $("v13UpgMailto");
  const upgCopyBtn = $("v13UpgCopy");
  const upgResetBtn = $("v13UpgReset");
  const upgServiceSelect = $("v13UpgService");
  let lastRequestText = "";

  function openUpgModal(serviceName) {
    if (!upgModal) return;
    if (upgServiceSelect && serviceName) upgServiceSelect.value = serviceName;
    if (upgForm) upgForm.hidden = false;
    if (upgConfirm) upgConfirm.hidden = true;
    upgModal.hidden = false;
    const nameInput = $("v13UpgName");
    if (nameInput) setTimeout(() => nameInput.focus(), 60);
  }

  function closeUpgModal() {
    if (upgModal) upgModal.hidden = true;
  }

  document.addEventListener("click", e => {
    const reqBtn = e.target.closest("[data-request-upgrade]");
    if (reqBtn) {
      openUpgModal(reqBtn.dataset.requestUpgrade);
      return;
    }
    if (e.target.closest("[data-v13-modal-close]")) {
      closeUpgModal();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && upgModal && !upgModal.hidden) closeUpgModal();
  });

  if (upgForm) {
    upgForm.addEventListener("submit", e => {
      e.preventDefault();
      const guestName = ($("v13UpgName").value || "").trim();
      const checkin = $("v13UpgCheckin").value || "TBD";
      const checkout = $("v13UpgCheckout").value || "TBD";
      const service = upgServiceSelect ? upgServiceSelect.value : "Concierge Upgrade";
      const notes = ($("v13UpgNotes").value || "").trim() || "None specified";

      const subject = "Four Creeks Retreat Upgrade Request: " + service;
      const body = [
        "Hello Michael & Vittoria,",
        "",
        "I would like to inquire about a vacation upgrade for our stay:",
        "• Guest Name: " + (guestName || "Guest"),
        "• Property: Four Creeks Retreat (159 Main St E, Girard, PA 16417)",
        "• Stay Dates: " + checkin + " to " + checkout,
        "• Requested Service: " + service,
        "• Preferences / Details: " + notes,
        "",
        "(Understood that this is a request only and is not confirmed until availability and pricing are confirmed.)"
      ].join("\n");

      lastRequestText = body;
      const mailto = "mailto:hello@sandandstay.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (upgConfirmText) upgConfirmText.textContent = body;
      if (upgMailtoLink) upgMailtoLink.href = mailto;
      upgForm.hidden = true;
      if (upgConfirm) upgConfirm.hidden = false;

      // Trigger pre-filled email client draft without navigating away from the confirmation view
      try {
        const a = document.createElement("a");
        a.href = mailto;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 100);
      } catch (err) {}
    });
  }

  if (upgCopyBtn) {
    upgCopyBtn.addEventListener("click", () => {
      if (!lastRequestText) return;
      const done = () => {
        upgCopyBtn.textContent = "Copied! Paste into Airbnb / Vrbo / Email ✓";
        setTimeout(() => { upgCopyBtn.textContent = "Copy Request Details"; }, 2600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastRequestText).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  if (upgResetBtn) {
    upgResetBtn.addEventListener("click", () => {
      if (upgForm) upgForm.hidden = false;
      if (upgConfirm) upgConfirm.hidden = true;
    });
  }

  /* =========================================================================
     5. INTERACTIVE MAP HOME-BASE & CATEGORY LEGEND
     ========================================================================= */
  const appEl = $("app");
  if (appEl && !$("v13MapLegend")) {
    const leg = document.createElement("div");
    leg.id = "v13MapLegend";
    leg.className = "v13-map-legend";
    leg.setAttribute("aria-label", "Map marker legend");
    leg.innerHTML =
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#0d5c63;box-shadow:0 0 0 2px #f3d6a4"></i><b>Four Creeks (Home)</b></span>' +
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#c45c3c"></i>Dining</span>' +
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#7a2e4d"></i>Wine &amp; Brews</span>' +
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#1c6e8c"></i>Fishing</span>' +
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#2f7a53"></i>Parks &amp; Lake</span>' +
      '<span class="v13-leg-item"><i class="v13-leg-dot" style="background:#b92b27"></i>Emergency</span>';
    appEl.appendChild(leg);
  }

  window.FC_V13 = { setTripTab, openUpgModal, renderExperiences };
})();
