/* Palm Drive · Boutique Coastal Luxury Concierge Modules (Beach Planner, Half-Day Adventures, Live Events, Upgrades, Unified Date Night, Emergency Drawer) */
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
      rentals: "Oceanside Beach Service sets up chairs, umbrellas, and cabanas right on the sand (or bring the complimentary beach towels & gear from Palm Drive).",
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
      parking: "Paid public lot via ParkMobile app right at the park entrance — easy 10–14 minute coastal drive north of Palm Drive.",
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
      rentals: "Bring your own chairs, umbrellas, and cooler from Palm Drive for a full picnic-to-beach day.",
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
      gRoute: "https://www.google.com/maps/dir/3206+Palm+Drive,+Delray+Beach,+FL+33483/325+NE+3rd+Ave,+Delray+Beach,+FL+33444/51+N+Swinton+Ave,+Delray+Beach,+FL+33444/840+E+Atlantic+Ave,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.461498,-80.064675&dirflg=d",
      stops: [
        { id: "glimmer", leg: "7–9 min drive from Palm Drive", stay: "30 min", note: "Start with iced lattes and morning pastries in Pineapple Grove." },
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
      gRoute: "https://www.google.com/maps/dir/3206+Palm+Drive,+Delray+Beach,+FL+33483/1200+Dover+Rd,+Delray+Beach,+FL+33445/1605+S+Ocean+Blvd,+Delray+Beach,+FL+33483/3125+S+Federal+Hwy,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.443526,-80.106723&dirflg=d",
      stops: [
        { id: "lakeviewgolf", leg: "17–22 min drive from Palm Drive", stay: "2 hrs", note: "Walkable par-60 executive public course (~$38–$60) — brisk, scenic morning round." },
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
      gRoute: "https://www.google.com/maps/dir/3206+Palm+Drive,+Delray+Beach,+FL+33483/13270+Jog+Rd,+Delray+Beach,+FL+33446/12800+Hagen+Ranch+Rd,+Boynton+Beach,+FL+33437/4000+Morikami+Park+Rd,+Delray+Beach,+FL+33446",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.428992,-80.156465&dirflg=d",
      stops: [
        { id: "wakodahatchee", leg: "19–26 min drive from Palm Drive", stay: "60 min", note: "Early-morning 3/4-mile boardwalk walk for herons, spoonbills, and turtles (Free)." },
        { id: "greencay", leg: "5–8 min drive (2.1 mi)", stay: "60 min", note: "Quiet 1.5-mile restored wetlands loop — bring water and binoculars (Free)." },
        { id: "morikami", leg: "17–22 min drive (5.8 mi)", stay: "90 min", note: "Stroll six authentic Japanese gardens, koi ponds, and the lakeside café (Tue–Sun)." }
      ]
    },
    {
      id: "family-coastal",
      title: "Family Putting, Beach & Arcade",
      duration: "3.5 hours",
      kicker: "All-Ages Favorites · Minimal Driving",
      blurb: "Four guaranteed crowd-pleasers close to Palm Drive — from Tiger Woods putting courses to vintage free-play pinball and waffle cones.",
      gRoute: "https://www.google.com/maps/dir/3206+Palm+Drive,+Delray+Beach,+FL+33483/1314+N+Federal+Hwy,+Delray+Beach,+FL+33483/4489+N+Ocean+Blvd,+Gulfstream,+FL+33483/19+NE+3rd+Ave,+Delray+Beach,+FL+33483",
      aRoute: "https://maps.apple.com/?saddr=26.495093,-80.061194&daddr=26.478814,-80.067044&dirflg=d",
      stops: [
        { id: "popstroke", leg: "4–6 min drive from Palm Drive", stay: "60 min", note: "Two 18-hole putting courses plus a shaded kids playground." },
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
      title: "Liberace & Liza: A Tribute",
      when: "Wed, Dec 30, 2026 – Sun, Jan 3, 2027 · 2:00 PM matinees; NYE also 7:30 PM",
      start: "2026-12-30",
      expires: "2027-01-03",
      where: "Delray Beach Playhouse · 950 NW 9th St, Delray Beach",
      desc: "David Saffert and Jillian Snow share a sequined cabaret stage of piano, vocals, and comedy through New Year’s weekend.",
      url: "https://delraybeachplayhouse.com/series/liberace-liza-a-tribute/",
      source: "Delray Beach Playhouse",
      tag: "Theater"
    },
    {
      title: "Waterfront New Year’s Eve at Deck 84",
      when: "Thu, Dec 31, 2026 · Live music 9:30 PM–12:30 AM",
      start: "2026-12-31",
      expires: "2026-12-31",
      where: "Deck 84 · 840 E Atlantic Ave, Delray Beach",
      desc: "Free waterfront New Year’s Eve with the Gin & Tonics Trio on the deck and a complimentary midnight champagne toast.",
      url: "https://www.deck84.com/event/waterfront-nye-live-music/",
      source: "Deck 84",
      tag: "Food · NYE"
    },
    {
      title: "First Friday Art Walk",
      when: "Fri, Jan 1, 2027 · 6:00–9:00 PM",
      start: "2027-01-01",
      expires: "2027-01-01",
      where: "Downtown Delray Beach galleries · start at Cornell Art Museum, 51 N Swinton Ave",
      desc: "A self-guided evening stroll through downtown galleries and studios, with artist meet-and-greets and pop-up live music.",
      url: "https://downtowndelraybeach.com/events/signature-events/first-friday-art-walk",
      source: "Downtown Delray Beach DDA",
      tag: "Arts · Outdoor"
    },
    {
      title: "Delray Winter GreenMarket",
      when: "Sat, Jan 2, 2027 · 9:00 AM–2:00 PM",
      start: "2027-01-02",
      expires: "2027-01-02",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Saturday farmers market with local produce, citrus, baked goods, flowers, and prepared foods on the Old School Square campus.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA",
      tag: "Market · Food"
    },
    {
      title: "Gumbo Limbo Aglow: Luna New Year",
      when: "Sat, Jan 2, 2027 · 6:00–8:00 PM",
      start: "2027-01-02",
      expires: "2027-01-02",
      where: "Gumbo Limbo Nature Center · 1801 N Ocean Blvd, Boca Raton",
      desc: "After-hours family visit to the glowing outdoor aquariums, with crafts, yard games, and a New Year toast; advance registration required.",
      url: "https://flbocaratonweb.myvscloud.com/webtrac/web/iteminfo.html?FMID=172414793&Module=AR",
      source: "City of Boca Raton",
      tag: "Family · Outdoor"
    },
    {
      title: "Coco Market Wellness Festival",
      when: "Sun, Jan 3, 2027 · 9:00 AM–3:00 PM",
      start: "2027-01-03",
      expires: "2027-01-03",
      where: "Delray Beach Amphitheatre at Old School Square · 51 N Swinton Ave",
      desc: "Free monthly market with yoga, meditation, a sound bath, wellness vendors, and healthy gourmet food under the banyans.",
      url: "https://www.thepalmbeaches.com/event/coco-market-delray",
      source: "Discover The Palm Beaches",
      tag: "Market · Outdoor"
    },
    {
      title: "WEF Premiere Week",
      when: "Wed, Jan 6 – Sun, Jan 10, 2027 · Daytime from 8:00 AM; Saturday Night Lights 7:00 PM",
      start: "2027-01-06",
      expires: "2027-01-10",
      where: "Wellington International · 3400 Equestrian Club Dr, Wellington",
      desc: "Opening week of the Winter Equestrian Festival, with free daytime general admission and Saturday’s Battle of the Sexes under the lights.",
      url: "https://www.wellingtoninternational.com/event/wef-premiere-week-usef-premier-aa/",
      source: "Wellington International",
      tag: "Outdoor · Family"
    },
    {
      title: "Oshogatsu: A New Year’s Celebration",
      when: "Sat, Jan 9, 2027 · 10:00 AM–5:00 PM",
      start: "2027-01-09",
      expires: "2027-01-09",
      where: "Morikami Museum and Japanese Gardens · 4000 Morikami Park Rd, Delray Beach",
      desc: "Family Japanese New Year day with mochi pounding, lion dance, kite flying, koto music, and kyudo archery in the gardens.",
      url: "https://morikami.org/event/oshogatsu/",
      source: "Morikami Museum and Japanese Gardens",
      tag: "Family · Outdoor"
    },
    {
      title: "Delray Winter GreenMarket",
      when: "Sat, Jan 9, 2027 · 9:00 AM–2:00 PM",
      start: "2027-01-09",
      expires: "2027-01-09",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Saturday farmers market with local produce, citrus, baked goods, flowers, and prepared foods on the Old School Square campus.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA",
      tag: "Market · Food"
    },
    {
      title: "WEF Week 1",
      when: "Wed, Jan 13 – Sun, Jan 17, 2027 · Daytime from 8:00 AM; Saturday Night Lights 7:00 PM",
      start: "2027-01-13",
      expires: "2027-01-17",
      where: "Wellington International · 3400 Equestrian Club Dr, Wellington",
      desc: "CSI5* show-jumping week with free daytime admission and Saturday’s $500,000 Modon Grand Prix, plus kids’ activities.",
      url: "https://www.wellingtoninternational.com/event/wef-week-1-csi5-csi3-usef-premier-aa/",
      source: "Wellington International",
      tag: "Outdoor · Family"
    },
    {
      title: "South Florida Fair",
      when: "Fri, Jan 15 – Sun, Jan 31, 2027 · Opens noon weekdays; 10:00 AM weekends and MLK Day",
      start: "2027-01-15",
      expires: "2027-01-31",
      where: "South Florida Fairgrounds · 9067 Southern Blvd, West Palm Beach",
      desc: "County fair with rides, daily parades, agriculture exhibits, and fair food; children 10 and under enter free.",
      url: "https://www.southfloridafair.com/p/south-florida-fair/visit/faqs",
      source: "South Florida Fair",
      tag: "Family"
    },
    {
      title: "Delray Winter GreenMarket",
      when: "Sat, Jan 16, 2027 · 9:00 AM–2:00 PM",
      start: "2027-01-16",
      expires: "2027-01-16",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Saturday farmers market with local produce, citrus, baked goods, flowers, and prepared foods on the Old School Square campus.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA",
      tag: "Market · Food"
    },
    {
      title: "Downtown Delray Beach Festival of the Arts",
      when: "Sat–Sun, Jan 16–17, 2027 · 10:00 AM–5:00 PM",
      start: "2027-01-16",
      expires: "2027-01-17",
      where: "West Atlantic Avenue · Delray Beach",
      desc: "Free outdoor juried art festival along West Atlantic Avenue, from Swinton Avenue west toward NW 5th Avenue.",
      url: "https://www.artfestival.com/festivals/downtown-delray-beach-festival-arts",
      source: "Howard Alan Events / ArtFestival.com",
      tag: "Arts · Outdoor"
    },
    {
      title: "WEF Week 2",
      when: "Wed, Jan 20 – Sun, Jan 24, 2027 · Daytime from 8:00 AM; Saturday Night Lights 7:00 PM",
      start: "2027-01-20",
      expires: "2027-01-24",
      where: "Wellington International · 3400 Equestrian Club Dr, Wellington",
      desc: "CSI3* competition week with free daytime admission and Saturday’s country-western Grand Prix night.",
      url: "https://www.wellingtoninternational.com/event/wef-week-2-csi3-u25-usef-premier-aa/",
      source: "Wellington International",
      tag: "Outdoor · Family"
    },
    {
      title: "Delray Winter GreenMarket",
      when: "Sat, Jan 23, 2027 · 9:00 AM–2:00 PM",
      start: "2027-01-23",
      expires: "2027-01-23",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Saturday farmers market with local produce, citrus, baked goods, flowers, and prepared foods on the Old School Square campus.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA",
      tag: "Market · Food"
    },
    {
      title: "WEF Week 3",
      when: "Wed, Jan 27 – Sun, Jan 31, 2027 · Daytime from 8:00 AM; Saturday Night Lights 7:00 PM",
      start: "2027-01-27",
      expires: "2027-01-31",
      where: "Wellington International · 3400 Equestrian Club Dr, Wellington",
      desc: "CSI4* week with free daytime admission and Saturday’s NetJets Grand Prix honoring military members and first responders.",
      url: "https://www.wellingtoninternational.com/event/wef-week-3-csi4-csi2-usef-premier-aa/",
      source: "Wellington International",
      tag: "Outdoor · Family"
    },
    {
      title: "Delray Winter GreenMarket",
      when: "Sat, Jan 30, 2027 · 9:00 AM–2:00 PM",
      start: "2027-01-30",
      expires: "2027-01-30",
      where: "Old School Square · 51 N Swinton Ave, Delray Beach",
      desc: "Saturday farmers market with local produce, citrus, baked goods, flowers, and prepared foods on the Old School Square campus.",
      url: "https://delraycra.org/green-market/",
      source: "Delray Beach CRA",
      tag: "Market · Food"
    }
  ];

  const LIVE_CALENDARS = [
    { label: "Downtown Delray Beach Events ↗", url: "https://downtowndelraybeach.com/events" },
    { label: "Old School Square Calendar ↗", url: "https://delrayoldschoolsquare.com/events" },
    { label: "Delray Beach Playhouse ↗", url: "https://delraybeachplayhouse.com/shows-by-month/" },
    { label: "Morikami Museum Events ↗", url: "https://morikami.org/upcoming-events/" },
    { label: "Wellington International WEF ↗", url: "https://www.wellingtoninternational.com/plan-your-visit/winter-equestrian-festival/event-schedule/" }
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

  function addDaysIso(iso, days) {
    const parts = String(iso).split("-").map(Number);
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days));
    return dt.toISOString().slice(0, 10);
  }

  function upcomingEvents() {
    const today = todayIsoLocal();
    const horizon = addDaysIso(today, 14);
    return DATED_EVENTS.filter(ev => ev.expires >= today && (ev.start || ev.expires) <= horizon)
      .sort((a, b) => String(a.start || a.expires).localeCompare(String(b.start || b.expires)));
  }

  function eventCardHtml(ev) {
    return '<article class="ev-card" data-expires="' + esc(ev.expires) + '" data-start="' + esc(ev.start || ev.expires) + '">' +
      '<div class="ev-top">' + (ev.tag ? '<span class="ev-tag">' + esc(ev.tag) + '</span>' : '') + '<span class="ev-when">' + esc(ev.when) + '</span></div>' +
      '<h3>' + esc(ev.title) + '</h3>' +
      '<div class="ev-where">' + esc(ev.where) + '</div>' +
      '<p>' + esc(ev.desc) + '</p>' +
      '<div class="ev-foot"><span class="ev-src">' + esc(ev.source) + '</span><a class="ev-link" href="' + esc(ev.url) + '" target="_blank" rel="noopener">Official Details ↗</a></div>' +
    '</article>';
  }

  function fallbackHtml() {
    return '<article class="ev-card ev-fallback">' +
      '<div class="ev-top"><span class="ev-tag">Coming up</span><span class="ev-when">Next 14 days</span></div>' +
      '<h3>A quieter stretch near Palm Drive</h3>' +
      '<div class="ev-where">Delray Beach &amp; nearby Palm Beach County</div>' +
      '<p>No verified events are listed for the next two weeks. Browse the official calendars below for the latest downtown, garden, and Wellington listings.</p>' +
      '<div class="ev-fallback-links">' +
        LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("") +
      '</div>' +
    '</article>';
  }

  function eventsHtml() {
    const items = upcomingEvents();
    return items.length ? items.map(eventCardHtml).join("") : fallbackHtml();
  }

  function calendarsHtml() {
    return LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("");
  }

  function renderHappening() {
    const grid = $("happeningGrid"), cals = $("happeningCals");
    if (grid) grid.innerHTML = eventsHtml();
    if (cals) cals.innerHTML = calendarsHtml();
    const sheetGrid = $("happeningsSheetGrid"), sheetCals = $("happeningsSheetCals");
    if (sheetGrid) sheetGrid.innerHTML = eventsHtml();
    if (sheetCals) sheetCals.innerHTML = calendarsHtml();
  }
  renderHappening();

  const happeningsSheet = $("happeningsSheet");
  let happeningsReturnFocus = null;
  function openHappenings() {
    renderHappening();
    if (!happeningsSheet) {
      const el = $("sec-happening");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    happeningsReturnFocus = document.activeElement;
    happeningsSheet.hidden = false;
    requestAnimationFrame(() => happeningsSheet.classList.add("open"));
    document.body.classList.add("hap-lock");
    const closeBtn = happeningsSheet.querySelector("[data-hap-close]");
    if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
  }
  function closeHappenings() {
    if (!happeningsSheet || happeningsSheet.hidden) return;
    happeningsSheet.classList.remove("open");
    document.body.classList.remove("hap-lock");
    setTimeout(() => { happeningsSheet.hidden = true; }, 280);
    if (happeningsReturnFocus && happeningsReturnFocus.focus) {
      try { happeningsReturnFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }
  if (happeningsSheet) {
    happeningsSheet.addEventListener("click", e => {
      if (e.target.closest("[data-hap-close]")) closeHappenings();
    });
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeHappenings(); });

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
    qaHappening: null,
    qaUpgrades: "sec-upgrades"
  };
  Object.entries(heroJumpMap).forEach(([btnId, targetId]) => {
    const b = $(btnId);
    if (!b) return;
    b.addEventListener("click", () => {
      if (btnId === "qaHappening") { openHappenings(); return; }
      const el = $(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.FC_V2_CONCIERGE = { openEmgModal, closeEmgModal, todayIsoLocal, DATED_EVENTS, upcomingEvents, openHappenings, closeHappenings };
})();
