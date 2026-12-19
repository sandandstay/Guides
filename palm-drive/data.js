// Palm Drive (Private Heated Pool Villa) · Digital Guidebook data
// Source of truth: Sand and Stay printed guest handbook for Private Heated Pool Villa, 3206 Palm Drive, Delray Beach, FL 33483.
// Coordinates geocoded from each verified street address (ArcGIS World Geocoder). Drive times: OSRM + Valhalla road routing with a local traffic buffer.
window.PALMDRIVE = {
  home: {
    name: "Private Heated Pool Villa",
    address: "3206 Palm Drive, Delray Beach, FL 33483",
    lat: 26.495093, lng: -80.061194
  },
  categories: [
    { id: "parks", label: "Beaches & Parks", short: "Beaches & Parks", color: "#2F6F9F", icon: "palm" },
    { id: "dining", label: "Dining", short: "Dining", color: "#B0623C", icon: "fork" },
    { id: "coffee", label: "Cafés, Bakeries & Sweet Treats", short: "Coffee", color: "#8A6240", icon: "cup" },
    { id: "things", label: "Things to Do & Breweries", short: "Things to Do", color: "#5E7A52", icon: "flag" },
    { id: "groceries", label: "Groceries", short: "Groceries", color: "#2F6E62", icon: "cart" },
    { id: "emergency", label: "Emergency & Essentials", short: "Emergency", color: "#B23A3A", icon: "cross" },
  ],
  spots: [
    /* ---------- parks ---------- */
    { id: "oceanfront", cat: "parks", group: "Beaches", name: "Oceanfront Park Beach",
      tag: "Beach", desc: "A beach park for a walk and a swim. The beach is open sunrise to 9 PM.", address: "6415 N Ocean Blvd, Ocean Ridge, FL 33435", phone: "561-742-6565", phoneLabel: "Beach HQ", drive: "about 8–11 min",
      lat: 26.530076, lng: -80.047612 },
    { id: "gulfstream", cat: "parks", group: "Beaches", name: "Gulfstream Park Beach Park",
      tag: "Beach", desc: "A beachfront county park with picnic areas and a playground, in the Town of Gulfstream.", address: "4489 N Ocean Blvd, Gulfstream, FL 33483", phone: "561-629-8775", phoneLabel: "Beach conditions", drive: "about 5–8 min",
      lat: 26.504542, lng: -80.052494 },
    { id: "inlet", cat: "parks", group: "Beaches", name: "Ocean Inlet Park · Boynton Beach Inlet",
      tag: "Waterfront", desc: "A waterfront park at the Boynton Beach Inlet, a great spot to watch the boats and the water.", address: "6990 N Ocean Blvd, Ocean Ridge, FL 33435", phone: "561-629-8770", phoneLabel: "Ocean Rescue", drive: "about 8–13 min",
      lat: 26.545159, lng: -80.044100 },
    { id: "wakodahatchee", cat: "parks", group: "Nature & gardens", name: "Wakodahatchee Wetlands",
      tag: "Nature", desc: "A boardwalk through the wetlands, lovely for birdwatching.", address: "13270 Jog Rd, Delray Beach, FL 33446", phone: "561-966-7000", drive: "about 16–23 min",
      lat: 26.478639, lng: -80.146964 },
    { id: "morikami", cat: "parks", group: "Nature & gardens", name: "Morikami Museum and Japanese Gardens",
      tag: "Culture", desc: "Japanese gardens and a museum, worth an afternoon.", address: "4000 Morikami Park Rd, Delray Beach, FL 33446", phone: "561-495-0233", drive: "about 24–31 min",
      lat: 26.428992, lng: -80.156465 },
    /* ---------- dining ---------- */
    { id: "deck84", cat: "dining", group: "Favorites in Delray Beach", name: "Deck 84",
      price: "$$", desc: "Casual waterfront food on the Intracoastal.", address: "840 E Atlantic Ave, Delray Beach, FL 33483", phone: "561-665-8484", drive: "about 5–8 min",
      lat: 26.461498, lng: -80.064675 },
    { id: "dada", cat: "dining", group: "Favorites in Delray Beach", name: "Dada",
      price: "$$", desc: "Dinner in a historic house just off the avenue, known for its eclectic art and creative American menu.", address: "52 N Swinton Ave, Delray Beach, FL 33444", phone: "561-330-3232", drive: "about 6–9 min",
      lat: 26.463296, lng: -80.073425 },
    { id: "garyrack", cat: "dining", group: "Favorites in Delray Beach", name: "Gary Rack's Farmhouse Kitchen",
      price: "$$", desc: "Comfort food on Atlantic Avenue, with a pet-friendly patio.", address: "204 E Atlantic Ave, Delray Beach, FL 33444", phone: "561-266-3642", drive: "about 5–8 min",
      lat: 26.461469, lng: -80.070932 },
    { id: "tramonti", cat: "dining", group: "Favorites in Delray Beach", name: "Tramonti Ristorante",
      price: "$$$", desc: "Traditional Italian dinner on Atlantic Avenue.", address: "119 E Atlantic Ave, Delray Beach, FL 33444", phone: "561-272-1944", drive: "about 6–9 min",
      lat: 26.461933, lng: -80.071578 },
    { id: "selini", cat: "dining", group: "Favorites in Delray Beach", name: "Selini",
      price: "$$$$", tag: "Greek", desc: "A charming, intimate Greek restaurant on Atlantic Avenue with coastal Mediterranean flavors and craft cocktails. Dinner only; closed Mondays and Tuesdays.", address: "502 E Atlantic Ave, Delray Beach, FL 33483", phone: "561-808-7711", drive: "about 5–8 min",
      lat: 26.461402, lng: -80.067839 },
    { id: "lesorelle", cat: "dining", group: "More favorites in Delray Beach", name: "Le Sorelle Restaurant Downtown",
      price: "$$$", desc: "Italian classics and pizza in downtown Delray Beach, open for dinner.", address: "20 SE 5th Ave, Delray Beach, FL 33483", phone: "561-437-1440", drive: "about 5–8 min",
      lat: 26.461327, lng: -80.068231 },
    { id: "amar", cat: "dining", group: "More favorites in Delray Beach", name: "Amar Mediterranean Kitchen & Bar",
      price: "$$", desc: "Mediterranean plates just off Atlantic Avenue.", address: "25 SE 6th Ave, Delray Beach, FL 33483", phone: "561-865-5653", drive: "about 6–9 min",
      lat: 26.461099, lng: -80.066799 },
    { id: "wineroom", cat: "dining", group: "More favorites in Delray Beach", name: "The Wine Room Kitchen & Bar",
      price: "$$$", desc: "Wine and dinner on Atlantic Avenue.", address: "411 E Atlantic Ave, Suite C, Delray Beach, FL 33483", phone: "561-243-9463", drive: "about 5–8 min",
      lat: 26.461949, lng: -80.068648 },
    { id: "bourbonsteak", cat: "dining", group: "More favorites in Delray Beach", name: "Bourbon Steak by Michael Mina",
      price: "$$$$", desc: "A steakhouse at The Seagate, at the east end of Atlantic Avenue near the beach.", address: "1000 E Atlantic Ave, Delray Beach, FL 33483", phone: "561-656-8070", drive: "about 7–10 min",
      lat: 26.461179, lng: -80.061273 },
    { id: "sweetwater", cat: "dining", group: "A short drive to Boynton Beach", name: "Sweetwater Bar & Grill",
      price: "$$", desc: "A lively neighborhood spot on South Federal Highway with creative small plates, cocktails, and a speakeasy feel. Open for dinner from 5 PM.", address: "1507 S Federal Hwy, Boynton Beach, FL 33435", phone: "561-509-9277", drive: "about 3–5 min",
      lat: 26.515209, lng: -80.059186 },
    /* ---------- coffee ---------- */
    { id: "grelma", cat: "coffee", name: "Grelma Bakery Cafe", price: "$",
      tag: "Bakery", desc: "An authentic Italian café with fresh pastries and lunch, in Delray Beach. Closed Mondays.", address: "3125 S Federal Hwy, Suite 12, Delray Beach, FL 33483", phone: "561-450-7462", drive: "about 11–15 min",
      lat: 26.426128, lng: -80.071708 },
    { id: "glimmer", cat: "coffee", name: "Glimmer Cafe", price: "$$",
      tag: "Coffee", desc: "Coffee in downtown Delray Beach.", address: "325 NE 3rd Ave, Unit C, Delray Beach, FL 33444", phone: "561-450-6137", drive: "about 5–7 min",
      lat: 26.467569, lng: -80.070016 },
    { id: "koco", cat: "coffee", name: "KoCo Café & Bakery", price: "$",
      tag: "Bakery", desc: "Yummy coffee and a bakery with Latin-Caribbean pastries and breakfast, in Boynton Beach. Closed Mondays.", address: "320D N Congress Ave, Boynton Beach, FL 33426", phone: "561-200-0018", drive: "about 9–12 min",
      lat: 26.528854, lng: -80.089743 },
    { id: "sinful", cat: "coffee", name: "Sinful Crepes", price: "$",
      tag: "Sweet treats", desc: "Sweet and savory crepes, coffee, and desserts, open daily 9 AM to 4 PM in Boynton Beach.", address: "1050 E Gateway Blvd, Suite 103, Boynton Beach, FL 33426", phone: "561-509-7309", drive: "about 10–14 min",
      lat: 26.550304, lng: -80.076433 },
    /* ---------- things ---------- */
    { id: "atlanticave", cat: "things", group: "Downtown Delray Beach", name: "Atlantic Avenue, Delray Beach",
      tag: "Stroll", desc: "Lined with restaurants, bars, and shops. A great evening stroll.", address: "E Atlantic Ave & NE 2nd Ave, Delray Beach, FL 33444", phone: "561-243-1077", phoneLabel: "Downtown Delray Beach", drive: "about 5–8 min",
      lat: 26.461651, lng: -80.071077 },
    { id: "silverball", cat: "things", group: "Downtown Delray Beach", name: "Silverball Retro Arcade",
      tag: "Games", desc: "Pinball and classic arcade games.", address: "19 NE 3rd Ave, Delray Beach, FL 33483", phone: "561-266-3294", drive: "about 6–9 min",
      lat: 26.462367, lng: -80.069761 },
    { id: "popstroke", cat: "things", group: "Family fun", name: "PopStroke",
      tag: "Games", desc: "A putting course and casual bites.", address: "1314 N Federal Hwy, Delray Beach, FL 33483", phone: "561-800-4520", drive: "about 3–5 min",
      lat: 26.478814, lng: -80.067044 },
    { id: "copperpoint", cat: "things", group: "Local breweries", name: "Copperpoint Brewing Company",
      desc: "A local craft brewery in Boynton Beach.", address: "151 Commerce Rd, Boynton Beach, FL 33426", phone: "561-508-7676", drive: "about 11–15 min",
      lat: 26.559594, lng: -80.073041 },
    { id: "nobo", cat: "things", group: "Local breweries", name: "NOBO Brewing Company",
      desc: "A local craft brewery in Boynton Beach.", address: "2901 Commerce Park Dr, Boynton Beach, FL 33426", phone: "561-320-1522", drive: "about 12–15 min",
      lat: 26.555043, lng: -80.071303 },
    /* ---------- groceries ---------- */
    { id: "publix", cat: "groceries", order: 1, badge: "Closest",
      name: "Publix", address: "501 SE 18th Ave, Boynton Beach, FL 33435", phone: "561-292-4080", drive: "about 3–5 min",
      lat: 26.512757, lng: -80.061375 },
    { id: "publixdelray", cat: "groceries", order: 2, name: "Publix – Downtown Delray Beach",
      address: "555 NE 5th Ave, Delray Beach, FL 33483", drive: "about 4–7 min",
      lat: 26.471058, lng: -80.067534 },
    /* ---------- emergency ---------- */
    { id: "bethesda", cat: "emergency", group: "Hospitals & emergency rooms", name: "Bethesda Hospital East ER (Baptist Health)",
      tag: "24-hour ER", desc: "Hospital emergency room, open 24 hours.", address: "2815 S Seacrest Blvd, Boynton Beach, FL 33435", phone: "561-737-7733", drive: "about 4–6 min",
      lat: 26.505194, lng: -80.070251 },
    { id: "mdnow", cat: "emergency", group: "Urgent care", name: "MD Now Urgent Care – East Boynton Beach",
      desc: "Urgent care on South Federal Highway.", address: "1625 S Federal Hwy, Boynton Beach, FL 33435", phone: "561-945-0544", drive: "about 3–5 min",
      lat: 26.513421, lng: -80.059362 },
    { id: "walgreens", cat: "emergency", group: "Pharmacies", badge: "Closest pharmacy",
      name: "Walgreens", desc: "Pharmacy hours can differ from store hours, so please call before making a special trip.", address: "1634 S Federal Hwy, Boynton Beach, FL 33435", phone: "561-737-1260", drive: "about 2–4 min",
      lat: 26.513153, lng: -80.058476 },
    { id: "cvs", cat: "emergency", group: "Pharmacies", name: "CVS Pharmacy – Delray Beach",
      desc: "Pharmacy hours can differ from store hours, so please call before making a special trip.", address: "700 NE 7th Ave, Delray Beach, FL 33483", phone: "561-276-5957", drive: "about 4–6 min",
      lat: 26.473537, lng: -80.066332 },
  ],

  plans: [
    {
      "id": "beachday",
      "title": "Beach Day",
      "kicker": "Ocean, sand & sunset",
      "tone": "blue",
      "blurb": "An easy beach day on the Atlantic, about 5–11 minutes east.",
      "stops": [
        {
          "time": "Morning",
          "spot": "glimmer",
          "text": "Coffee at Glimmer Cafe in downtown Delray Beach."
        },
        {
          "time": "Midday",
          "spot": "gulfstream",
          "text": "Sunshine, swimming, and a picnic at Gulfstream Park Beach Park."
        },
        {
          "time": "Afternoon",
          "spot": "oceanfront",
          "text": "Head north to Oceanfront Park Beach for a walk along the shore. The beach is open sunrise to 9 PM."
        },
        {
          "time": "Evening",
          "spot": "deck84",
          "text": "Casual waterfront dinner at Deck 84 on the Intracoastal."
        }
      ],
      "note": "If you’re planning a beach day, bring sunscreen, water, and beach towels. Beach essentials are provided at the home."
    },
    {
      "id": "avenueday",
      "title": "Atlantic Avenue Day",
      "kicker": "Downtown Delray Beach",
      "tone": "gold",
      "blurb": "Stroll, shop, and eat your way along Delray Beach’s famous avenue, about 5–8 minutes away.",
      "stops": [
        {
          "time": "Morning",
          "spot": "grelma",
          "text": "Italian pastries and coffee at Grelma Bakery Cafe (closed Mondays)."
        },
        {
          "time": "Midday",
          "spot": "atlanticave",
          "text": "Stroll Atlantic Avenue for boutiques, galleries, and people-watching."
        },
        {
          "time": "Afternoon",
          "spot": "silverball",
          "text": "Play pinball and classic arcade games at Silverball Retro Arcade."
        },
        {
          "time": "Evening",
          "spot": "amar",
          "text": "Mediterranean dinner at Amar Mediterranean Kitchen & Bar."
        }
      ],
      "note": "Atlantic Avenue gets busy on weekend evenings, so reservations are a good idea for dinner."
    },
    {
      "id": "natureday",
      "title": "Nature & Gardens Day",
      "kicker": "Boardwalks, birds & Japanese gardens",
      "tone": "sage",
      "blurb": "A slower day exploring the wetlands and gardens west of town.",
      "stops": [
        {
          "time": "Morning",
          "spot": "koco",
          "text": "Coffee and fresh pastries at KoCo Café & Bakery (closed Mondays)."
        },
        {
          "time": "Late morning",
          "spot": "wakodahatchee",
          "text": "Walk the boardwalk at Wakodahatchee Wetlands for birdwatching."
        },
        {
          "time": "Afternoon",
          "spot": "morikami",
          "text": "Spend the afternoon at the Morikami Museum and Japanese Gardens."
        },
        {
          "time": "Evening",
          "spot": "lesorelle",
          "text": "Italian dinner at Le Sorelle in downtown Delray Beach."
        }
      ]
    },
    {
      "id": "familyday",
      "title": "Family Pool & Play Day",
      "kicker": "Games, pool & tiki lounge",
      "tone": "navy",
      "blurb": "A family-friendly day with plenty of downtime back at the villa.",
      "stops": [
        {
          "time": "Morning",
          "spot": "sinful",
          "text": "Sweet and savory crepes at Sinful Crepes."
        },
        {
          "time": "Midday",
          "spot": "popstroke",
          "text": "Play the putting courses at PopStroke, about 3–5 minutes away."
        },
        {
          "time": "Afternoon",
          "home": true,
          "text": "Pool time in the private heated saltwater pool, then relax in the tiki lounge."
        },
        {
          "time": "Evening",
          "home": true,
          "text": "Fire up the BBQ grill for dinner at home, then a movie on the smart TV."
        },
        {
          "time": "Rainy-day swap",
          "spot": "silverball",
          "text": "If the weather turns, head to Silverball Retro Arcade for pinball and classic arcade games."
        }
      ]
    }
  ]
};
