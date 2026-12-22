/* Lantana Beach Retreat · Boutique Coastal Luxury Concierge Modules (Beach Planner, Half-Day Adventures, Live Events, Upgrades, Unified Date Night, Emergency Drawer) */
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
    const o = HOME.lat + "," + HOME.lng;
    const d = lat + "," + lng;
    return {
      apple: "https://maps.apple.com/?saddr=" + o + "&daddr=" + d + "&dirflg=d",
      google: "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=driving"
    };
  }

  /* =========================================================================
     1. UNIFIED DATE NIGHT EXPERIENCE (Browse Spots | Build Your Evening | Surprise)
     ========================================================================= */
  const dnModeTabs = $("dnModeTabs");
  const dnPaneBrowse = $("dnPaneBrowse");
  const dnPanePlans = $("dnPanePlans");

  function renderDateBrowse() {
    const grid = $("dnBrowseGrid");
    if (!grid) return;
    const sec = (window.FC_SECTIONS || []).find(s => s.id === "datenight");
    if (!sec) return;
    grid.innerHTML = sec.items.map(it => {
      const s = byId[it.id];
      if (!s) return "";
      return '<button class="gcard" type="button" data-jump-spot="' + s.id + '">' +
        '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
        (it.badge ? '<span class="gtag">' + esc(it.badge) + '</span>' : '') +
        (s.price ? '<span class="gimg-price">' + esc(s.price) + '</span>' : '') +
        '</div>' +
        '<div class="gbody"><div class="gnm">' + esc(s.name) + '</div>' +
        '<div class="gwhy">' + esc(it.why) + '</div>' +
        '<div class="gmeta"><span>' + esc(s.time) + (s.price ? ' · <b class="gprice">' + esc(s.price) + '</b>' : '') + '</span>' +
        (s.yelp ? '<a class="g-yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '<span class="go">View on map ›</span>') +
        '</div></div></button>';
    }).join("");
    grid.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderDateBrowse();

  if (dnModeTabs) {
    dnModeTabs.addEventListener("click", e => {
      const b = e.target.closest("[data-dn-mode]");
      if (!b) return;
      const mode = b.dataset.dnMode;
      if (mode === "surprise") {
        if (window.FC_CONCIERGE && FC_CONCIERGE.openSurprise) FC_CONCIERGE.openSurprise("date");
        return;
      }
      dnModeTabs.querySelectorAll("[data-dn-mode]").forEach(x => {
        const on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-selected", String(on));
      });
      if (dnPaneBrowse) dnPaneBrowse.hidden = mode !== "browse";
      if (dnPanePlans) dnPanePlans.hidden = mode !== "plans";
    });
  }

  /* =========================================================================
     2. BEACH DAY PLANNER
     ========================================================================= */
  const BEACHES = [
    {
      id: "delraybeach",
      tag: "Signature · Steps to Atlantic Ave",
      access: "Direct walk-on access at S Ocean Blvd & E Atlantic Ave with lifeguards (9 AM–5 PM) and wide golden sand.",
      parking: "Metered street & public beach lots along A1A and side streets (pay by app/kiosk; arrive before 10 AM on weekends).",
      facilities: "Public restrooms, outdoor freshwater rinse showers, and bike racks along the pavilion entrances.",
      rentals: "Oceanside Beach Service sets up chairs, umbrellas, and cabanas right on the sand (or bring the complimentary beach towels & gear from Lantana Beach Retreat).",
      dining: ["deck84", "garyrack", "sloans"],
      sunset: "Walk west across the bridge to Deck 84 for golden-hour drinks on the Intracoastal, or linger on the sand for pastel evening skies."
    },
    {
      id: "atlanticdunes",
      tag: "Quieter · Shaded Boardwalk",
      access: "1605 S Ocean Blvd — walk through a shaded coastal hammock nature boardwalk straight to a calmer, locals-loved stretch of Delray sand.",
      parking: "121-space metered public lot open 8:00 AM to dusk — typically much easier to park than central Atlantic Ave.",
      facilities: "Restrooms, outdoor showers, drinking fountains, shaded picnic pavilion, and nature trail.",
      rentals: "No on-sand chair vendor — pack the villa’s beach towels and chairs for an uncrowded, laid-back setup.",
      dining: ["grelma", "deck84", "amar"],
      sunset: "Stroll the quiet dune boardwalk as the breeze cools, then head 5 minutes north to Atlantic Avenue for dinner at Amar or Dada."
    },
    {
      id: "oceanfront",
      tag: "Nature Passport Stop #1",
      access: "6415 N Ocean Blvd (Ocean Ridge) — raised wooden dune boardwalk leading to lifeguarded turquoise water. Open sunrise to 9:00 PM.",
      parking: "Paid public lot via ParkMobile app right at the park entrance — easy 13–17 minute drive east from Lantana Beach Retreat.",
      facilities: "Clean restrooms, rinse showers, shaded picnic pavilions, and snack/concession stand (seasonal hours).",
      rentals: "Chair and umbrella rentals available seasonally near the main boardwalk; plenty of open space for your own setup.",
      dining: ["bananaboat", "twogeorges", "primecatch"],
      sunset: "Drive 4 minutes north to Boynton Beach Inlet to watch boats return at dusk, or grab a waterfront table at Prime Catch."
    },
    {
      id: "spanishriver",
      tag: "Blue Flag Beach · Tunnels & Lagoons",
      access: "3001 N Ocean Blvd (Boca Raton) — park on the lush Intracoastal side and walk through one of three shaded tunnels under A1A to a Blue Flag lifeguarded beach.",
      parking: "Paid daily park entry lot open 8:00 AM to sunset (check City of Boca Raton seasonal daily rates; card accepted at gatehouse).",
      facilities: "Restrooms, outdoor showers, shaded picnic groves with grills, playground, and Intracoastal observation tower.",
      rentals: "Bring your own chairs, umbrellas, and cooler from Lantana Beach Retreat for a full picnic-to-beach day.",
      dining: ["grelma", "deck84", "bourbon"],
      sunset: "Climb the Intracoastal observation tower before closing, or pair the afternoon with Gumbo Limbo Nature Center 3 minutes south."
    }
  ];

  let activeBeach = BEACHES[0].id;
  function renderBeachPlanner() {
    const tabs = $("beachTabs"), panel = $("beachPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = BEACHES.map(b => {
      const s = byId[b.id];
      return '<button type="button" class="bp-tab' + (b.id === activeBeach ? ' active' : '') + '" role="tab" aria-selected="' + (b.id === activeBeach) + '" data-beach="' + b.id + '">' + esc(s ? s.name : b.id) + '</button>';
    }).join("");

    const cur = BEACHES.find(b => b.id === activeBeach) || BEACHES[0];
    const s = byId[cur.id];
    if (!s) return;
    const d = dirLinks(s.lat, s.lng);
    const nearbyHtml = cur.dining.map(id => {
      const r = byId[id];
      return r ? '<button type="button" class="bp-chip" data-jump-spot="' + r.id + '">' + esc(r.name) + (r.price ? ' <span>' + esc(r.price) + '</span>' : '') + '</button>' : '';
    }).join("");

    panel.innerHTML =
      '<div class="bp-card">' +
        '<div class="bp-hero">' +
          '<img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
          '<span class="gtag">' + esc(cur.tag) + '</span>' +
          '<span class="gimg-price">' + esc(s.price) + '</span>' +
        '</div>' +
        '<div class="bp-body">' +
          '<div class="bp-head">' +
            '<div><h3>' + esc(s.name) + '</h3><div class="bp-meta">' + esc(s.time) + ' · ' + esc(s.address) + '</div></div>' +
            '<div class="bp-actions">' +
              '<a class="bp-btn primary" href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
              '<a class="bp-btn" href="' + d.google + '" target="_blank" rel="noopener">Google Maps</a>' +
              '<button type="button" class="bp-btn" data-jump-spot="' + s.id + '">Map Pin</button>' +
              (s.yelp ? '<a class="bp-btn" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '') +
            '</div>' +
          '</div>' +
          '<div class="bp-grid">' +
            '<div class="bp-item"><b>Beach Access</b><p>' + esc(cur.access) + '</p></div>' +
            '<div class="bp-item"><b>Parking</b><p>' + esc(cur.parking) + '</p></div>' +
            '<div class="bp-item"><b>Restrooms &amp; Showers</b><p>' + esc(cur.facilities) + '</p></div>' +
            '<div class="bp-item"><b>Chairs &amp; Rentals</b><p>' + esc(cur.rentals) + '</p></div>' +
          '</div>' +
          '<div class="bp-row"><b>Nearby Coffee &amp; Dining:</b><div class="bp-chips">' + nearbyHtml + '</div></div>' +
          '<div class="bp-sunset"><b>Sunset Recommendation:</b> ' + esc(cur.sunset) + '</div>' +
        '</div>' +
      '</div>';
  }
  if ($("beachTabs")) {
    $("beachTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-beach]");
      if (!b) return;
      activeBeach = b.dataset.beach;
      renderBeachPlanner();
    });
  }
  if ($("beachPanel")) {
    $("beachPanel").addEventListener("click", e => {
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderBeachPlanner();

  /* =========================================================================
     3. HALF-DAY ADVENTURES (Verified OSRM road legs + suggested durations)
     ========================================================================= */
  const ADVENTURES = [
    {
      id: "arts-ave",
      title: "Arts, Coffee & Intracoastal",
      duration: "3.5 hours",
      kicker: "Downtown Delray · Culture & Waterfront",
      blurb: "A relaxed morning-to-lunch loop pairing Pineapple Grove specialty coffee, murals, a restored 1913 art museum, and waterfront tacos.",
      gRoute: "https://www.google.com/maps/dir/1896+71st+Street+South,+Boynton+Beach,+FL+33426/325+NE+3rd+Ave,+Delray+Beach,+FL+33444/51+N+Swinton+Ave,+Delray+Beach,+FL+33444/840+E+Atlantic+Ave,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.461498,-80.064675&dirflg=d",
      stops: [
        { id: "glimmer", leg: "17–22 min drive from Lantana Beach Retreat", stay: "30 min", note: "Start with iced lattes and morning pastries in Pineapple Grove." },
        { id: "pineapplegrove", leg: "2 min walk (0.2 mi)", stay: "45 min", note: "Wander colorful street murals, sculptures, and indie boutiques." },
        { id: "cornell", leg: "2–4 min drive / 7 min walk", stay: "60 min", note: "Explore contemporary art inside Delray’s 1913 schoolhouse museum (Wed–Sun)." },
        { id: "deck84", leg: "3–5 min drive (0.6 mi)", stay: "75 min", note: "Finish with dockside lunch and boat-watching on the Intracoastal." }
      ]
    },
    {
      id: "golf-coastal",
      title: "Morning Public Golf & Quiet Sand",
      duration: "4 hours",
      kicker: "Delray Executive Golf · Beach · Italian Bakery",
      blurb: "Play a breezy walkable public round in Delray, cool off at a locals-favorite beach boardwalk, and grab Italian pastries on the way home.",
      gRoute: "https://www.google.com/maps/dir/1896+71st+Street+South,+Boynton+Beach,+FL+33426/1200+Dover+Rd,+Delray+Beach,+FL+33445/1605+S+Ocean+Blvd,+Delray+Beach,+FL+33483/3125+S+Federal+Hwy,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.443526,-80.106723&dirflg=d",
      stops: [
        { id: "lakeviewgolf", leg: "17–22 min drive from Lantana Beach Retreat", stay: "2 hrs", note: "Walkable par-60 executive public course (~$38–$60) — brisk, scenic morning round." },
        { id: "atlanticdunes", leg: "9–13 min drive (3.3 mi)", stay: "60 min", note: "Rinse off the morning with a swim via the shaded coastal hammock boardwalk." },
        { id: "grelma", leg: "5–7 min drive (1.7 mi)", stay: "35 min", note: "Reward yourself with espresso, panini, and authentic Italian cannoli (Tue–Sun)." }
      ]
    },
    {
      id: "wetlands-gardens",
      title: "Wetlands Boardwalks & Japanese Gardens",
      duration: "4 hours",
      kicker: "Nature Passport Loop · West Delray",
      blurb: "Check off three of South Florida’s most peaceful natural sanctuaries in one effortless half-day route.",
      gRoute: "https://www.google.com/maps/dir/1896+71st+Street+South,+Boynton+Beach,+FL+33426/13270+Jog+Rd,+Delray+Beach,+FL+33446/12800+Hagen+Ranch+Rd,+Boynton+Beach,+FL+33437/4000+Morikami+Park+Rd,+Delray+Beach,+FL+33446",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.428992,-80.156465&dirflg=d",
      stops: [
        { id: "wakodahatchee", leg: "21–27 min drive from Lantana Beach Retreat", stay: "60 min", note: "Early-morning 3/4-mile boardwalk walk for herons, spoonbills, and turtles (Free)." },
        { id: "greencay", leg: "5–8 min drive (2.1 mi)", stay: "60 min", note: "Quiet 1.5-mile restored wetlands loop — bring water and binoculars (Free)." },
        { id: "morikami", leg: "17–22 min drive (5.8 mi)", stay: "90 min", note: "Stroll six authentic Japanese gardens, koi ponds, and the lakeside café (Tue–Sun)." }
      ]
    },
    {
      id: "family-coastal",
      title: "Family Putting, Beach & Arcade",
      duration: "3.5 hours",
      kicker: "All-Ages Favorites · Minimal Driving",
      blurb: "Four guaranteed crowd-pleasers close to Lantana Beach Retreat — from Tiger Woods putting courses to vintage free-play pinball and waffle cones.",
      gRoute: "https://www.google.com/maps/dir/1896+71st+Street+South,+Boynton+Beach,+FL+33426/1314+N+Federal+Hwy,+Delray+Beach,+FL+33483/4489+N+Ocean+Blvd,+Gulfstream,+FL+33483/19+NE+3rd+Ave,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.478814,-80.067044&dirflg=d",
      stops: [
        { id: "popstroke", leg: "15–19 min drive from Lantana Beach Retreat", stay: "60 min", note: "Two 18-hole putting courses plus a shaded kids playground." },
        { id: "gulfstream", leg: "10–14 min drive (3.2 mi)", stay: "60 min", note: "Ocean swim, beachfront playground, and free parking right on A1A." },
        { id: "silverball", leg: "12–16 min drive (3.8 mi)", stay: "60 min", note: "150+ vintage pinball and classic arcade cabinets on free play." },
        { id: "sloans", leg: "2–4 min walk (0.2 mi)", stay: "25 min", note: "Celebrate the high scores with homemade ice cream on Atlantic Ave." }
      ]
    }
  ];

  let activeAdv = ADVENTURES[0].id;
  function renderAdventures() {
    const tabs = $("advTabs"), panel = $("advPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = ADVENTURES.map(a =>
      '<button type="button" class="bp-tab' + (a.id === activeAdv ? ' active' : '') + '" role="tab" aria-selected="' + (a.id === activeAdv) + '" data-adv="' + a.id + '">' + esc(a.title) + '</button>'
    ).join("");
    const cur = ADVENTURES.find(a => a.id === activeAdv) || ADVENTURES[0];
    panel.innerHTML =
      '<div class="adv-card">' +
        '<div class="adv-top">' +
          '<div><div class="adv-kicker">' + esc(cur.kicker) + ' · <b>' + esc(cur.duration) + '</b></div><h3>' + esc(cur.title) + '</h3><p>' + esc(cur.blurb) + '</p></div>' +
          '<div class="bp-actions"><a class="bp-btn primary" href="' + cur.gRoute + '" target="_blank" rel="noopener">Google Maps Route</a><a class="bp-btn" href="' + cur.aRoute + '" target="_blank" rel="noopener">Apple Maps</a></div>' +
        '</div>' +
        '<ol class="adv-stops">' + cur.stops.map((st, idx) => {
          const s = byId[st.id];
          if (!s) return "";
          return '<li class="adv-stop" role="button" tabindex="0" data-jump-spot="' + s.id + '">' +
            '<div class="adv-num">0' + (idx + 1) + '</div>' +
            '<img class="adv-thumb" loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
            '<div class="adv-body">' +
              '<div class="adv-leg">' + esc(st.leg) + ' · <span>Suggested stay: ' + esc(st.stay) + '</span></div>' +
              '<div class="adv-nm">' + esc(s.name) + (s.price ? ' <b class="gprice">' + esc(s.price) + '</b>' : '') + '</div>' +
              '<p>' + esc(st.note) + '</p>' +
            '</div>' +
            '<span class="adv-go">Map ›</span>' +
          '</li>';
        }).join("") + '</ol>' +
      '</div>';
  }
  if ($("advTabs")) {
    $("advTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-adv]");
      if (!b) return;
      activeAdv = b.dataset.adv;
      renderAdventures();
    });
  }
  if ($("advPanel")) {
    $("advPanel").addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderAdventures();

  /* =========================================================================
     4. WHAT'S HAPPENING THIS WEEK (Strict Auto-Expiring Client-Side Filter!)
     ========================================================================= */
  const DATED_EVENTS = [
    {
      title: "Delray’s 100-Foot Christmas Tree & Holiday Village",
      when: "Dec 19–27, 2026 · 1 PM–9 PM (Dec 24–25: 5 PM–9 PM Tree & Carousel)",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Walk inside Delray’s iconic 100-foot illuminated tree, ride the carousel, and explore the holiday village in the heart of downtown.",
      url: "https://downtowndelraybeach.com/do/delrays-100-ft-christmas-tree-lighting",
      source: "Downtown Delray Beach DDA",
      expires: "2026-12-27"
    },
    {
      title: "Artist Market at Creative Arts School",
      when: "Saturday, Dec 19, 2026 · 10:30 AM–1:30 PM",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Browse original works by local Palm Beach artists and makers right beside the Old School Square lawn.",
      url: "https://downtowndelraybeach.com/do/artist-market",
      source: "Downtown Delray Beach DDA",
      expires: "2026-12-19"
    },
    {
      title: "Live Music: Gwen Hughes & The Retro Kats",
      when: "Saturday, Dec 19, 2026 · 8:00 PM",
      where: "Arts Garage · 94 NE 2nd Ave, Delray Beach",
      desc: "Intimate cabaret-style live jazz, swing, and soul in Pineapple Grove’s signature listening room.",
      url: "https://artsgarage.org/events/2026-12-19/",
      source: "Arts Garage Official",
      expires: "2026-12-19"
    },
    {
      title: "Double Vision: The Music of Al Jarreau & David Sanborn",
      when: "Sunday, Dec 20, 2026 · Evening Performance",
      where: "Arts Garage · 94 NE 2nd Ave, Delray Beach",
      desc: "Live tribute performance celebrating the jazz and R&B classics of Al Jarreau and David Sanborn.",
      url: "https://artsgarage.org/",
      source: "Arts Garage Official",
      expires: "2026-12-20"
    }
  ];

  const RECURRING_EVENTS = [
    {
      title: "Delray Beach Winter GreenMarket",
      when: "Every Saturday · 9:00 AM–2:00 PM (Winter Season, Oct–May)",
      where: "Old School Square Lawn · 51 N Swinton Ave",
      desc: "Over 50 local vendors offering fresh Florida produce, baked breads, flowers, iced coffee, and live music.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA"
    }
  ];

  const LIVE_CALENDARS = [
    { label: "Downtown Delray Beach Events ↗", url: "https://downtowndelraybeach.com/events" },
    { label: "Old School Square Calendar ↗", url: "https://delrayoldschoolsquare.com/events" },
    { label: "Arts Garage Live Music ↗", url: "https://artsgarage.org/" },
    { label: "Morikami Museum Events ↗", url: "https://morikami.org/events/" }
  ];

  function todayIsoLocal() {
    // Format local date in YYYY-MM-DD (America/New_York when available)
    try {
      const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(parts)) return parts;
    } catch (e) {}
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function renderHappening() {
    const grid = $("happeningGrid"), cals = $("happeningCals");
    if (!grid) return;
    const today = todayIsoLocal();
    const activeDated = DATED_EVENTS.filter(ev => ev.expires >= today);
    const items = activeDated.concat(RECURRING_EVENTS);
    grid.innerHTML = items.map(ev =>
      '<article class="ev-card" data-expires="' + esc(ev.expires || "recurring") + '">' +
        '<div class="ev-when">' + esc(ev.when) + '</div>' +
        '<h3>' + esc(ev.title) + '</h3>' +
        '<div class="ev-where">' + esc(ev.where) + '</div>' +
        '<p>' + esc(ev.desc) + '</p>' +
        '<div class="ev-foot"><span class="ev-src">' + esc(ev.source) + '</span><a class="ev-link" href="' + esc(ev.url) + '" target="_blank" rel="noopener">Official Details ↗</a></div>' +
      '</article>'
    ).join("");
    if (cals) {
      cals.innerHTML = LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("");
    }
  }
  renderHappening();

  /* =========================================================================
     5. COMPACT NATURE PASSPORT INLINE WIDGET SYNC
     ========================================================================= */
  const openPassportInline = $("openPassportInline");
  if (openPassportInline) {
    openPassportInline.addEventListener("click", () => {
      const btn = $("crawlBtn");
      if (btn) btn.click();
    });
  }
  function syncCompactPassport() {
    const label = $("progressLabel");
    const mini = $("compactPassportCount");
    const dots = $("compactPassportDots");
    if (!label || !mini) return;
    const txt = label.textContent || "0 of 5";
    const m = txt.match(/(\d+)/);
    const n = m ? parseInt(m[1], 10) : 0;
    mini.textContent = n + " of 5 stamped";
    if (dots) {
      dots.querySelectorAll("i").forEach((el, idx) => el.classList.toggle("on", idx < n));
    }
  }
  syncCompactPassport();
  const progObsTarget = $("progressLabel");
  if (progObsTarget && typeof MutationObserver !== "undefined") {
    new MutationObserver(syncCompactPassport).observe(progObsTarget, { childList: true, characterData: true, subtree: true });
  }

  /* =========================================================================
     6. PERSISTENT EMERGENCY & ESSENTIALS DRAWER (Accessible from Anywhere!)
     ========================================================================= */
  const emgFloatBtn = $("emgFloatBtn");
  const emgModal = $("emgModal");
  const emgModalClose = $("emgModalClose");
  const emgModalBackdrop = $("emgModalBackdrop");

  function buildEmgDrawerContent() {
    const mount = $("emgDrawerSpots");
    if (!mount) return;
    const ids = ["bethesda", "mdnow", "walgreens", "publix", "publixdelray", "traderjoes"];
    mount.innerHTML = ids.map(id => {
      const s = byId[id];
      if (!s) return "";
      const d = dirLinks(s.lat, s.lng);
      const tel = s.phone ? "tel:+1" + s.phone.replace(/\D/g, "") : "";
      return '<div class="emd-item">' +
        '<div><div class="emd-nm">' + esc(s.name) + '</div><div class="emd-sub">' + esc(s.time) + ' · ' + esc(s.address) + '</div></div>' +
        '<div class="emd-acts">' +
          (tel ? '<a class="emd-btn call" href="' + tel + '">Call</a>' : '') +
          '<a class="emd-btn" href="' + d.apple + '" target="_blank" rel="noopener">Apple</a>' +
          '<a class="emd-btn" href="' + d.google + '" target="_blank" rel="noopener">Google</a>' +
        '</div></div>';
    }).join("");
  }
  buildEmgDrawerContent();

  function openEmgModal() {
    if (!emgModal) return;
    emgModal.hidden = false;
    requestAnimationFrame(() => emgModal.classList.add("show"));
  }
  function closeEmgModal() {
    if (!emgModal) return;
    emgModal.classList.remove("show");
    setTimeout(() => { emgModal.hidden = true; }, 180);
  }
  if (emgFloatBtn) emgFloatBtn.addEventListener("click", openEmgModal);
  if (emgModalClose) emgModalClose.addEventListener("click", closeEmgModal);
  if (emgModalBackdrop) emgModalBackdrop.addEventListener("click", closeEmgModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && emgModal && !emgModal.hidden) closeEmgModal(); });

  /* =========================================================================
     7. HERO SMOOTH NAVIGATION HELPERS
     ========================================================================= */
  const heroJumpMap = {
    qaExploreMap: "app",
    qaGolf: "sec-golf",
    qaDateNight: "sec-datenight",
    qaBeachPlanner: "sec-beach",
    qaHalfDay: "sec-adventures",
    qaHappening: "sec-happening",
    qaUpgrades: "sec-upgrades"
  };
  Object.entries(heroJumpMap).forEach(([btnId, targetId]) => {
    const b = $(btnId);
    if (!b) return;
    b.addEventListener("click", () => {
      const el = $(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.FC_V2_CONCIERGE = { openEmgModal, closeEmgModal, todayIsoLocal, DATED_EVENTS };
})();
