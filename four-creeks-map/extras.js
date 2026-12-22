/* Four Creeks Retreat · v2 additions — verified extras layered on top of data.js (data.js itself is unchanged).
   New spots verified Dec 2026:
   - Sara's Restaurant, 25 Peninsula Dr, Erie, PA 16505 — OpenStreetMap node "Sara's Restaurant" (42.1125273, -80.1551684);
     address/phone from Visit Erie and sarasandsallys.com. Drive from Four Creeks ≈ 25 min / 12.9 mi (OSRM routing).
   - AHN Express Care at Saint Vincent – West, 4247 W Ridge Rd, Erie, PA 16506 — OpenStreetMap clinic node (42.0764289, -80.1708503),
     US Census geocoder match for the address; hours/phone from erie.ahn.org. Drive ≈ 17 min / 9.2 mi (OSRM routing).
   Website URLs were each loaded and confirmed to be the business/agency's own page (Dec 2026). */
(function () {
  "use strict";
  var S = window.FC_SPOTS;

  S.push({
    id: "saras", name: "Sara’s Restaurant", short: "Sara’s",
    cats: ["icecream", "food", "restaurants"], primary: "icecream", bonus: true,
    address: "25 Peninsula Dr, Erie, PA 16505", phone: "814-833-1957",
    lat: 42.1125273, lng: -80.1551684, time: "25-minute drive", mode: "drive",
    photo: "img/saras.jpg",
    season: "Seasonal · Closes for Winter (Apr–Sept)",
    when: "Seasonal: April 1 through late September · Closed for the winter (reopens April 1)",
    hours: "In season: hours vary — check Sara’s before going",
    desc: "An Erie classic since 1980, right at the gateway to Presque Isle State Park — famous for its orange sherbet and vanilla twist soft serve, milkshakes made with real fruit, homemade onion rings, burgers, and hot dogs. A fun bonus stop before or after a beach day.",
    note: "Bonus Stop · Seasonal — Sara’s closes for the winter (typically open April 1 – late September). Check before you go.",
    website: "https://sarasandsallys.com/", highlight: "Bonus Stop · Seasonal"
  });

  if (!S.some(function (x) { return x.id === "ahnurgent" || x.id === "ahnwest"; })) {
    S.push({
      id: "ahnwest", name: "AHN Express Care at Saint Vincent – West", short: "AHN Express Care West",
      cats: ["health", "emergency"], primary: "emergency", photo: "img/ahnwest.jpg",
      season: "Open Year-Round", when: "Open year-round", hours: "Mon–Fri 7 AM–7 PM · Sat–Sun 8 AM–4 PM",
      address: "4247 W Ridge Rd, Erie, PA 16506", phone: "814-835-2580",
      lat: 42.0764289, lng: -80.1708503, time: "17-minute drive", mode: "drive",
      desc: "Walk-in express care from Allegheny Health Network (Saint Vincent) on West Ridge Road in Millcreek — for non-emergency illnesses and minor injuries during your stay.",
      note: "Listed hours: Mon–Fri 7 AM–7 PM · Sat–Sun 8 AM–4 PM. Hours can change, so call ahead. For emergencies, call 911.",
      website: "https://erie.ahn.org/locations/express-care-at-saint-vincent-west"
    });
  }

  /* Verified websites */
  var WEB = {
    fullcircle: "https://www.fullcirclewinery.com/",
    cakery: "https://www.mainstreetcakery.com/",
    olivers: "https://oliversrooftop.com/",
    westside: "https://westsidemarketerie.com/",
    mazza: "https://enjoymazza.com/brands/mazza-vineyards/",
    southshore: "https://enjoymazza.com/brands/south-shore-wine-company/",
    folly: "http://www.follysend.com/",
    fishusa: "https://www.fishusa.com/visit-the-pro-shop/",
    poorrichard: "https://www.poorrichardsfishing.com/",
    presque: "https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/presque-isle-state-park",
    eriebluffs: "https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/erie-bluffs-state-park",
    waldameer: "https://waldameer.com/",
    maritime: "https://www.eriemaritimemuseum.org/",
    hagen: "https://www.hagenhistory.org/"
  };
  /* Extra category memberships (beyond each spot's original cats / walkable flag) */
  var TAGS = {
    mike: ["family"],
    fullcircle: ["rainy", "experiences"],
    pool: ["outdoors", "family"],
    pharmacy: ["health"],
    dinor: ["family", "experiences"],
    mamabears: ["rainy", "family"],
    elkbridge: ["outdoors"],
    waterworks: ["outdoors", "family"],
    timhortons: [],
    cakery: ["family"],
    olivers: [],
    cork: [],
    westside: ["shopping", "rainy", "experiences"],
    godfrey: ["family", "experiences", "shopping"],
    castle: ["family", "experiences"],
    creamland: ["family", "experiences"],
    whiteturkey: ["family", "experiences"],
    twistedelk: ["rainy", "experiences"],
    mazza: ["rainy", "experiences"],
    southshore: ["rainy", "experiences"],
    lowerelk: ["outdoors"],
    walnut: ["outdoors"],
    folly: ["shopping"],
    fishusa: ["shopping"],
    poorrichard: ["shopping"],
    presque: ["outdoors", "family"],
    eriebluffs: ["outdoors"],
    lecpark: ["outdoors", "family"],
    waldameer: ["family"],
    maritime: ["rainy", "family", "experiences"],
    hagen: ["rainy", "experiences"],
    niagara: ["outdoors", "family", "experiences"],
    sheetz: [],
    gianteagle: ["shopping", "health"],
    walmart: ["shopping", "health"],
    dollartree: ["shopping"],
    carwash: [],
    saras: ["family", "experiences"],
    ahnwest: []
  };
  S.forEach(function (s) {
    if (WEB[s.id] && !s.website) s.website = WEB[s.id];
    s.tags = TAGS[s.id] || [];
  });

  window.FC_CATEGORIES = [
    { id: "all", label: "All" },
    { id: "walkable", label: "Walkable" },
    { id: "food", label: "Restaurants & Coffee" },
    { id: "icecream", label: "Ice Cream" },
    { id: "outdoors", label: "Beaches & Outdoors" },
    { id: "fishing", label: "Fishing" },
    { id: "shopping", label: "Shopping" },
    { id: "wine", label: "Wineries & Breweries" },
    { id: "family", label: "Family Activities" },
    { id: "health", label: "Healthcare & Pharmacies" },
    { id: "essentials", label: "Gas & Essentials" },
    { id: "experiences", label: "Local Experiences" },
    { id: "favorites", label: "Favorites" }
  ];
  var M = window.FC_CAT_META;
  M.food.label = "Restaurants & Coffee";
  M.icecream.label = "Ice Cream";
  M.wine.label = "Wineries & Breweries";
  M.fishing.label = "Fishing";
  M.parks.label = "Parks & Outdoors";
  M.essentials.label = "Gas & Essentials";
  M.health = { label: "Healthcare & Pharmacies", color: "#B5564A", icon: "cross" };
  M.outdoors = { label: "Beaches & Outdoors", color: "#285473", icon: "wave" };
  M.shopping = { label: "Shopping", color: "#8C6A4A", icon: "bag" };
  M.family = { label: "Family Activities", color: "#3E6650", icon: "tree" };
  M.experiences = { label: "Local Experiences", color: "#B59150", icon: "compass" };
  M.favorites = { label: "Favorites", color: "#B5564A", icon: "heart" };

  /* Curated editorial sections. Every item references a verified spot id (or opens the passport). */
  window.FC_SECTIONS = [
    { id: "picks", kicker: "Curated by your hosts", title: "Local’s Picks", icon: "star",
      intro: "The places we send friends to first — close to home, full of character, and easy to love.",
      items: [
        { id: "fullcircle", why: "A family-owned winery and wine bar just a few doors down." },
        { id: "mamabears", why: "Espresso and house gelato on Main Street — Crawl stop #1." },
        { id: "dinor", why: "A classic Girard diner with roots back to 1913, a 5-minute walk away." },
        { id: "mike", why: "Mom-and-pop Italian with homemade sauces, just a few doors down." },
        { id: "lecpark", why: "Our pick for a Lake Erie sunset, about 8 minutes away." },
        { id: "twistedelk", why: "Craft beer, cocktails, and a full menu in Lake City." }
      ] },
    { id: "rainy", kicker: "When the sky turns gray", title: "Rainy Day Activities", icon: "rain",
      intro: "Indoor favorites for a wet afternoon — museums, a winery down the street, and cozy places to linger.",
      items: [
        { id: "fullcircle", why: "Cozy up with a tasting a short walk from the front door." },
        { id: "mamabears", why: "Warm coffee and gelato, 5 minutes on foot." },
        { id: "westside", why: "A year-round indoor marketplace with local vendors and a bakery." },
        { id: "twistedelk", why: "House beers and a full menu, with Sunday brunch 11 AM–3 PM." },
        { id: "hagen", why: "A historic mansion and Millionaire’s Row in Erie." },
        { id: "maritime", why: "Home port of the U.S. Brig Niagara and Battle of Lake Erie exhibits." },
        { id: "mazza", why: "A Mediterranean-style tasting room in North East wine country." }
      ] },
    { id: "gems", kicker: "Off the beaten path", title: "Hidden Gems", icon: "gem",
      intro: "Quiet corners and small-town treasures that many visitors drive right past.",
      items: [
        { id: "lowerelk", why: "Woodland trails where you can watch big fish move through clear, shallow riffles." },
        { id: "waterworks", why: "A 1.75-mile creekside trail and a children’s fishing pond." },
        { id: "fullcircle", why: "A historic-building wine bar hiding in plain sight on Main Street." },
        { id: "godfrey", why: "A country farm market with Penn State Berkey Creamery ice cream." },
        { id: "dinor", why: "Old-school diner charm dating to 1913." },
        { tip: true, title: "Sunflowers on Walnut", badge: "Seasonal · Late July – early Sept", meta: "Just one block down · Walnut St",
          why: "Just one block down from Four Creeks Retreat, on Walnut Street. Seasonal — typically in bloom from late July to early September." }
      ] },
    { id: "family", kicker: "For all ages", title: "Family Activities", icon: "family",
      intro: "Easy wins for kids and grown-ups, from a pool two minutes away to beaches, coasters, and ice cream.",
      items: [
        { id: "pool", why: "The borough pool and shady park, a 2-minute walk away (summer season)." },
        { id: "passport", why: "Collect all five stamps — plus a bonus stop at Sara’s." },
        { id: "waterworks", why: "An ADA-accessible children’s fishing pond and creekside trail." },
        { id: "presque", why: "Sandy Lake Erie beaches and gentle summer water." },
        { id: "waldameer", why: "Classic coasters, thrill rides, and the Water World water park." }
      ] },
    { id: "sunset", kicker: "Golden hour on Lake Erie", title: "Sunsets", icon: "sunset",
      intro: "Lake Erie faces west, so the sun sets right over the water. Arrive a little early and bring a layer.",
      items: [
        { id: "lecpark", why: "Kim’s personal sunset pick — Lake Erie Community Park is known for its beautiful sunsets.", badge: "#1 Sunset Spot · Kim’s pick" },
        { id: "presque", why: "Head for Sunset Point near Beach 10 on the park’s western shore." },
        { id: "eriebluffs", why: "Dramatic bluff overlooks above the shoreline, about 10 minutes away." },
        { id: "olivers", why: "Dinner and drinks overlooking Presque Isle Bay from the eighth floor." }
      ] }
  ];

  /* Take the Scenic Route — drives follow real, named roads; stops are verified spot ids. */
  window.FC_DRIVES = [
    { id: "lakeroad", title: "Route 5 · The Lake Road", sub: "East along Lake Erie through Lake City & Fairview toward Presque Isle",
      icon: "wave",
      text: "Follow West Lake Road (Route 5) east from the Girard area as it traces the Lake Erie shore through Lake City and Fairview, continuing toward Erie and Presque Isle. It’s the prettiest way to string together shoreline parks and summer ice cream.",
      stops: ["lecpark", "twistedelk", "godfrey", "castle", "presque"],
      g: "https://www.google.com/maps/dir/?api=1&origin=42.0016356,-80.3151152&destination=42.1560,-80.1100&waypoints=42.0249840,-80.3477870%7C42.03601,-80.30812%7C42.0481263,-80.2625558&travelmode=driving",
      a: "https://maps.apple.com/?saddr=42.0016356,-80.3151152&daddr=42.1560,-80.1100&dirflg=d" },
    { id: "winecountry", title: "Route 5 · North East Wine Country", sub: "East along the lakeshore into Pennsylvania’s grape country",
      icon: "wine",
      text: "Follow Route 5 east along the Lake Erie shore, stopping for shoreline views at Lake Erie Community Park in Lake City, then continue into North East wine country for one winery stop at Mazza Vineyards on East Lake Road.",
      stops: ["lecpark", "mazza"],
      g: "https://www.google.com/maps/dir/?api=1&origin=42.0016356,-80.3151152&destination=42.2519866,-79.7984048&waypoints=42.0249840,-80.3477870&travelmode=driving",
      a: "https://maps.apple.com/?saddr=42.0016356,-80.3151152&daddr=42.0249840,-80.3477870+to:42.2519866,-79.7984048&dirflg=d" },
    { id: "ohio", title: "West Across the Ohio Line", sub: "To the 1950s White Turkey Drive-In in Conneaut",
      icon: "icecream",
      text: "Head west out of Girard toward the Ohio state line and into Conneaut for Ice Cream Crawl stop #5 — a retro drive-in open since 1952, famous for frosty mugs of root beer and root beer floats.",
      stops: ["eriebluffs", "whiteturkey"],
      g: "https://www.google.com/maps/dir/?api=1&origin=42.0016356,-80.3151152&destination=41.9409480,-80.5341955&travelmode=driving",
      a: "https://maps.apple.com/?saddr=42.0016356,-80.3151152&daddr=41.9409480,-80.5341955&dirflg=d" }
  ];

  /* Weekend Happenings — seasonal traditions only, no invented dates. */
  window.FC_HAPPENINGS = [
    { icon: "star", title: "Girard Dan Rice Days", when: "Late July – early August", spot: null,
      text: "Girard’s annual hometown celebration honoring the famous 19th-century circus showman Dan Rice, who lived in Girard. In 2025 it ran July 31 – August 2." },
    { icon: "wave", title: "Girard Borough Municipal Pool season", when: "Summer · early June – late August", spot: "pool",
      text: "The community pool a 2-minute walk away opens for the summer. The 2026 season ran June 7 – August 22." },
    { icon: "fish", title: "Fall & winter steelhead run", when: "October – April", spot: "elkbridge",
      text: "Steelhead move into Elk Creek and the other Lake Erie tributaries, drawing anglers from across the country to Steelhead Alley." },
    { icon: "wine", title: "Lake Erie Wine Country harvest", when: "Early fall", spot: "mazza",
      text: "Harvest season in North East wine country, along the Lake Erie shore east of Erie." },
    { icon: "icecream", title: "Ice cream stand season", when: "Spring – early fall", spot: "saras",
      text: "Many local stands and drive-ins, including Sara’s at Presque Isle, close for the winter and reopen for the warm season." },
    { icon: "sunflower", title: "Sunflowers on Walnut", when: "Seasonal · typically late July – early September", spot: null,
      text: "Kim’s local tip: sunflowers just one block down from Four Creeks Retreat, on Walnut Street. They are typically in bloom from late July to early September." },
    { icon: "tree", title: "Waldameer & Water World season", when: "Late spring – early fall", spot: "waldameer",
      text: "Erie’s classic amusement park and water park operate seasonally." }
  ];

  /* Plan My Day vibes. leg = approximate drive from the previous stop (OSRM routing, rounded); first leg is from Four Creeks Home. */
  window.FC_PLANS = [
    { id: "walk", title: "Walkable Girard", icon: "walk", blurb: "Stay close to home and explore Main Street on foot.",
      steps: [
        { slot: "Morning", id: "dinor", leg: "5-minute walk from home", tip: "Breakfast at a diner with roots back to 1913." },
        { slot: "Late morning", id: "mamabears", leg: "about a 1-minute walk from the Dinor", tip: "Coffee and the first Ice Cream Crawl stamp." },
        { slot: "Afternoon", id: "pool", leg: "2-minute walk from Mama Bears", tip: "Pool and park time in summer; a shady stroll any season." },
        { slot: "Late afternoon", id: "elkbridge", leg: "about a 10-minute walk from the park", tip: "Watch the water — and the steelhead in fall and winter." },
        { slot: "Evening", id: "mike", leg: "about a 12-minute walk from the bridge", tip: "Homemade Italian a few doors from home." },
        { slot: "Nightcap", id: "fullcircle", leg: "2-minute walk from Mike N’ Dangelo’s", tip: "A glass of wine at the winery down the street." }
      ] },
    { id: "beach", title: "Beach & Sunset Day", icon: "sunset", blurb: "Shoreline parks, ice cream, and a Lake Erie sunset.",
      steps: [
        { slot: "Morning", id: "lecpark", leg: "8-minute drive from home", tip: "Start with the lakeshore in Lake City." },
        { slot: "Midday", id: "castle", leg: "8-minute drive from Lake Erie Community Park", tip: "Ice cream (and mini golf in season) at Crawl stop #3." },
        { slot: "Afternoon", id: "presque", leg: "about a 30-minute drive from Castle Ice Cream", tip: "Beach time on the Presque Isle peninsula." },
        { slot: "Late afternoon", id: "saras", leg: "about a 15-minute drive from Presque Isle", tip: "Bonus ice cream stop at the gateway to Presque Isle (seasonal)." },
        { slot: "Sunset", id: "lecpark", leg: "about a 24-minute drive from Sara’s", tip: "Return west for a sunset over Lake Erie." }
      ] },
    { id: "steelhead", title: "Steelhead Angler Day", icon: "fish", blurb: "Gear up, fish Elk Creek, and refuel in Girard.",
      steps: [
        { slot: "Early morning", id: "timhortons", leg: "2-minute drive from home", tip: "Coffee and breakfast to go, 2 minutes east on Main Street." },
        { slot: "Morning", id: "folly", leg: "about a 13-minute drive from Tim Hortons", tip: "Closest bait and tackle shop, beside Elk Creek. Licenses at huntfish.pa.gov." },
        { slot: "Midday", id: "lowerelk", leg: "about a 20-minute drive from Folly’s End", tip: "Woodland trails and clear riffles along lower Elk Creek." },
        { slot: "Afternoon", id: "waterworks", leg: "about a 9-minute drive from the reserve", tip: "Elk Creek Trail from Waterworks Park." },
        { slot: "Evening", id: "dinor", leg: "about a 3-minute drive from the trail", tip: "A hearty dinner back in Girard." }
      ] },
    { id: "wine", title: "Wine & Dine", icon: "wine", blurb: "Coffee and Main Street in the morning, lake views in the afternoon, and one winery with dinner to finish the day.",
      steps: [
        { slot: "Morning", id: "mamabears", leg: "5-minute walk from home", tip: "Coffee on walkable Main Street." },
        { slot: "Late morning", id: "dinor", leg: "a short walk along Main Street", tip: "Old-school diner breakfast or brunch, dating to 1913." },
        { slot: "Midday", id: "lecpark", leg: "about an 8-minute drive from Main Street", tip: "Lake Erie shoreline views — Kim’s personal sunset pick, lovely earlier in the day too." },
        { slot: "Afternoon", id: "fullcircle", leg: "about an 8-minute drive back to Girard", tip: "The day’s one winery stop — just a few doors down from the house." },
        { slot: "Evening", id: "mike", leg: "a short walk along Main Street", tip: "Dinner just down the street. Please use a designated driver." }
      ] },
    { id: "family", title: "Family Fun", icon: "family", blurb: "Pool, creek, coasters, and ice cream for every age.",
      steps: [
        { slot: "Morning", id: "pool", leg: "2-minute walk from home", tip: "Summer swims at the borough pool and park." },
        { slot: "Late morning", id: "waterworks", leg: "3-minute drive from the park", tip: "Children’s fishing pond and the Elk Creek Trail." },
        { slot: "Lunch", id: "godfrey", leg: "about a 9-minute drive from the trail", tip: "Farm-market ice cream — Crawl stop #2." },
        { slot: "Afternoon", id: "waldameer", leg: "about a 20-minute drive from Godfrey Run", tip: "Coasters and Water World (seasonal)." },
        { slot: "Late afternoon", id: "saras", leg: "about a 3-minute drive from Waldameer", tip: "Bonus twist cones next door to Waldameer (seasonal)." }
      ] },
    { id: "rainy", title: "Rainy Day", icon: "rain", blurb: "Indoor favorites when the weather isn’t cooperating.",
      steps: [
        { slot: "Morning", id: "mamabears", leg: "5-minute walk from home", tip: "Coffee and gelato on Main Street." },
        { slot: "Late morning", id: "hagen", leg: "about a 30-minute drive from Mama Bears", tip: "History and Millionaire’s Row mansions." },
        { slot: "Midday", id: "maritime", leg: "about a 4-minute drive from the Hagen History Center", tip: "The U.S. Brig Niagara and Lake Erie maritime history." },
        { slot: "Afternoon", id: "westside", leg: "about an 11-minute drive from the Maritime Museum", tip: "Browse the indoor marketplace and grab a bite." },
        { slot: "Evening", id: "fullcircle", leg: "about a 20-minute drive from Westside Market", tip: "Wine a few doors from home." }
      ] }
  ];

  /* Photos (Dec 2026): every spot gets a real, locally stored photo. */
  var PHOTOS = {pharmacy: "img/pharmacy.jpg", elkbridge: "img/elkbridge.jpg", waterworks: "img/waterworks.jpg", timhortons: "img/timhortons.jpg", lowerelk: "img/lowerelk.jpg", walnut: "img/walnut.jpg", folly: "img/folly.jpg", fishusa: "img/fishusa.jpg", poorrichard: "img/poorrichard.jpg", presque: "img/presque.jpg", eriebluffs: "img/eriebluffs.jpg", lecpark: "img/lecpark.jpg", waldameer: "img/waldameer.jpg", maritime: "img/maritime.jpg", hagen: "img/hagen.jpg", niagara: "img/niagara.jpg", sheetz: "img/sheetz.jpg", gianteagle: "img/gianteagle.jpg", walmart: "img/walmart.jpg", dollartree: "img/dollartree.jpg", carwash: "img/carwash.jpg", saras: "img/saras.jpg", ahnwest: "img/ahnwest.jpg"};
  S.forEach(function (s) { if (!s.photo && PHOTOS[s.id]) s.photo = PHOTOS[s.id]; });
  window.FC_TIP_PHOTOS = { sunflowers: "img/sunflowers.jpg" };
})();

window.FC_SURPRISE_DATE = window.FC_SURPRISE_DATE || ["olivers", "cork", "mike", "fullcircle", "lecpark", "presque"];
window.FC_SURPRISE_KID = window.FC_SURPRISE_KID || ["pool", "waldameer", "castle", "saras", "mamabears", "elkbridge", "presque"];
window.FC_DATE_PLANS = window.FC_DATE_PLANS || [];
