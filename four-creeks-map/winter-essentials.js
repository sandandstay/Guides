/* Four Creeks Retreat · Winter Adventures, Seasonality Helpers & Emergency/Essentials (verified Dec 2026). */
(function () {
  "use strict";
  var S = window.FC_SPOTS;
  var byId = {};
  S.forEach(function (s) { byId[s.id] = s; });
  function addTags(id, tags) {
    var s = byId[id]; if (!s) return;
    s.tags = s.tags || [];
    tags.forEach(function (t) { if (s.tags.indexOf(t) < 0) s.tags.push(t); });
  }

  /* ---------- Shared Seasonality Helpers (used across Guide, Cards, Search & Detail Sheets) ---------- */
  window.FC_SEASON_KIND = function (s) {
    var txt = (s && s.season) || "";
    if (!txt) return "";
    if (/Closes for Winter|Closes Jan|Summer Only/i.test(txt)) return "seasonal";
    if (/Winter Seasonal|Steelhead/i.test(txt)) return "winter";
    if (/Seasonal/i.test(txt) && !/^Open Year-Round/i.test(txt)) return "seasonal";
    return "yearround";
  };

  window.FC_IS_OPEN_WINTER = function (s) {
    if (!s) return false;
    var tags = s.tags || [];
    if (tags.indexOf("winter") >= 0) return true;
    var txt = s.season || "";
    if (/Closes for Winter|Closes Jan|Summer Only/i.test(txt)) return false;
    return /Open Year-Round|Year-Round|Winter Seasonal|Open in fall & winter/i.test(txt);
  };

  window.FC_SEASON_PILL = function (s, extraClass) {
    if (!s || !s.season) return "";
    var kind = window.FC_SEASON_KIND(s);
    var esc = function (v) {
      return String(v == null ? "" : v)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };
    var ico = kind === "seasonal" ? "⚠ " : kind === "winter" ? "❄️ " : "✓ ";
    return '<span class="season-pill is-' + kind + (extraClass ? " " + extraClass : "") + '">' + ico + esc(s.season) + '</span>';
  };

  /* ---------- Winter Adventures: 7 verified winter spots ---------- */
  var W = [
    { id: "pleasant", name: "Pleasant Ridge Park", short: "Pleasant Ridge Park", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-hike", "w-sled", "family"],
      season: "Open Year-Round · Winter Sledding & Trails",
      when: "Grounds open year-round, dawn to dusk · Sledding & snow trails when snow allows",
      hours: "Daily, dawn to dusk",
      address: "8271 Barker Rd, Girard, PA 16417", lat: 42.0144237, lng: -80.2710061, time: "7-minute drive", mode: "drive",
      desc: "An 80-acre park in a wooded country setting with marked walking trails — lovely for a quiet winter hike, and a favorite neighborhood sledding hill when the snow comes.",
      note: "Fairview Township lists the grounds as open year round, seven days a week, dawn to dusk. Trail conditions vary with snow and ice.",
      website: "https://www.fairviewtownship.com/parks-and-recreation/public-parks/pages/pleasant-ridge-park", photo: "img/pleasant.jpg" },
    { id: "avalanche", name: "AvalancheXpress Snow Tubing", short: "AvalancheXpress", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-tubing", "w-family", "family"],
      season: "Winter Seasonal · Snow-Dependent",
      when: "Seasonal: winter only, when snow and weather allow · Online reservations required (ages 4+)",
      hours: "Sessions by online reservation only — check current snow conditions before driving down",
      address: "15630 Middle Rd, Meadville, PA 16335", phone: "814-333-2827", lat: 41.6279091, lng: -80.2229666, time: "About 55-minute drive", mode: "drive",
      desc: "Northwestern PA’s longest and steepest snow tubing park, at Whispering Pines Golf Course — a lift carries you back up the hill, there’s night tubing, and igloos can be rented to warm up by the fire.",
      note: "Seasonal, snow-dependent. All reservations must be made online through their website; ages 4 and up. Check current conditions before driving down.",
      website: "https://avalanchexpresstubing.com/", photo: "img/avalanche.jpg" },
    { id: "flo", name: "Flo Fabrizio Ice Center", short: "Flo Ice Center", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-skate", "w-family", "family"],
      season: "Winter Seasonal · Nov 20–Feb 28",
      when: "Seasonal public skating: November 20 – February 28 (Fri–Sun; closed some tournament weekends)",
      hours: "Fri 7–9 PM · Sat 12–2 PM & 8–10 PM · Sun 12–2 PM (check facility schedule)",
      address: "527 W 38th St, Erie, PA 16508", lat: 42.0973059, lng: -80.0797909, time: "About 30-minute drive", mode: "drive",
      desc: "The ice rink at the Erie Zoo, with public skating sessions for all ages — skate rentals and skate helpers are available.",
      note: "Seasonal: public skating runs November 20 to February 28 on Fridays, Saturdays, and Sundays. Under 18s must have a parent or guardian present.",
      website: "https://www.floicecenter.org/publicskate", photo: "img/flo.jpg" },
    { id: "westway", name: "Westway Lanes", short: "Westway Lanes", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-indoor", "w-family", "family"],
      season: "Open Year-Round (Indoor)",
      when: "Open year-round (indoor bowling center) — call ahead for league schedules",
      hours: "Hours vary with league schedules — please call ahead",
      address: "8674 W Ridge Rd, Girard, PA 16417", phone: "814-774-4071", lat: 42.0173679, lng: -80.2844204, time: "4-minute drive", mode: "drive",
      desc: "A friendly neighborhood bowling center just east of Girard with both regular and duckpin bowling — an easy indoor outing for families, couples, and groups on a cold day.",
      note: "Hours can change with league nights, so please call ahead.", photo: "img/westway.jpg" },
    { id: "peak", name: "Peek’n Peak Resort", short: "Peek’n Peak", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-tubing", "w-family", "w-date", "family"],
      season: "Winter Seasonal · Ski & Tubing",
      when: "Seasonal winter operations, snow & weather dependent — check live trail & lift conditions",
      hours: "Lift tickets from 8:30 AM until close on operating days — check live conditions",
      address: "1405 Old Rd, Clymer, NY 14724", lat: 42.0643656, lng: -79.7369750, time: "About 1-hour drive", mode: "drive",
      desc: "A four-season resort just over the New York line with skiing, snowboarding, snow tubing, and cozy lodge time — a full winter day trip from Four Creeks Retreat.",
      note: "Seasonal and weather-dependent; the resort posts live trail, lift, and tubing conditions on its website. Check tickets and hours before you go.",
      website: "https://www.pknpk.com/", photo: "img/peak.jpg" },
    { id: "splash", name: "Splash Lagoon Indoor Water Park Resort", short: "Splash Lagoon", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-indoor", "w-family", "family"],
      season: "Open Year-Round (Indoor)",
      when: "Open year-round (indoor heated water park)",
      hours: "Hours vary by day and season — check posted waterpark hours online",
      address: "8091 Peach St, Erie, PA 16509", phone: "866-377-5274", lat: 42.0480790, lng: -80.0776869, time: "About 25-minute drive", mode: "drive",
      desc: "A huge indoor water park with slides, pools, a FlowRider, and a ropes course — summer fun in the middle of winter.",
      note: "Waterpark hours vary by day and season; check the posted hours online before visiting.",
      website: "https://www.splashlagoon.com/", photo: "img/splash.jpg" },
    { id: "otters", name: "Erie Otters Hockey · Erie Insurance Arena", short: "Erie Otters", primary: "winter", scope: "winter",
      cats: ["parks"], tags: ["winter", "w-skate", "w-family", "w-date", "family"],
      season: "Winter Seasonal · Sept–Mar",
      when: "Seasonal: OHL regular-season home games, roughly September – March",
      hours: "Game days and times follow the team schedule",
      address: "809 French St, Erie, PA 16501", lat: 42.1278559, lng: -80.0809399, time: "About 30-minute drive", mode: "drive",
      desc: "Cheer on the Erie Otters, Erie’s junior hockey team, at Erie Insurance Arena downtown — a lively, family-friendly night out in winter.",
      note: "Seasonal: home games follow the team schedule. Check the schedule and tickets before going.",
      website: "https://erieotters.com/", photo: "img/otters.jpg" }
  ];
  W.forEach(function (s) { if (!byId[s.id]) { S.push(s); byId[s.id] = s; } });

  /* Existing spots that shine in winter */
  addTags("waterworks", ["winter", "w-sled", "w-hike"]);
  addTags("presque", ["winter", "w-hike"]);
  addTags("eriebluffs", ["winter", "w-hike"]);
  addTags("elkbridge", ["winter", "w-hike"]);
  addTags("maritime", ["winter", "w-indoor", "w-family"]);
  addTags("fullcircle", ["winter", "w-date"]);
  addTags("twistedelk", ["winter", "w-date"]);
  addTags("olivers", ["winter", "w-date"]);
  addTags("mike", ["winter", "w-date"]);
  addTags("cork", ["winter", "w-date"]);
  addTags("hagen", ["winter", "w-indoor"]);
  addTags("westside", ["winter", "w-indoor"]);
  addTags("mamabears", ["winter", "w-indoor"]);

  window.FC_WINTER_SUBS = [
    { id: "all", label: "All winter" },
    { id: "w-tubing", label: "Snow tubing & skiing" },
    { id: "w-skate", label: "Ice skating & hockey" },
    { id: "w-sled", label: "Sledding & snow play" },
    { id: "w-hike", label: "Winter hiking & creeks" },
    { id: "w-indoor", label: "Indoor family & cozy" },
    { id: "w-date", label: "Cozy date nights" },
    { id: "w-holiday", label: "Holiday events" }
  ];

  /* ---------- Emergency & Essentials: verified Erie County & Girard spots ---------- */
  var E = [
    { id: "lecom", name: "LECOM Medical Center · 24-Hour ER", short: "LECOM Medical Center ER", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "er",
      season: "Open Year-Round · 24 Hours", when: "Open year-round, 24-hour Emergency Room", hours: "Emergency Room open 24 hours",
      address: "5515 Peach St, Erie, PA 16509", phone: "814-864-4031", lat: 42.0736509, lng: -80.0919895, time: "About 25-minute drive", mode: "drive",
      desc: "The closest hospital emergency room to Four Creeks Retreat, on Peach Street in Millcreek (formerly Millcreek Community Hospital), with a 24-hour emergency department.",
      note: "Open 24 hours. Emergency Room phone: 814-868-8344. In an emergency, call 911.",
      website: "https://lecomhealth.com/location/lecom-medical-center-and-behavioral-health-pavilion/", photo: "img/lecom.jpg" },
    { id: "svh", name: "AHN Saint Vincent Hospital · 24-Hour ER", short: "Saint Vincent ER", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "er",
      season: "Open Year-Round · 24 Hours", when: "Open year-round, 24-hour Emergency Department", hours: "Emergency department open 24 hours",
      address: "232 W 25th St, Erie, PA 16544", phone: "814-452-5111", lat: 42.1114452, lng: -80.0799335, time: "About 30-minute drive", mode: "drive",
      desc: "A major Erie hospital with a 24-hour emergency department, operated by Allegheny Health Network.",
      note: "Open 24 hours. In an emergency, call 911.",
      website: "https://erie.ahn.org/locations/saint-vincent-hospital", photo: "img/svh.jpg" },
    { id: "gohealth", name: "UPMC-GoHealth Urgent Care – Erie West", short: "UPMC-GoHealth Urgent Care", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "urgent",
      season: "Open Year-Round", when: "Open year-round", hours: "Daily 8 AM–8 PM",
      address: "5008 W Ridge Rd, Erie, PA 16506", phone: "814-228-6063", lat: 42.0685665, lng: -80.1877025, time: "15-minute drive", mode: "drive",
      desc: "Urgent care on West Ridge Road in front of Wegmans, with walk-ins welcome and X-ray on site — for illnesses and injuries that need care soon but aren’t emergencies.",
      note: "Listed hours: Mon–Sun 8 AM–8 PM. Call ahead. For emergencies, call 911.",
      website: "https://www.gohealthuc.com/upmc/locations/erie-west", photo: "img/gohealth.jpg" },
    { id: "cvs", name: "CVS Pharmacy – Peninsula Drive", short: "CVS Pharmacy", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "pharmacy",
      season: "Open Year-Round", when: "Open year-round", hours: "Store daily 8 AM–9 PM · Pharmacy hours vary",
      address: "1111 Peninsula Dr, Erie, PA 16505", lat: 42.1005552, lng: -80.1454051, time: "About 20-minute drive", mode: "drive",
      desc: "A CVS pharmacy on the west side of Erie, near Presque Isle — a backup when you need prescriptions or pharmacy basics.",
      note: "Pharmacy hours can differ from store hours, so please call before making a special trip.",
      photo: "img/cvs.jpg" },
    { id: "petemergency", name: "NW PA Pet Emergency Center", short: "Pet Emergency Center", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "vet",
      season: "Open Year-Round · After-Hours", when: "Open year-round, after-hours emergency vet", hours: "Weeknights Wed–Fri 8 PM–8 AM · Weekends 2 PM Sat–8 AM Mon · Please call first",
      address: "429 W 38th St, Erie, PA 16508", phone: "814-866-5920", lat: 42.0968981, lng: -80.0787025, time: "About 30-minute drive", mode: "drive",
      desc: "After-hours emergency veterinary care for cats and dogs, on the Erie Zoo campus.",
      note: "After-hours only. Please call first so they can prepare for your pet.",
      website: "https://www.eriepetemergency.com/", photo: "img/petemergency.jpg" },
    { id: "girardpolice", name: "Girard Borough Police Department", short: "Girard Borough Police", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "police",
      season: "Open Year-Round", when: "Non-emergency police line; in an emergency call 911", hours: "For emergencies, call 911",
      address: "34 W Main St, Girard, PA 16417", phone: "814-868-7911", lat: 42.0011083, lng: -80.3175797, time: "2-minute walk", mode: "walk",
      desc: "Girard’s borough police, based at the Borough Hall on West Main Street, a short walk from Four Creeks Retreat.",
      note: "Non-emergency police line: 814-868-7911 (listed by Girard Borough). In an emergency, call 911.",
      website: "https://girardborough.com/police/", photo: "img/girardpolice.jpg" },
    { id: "psp", name: "Pennsylvania State Police – Girard Station", short: "PSP Girard", primary: "emergency", scope: "emergency",
      cats: ["emergency"], tags: ["emergency"], egroup: "police",
      season: "Open Year-Round", when: "Station line; in an emergency call 911", hours: "For emergencies, call 911",
      address: "5950 Meadville Rd, Girard, PA 16417", phone: "814-774-9611", lat: 41.9852219, lng: -80.3361057, time: "4-minute drive", mode: "drive",
      desc: "The Pennsylvania State Police Troop E station in Girard, south of town on Meadville Road.",
      note: "Station phone: 814-774-9611. In an emergency, call 911.",
      website: "https://www.pa.gov/agencies/psp/contact-psp/psp-troop-directory/troop-e", photo: "img/psp.jpg" },
    { id: "countryfair", name: "Country Fair – Girard", short: "Country Fair", primary: "emergency", scope: "emergency",
      cats: ["essentials", "emergency"], tags: ["emergency"], egroup: "gas", egroups: ["gas", "convenience"],
      season: "Open Year-Round · 24 Hours", when: "Open year-round, 24 hours", hours: "Open 24 hours",
      address: "308 W Main St, Girard, PA 16417", phone: "814-774-8005", lat: 41.9992445, lng: -80.3207148, time: "2-minute drive", mode: "drive",
      desc: "A gas station and convenience store just west on Main Street, handy for fuel, drinks, and snacks.",
      note: "Open 24 hours.", photo: "img/countryfair.jpg" },
    { id: "dollargeneral", name: "Dollar General – Girard", short: "Dollar General", primary: "emergency", scope: "emergency",
      cats: ["essentials", "emergency"], tags: ["emergency"], egroup: "convenience",
      season: "Open Year-Round", when: "Open year-round", hours: "Daily 8 AM–9 PM",
      address: "605 E Main St, Girard, PA 16417", phone: "814-402-3120", lat: 42.0047593, lng: -80.3093793, time: "1-minute drive", mode: "drive",
      desc: "Household basics, snacks, and everyday essentials a minute east on Main Street.",
      note: "Listed hours: daily 8 AM–9 PM.", photo: "img/dollargeneral.jpg" }
  ];
  E.forEach(function (s) { if (!byId[s.id]) { S.push(s); byId[s.id] = s; } });

  /* Existing essentials & medical spots folded into Emergency & Essentials */
  addTags("upmchamot", ["emergency"]); if (byId.upmchamot) byId.upmchamot.egroup = "er";
  addTags("ahnurgent", ["emergency"]); if (byId.ahnurgent) byId.ahnurgent.egroup = "urgent";
  addTags("ahnwest", ["emergency"]); if (byId.ahnwest) byId.ahnwest.egroup = "urgent";
  addTags("pharmacy", ["emergency"]); if (byId.pharmacy) byId.pharmacy.egroup = "pharmacy";
  addTags("gianteagle", ["emergency"]); if (byId.gianteagle) { byId.gianteagle.egroup = "grocery"; byId.gianteagle.egroups = ["grocery", "pharmacy"]; }
  addTags("walmart", ["emergency"]); if (byId.walmart) { byId.walmart.egroup = "grocery"; byId.walmart.egroups = ["grocery", "pharmacy"]; }
  addTags("sheetz", ["emergency"]); if (byId.sheetz) { byId.sheetz.egroup = "gas"; byId.sheetz.egroups = ["gas", "convenience"]; }
  addTags("dollartree", ["emergency"]); if (byId.dollartree) byId.dollartree.egroup = "convenience";
  addTags("carwash", ["emergency"]); if (byId.carwash) byId.carwash.egroup = "carwash";

  window.FC_EMERG_GROUPS = [
    { id: "er", label: "24-hour hospitals & emergency rooms" },
    { id: "urgent", label: "Walk-in urgent care" },
    { id: "pharmacy", label: "Pharmacies" },
    { id: "vet", label: "Emergency veterinary hospital" },
    { id: "police", label: "Police departments" },
    { id: "grocery", label: "Grocery stores" },
    { id: "gas", label: "Gas stations" },
    { id: "convenience", label: "Convenience stores" },
    { id: "carwash", label: "Car washes" }
  ];
  window.FC_NONEMERG = [
    { label: "Girard Borough Police Department · non-emergency", phone: "814-868-7911", src: "Listed by Girard Borough" },
    { label: "Pennsylvania State Police · Girard Station", phone: "814-774-9611", src: "Listed by PA State Police" }
  ];

  /* Categories */
  var C = window.FC_CATEGORIES || [];
  var fi = C.findIndex(function (c) { return c.id === "favorites"; });
  if (!C.some(function (c) { return c.id === "winter"; })) {
    C.splice(fi < 0 ? C.length : fi, 0, { id: "winter", label: "❄️ Winter Adventures" });
  }
  if (!C.some(function (c) { return c.id === "emergency"; })) {
    var fi2 = C.findIndex(function (c) { return c.id === "favorites"; });
    C.splice(fi2 < 0 ? C.length : fi2, 0, { id: "emergency", label: "Emergency & Essentials" });
  }
  var M = window.FC_CAT_META || {};
  M.winter = { label: "Winter Adventures", color: "#285473", icon: "snow" };
  M.emergency = { label: "Emergency & Essentials", color: "#B5564A", icon: "cross" };
})();
