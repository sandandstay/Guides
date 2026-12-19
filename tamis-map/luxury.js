/* The Tamis Hideaway · Boutique Luxury Digital Concierge Features (Sand and Stay) */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;

  function jump(id) {
    if (window.FC2 && window.FC2.jumpToSpot) window.FC2.jumpToSpot(id);
    else FC.openSheet(id);
  }

  /* ---------- 1. Simplified Hero Primary Actions ---------- */
  const qaExploreMap = $("qaExploreMap");
  if (qaExploreMap) qaExploreMap.addEventListener("click", () => {
    FC.setCat("all");
    const el = $("app");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  function goRestaurants() {
    const si = $("mapSearch");
    if (si && si.value) { si.value = ""; si.dispatchEvent(new Event("input")); }
    FC.setCat("restaurants");
    const el = $("app");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    const chip = document.querySelector('#chips .chip[data-cat="restaurants"]');
    const row = document.getElementById("chips");
    if (chip && row) setTimeout(() => row.scrollTo({ left: Math.max(0, chip.offsetLeft - 14), behavior: "smooth" }), 350);
  }
  if ($("qaRestaurants")) $("qaRestaurants").addEventListener("click", goRestaurants);
  if ($("navRestaurants")) $("navRestaurants").addEventListener("click", goRestaurants);

  const navPassport = $("navPassport");
  if (navPassport) navPassport.addEventListener("click", () => FC.openPassport());
  const stripPassportBtn = $("stripPassportBtn");
  if (stripPassportBtn) stripPassportBtn.addEventListener("click", () => FC.openPassport());

  /* ---------- 2. Compact Nature Passport Strip Sync ---------- */
  function syncPassportStrip() {
    const crawl = FC.getCrawl ? FC.getCrawl() : [];
    const n = FC.SPOTS.filter(s => s.crawl && crawl.includes(s.id)).length;
    const countEl = $("stripPassportCount");
    if (countEl) countEl.textContent = n + "/5";
    const navCount = $("navPassportCount");
    if (navCount) navCount.textContent = n + "/5";
    const pips = $("stripPassportPips");
    if (pips) [...pips.children].forEach((el, i) => el.classList.toggle("on", i < n));
  }
  syncPassportStrip();
  if (typeof FC.onChange === "function") FC.onChange(syncPassportStrip);
  window.addEventListener("fc:change", syncPassportStrip);
  document.addEventListener("click", e => { if (e.target.closest("[data-toggle],[data-crawl],[data-reset-yes],#crawlReset")) setTimeout(syncPassportStrip, 30); });

  /* ---------- 3. Persistent Emergency & Essentials Drawer ---------- */
  const emgFab = $("emgFab");
  const emgDrawer = $("emgDrawer");
  const emgBackdrop = $("emgDrawerBackdrop");
  const emgClose = $("emgDrawerClose");

  function renderEmergencyDrawer() {
    const body = $("emgDrawerBody");
    if (!body) return;
    const groups = [
      { title: "Nearest Hospital & 24-Hour ER", ids: ["wrmc", "eclw"] },
      { title: "Walk-In Urgent Care", ids: ["mdnow", "baptistuc"] },
      { title: "Nearest Pharmacies", ids: ["walgreens", "walmartpharm", "publixpharm"] },
      { title: "Nearest Groceries & Essentials", ids: ["target", "walmartnm", "woodswalk", "traderjoes"] },
    ];
    const rowHtml = id => {
      const s = byId[id];
      if (!s) return "";
      const d = FC.directions(s);
      return '<div class="emg-d-item">' +
        '<div><div class="emg-d-nm">' + esc(s.name) + '</div>' +
        '<div class="emg-d-sub">' + esc(s.time) + ' · ' + esc(s.address) + '</div></div>' +
        '<div class="emg-d-acts">' +
          (s.phone ? '<a class="call" href="tel:+1' + s.phone.replace(/\D/g, "") + '">Call ' + esc(s.phone) + '</a>' : '') +
          '<a href="' + d.google + '" target="_blank" rel="noopener">Google Maps</a>' +
          '<a href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
          '<button type="button" data-emg-jump="' + s.id + '">Map</button>' +
        '</div></div>';
    };
    body.innerHTML =
      '<div class="emg-911-bar">' +
        '<a class="emg-911-btn" href="tel:911">Call 911 · Emergency</a>' +
        '<div class="emg-911-meta">Poison Control: <a href="tel:18002221222">1-800-222-1222</a><br>PBSO Non-Emergency: <a href="tel:+15616883400">561-688-3400</a></div>' +
      '</div>' +
      '<div class="emg-host-card">' +
        '<div class="emg-host-kicker">Your Hosts · Sand and Stay</div>' +
        '<h3>Michael &amp; Vittoria Bean</h3>' +
        '<p class="emg-host-note"><b>Fastest response:</b> Please message us through the booking platform you booked on (Airbnb, Vrbo, or direct) — more of our team monitors it around the clock.</p>' +
        '<div class="emg-host-links">' +
          '<a href="tel:+15612518164">Michael · 561-251-8164</a>' +
          '<a href="tel:+17024662544">Vittoria · 702-466-2544</a>' +
          '<a href="mailto:hello@sandandstay.com">hello@sandandstay.com</a>' +
        '</div>' +
      '</div>' +
      groups.map(g => '<div class="emg-d-group"><h4>' + esc(g.title) + '</h4><div class="emg-d-list">' + g.ids.map(rowHtml).join("") + '</div></div>').join("");

    body.addEventListener("click", e => {
      const btn = e.target.closest("[data-emg-jump]");
      if (!btn) return;
      closeEmgDrawer();
      jump(btn.dataset.emgJump);
    });
  }

  function openEmgDrawer() {
    if (!emgDrawer) return;
    emgDrawer.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeEmgDrawer() {
    if (!emgDrawer) return;
    emgDrawer.hidden = true;
    document.body.style.overflow = "";
  }
  renderEmergencyDrawer();
  if (emgFab) emgFab.addEventListener("click", openEmgDrawer);
  if (emgBackdrop) emgBackdrop.addEventListener("click", closeEmgDrawer);
  if (emgClose) emgClose.addEventListener("click", closeEmgDrawer);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && emgDrawer && !emgDrawer.hidden) closeEmgDrawer();
  });

  /* ---------- 4. Unified Date Night Experience ---------- */
  function renderUnifiedDateNight() {
    const browseEl = $("dnBrowseGrid");
    if (browseEl) {
      const items = window.FC_DATENIGHT_SPOTS || [];
      browseEl.innerHTML = items.map(it => {
        const s = byId[it.id];
        if (!s) return "";
        return '<button class="gcard" type="button" data-jump-spot="' + s.id + '">' +
          '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
          '<span class="gtag pick">' + esc(it.badge || "Date Night") + '</span>' +
          (s.price ? '<span class="gimg-price">' + esc(s.price) + '</span>' : '') + '</div>' +
          '<div class="gbody"><div class="gnm">' + esc(s.name) + '</div>' +
          '<div class="gwhy">' + esc(it.why || s.desc) + '</div>' +
          '<div class="gmeta"><span>' + esc(s.time) + ' from home</span><span class="go">View on map →</span></div></div></button>';
      }).join("");
      browseEl.addEventListener("click", e => {
        const btn = e.target.closest("[data-jump-spot]");
        if (btn) jump(btn.dataset.jumpSpot);
      });
    }
    const modeBtns = document.querySelectorAll("[data-dn-mode]");
    modeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.dnMode;
        modeBtns.forEach(b => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        const pBrowse = $("dnPanelBrowse");
        const pPlan = $("dnPanelPlan");
        if (pBrowse) pBrowse.hidden = mode !== "browse";
        if (pPlan) pPlan.hidden = mode !== "plan";
      });
    });

    // Inject Surprise Kid Fun CTA cleanly inside #sec-family
    const famHead = document.querySelector("#sec-family .gsec-head");
    if (famHead && !$("btnSpinKidFamily")) {
      const wrap = document.createElement("div");
      wrap.className = "lux-kid-cta";
      wrap.innerHTML = '<button type="button" class="dn-spin-btn kid" id="btnSpinKidFamily">🎈 Surprise Kid Fun Activity</button>';
      famHead.appendChild(wrap);
      $("btnSpinKidFamily").addEventListener("click", () => {
        if (window.FC_CONCIERGE && window.FC_CONCIERGE.openSurprise) window.FC_CONCIERGE.openSurprise("kid");
      });
    }
  }
  renderUnifiedDateNight();

  /* ---------- 5. Beach Day Planner ---------- */
  const beaches = window.FC_BEACH_PLANNER || [];
  let activeBeach = beaches[0] ? beaches[0].id : "";

  function renderBeachPlanner() {
    const tabsEl = $("beachTabs");
    const outEl = $("beachOut");
    if (!tabsEl || !outEl || !beaches.length) return;
    tabsEl.innerHTML = beaches.map(b =>
      '<button type="button" class="lux-tab' + (b.id === activeBeach ? ' active' : '') + '" role="tab" aria-selected="' + (b.id === activeBeach) + '" data-beach="' + b.id + '">' + esc(b.name.replace(" · Palm Beach", "")) + '</button>'
    ).join("");
    const cur = beaches.find(b => b.id === activeBeach) || beaches[0];
    const nearbyHtml = (cur.nearbySpots || []).map(id => {
      const s = byId[id];
      return s ? '<button type="button" class="beach-spot-chip" data-jump-spot="' + s.id + '">' + esc(s.name) + ' · ' + esc(s.price) + '</button>' : '';
    }).join("");
    outEl.innerHTML =
      '<div class="beach-card">' +
        '<div class="beach-head">' +
          '<div><span class="beach-tag">' + esc(cur.tag) + '</span><h3>' + esc(cur.name) + '</h3><div class="beach-addr">' + esc(cur.address) + '</div></div>' +
          '<div class="beach-drive-pill">' + esc(cur.drive) + '</div>' +
        '</div>' +
        '<div class="beach-grid">' +
          '<div class="beach-fact"><div class="beach-fact-lbl">Parking &amp; Rates</div><p>' + esc(cur.parking) + '</p></div>' +
          '<div class="beach-fact"><div class="beach-fact-lbl">Restrooms, Showers &amp; Lifeguards</div><p>' + esc(cur.amenities) + '</p></div>' +
          '<div class="beach-fact"><div class="beach-fact-lbl">Chair &amp; Umbrella Rentals</div><p>' + esc(cur.rentals) + '</p></div>' +
          '<div class="beach-fact"><div class="beach-fact-lbl">Nearby Coffee &amp; Dining</div><p>' + esc(cur.dining) + '</p></div>' +
          '<div class="beach-fact" style="grid-column: 1 / -1;"><div class="beach-fact-lbl">Best Timing &amp; Sunset Tip</div><p>' + esc(cur.sunset) + '</p></div>' +
        '</div>' +
        '<div class="beach-foot">' +
          '<div class="beach-nearby">' + (nearbyHtml ? nearbyHtml : '') + '</div>' +
          '<div class="beach-dir-row">' +
            (cur.spotId ? '<button type="button" class="lux-dir-btn" data-jump-spot="' + cur.spotId + '">View on Map</button>' : '') +
            '<a class="lux-dir-btn solid" href="' + esc(cur.g) + '" target="_blank" rel="noopener">Google Maps ↗</a>' +
            '<a class="lux-dir-btn" href="' + esc(cur.a) + '" target="_blank" rel="noopener">Apple Maps ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  const beachTabs = $("beachTabs");
  if (beachTabs) beachTabs.addEventListener("click", e => {
    const b = e.target.closest("[data-beach]");
    if (!b) return;
    activeBeach = b.dataset.beach;
    renderBeachPlanner();
  });
  const beachOut = $("beachOut");
  if (beachOut) beachOut.addEventListener("click", e => {
    const b = e.target.closest("[data-jump-spot]");
    if (b) jump(b.dataset.jumpSpot);
  });
  renderBeachPlanner();

  /* ---------- 6. Half-Day Adventures ---------- */
  const halfDays = window.FC_HALF_DAY || [];
  let activeHd = halfDays[0] ? halfDays[0].id : "";

  function renderHalfDay() {
    const tabsEl = $("hdTabs");
    const outEl = $("hdOut");
    if (!tabsEl || !outEl || !halfDays.length) return;
    tabsEl.innerHTML = halfDays.map(h =>
      '<button type="button" class="lux-tab' + (h.id === activeHd ? ' active' : '') + '" role="tab" aria-selected="' + (h.id === activeHd) + '" data-hd="' + h.id + '">' + esc(h.title) + '</button>'
    ).join("");
    const cur = halfDays.find(h => h.id === activeHd) || halfDays[0];
    outEl.innerHTML =
      '<div class="hd-card">' +
        '<div class="hd-top">' +
          '<div><span class="beach-tag">' + esc(cur.vibe) + ' · ' + esc(cur.duration) + '</span><h3>' + esc(cur.title) + '</h3><p>' + esc(cur.blurb) + '</p></div>' +
        '</div>' +
        '<div class="hd-timeline">' + cur.steps.map((st, idx) => {
          const s = byId[st.id];
          if (!s) return "";
          return '<div class="hd-stop">' +
            '<div class="hd-num">0' + (idx + 1) + '</div>' +
            '<div><div class="hd-meta">' + esc(st.leg) + ' · Suggested stay: ' + esc(st.stay) + (s.price ? ' · ' + esc(s.price) : '') + '</div>' +
            '<div class="hd-name">' + esc(s.name) + '</div>' +
            '<p class="hd-note">' + esc(st.note) + '</p></div>' +
            '<div class="hd-stop-act"><button type="button" class="hd-view-btn" data-jump-spot="' + s.id + '">View on map →</button></div>' +
          '</div>';
        }).join("") + '</div>' +
        '<div class="hd-foot">' +
          '<a class="lux-dir-btn solid" href="' + esc(cur.g) + '" target="_blank" rel="noopener">Full Route in Google Maps ↗</a>' +
          '<a class="lux-dir-btn" href="' + esc(cur.a) + '" target="_blank" rel="noopener">Apple Maps ↗</a>' +
        '</div>' +
      '</div>';
  }
  const hdTabs = $("hdTabs");
  if (hdTabs) hdTabs.addEventListener("click", e => {
    const b = e.target.closest("[data-hd]");
    if (!b) return;
    activeHd = b.dataset.hd;
    renderHalfDay();
  });
  const hdOut = $("hdOut");
  if (hdOut) hdOut.addEventListener("click", e => {
    const b = e.target.closest("[data-jump-spot]");
    if (b) jump(b.dataset.jumpSpot);
  });
  renderHalfDay();

  /* ---------- 7. Vacation Upgrades ---------- */
  function renderUpgrades() {
    const grid = $("upgGrid");
    if (!grid) return;
    const list = window.FC_UPGRADES || [];
    grid.innerHTML = list.map(u => {
      const subj = encodeURIComponent("The Tamis Hideaway Concierge Inquiry: " + u.title);
      return '<article class="upg-card">' +
        '<div><span class="upg-badge">' + esc(u.badge) + '</span><h3>' + esc(u.title) + '</h3><p>' + esc(u.desc) + '</p></div>' +
        '<a class="upg-cta" href="mailto:hello@sandandstay.com?subject=' + subj + '">' + esc(u.cta) + ' ↗</a>' +
      '</article>';
    }).join("");
  }
  renderUpgrades();

  /* ---------- 8. What's Happening This Week (Auto-Filtered by Local Date) ---------- */
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function renderWhatsOn() {
    const wrap = $("whatsOnWrap");
    if (!wrap || !window.FC_WHATS_ON) return;
    const today = todayISO();
    const activeDated = (window.FC_WHATS_ON.dated || []).filter(ev => ev.expires && ev.expires >= today);
    const recurring = window.FC_WHATS_ON.recurring || [];
    const cals = window.FC_WHATS_ON.calendars || [];

    const cardHtml = ev =>
      '<article class="wo-card" data-expires="' + esc(ev.expires || "") + '">' +
        '<div><div class="wo-when">' + esc(ev.when) + '</div><h3>' + esc(ev.title) + '</h3>' +
        '<div class="wo-where">' + esc(ev.where) + '</div><p>' + esc(ev.desc) + '</p></div>' +
        '<div class="wo-acts">' +
          '<a href="' + esc(ev.url) + '" target="_blank" rel="noopener">Official Details ↗</a>' +
          (ev.spotId && byId[ev.spotId] ? '<button type="button" data-jump-spot="' + ev.spotId + '">View on map</button>' : '') +
        '</div>' +
      '</article>';

    let html = "";
    if (activeDated.length) {
      html += '<div><div class="wo-subhead">Upcoming &amp; Seasonal Highlights</div><div class="wo-grid">' + activeDated.map(cardHtml).join("") + '</div></div>';
    }
    html += '<div><div class="wo-subhead">Recurring Weekly Favorites</div><div class="wo-grid">' + recurring.map(cardHtml).join("") + '</div></div>';
    html += '<div class="wo-cals"><span>Official Live Calendars:</span>' + cals.map(c =>
      '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + ' ↗</a>'
    ).join("") + '</div>';

    wrap.innerHTML = html;
    wrap.addEventListener("click", e => {
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderWhatsOn();

  window.FC_LUX = { openEmgDrawer, closeEmgDrawer, todayISO };
})();
