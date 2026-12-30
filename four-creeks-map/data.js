/* Four Creeks Retreat · 159 Main St E, Girard, PA · Verified Digital Concierge Data (Sand and Stay) */
(function () {
  "use strict";
  window.FC_HOME = {
  "id": "home",
  "name": "Four Creeks Retreat",
  "address": "159 Main St E, Girard, PA 16417",
  "lat": 42.0016356,
  "lng": -80.3151152,
  "photo": "images/four-creeks-home.jpg",
  "desc": "Your spacious Lake Erie home base in historic Girard — in the heart of Steelhead Alley, steps from Main Street dining and Full Circle Winery, and minutes from Lake Erie parks and Presque Isle.",
  "note": "Check-in 4:00 PM · Check-out 10:00 AM · Hosted by Sand and Stay"
};
  window.FC_CATEGORIES = [
  {
    "id": "all",
    "label": "All"
  },
  {
    "id": "walkable",
    "label": "Walkable"
  },
  {
    "id": "food",
    "label": "Food & Coffee"
  },
  {
    "id": "icecream",
    "label": "Ice Cream Crawl"
  },
  {
    "id": "wine",
    "label": "Wineries & Brews"
  },
  {
    "id": "fishing",
    "label": "Fishing & Creeks"
  },
  {
    "id": "parks",
    "label": "Parks & Pool"
  },
  {
    "id": "essentials",
    "label": "Essentials"
  }
];
  window.FC_CAT_META = {
  "food": {
    "label": "Food & Coffee",
    "color": "#B4543A",
    "icon": "utensils"
  },
  "icecream": {
    "label": "Ice Cream Crawl",
    "color": "#C2557A",
    "icon": "icecream"
  },
  "wine": {
    "label": "Wineries & Brews",
    "color": "#6E3B5E",
    "icon": "wine"
  },
  "fishing": {
    "label": "Fishing & Creeks",
    "color": "#2C6E8F",
    "icon": "fish"
  },
  "parks": {
    "label": "Parks & Pool",
    "color": "#3E7A55",
    "icon": "tree"
  },
  "essentials": {
    "label": "Essentials",
    "color": "#5B6472",
    "icon": "bag"
  },
  "home": {
    "label": "Home Base",
    "color": "#A68952",
    "icon": "home"
  },
  "restaurants": {
    "label": "Restaurants",
    "color": "#B0623C"
  },
  "emergency": {
    "label": "Medical & Emergency",
    "color": "#B23A3A"
  },
  "walkable": {
    "label": "Walkable",
    "color": "#2F6E62"
  }
};
  window.FC_SPOTS = [
  {
    "id": "olivers",
    "name": "Oliver’s Rooftop",
    "short": "Oliver’s Rooftop",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "130 E Front St, Erie, PA 16507",
    "phone": "814-920-9666",
    "lat": 42.1358944,
    "lng": -80.08823,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "Chef-inspired seafood, steaks, and pasta on the eighth floor of the Hampton Inn & Suites on Erie’s Bayfront, with views of Presque Isle Bay and the U.S. Brig Niagara. Reservations recommended.",
    "note": "Special occasion & date night",
    "photo": "images/olivers-rooftop.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round (indoor waterfront dining; rooftop seasonal)",
    "hours": "Sun 10 AM–10 PM · Mon–Thu 11 AM–10 PM · Fri–Sat 11 AM–11 PM · Closed Thanksgiving & Christmas Day"
  },
  {
    "id": "fullcircle",
    "name": "Full Circle Winery",
    "short": "Full Circle Winery",
    "cats": [
      "wine"
    ],
    "walkable": true,
    "primary": "wine",
    "address": "12 Main St East, Girard, PA 16417",
    "phone": "814-402-1101",
    "lat": 42.0011184,
    "lng": -80.3167231,
    "time": "2-minute walk",
    "mode": "walk",
    "desc": "Just a few doors down from the house — a family-owned winery, wine bar, and wine store in a historic building in the heart of Girard.",
    "photo": "images/full-circle-winery.jpg",
    "highlight": "Just a few doors down",
    "season": "Open Year-Round",
    "when": "Open year-round (cozy indoor tasting room)",
    "hours": "Thu–Fri 4–9 PM · Closed Sat–Wed · Check social media for seasonal hour updates"
  },
  {
    "id": "pool",
    "name": "Girard Borough Municipal Pool & Girard Borough Park",
    "short": "Pool & Borough Park",
    "cats": [
      "parks"
    ],
    "walkable": true,
    "primary": "parks",
    "address": "Girard Borough Park, Girard, PA 16417",
    "lat": 42.00147,
    "lng": -80.3184,
    "time": "2-minute walk",
    "mode": "walk",
    "desc": "Just a 2-minute walk from the house — the borough’s outdoor community pool, set in the beautiful, shady Girard Borough Park with its picnic pavilion and pond.",
    "note": "Summer season · early June through late August (2026: June 7 – August 22) · public swim 1–7 PM, adult swim 7–8 PM",
    "photo": "images/girard-pool.jpg",
    "photo2": "images/girard-borough-park.jpg",
    "photo2cap": "Girard Borough Park",
    "season": "Pool: Summer Only (Jun–Aug) · Park: Year-Round",
    "when": "Municipal Pool: summer only, early June – late August (closed fall & winter) · Girard Borough Park grounds: open year-round",
    "hours": "Pool public swim 1–7 PM · Adult swim 7–8 PM (summer season only)"
  },
  {
    "id": "gianteagle",
    "name": "Giant Eagle – Girard (Closest Grocery)",
    "short": "Giant Eagle",
    "cats": [
      "essentials"
    ],
    "primary": "essentials",
    "address": "9125 W Ridge Rd, Girard, PA 16417",
    "phone": "814-774-2656",
    "lat": 42.0081668,
    "lng": -80.3024612,
    "time": "3-minute drive",
    "mode": "drive",
    "desc": "The closest full grocery store, with a pharmacy.",
    "note": "Prefer groceries waiting for you? Instacart delivers from local stores to the home.",
    "egroup": "grocery",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Store daily 7 AM–9 PM · Pharmacy Mon–Fri 9 AM–8 PM, Sat 9 AM–6 PM, Sun 9 AM–5 PM"
  },
  {
    "id": "pharmacy",
    "name": "Girard Pharmacy",
    "short": "Girard Pharmacy",
    "cats": [
      "essentials",
      "emergency"
    ],
    "walkable": true,
    "primary": "essentials",
    "address": "83 Main St West, Girard, PA 16417",
    "phone": "814-774-3700",
    "lat": 42.0001975,
    "lng": -80.3177102,
    "time": "4-minute walk",
    "mode": "walk",
    "desc": "The local neighborhood pharmacy, a short stroll west along Main Street.",
    "note": "Pharmacy hours can differ from store hours, so please call before making a special trip.",
    "egroup": "pharmacy",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Fri 9 AM–5 PM · Sat 9 AM–1 PM · Sun closed"
  },
  {
    "id": "cork",
    "name": "The Cork 1794",
    "short": "The Cork 1794",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "900 W Erie Plaza Dr, Erie, PA 16505",
    "phone": "814-651-0332",
    "lat": 42.107541,
    "lng": -80.1346349,
    "time": "25-minute drive",
    "mode": "drive",
    "desc": "A contemporary American restaurant and wine bar on Erie’s west side.",
    "note": "Special occasion & date night",
    "photo": "images/cork-1794.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Thu 11 AM–9 PM · Fri 11 AM–10 PM · Sat 10 AM–10 PM · Sun 10 AM–8 PM"
  },
  {
    "id": "mike",
    "name": "Mike N’ Dangelo’s Italian Restaurant & Pizzeria",
    "short": "Mike N’ Dangelo’s",
    "cats": [
      "food",
      "restaurants"
    ],
    "walkable": true,
    "primary": "food",
    "address": "137 Main St East, Girard, PA 16417",
    "phone": "814-774-0332",
    "lat": 42.001386,
    "lng": -80.3153118,
    "time": "1-minute walk",
    "mode": "walk",
    "desc": "A mom-and-pop Italian spot just a few doors down, with homemade sauces, pizza, pasta, and subs. Breakfast, lunch, and dinner; takeout and delivery.",
    "photo": "images/mike-n-dangelos.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Thu 11 AM–7:30 PM · Fri 11 AM–8:30 PM · Sat 12–8:30 PM · Sun closed"
  },
  {
    "id": "elkbridge",
    "name": "Elk Creek · West Main Street Bridge",
    "short": "Elk Creek Bridge",
    "cats": [
      "fishing"
    ],
    "walkable": true,
    "primary": "fishing",
    "address": "West Main Street bridge over Elk Creek, Girard, PA 16417",
    "lat": 41.99759,
    "lng": -80.32378,
    "time": "12-minute walk",
    "mode": "walk",
    "desc": "One of Pennsylvania’s best-known steelhead streams, and a lovely spot for a walk along the water. From the house, head west on Main Street to where West Main Street crosses the creek.",
    "note": "Steelhead Oct–Apr · Smallmouth bass Apr–May. Stick to public access corridors and obey all posted private property signs.",
    "season": "Open Year-Round · Steelhead Oct–Apr",
    "when": "Public creek access open year-round · Fall & winter Steelhead Run typically October – April",
    "hours": "Outdoor public access; daylight hours — respect posted private property boundaries"
  },
  {
    "id": "waterworks",
    "name": "Elk Creek Trail & Waterworks Park",
    "short": "Elk Creek Trail",
    "cats": [
      "fishing",
      "parks"
    ],
    "walkable": true,
    "primary": "fishing",
    "address": "Lake St & Park Dr, Girard Borough, PA 16417",
    "lat": 42.00356,
    "lng": -80.32991,
    "time": "20-minute walk",
    "mode": "walk",
    "desc": "A 1.75-mile natural trail along Elk Creek for hiking, fishing, and bird watching, starting at Waterworks Park, which also has a children’s fishing pond and a picnic pavilion.",
    "note": "About a 3-minute drive · free public parking on site · ADA-accessible children’s & handicapped fishing pond with pier.",
    "season": "Open Year-Round · Steelhead & Sledding",
    "when": "Park & Elk Creek trail open year-round · Steelhead Run Oct–Apr · Sledding when snow allows",
    "hours": "Public park & trail; open daily"
  },
  {
    "id": "dinor",
    "name": "Girard Dinor",
    "short": "Girard Dinor",
    "cats": [
      "food",
      "restaurants"
    ],
    "walkable": true,
    "primary": "food",
    "address": "222 Main St West, Girard, PA 16417",
    "phone": "814-402-1088",
    "lat": 41.9998907,
    "lng": -80.3191785,
    "time": "5-minute walk",
    "mode": "walk",
    "desc": "A classic Girard diner with roots going back to 1913, known for breakfast, broasted chicken, homemade soups, and pies.",
    "photo": "images/girard-dinor.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon & Wed–Fri 8 AM–2:30 PM · Sat–Sun 7:30 AM–2:30 PM · Tue closed"
  },
  {
    "id": "mamabears",
    "name": "Mama Bears Coffee & Gelato",
    "short": "Mama Bears",
    "cats": [
      "food",
      "icecream",
      "restaurants"
    ],
    "walkable": true,
    "primary": "food",
    "crawl": 1,
    "address": "129 Main St West, Girard, PA 16417",
    "lat": 41.9998935,
    "lng": -80.3181617,
    "time": "5-minute walk",
    "mode": "walk",
    "desc": "A cozy neighborhood coffee shop with espresso drinks and house gelato — and the first stop on the Four Creeks Ice Cream Crawl.",
    "photo": "images/mama-bears.jpg",
    "season": "Open Year-Round · Weekdays",
    "when": "Open year-round (coffee & gelato), weekdays — great winter ice cream pick when seasonal stands close",
    "hours": "Mon–Fri 8:30 AM–2:30 PM, plus Fri 4–6 PM · Occasional Bonus Saturdays on Facebook · Closed Sun"
  },
  {
    "id": "timhortons",
    "name": "Tim Hortons",
    "short": "Tim Hortons",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "808 Main St East, Girard, PA 16417",
    "phone": "814-622-0047",
    "lat": 42.0067017,
    "lng": -80.3079039,
    "time": "2-minute drive",
    "mode": "drive",
    "desc": "A quick coffee and breakfast run, just a 2-minute drive east on Main Street.",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Daily 5:30 AM–7 PM (dine-in & drive-thru)"
  },
  {
    "id": "cakery",
    "name": "Main Street Cakery Cafe",
    "short": "Main Street Cakery",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "7403 W Ridge Rd, Fairview, PA 16415",
    "phone": "814-474-4555",
    "lat": 42.0333,
    "lng": -80.2530658,
    "time": "7-minute drive",
    "mode": "drive",
    "desc": "A family-owned Fairview bakery and cafe serving breakfast, lunch, dinner, fresh pastries, desserts, and coffee. Closed Sundays.",
    "photo": "images/main-street-cakery.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Sat 7 AM–8 PM · Sun closed"
  },
  {
    "id": "westside",
    "name": "Westside Market on Powell",
    "short": "Westside Market",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "1119 Powell Ave, Erie, PA 16505",
    "phone": "814-616-0027",
    "lat": 42.0923922,
    "lng": -80.167362,
    "time": "20-minute drive",
    "mode": "drive",
    "desc": "A year-round indoor marketplace in Millcreek with local farmers and vendors: Mediterranean, American, and deli dishes, plus a bakery, gifts, and local products. Also great for local produce and specialty goods.",
    "photo": "images/westside-market.jpg",
    "season": "Open Year-Round (Indoor)",
    "when": "Open year-round (indoor marketplace)",
    "hours": "Wed–Fri 9 AM–6 PM · Sat 9 AM–2 PM · Sun–Mon closed · Check for winter Tuesday hours"
  },
  {
    "id": "godfrey",
    "name": "Godfrey Run Farm Market",
    "short": "Godfrey Run Farm",
    "cats": [
      "icecream"
    ],
    "primary": "icecream",
    "crawl": 2,
    "address": "8958 Westlake Rd, Lake City, PA 16423",
    "lat": 42.03601,
    "lng": -80.30812,
    "time": "7-minute drive",
    "mode": "drive",
    "desc": "A charming country farm market serving Penn State Berkey Creamery ice cream alongside local produce. Ice Cream Crawl stop #2.",
    "note": "Seasonal hours — many stands close for the winter, so check before you go.",
    "photo": "images/godfrey-run.jpg",
    "season": "Seasonal · Closes Jan–May (Mem Day–New Year’s)",
    "when": "Seasonal farm market: Memorial Day weekend through New Year’s · Closed January until Memorial Day weekend",
    "hours": "In season: Mon–Wed 10 AM–8 PM · Thu–Sat 10 AM–9 PM · Sun 10 AM–5 PM"
  },
  {
    "id": "castle",
    "name": "Castle Ice Cream (now Zim’s Summer Spot)",
    "short": "Castle Ice Cream",
    "cats": [
      "icecream"
    ],
    "primary": "icecream",
    "crawl": 3,
    "address": "7334 West Lake Rd, Fairview, PA 16415",
    "lat": 42.0481263,
    "lng": -80.2625558,
    "time": "10-minute drive",
    "mode": "drive",
    "desc": "A classic summer ice cream stand on West Lake Road with a mini golf course — now Zim’s Summer Spot. Ice Cream Crawl stop #3.",
    "note": "Seasonal hours — many stands close for the winter, so check before you go.",
    "photo": "images/castle-zims.jpg",
    "season": "Seasonal · Closes for Winter (May–Early Oct)",
    "when": "Seasonal ice cream & mini golf (now Zim’s Summer Spot): early May to early October · Closed for the winter",
    "hours": "Summer hours vary by day & weather — check Zim’s Summer Spot before going"
  },
  {
    "id": "creamland",
    "name": "Creamland",
    "short": "Creamland",
    "cats": [
      "icecream"
    ],
    "primary": "icecream",
    "crawl": 4,
    "address": "6221 West Ridge Rd, Erie, PA 16506",
    "phone": "814-833-4523",
    "lat": 42.0596836,
    "lng": -80.2092893,
    "time": "13-minute drive",
    "mode": "drive",
    "desc": "A beloved Erie drive-in for twist cones, flurries, hot fudge sundaes, and parfaits. Ice Cream Crawl stop #4.",
    "note": "Seasonal hours — many stands close for the winter, so check before you go.",
    "photo": "images/creamland.jpg",
    "season": "Seasonal · Closes for Winter (Spring–Fall)",
    "when": "Seasonal drive-in & ice cream stand: spring through early fall · Closed for the winter",
    "hours": "In season: Mon–Sat 11 AM–10 PM · Sun 12–10 PM"
  },
  {
    "id": "whiteturkey",
    "name": "White Turkey Drive-In",
    "short": "White Turkey Drive-In",
    "cats": [
      "icecream"
    ],
    "primary": "icecream",
    "crawl": 5,
    "address": "388 E Main Rd, Conneaut, OH 44030",
    "lat": 41.940948,
    "lng": -80.5341955,
    "time": "20-minute drive",
    "mode": "drive",
    "desc": "A retro roadside drive-in open since 1952, famous for frosty mugs of root beer, root beer floats, and ice cream. Ice Cream Crawl stop #5.",
    "note": "Seasonal hours — many stands close for the winter, so check before you go.",
    "photo": "images/white-turkey.jpg",
    "season": "Seasonal · Closes for Winter (May–Sept)",
    "when": "Seasonal drive-in: Mother’s Day weekend through Labor Day / late September · Closed fall & winter",
    "hours": "In season: daily 11 AM–7 PM · Cash only"
  },
  {
    "id": "twistedelk",
    "name": "Twisted Elk Brewery",
    "short": "Twisted Elk Brewery",
    "cats": [
      "wine"
    ],
    "primary": "wine",
    "address": "10139 W Lake Rd, Lake City, PA 16423",
    "phone": "814-402-1590",
    "lat": 42.0250282,
    "lng": -80.3460966,
    "time": "7-minute drive",
    "mode": "drive",
    "desc": "A local craft brewery with house beers, cocktails, and a full menu, plus Sunday brunch from 11 AM to 3 PM. Closed Tuesdays.",
    "photo": "images/twisted-elk.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon & Wed 3–9 PM · Thu–Fri 3–10 PM · Sat 11 AM–10 PM · Sun 11 AM–8 PM · Tue closed"
  },
  {
    "id": "mazza",
    "name": "Mazza Vineyards",
    "short": "Mazza Vineyards",
    "cats": [
      "wine"
    ],
    "primary": "wine",
    "address": "11815 E Lake Rd (Rt. 5), North East, PA 16428",
    "phone": "814-725-8695",
    "lat": 42.2519866,
    "lng": -79.7984048,
    "time": "50–55 minute drive",
    "mode": "drive",
    "desc": "The Mazza family’s flagship winery, with a Mediterranean-style tasting room and award-winning wines ranging from dry European varietals to sweet fruit wines.",
    "note": "Lake Erie Wine Country",
    "photo": "images/mazza-vineyards.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round, 7 days a week (except major holidays) · Wine harvest early fall",
    "hours": "Sept–June: Mon–Sat 9 AM–5:30 PM, Sun 12–4:30 PM · July–Aug: Fri–Sat until 7 PM, Sun 11 AM–5 PM"
  },
  {
    "id": "southshore",
    "name": "South Shore Wine Company",
    "short": "South Shore Wine Co.",
    "cats": [
      "wine"
    ],
    "primary": "wine",
    "address": "1120 Freeport Rd (Rt. 89), North East, PA 16428",
    "phone": "814-725-1585",
    "lat": 42.2296226,
    "lng": -79.833499,
    "time": "45–50 minute drive",
    "mode": "drive",
    "desc": "Owned by the Mazza family and famous for its historic stone cavern tasting room built in the 1860s. Known for sparkling wines.",
    "note": "Lake Erie Wine Country",
    "photo": "images/south-shore-wine.jpg",
    "season": "Open Year-Round",
    "when": "Open year-round, 7 days a week (except major holidays) · Wine harvest early fall",
    "hours": "Sept–June: Mon–Fri 12–5:30 PM, Sat 10 AM–5:30 PM, Sun 12–4:30 PM · July–Aug: Fri–Sat until 7 PM"
  },
  {
    "id": "lowerelk",
    "name": "Lower Elk Creek Nature Reserve",
    "short": "Lower Elk Creek Reserve",
    "cats": [
      "fishing"
    ],
    "primary": "fishing",
    "address": "N Creek Rd, Girard Township, PA",
    "lat": 42.011671,
    "lng": -80.364881,
    "time": "9-minute drive",
    "mode": "drive",
    "desc": "Scenic woodland trails along Elk Creek. The shallow, rocky riffles let you watch large fish moving through the clear water, away from the crowds.",
    "season": "Open Year-Round · Steelhead Oct–Apr",
    "when": "Nature reserve open year-round in daylight · Fall & winter Steelhead Run typically October – April",
    "hours": "Daylight hours; no posted gate hours"
  },
  {
    "id": "walnut",
    "name": "Walnut Creek Access / Marina",
    "short": "Walnut Creek Access",
    "cats": [
      "fishing"
    ],
    "primary": "fishing",
    "address": "241 Manchester Rd, Fairview, PA 16415",
    "lat": 42.0757074,
    "lng": -80.2365529,
    "time": "12-minute drive",
    "mode": "drive",
    "desc": "PFBC public access area and launch on Lake Erie — the closest charter launch to Four Creeks, used by Mike’s Walleye Rigs, Loco Loco Fishing Charters, and Bushwhacker Fishing Charters.",
    "note": "About 8 miles · Lake Erie boat charters are seasonal, typically May–October.",
    "season": "Year-Round Launch · Charters May–Oct",
    "when": "Boat launch & fish-cleaning station open year-round (24 hrs) · Marina office May–Nov · Lake Erie boat charters typically May–October",
    "hours": "Launch open 24 hours · Call marina/charters for seasonal schedules"
  },
  {
    "id": "folly",
    "name": "Folly’s End Fly, Tackle & Bait Shop",
    "short": "Folly’s End",
    "cats": [
      "fishing"
    ],
    "primary": "fishing",
    "address": "8600 Avonia Rd (PA-98), Girard, PA 16417",
    "phone": "814-474-5730",
    "lat": 41.9828694,
    "lng": -80.2355246,
    "time": "8-minute drive",
    "mode": "drive",
    "desc": "The closest bait and tackle shop to Four Creeks, right beside Elk Creek, with a full-line fly, tackle, and bait shop plus ice and camping supplies.",
    "note": "Closest tackle shop · ~4.5 miles · seasonal shop hours, call ahead (under new ownership as of June 2026).",
    "highlight": "Closest tackle shop",
    "season": "Open Year-Round · Seasonal Hours",
    "when": "Tackle shop open year-round with seasonal hours (busiest during Oct–Apr Steelhead Run) — please call ahead",
    "hours": "Seasonal hours — call ahead before heading over"
  },
  {
    "id": "fishusa",
    "name": "FishUSA Pro Shop",
    "short": "FishUSA Pro Shop",
    "cats": [
      "fishing"
    ],
    "primary": "fishing",
    "address": "6960 W Ridge Rd (US-20), Fairview, PA 16415",
    "phone": "814-616-2180",
    "lat": 42.0425555,
    "lng": -80.2394763,
    "time": "11-minute drive",
    "mode": "drive",
    "desc": "A year-round superstore open 7 days a week, with a full showroom (steelhead, fly, walleye, perch, and bass gear), plus line spooling, PA fishing licenses, launch permits, and area maps.",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Sat 9 AM–7 PM · Sun 9 AM–5 PM"
  },
  {
    "id": "poorrichard",
    "name": "Poor Richard’s Bait & Tackle",
    "short": "Poor Richard’s",
    "cats": [
      "fishing"
    ],
    "primary": "fishing",
    "address": "6821 W Lake Rd, Fairview, PA 16415",
    "phone": "814-474-5623",
    "lat": 42.0588916,
    "lng": -80.2409451,
    "time": "12-minute drive",
    "mode": "drive",
    "desc": "A family-owned shop for gear, bait, and expert local advice on steelhead and Lake Erie fishing. Also offers fish cleaning, fish smoking, and boat storage.",
    "note": "Open daily 5 AM–9 PM · call ahead for winter seasonal hours.",
    "season": "Open Year-Round · Call Ahead in Winter",
    "when": "Open year-round · Call ahead in winter for snow/weather hours",
    "hours": "Daily 5 AM–6 PM (winter hours may vary)"
  },
  {
    "id": "presque",
    "name": "Presque Isle State Park",
    "short": "Presque Isle",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "301 Peninsula Dr, Suite 1, Erie, PA 16505",
    "phone": "814-833-7424",
    "lat": 42.156,
    "lng": -80.11,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "Golden sandy beaches along the Lake Erie shoreline, with sailboats and kayaks on the calm summer water. A National Natural Landmark and a favorite for migrating birds.",
    "season": "Open Year-Round · Beaches Mem–Labor Day",
    "when": "State park open year-round (winter trails, ice dunes & sunset views) · Lifeguarded beaches & rentals Memorial Day – Labor Day",
    "hours": "Daily 5 AM–sunset (day-use areas close at dusk)"
  },
  {
    "id": "eriebluffs",
    "name": "Erie Bluffs State Park",
    "short": "Erie Bluffs",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "Main parking lot, 11122 W Lake Rd, Lake City, PA 16423",
    "phone": "814-833-7424",
    "lat": 42.01583,
    "lng": -80.37421,
    "time": "10-minute drive",
    "mode": "drive",
    "desc": "A wild, peaceful stretch of Lake Erie shoreline with about 2 miles of trails through old-growth forest and dramatic bluff overlooks. Terrain near the bluff edges is rugged.",
    "season": "Open Year-Round",
    "when": "State park & bluff trails open year-round",
    "hours": "Daily sunrise–sunset"
  },
  {
    "id": "lecpark",
    "name": "Lake Erie Community Park",
    "short": "Lake Erie Community Park",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "10192 W Lake Rd, Lake City, PA 16423",
    "lat": 42.024984,
    "lng": -80.347787,
    "time": "8-minute drive",
    "mode": "drive",
    "desc": "A Lake Erie shoreline park known for its beautiful sunsets.",
    "season": "Open Year-Round",
    "when": "Park & Lake Erie bluff overlooks open year-round",
    "hours": "Sunrise to evening daily"
  },
  {
    "id": "waldameer",
    "name": "Waldameer Park & Water World",
    "short": "Waldameer",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "Peninsula Dr, Erie, PA 16505",
    "lat": 42.1068245,
    "lng": -80.1554787,
    "time": "25-minute drive",
    "mode": "drive",
    "desc": "Classic roller coasters and thrill rides in the Erie tradition, plus the Water World water park with slides and pools.",
    "season": "Seasonal · Closes for Winter (May–Early Fall)",
    "when": "Seasonal amusement & water park: opens in May through early fall · Water World Memorial Day – Labor Day · Closed for winter",
    "hours": "Operating days & hours vary by month — check the park calendar"
  },
  {
    "id": "maritime",
    "name": "Erie Maritime Museum",
    "short": "Erie Maritime Museum",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "100 E Front St, Erie, PA 16507",
    "lat": 42.1364582,
    "lng": -80.0871807,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "Home port of the U.S. Brig Niagara, Commodore Perry’s War of 1812 flagship, with exhibits on the Battle of Lake Erie.",
    "season": "Open Year-Round (Indoor)",
    "when": "Open year-round (indoor museum)",
    "hours": "Wed–Sat 9:30 AM–5 PM · Sun 1–5 PM · Closed Mon–Tue & major holidays"
  },
  {
    "id": "hagen",
    "name": "Hagen History Center & Millionaire’s Row",
    "short": "Hagen History Center",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "356 W 6th St, Erie, PA 16507",
    "lat": 42.126779,
    "lng": -80.0936234,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "A historic mansion on West 6th Street, plus a self-guided walk past preserved Victorian and Gilded Age mansions.",
    "season": "Open Year-Round (Indoor)",
    "when": "Open year-round (indoor history center)",
    "hours": "Tue–Sat 10 AM–5 PM · Sun 12–5 PM · Closed Mondays & major holidays"
  },
  {
    "id": "niagara",
    "name": "Niagara Falls",
    "short": "Niagara Falls",
    "cats": [
      "parks"
    ],
    "primary": "parks",
    "address": "Niagara Falls State Park, Niagara Falls, NY",
    "lat": 43.0809524,
    "lng": -79.0683019,
    "time": "About 2-hour drive",
    "mode": "drive",
    "desc": "An incredible bucket-list day trip. Leave early (around 7–8 AM), go on a weekday if you can, and plan 4–6 hours at the falls.",
    "note": "Day trip · Bring a passport if you plan to cross into Canada for the best views.",
    "season": "Open Year-Round · Boat Tours Seasonal",
    "when": "Park grounds & falls overlooks open year-round · Seasonal boat tours & Cave of the Winds typically late spring – fall",
    "hours": "Park grounds open daily; attraction hours vary by season"
  },
  {
    "id": "sheetz",
    "name": "Sheetz",
    "short": "Sheetz",
    "cats": [
      "essentials"
    ],
    "primary": "essentials",
    "address": "809 Main St East, Girard, PA 16417",
    "lat": 42.0063379,
    "lng": -80.3073277,
    "time": "2-minute drive",
    "mode": "drive",
    "desc": "The closest gas station to Four Creeks Retreat, just east on Main Street.",
    "note": "0.5 miles away",
    "highlight": "Closest gas station",
    "season": "Open Year-Round · 24 Hours",
    "when": "Open year-round, 24 hours",
    "hours": "Open 24 hours"
  },
  {
    "id": "walmart",
    "name": "Walmart Supercenter",
    "short": "Walmart",
    "cats": [
      "essentials"
    ],
    "primary": "essentials",
    "address": "5350 W Ridge Rd, Erie, PA 16506",
    "phone": "814-835-0556",
    "lat": 42.0684382,
    "lng": -80.196164,
    "time": "16-minute drive",
    "mode": "drive",
    "desc": "Groceries, household goods, and a pharmacy.",
    "egroup": "grocery",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Store daily 6 AM–11 PM · Pharmacy Mon–Sat 9 AM–7 PM, Sun 10 AM–6 PM"
  },
  {
    "id": "dollartree",
    "name": "Dollar Tree",
    "short": "Dollar Tree",
    "cats": [
      "essentials"
    ],
    "primary": "essentials",
    "address": "9149 W Ridge Rd, Girard, PA 16417",
    "lat": 42.0081474,
    "lng": -80.3017765,
    "time": "4-minute drive",
    "mode": "drive",
    "desc": "A handy stop for household supplies.",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Daily 7 AM–11 PM"
  },
  {
    "id": "carwash",
    "name": "Niagara Car Wash",
    "short": "Niagara Car Wash",
    "cats": [
      "essentials"
    ],
    "primary": "essentials",
    "address": "705 Main St East, Girard, PA 16417",
    "phone": "814-452-9753",
    "lat": 42.005377,
    "lng": -80.3086898,
    "time": "2-minute drive",
    "mode": "drive",
    "desc": "A convenient car wash on Main Street East, handy for rinsing off after a day at the creek or lake.",
    "note": "Listed as open 24 hours.",
    "season": "Open Year-Round · 24 Hours",
    "when": "Open year-round",
    "hours": "Open 24 hours"
  },
  {
    "id": "ahnurgent",
    "name": "AHN Saint Vincent Urgent Care · West Erie",
    "cats": [
      "emergency"
    ],
    "primary": "emergency",
    "egroup": "urgent",
    "address": "4247 W Ridge Rd, Erie, PA 16506",
    "phone": "814-836-1190",
    "lat": 42.0811,
    "lng": -80.1753,
    "mins": 16,
    "time": "16–20 min drive",
    "photo": "img/ahnwest.jpg",
    "desc": "Walk-in urgent care on West Ridge Road for minor injuries, illnesses, and prescriptions.",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Fri 7 AM–7 PM · Sat–Sun 8 AM–4 PM"
  },
  {
    "id": "upmchamot",
    "name": "UPMC Hamot · 24-Hour Emergency Room",
    "cats": [
      "emergency"
    ],
    "primary": "emergency",
    "egroup": "er",
    "address": "201 State St, Erie, PA 16550",
    "phone": "814-877-6000",
    "lat": 42.1329,
    "lng": -80.0875,
    "mins": 24,
    "time": "24–28 min drive",
    "photo": "img/hamot.jpg",
    "desc": "Full-service 24-hour hospital emergency room and regional trauma center in downtown Erie. In a life-threatening emergency, always call 911.",
    "season": "Open Year-Round · 24 Hours",
    "when": "Open year-round · 24-hour Emergency Department",
    "hours": "Emergency Room open 24 hours · In an emergency call 911"
  },
  {
    "id": "sunflowers",
    "name": "Sunflowers on Walnut",
    "short": "Sunflowers on Walnut",
    "cats": [
      "parks"
    ],
    "walkable": true,
    "primary": "parks",
    "address": "Walnut St, Girard, PA 16417",
    "lat": 42.0003947,
    "lng": -80.3148486,
    "time": "2-minute walk",
    "mode": "walk",
    "desc": "Kim’s local tip: a cheerful patch of sunflowers just one block down from Four Creeks Retreat, on Walnut Street. A lovely little stroll for photos on a summer evening.",
    "note": "Seasonal — typically in bloom from late July to early September.",
    "photo": "img/sunflowers.jpg",
    "season": "Seasonal · In bloom late July – early Sept",
    "when": "In bloom late July – early Sept · Closed Oct–June",
    "openMonths": [7, 8, 9],
    "bestSeasons": ["summer", "fall"],
    "closedLabel": "Closed Oct – June"
  }
,
  {
    "id": "brewhaha",
    "name": "Brew Ha Ha at the Colony",
    "short": "Brew Ha Ha",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "2612 W 8th St, Erie, PA 16505",
    "phone": "814-833-2739",
    "lat": 42.1065234,
    "lng": -80.1420011,
    "time": "24-minute drive",
    "mode": "drive",
    "desc": "A welcoming neighborhood coffee shop in Erie’s Colony Plaza, serving espresso drinks, lattes, shaken espresso, chai, breakfast sandwiches, and house-made treats. Lake Erie Coffee Crawl stop #2.",
    "photo": "images/brew-ha-ha-colony.jpg",
    "website": "https://www.brewhahacolony.com/",
    "yelp": "https://www.yelp.com/biz/brew-ha-ha-erie",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Fri 7 AM–4 PM · Sat–Sun 8 AM–2 PM",
    "coffeeCrawl": 2
  },
  {
    "id": "pressed",
    "name": "Pressed Books & Coffee",
    "short": "Pressed",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "1535 W 8th St, Erie, PA 16505",
    "phone": "814-314-2827",
    "lat": 42.1146405,
    "lng": -80.1178108,
    "time": "26-minute drive",
    "mode": "drive",
    "desc": "Erie’s locally owned book and gift store with a full-service coffee shop, across from Frontier Park in Greengarden Place — espresso drinks, tea, and monthly specialty drinks alongside shelves of books. Lake Erie Coffee Crawl stop #3.",
    "photo": "images/pressed-books-coffee.jpg",
    "website": "https://www.pressedbooks.com/",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Coffee shop: Mon–Fri 8 AM–6 PM · Sat 9 AM–5 PM · Sun 9 AM–3 PM",
    "coffeeCrawl": 3
  },
  {
    "id": "emberforge",
    "name": "Ember + Forge",
    "short": "Ember + Forge",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "401 State St, Erie, PA 16501",
    "phone": "814-651-0718",
    "lat": 42.1313847,
    "lng": -80.0862383,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "A downtown Erie coffee shop pouring locally roasted coffee from Happy Mug Coffee in Edinboro, plus single origins, loose-leaf teas, and house syrups like golden milk and rosemary brown sugar. Lake Erie Coffee Crawl stop #4.",
    "photo": "images/ember-forge.jpg",
    "website": "https://www.emberandforge.com",
    "yelp": "https://www.yelp.com/biz/ember-forge-erie",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Fri 7 AM–5 PM · Sat–Sun 8 AM–2 PM",
    "coffeeCrawl": 4
  },
  {
    "id": "tipsybean",
    "name": "Tipsy Bean Café",
    "short": "Tipsy Bean",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "2425 Peach St, Erie, PA 16502",
    "phone": "814-218-1819",
    "lat": 42.1125169,
    "lng": -80.0753387,
    "time": "30-minute drive",
    "mode": "drive",
    "desc": "An Erie café that roasts its coffee on site, open every day of the week. Lake Erie Coffee Crawl stop #5.",
    "photo": "images/tipsy-bean.jpg",
    "website": "https://www.tipsybean.cafe",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Daily 7 AM–4 PM",
    "coffeeCrawl": 5
  },
  {
    "id": "puebloreal",
    "name": "Pueblo Real",
    "short": "Pueblo Real",
    "cats": [
      "food",
      "restaurants"
    ],
    "primary": "food",
    "address": "9155 W Ridge Rd, Girard, PA 16417",
    "phone": "814-402-1414",
    "lat": 42.0092180,
    "lng": -80.3028133,
    "time": "2-minute drive",
    "mode": "drive",
    "desc": "A casual Mexican restaurant on West Ridge Road in Girard, with tacos, fajitas, burritos, enchiladas, molcajetes, and margaritas.",
    "photo": "images/pueblo-real.jpg",
    "website": "https://pueblorealgirard.com/",
    "yelp": "https://www.yelp.com/biz/pueblo-real-girard",
    "price": "$",
    "season": "Open Year-Round",
    "when": "Open year-round",
    "hours": "Mon–Thu 11 AM–10 PM · Fri–Sat 11 AM–11 PM · Sun 11 AM–9 PM"
  }
];
})();
