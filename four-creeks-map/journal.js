/* Four Creeks Retreat · My Lake Erie Experience — personal vacation journal (Sand and Stay)
   Self-contained: device-only storage behind a JournalStorage adapter so a cloud
   backend can be added later without touching the UI code. */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const esc = FC.esc;
  const byId = FC.byId;
  const SPOTS = FC.SPOTS || [];
  const $ = (sel, root) => (root || document).querySelector(sel);

  /* =====================================================================
     JournalStorage — persistence adapter interface
     ---------------------------------------------------------------------
     Contract every adapter must implement:
       adapterType : string   — "localStorage" today; "cloud" (Supabase,
                                Cloudflare D1, …) later.
       load()               → Entry[]            (sync for local adapters;
                                                   cloud adapters may return a Promise)
       save(entries)        → boolean            persist the full entry list
       exportJSON()         → string             portable backup of the journal
       importJSON(data)     → Entry[]            restore from a backup string/object
     UI code below only talks to this interface (via Journal.*), never to
     localStorage directly, so swapping adapters is a one-line change.
     ===================================================================== */
  const KEY = "sandandstay_four_creeks_journal_v1";

  function sanitizeEntry(e) {
    if (!e || typeof e !== "object") return null;
    const custom = e.type === "custom" || (!e.spotId && !!e.name);
    const spotId = custom ? null : String(e.spotId || "");
    if (!custom && !byId[spotId]) return null;
    const name = custom ? String(e.name || "").trim().slice(0, 120) : byId[spotId].name;
    if (!name) return null;
    let rating = parseInt(e.rating, 10);
    if (!(rating >= 1 && rating <= 5)) rating = 0;
    return {
      id: custom ? String(e.id || ("c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7))) : "s:" + spotId,
      type: custom ? "custom" : "spot",
      spotId: spotId,
      name: name,
      category: String(e.category || (custom ? "Hidden Gem" : categoryOf(byId[spotId]))).slice(0, 40),
      rating: rating,
      notes: String(e.notes || "").slice(0, 2000),
      visitedAt: e.visitedAt || new Date().toISOString(),
      updatedAt: e.updatedAt || e.visitedAt || new Date().toISOString()
    };
  }
  function sanitizeList(list) {
    const out = [], seen = new Set();
    (Array.isArray(list) ? list : []).forEach(raw => {
      const e = sanitizeEntry(raw);
      if (e && !seen.has(e.id)) { seen.add(e.id); out.push(e); }
    });
    return out;
  }

  const LocalStorageAdapter = {
    adapterType: "localStorage",
    key: KEY,
    load() {
      try {
        const raw = window.localStorage.getItem(KEY);
        if (!raw) return [];
        const data = JSON.parse(raw);
        return sanitizeList(Array.isArray(data) ? data : (data && data.entries));
      } catch (err) { return []; }
    },
    save(entries) {
      try {
        window.localStorage.setItem(KEY, JSON.stringify({ version: 1, adapter: "localStorage", updatedAt: new Date().toISOString(), entries: entries }));
        return true;
      } catch (err) { return false; }
    },
    exportJSON() {
      return JSON.stringify({ app: "Sand and Stay · Four Creeks Retreat · My Lake Erie Experience", version: 1, exportedAt: new Date().toISOString(), entries: this.load() }, null, 2);
    },
    importJSON(data) {
      let parsed = data;
      if (typeof data === "string") parsed = JSON.parse(data);
      const entries = sanitizeList(Array.isArray(parsed) ? parsed : (parsed && parsed.entries));
      this.save(entries);
      return entries;
    }
  };

  /* =====================================================================
     Journal model
     ===================================================================== */
  const JournalStorage = LocalStorageAdapter;
  let entries = JournalStorage.load();
  const listeners = [];
  const Journal = {
    storage: JournalStorage,
    all: () => entries.slice(),
    get: id => entries.find(e => e.id === id) || null,
    forSpot: spotId => entries.find(e => e.type === "spot" && e.spotId === spotId) || null,
    upsert(entry) {
      const e = sanitizeEntry(entry);
      if (!e) return null;
      e.updatedAt = new Date().toISOString();
      const i = entries.findIndex(x => x.id === e.id);
      if (i >= 0) { e.visitedAt = entries[i].visitedAt; entries[i] = e; } else entries.push(e);
      JournalStorage.save(entries);
      emit();
      return e;
    },
    remove(id) {
      entries = entries.filter(e => e.id !== id);
      JournalStorage.save(entries);
      emit();
    },
    onChange(fn) { listeners.push(fn); }
  };
  function emit() { listeners.forEach(fn => { try { fn(); } catch (e) {} }); document.dispatchEvent(new CustomEvent("journal:change")); }
  // another tab / window on the same device changed the journal
  window.addEventListener("storage", e => { if (e.key === KEY) { entries = JournalStorage.load(); emit(); } });

  function categoryOf(s) {
    if (!s) return "Place";
    const c = s.cats || [];
    if (c.includes("fishing")) return "Fishing & Creeks"; if (c.includes("winter")) return "Winter Outing";
    if (c.includes("food")) return "Restaurant";
    if (c.includes("coffee")) return "Coffee & Treats";
    if (c.includes("drinks")) return "Bar & Drinks";
    if (c.includes("parks")) return "Beach & Outdoors";
    if (c.includes("essentials") || c.includes("emergency")) return "Essentials";
    if (c.includes("explore")) return "Activity";
    return "Local Spot";
  }

  /* =====================================================================
     Helpers
     ===================================================================== */
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M8 7.5h8M8 11h6"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14.5 7.5 3 3"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const SHARE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4"/><path d="M6 11H5v9.5h14V11h-1"/></svg>';
  const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
  const MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>';

  function starsHtml(n, cls) {
    let h = '<span class="jr-stars-ro ' + (cls || "") + '" aria-label="' + (n ? n + " out of 5 stars" : "Not rated") + '">';
    for (let i = 1; i <= 5; i++) h += '<span class="jr-st' + (i <= n ? " on" : "") + '">' + STAR + "</span>";
    return h + "</span>";
  }
  function starInput(n, name) {
    let h = '<div class="jr-rate" role="radiogroup" aria-label="Your rating" data-jr-rate="' + (name || "rating") + '" data-value="' + (n || 0) + '">';
    for (let i = 1; i <= 5; i++) h += '<button type="button" class="jr-rate-star' + (i <= n ? " on" : "") + '" role="radio" aria-checked="' + (i === n) + '" data-star="' + i + '" aria-label="' + i + (i === 1 ? " star" : " stars") + '">' + STAR + "</button>";
    h += '<span class="jr-rate-lbl">' + (n ? n + " / 5" : "Tap to rate") + "</span></div>";
    return h;
  }
  function setStarInput(group, n) {
    group.dataset.value = String(n);
    group.querySelectorAll(".jr-rate-star").forEach(b => {
      const on = +b.dataset.star <= n;
      b.classList.toggle("on", on);
      b.setAttribute("aria-checked", String(+b.dataset.star === n));
    });
    const lbl = group.querySelector(".jr-rate-lbl");
    if (lbl) lbl.textContent = n ? n + " / 5" : "Tap to rate";
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  function photoOf(e) { const s = e.spotId && byId[e.spotId]; return s && s.photo ? s.photo : ""; }
  function toast(msg) {
    let t = $("#jrToast");
    if (!t) { t = document.createElement("div"); t.id = "jrToast"; t.className = "jr-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }
  async function copyText(text) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  const sortRecent = list => list.slice().sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  function stats() {
    const all = entries;
    const rated = all.filter(e => e.rating > 0);
    const avg = rated.length ? rated.reduce((s, e) => s + e.rating, 0) / rated.length : 0;
    const favs = all.filter(e => e.rating >= 4).sort((a, b) => b.rating - a.rating || String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 3);
    return { total: all.length, rated: rated.length, avg: avg, avgText: rated.length ? avg.toFixed(1) : "—", favs: favs };
  }

  /* =====================================================================
     Saved | My Journal switcher + journal view
     ===================================================================== */
  const savedSec = document.getElementById("saved");
  let tab = "saved";
  let journalRoot = null;

  function buildSwitcher() {
    if (!savedSec || $("#jrSwitch")) return;
    const sw = document.createElement("div");
    sw.className = "jr-switch";
    sw.id = "jrSwitch";
    sw.setAttribute("role", "tablist");
    sw.setAttribute("aria-label", "Saved or My Journal");
    sw.innerHTML = '<button type="button" class="jr-sw active" role="tab" aria-selected="true" data-jr-tab="saved"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.3 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>Saved<b class="jr-sw-n" id="jrSwSavedN" hidden>0</b></button>' +
      '<button type="button" class="jr-sw" role="tab" aria-selected="false" data-jr-tab="journal">' + BOOK + 'My Journal<b class="jr-sw-n" id="jrSwJournalN" hidden>0</b></button>';
    savedSec.insertBefore(sw, savedSec.firstChild);
    journalRoot = document.createElement("div");
    journalRoot.className = "jr-root";
    journalRoot.id = "jrRoot";
    journalRoot.hidden = true;
    savedSec.appendChild(journalRoot);
    sw.addEventListener("click", e => {
      const b = e.target.closest("[data-jr-tab]"); if (!b) return;
      setTab(b.dataset.jrTab);
    });
    updateSwitchCounts();
  }
  function updateSwitchCounts() {
    const j = $("#jrSwJournalN");
    if (j) { j.textContent = entries.length; j.hidden = !entries.length; }
    const s = $("#jrSwSavedN");
    if (s) { const n = FC.getFavs().filter(id => byId[id]).length; s.textContent = n; s.hidden = !n; }
  }
  function setTab(t) {
    tab = t === "journal" ? "journal" : "saved";
    if (!savedSec) return;
    savedSec.classList.toggle("jr-journal-on", tab === "journal");
    document.querySelectorAll("#jrSwitch [data-jr-tab]").forEach(b => {
      const on = b.dataset.jrTab === tab;
      b.classList.toggle("active", on); b.setAttribute("aria-selected", String(on));
    });
    if (journalRoot) journalRoot.hidden = tab !== "journal";
    if (tab === "journal") renderJournal();
  }
  function openJournal(scroll) {
    buildSwitcher();
    if (window.CALM && CALM.getMode && CALM.getMode() === "map") CALM.showGuide();
    const results = document.getElementById("calmResults");
    if (results && !results.hidden) {
      // a filter/search view hides the guide; clear it through the Guide tab so Saved is visible
      const g = document.querySelector('#calmBottom [data-cb="guide"]'); if (g) g.click();
    }
    setTab("journal");
    if (scroll !== false) setTimeout(() => { const sw = $("#jrSwitch"); if (sw) sw.scrollIntoView({ block: "start", behavior: "smooth" }); }, 80);
  }

  function favPostcard(e, i) {
    const ph = photoOf(e);
    return '<article class="jr-post' + (i === 0 ? " top" : "") + '">' +
      '<div class="jr-post-img">' + (ph ? '<img loading="lazy" src="' + esc(ph) + '" alt="">' : '<span class="jr-post-mono">' + esc(e.name.charAt(0)) + "</span>") +
      (i === 0 ? '<span class="jr-post-ribbon">Top favorite</span>' : "") + "</div>" +
      '<div class="jr-post-body"><div class="jr-post-cat">' + esc(e.category) + (e.type === "custom" ? ' · My Discovery' : "") + "</div>" +
      '<div class="jr-post-name">' + esc(e.name) + "</div>" + starsHtml(e.rating) +
      (e.notes ? '<p class="jr-post-note">“' + esc(e.notes.length > 110 ? e.notes.slice(0, 108).trim() + "…" : e.notes) + '”</p>' : "") +
      "</div></article>";
  }
  function entryCard(e) {
    const ph = photoOf(e);
    return '<article class="jr-entry" data-jr-entry="' + esc(e.id) + '">' +
      '<div class="jr-entry-thumb' + (ph ? "" : " mono") + '">' + (ph ? '<img loading="lazy" src="' + esc(ph) + '" alt="">' : '<span>' + esc(e.name.charAt(0)) + "</span>") + "</div>" +
      '<div class="jr-entry-body">' +
        '<div class="jr-entry-top"><span class="jr-chip visited">' + CHECK + 'Visited</span><span class="jr-chip cat">' + esc(e.category) + "</span>" +
        (e.type === "custom" ? '<span class="jr-chip disc">My Discovery</span>' : "") + "</div>" +
        '<h3 class="jr-entry-name">' + esc(e.name) + "</h3>" +
        '<div class="jr-entry-rate">' + starsHtml(e.rating) + '<span class="jr-entry-date">' + esc(fmtDate(e.visitedAt)) + "</span></div>" +
        (e.notes ? '<p class="jr-entry-notes">' + esc(e.notes) + "</p>" : '<p class="jr-entry-notes empty">No notes yet — tap Edit to add what you loved.</p>') +
        '<div class="jr-entry-actions">' +
          (e.type === "spot" ? '<button type="button" class="jr-link" data-jr-open-spot="' + esc(e.spotId) + '">View in guide</button>' : "") +
          '<button type="button" class="jr-link" data-jr-edit="' + esc(e.id) + '">' + PEN + 'Edit</button>' +
          '<button type="button" class="jr-link" data-jr-tip="' + esc(e.id) + '">' + MAIL + 'Share tip</button>' +
          '<button type="button" class="jr-link danger" data-jr-delete="' + esc(e.id) + '">Delete</button>' +
        "</div>" +
      "</div></article>";
  }

  function renderJournal() {
    if (!journalRoot) return;
    const st = stats();
    const list = sortRecent(entries);
    let h = '<div class="jr-cover">' +
      '<div class="jr-kicker">Four Creeks Retreat · Sand and Stay Travel Journal</div>' +
      '<h2 class="jr-title">My Lake Erie Experience</h2>' +
      '<p class="jr-sub">Your private keepsake of the places you visited, the flavors you loved, and the tips you’d pass on.</p>' +
      '<div class="jr-stats">' +
        '<div class="jr-stat"><b id="jrStatTotal">' + st.total + '</b><span>Places Visited</span></div>' +
        '<div class="jr-stat"><b id="jrStatAvg">' + st.avgText + (st.rated ? ' <i>★</i>' : "") + '</b><span>Average Rating</span></div>' +
        '<div class="jr-stat"><b id="jrStatFavs">' + st.favs.length + '</b><span>Top Favorites</span></div>' +
      "</div>" +
      '<div class="jr-cover-actions">' +
        '<button type="button" class="jr-btn primary" data-jr-add>' + PLUS + 'Add My Own Place</button>' +
        '<button type="button" class="jr-btn ghost" data-jr-summary>' + SHARE + 'Share / Export Vacation Summary</button>' +
      "</div></div>";

    if (st.favs.length) {
      h += '<section class="jr-block"><div class="jr-block-head"><span class="jr-block-kicker">Postcards from your trip</span><h3>Top Favorite Experiences</h3></div>' +
        '<div class="jr-posts">' + st.favs.map(favPostcard).join("") + "</div></section>";
    }

    h += '<section class="jr-block"><div class="jr-block-head"><span class="jr-block-kicker">Places I’ve visited</span><h3>' + (list.length ? "Your Journal Entries" : "Start Your Journal") + "</h3></div>";
    if (!list.length) {
      h += '<div class="jr-empty"><div class="jr-empty-ico">' + BOOK + '</div><p>Your journal is waiting for its first memory.</p>' +
        '<p class="jr-empty-hint">Open any restaurant, creek, park, winery, winter outing, or activity in the guide and tap <b>Log Visit &amp; Rate</b> — or add a place you discovered yourself.</p>' +
        '<button type="button" class="jr-btn primary" data-jr-add>' + PLUS + 'Add My Own Place</button></div>';
    } else {
      h += '<div class="jr-entries">' + list.map(entryCard).join("") + "</div>";
    }
    h += "</section>";

    h += '<section class="jr-feedback">' +
      '<div class="jr-fb-ico">' + MAIL + "</div>" +
      '<h3>Found a gem we should know about?</h3>' +
      '<p>If you’d like, you can share a recommendation with Sand and Stay for possible inclusion in our curated local guide. This is completely optional.</p>' +
      '<button type="button" class="jr-btn outline" data-jr-tip="">Share a Recommendation with Sand and Stay</button>' +
      '<p class="jr-privacy">' + LOCK + '<span>Your journal stays private on your device by default. Nothing is ever shared or published unless you choose to submit a tip.</span></p>' +
      "</section>";

    h += '<footer class="jr-device-note"><b>Saved privately on this device.</b> Your entries stay in this browser, so they’re here when you close and reopen it on this phone or computer. They won’t sync to other devices, and clearing your browser data would remove them — use <b>Share / Export Vacation Summary</b> to download a keepsake or backup anytime.</footer>';
    journalRoot.innerHTML = h;
  }

  /* =====================================================================
     Modal (bottom sheet on mobile, centered card on desktop)
     ===================================================================== */
  let modal = null, lastFocus = null;
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "jr-modal";
    modal.id = "jrModal";
    modal.hidden = true;
    modal.innerHTML = '<div class="jr-modal-backdrop" data-jr-close></div><div class="jr-modal-card" role="dialog" aria-modal="true" aria-labelledby="jrModalTitle"><div class="jr-modal-handle" aria-hidden="true"></div><button type="button" class="jr-modal-close" data-jr-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="jr-modal-body" id="jrModalBody"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", onModalClick);
    modal.addEventListener("input", onModalInput);
    return modal;
  }
  function openModal(html, kind) {
    ensureModal();
    lastFocus = document.activeElement;
    $("#jrModalBody").innerHTML = html;
    modal.dataset.kind = kind || "";
    modal.hidden = false;
    document.body.classList.add("jr-modal-open");
    requestAnimationFrame(() => modal.classList.add("open"));
    const card = $(".jr-modal-card", modal); if (card) card.scrollTop = 0;
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    document.body.classList.remove("jr-modal-open");
    setTimeout(() => { modal.hidden = true; }, 240);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.hidden) { e.stopPropagation(); closeModal(); }
  }, true);

  /* ---------- entry editor (guide spot or custom place) ---------- */
  const CUSTOM_CATS = ["Restaurant", "Parks & Lake", "Fishing & Creeks", "Winter Outing", "Ice Cream", "Winery & Brews", "Activity", "Hidden Gem", "Other"];
  const PROMPT = "What did you love? What would you order or recommend? Any tips for future guests?";

  function editorHtml(opts) {
    // opts: { mode: "spot"|"custom", entry?, spot? }
    const e = opts.entry;
    const custom = opts.mode === "custom";
    const spot = opts.spot;
    const name = custom ? (e ? e.name : "") : spot.name;
    const cat = custom ? (e ? e.category : "Restaurant") : categoryOf(spot);
    const rating = e ? e.rating : 0;
    const notes = e ? e.notes : "";
    const ph = spot && spot.photo ? spot.photo : "";
    let h = '<div class="jr-edit" data-jr-mode="' + (custom ? "custom" : "spot") + '" data-jr-id="' + esc(e ? e.id : (spot ? "s:" + spot.id : "")) + '" data-jr-spot="' + esc(spot ? spot.id : "") + '">';
    h += '<div class="jr-edit-head">' + (ph ? '<div class="jr-edit-thumb"><img src="' + esc(ph) + '" alt=""></div>' : '<div class="jr-edit-thumb mono">' + BOOK + "</div>") +
      '<div><div class="jr-kicker">' + (custom ? (e ? "Edit My Discovery" : "Add My Own Place") : (e ? "Your Journal Entry" : "Log a Visit")) + "</div>" +
      '<h2 id="jrModalTitle">' + (custom && !e ? "A place you discovered" : esc(name)) + "</h2>" +
      (!custom ? '<div class="jr-edit-cat">' + esc(cat) + " · From the Sand and Stay guide</div>" : '<div class="jr-edit-cat">Tagged as My Discovery in your journal</div>') + "</div></div>";
    if (custom) {
      h += '<label class="jr-field"><span>Place name</span><input type="text" id="jrCustomName" maxlength="120" placeholder="e.g. A little farm stand on Route 5" value="' + esc(name) + '" autocomplete="off"></label>';
      h += '<div class="jr-field"><span>Category</span><div class="jr-cats" id="jrCustomCats" data-value="' + esc(cat) + '">' +
        CUSTOM_CATS.map(c => '<button type="button" class="jr-cat' + (c === cat ? " on" : "") + '" data-jr-cat="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c) + "</button>").join("") + "</div></div>";
    }
    h += '<div class="jr-visited-line">' + CHECK + '<span>Marked as visited' + (e ? " · " + esc(fmtDate(e.visitedAt)) : "") + "</span></div>";
    h += '<div class="jr-field"><span>Your rating</span>' + starInput(rating) + "</div>";
    h += '<label class="jr-field"><span>Personal notes &amp; tips</span><textarea id="jrNotes" rows="5" maxlength="2000" placeholder="' + esc(PROMPT) + '">' + esc(notes) + "</textarea>" +
      "";
    h += '<div class="jr-edit-actions"><button type="button" class="jr-btn primary" data-jr-save>' + CHECK + (e ? "Save Changes" : "Save to My Journal") + "</button>" +
      (e ? '<button type="button" class="jr-btn text danger" data-jr-delete-current>Remove from journal</button>' : '<button type="button" class="jr-btn text" data-jr-close>Cancel</button>') + "</div>";
    if (e) h += '<button type="button" class="jr-tip-inline" data-jr-tip-current>' + MAIL + 'Share a Recommendation with Sand and Stay <small>(optional)</small></button>';
    h += "</div>";
    return h;
  }
  function openSpotEditor(spotId) {
    const spot = byId[spotId]; if (!spot || spotId === "home") return;
    openModal(editorHtml({ mode: "spot", spot: spot, entry: Journal.forSpot(spotId) }), "edit");
  }
  function openEntryEditor(id) {
    const e = Journal.get(id); if (!e) return;
    if (e.type === "spot") openSpotEditor(e.spotId);
    else openModal(editorHtml({ mode: "custom", entry: e }), "edit");
  }
  function openCustomEditor() { openModal(editorHtml({ mode: "custom" }), "edit"); }

  function saveEditor() {
    const ed = $(".jr-edit", modal); if (!ed) return;
    const custom = ed.dataset.jrMode === "custom";
    const rate = $(".jr-rate", ed);
    const rating = rate ? +rate.dataset.value || 0 : 0;
    const notes = ($("#jrNotes", ed) || {}).value || "";
    let saved;
    if (custom) {
      const nameEl = $("#jrCustomName", ed);
      const name = (nameEl.value || "").trim();
      if (!name) { nameEl.classList.add("invalid"); nameEl.focus(); toast("Please add the place name"); return; }
      const cats = $("#jrCustomCats", ed);
      const id = ed.dataset.jrId || undefined;
      saved = Journal.upsert({ id: id, type: "custom", name: name, category: cats ? cats.dataset.value : "Hidden Gem", rating: rating, notes: notes });
    } else {
      const spot = byId[ed.dataset.jrSpot]; if (!spot) return;
      saved = Journal.upsert({ type: "spot", spotId: spot.id, rating: rating, notes: notes });
      // keep the guide's existing "Visited" checkmark in sync
      try { if (!FC.isVisited(spot.id)) FC.toggleVisited(spot.id); } catch (err) {}
    }
    closeModal();
    toast(saved ? "Saved to My Lake Erie Experience" : "Couldn’t save on this device");
  }

  /* ---------- delete confirm ---------- */
  let pendingDelete = null;
  function askDelete(id) {
    const e = Journal.get(id); if (!e) return;
    pendingDelete = id;
    openModal('<div class="jr-confirm"><h2 id="jrModalTitle">Remove this entry?</h2><p>“' + esc(e.name) + '” and your notes for it will be removed from your journal on this device.</p>' +
      '<div class="jr-edit-actions"><button type="button" class="jr-btn danger-fill" data-jr-delete-confirm>Remove</button><button type="button" class="jr-btn text" data-jr-close>Keep it</button></div></div>', "confirm");
  }

  /* ---------- vacation summary postcard ---------- */
  function summaryText() {
    const st = stats();
    const lines = ["My Lake Erie Experience · Four Creeks Retreat, Girard, PA", "A Sand and Stay travel journal", ""];
    lines.push("Places visited: " + st.total);
    lines.push("Average rating: " + (st.rated ? st.avgText + " / 5" : "Not rated yet"));
    if (st.favs.length) {
      lines.push("", "Top favorites:");
      st.favs.forEach(e => lines.push("★ " + e.name + " — " + (e.rating ? "★".repeat(e.rating) : "")));
    }
    if (entries.length) {
      lines.push("", "Journal:");
      sortRecent(entries).forEach(e => {
        lines.push("• " + e.name + " (" + e.category + (e.type === "custom" ? ", My Discovery" : "") + ")" + (e.rating ? " — " + "★".repeat(e.rating) + "☆".repeat(5 - e.rating) : ""));
        if (e.notes) lines.push("   " + e.notes.replace(/\s*\n\s*/g, " "));
      });
    }
    lines.push("", "Thoughtfully curated by Sand and Stay");
    return lines.join("\n");
  }
  function postcardHtml(forFile) {
    const st = stats();
    const list = sortRecent(entries);
    let h = '<div class="jr-card' + (forFile ? " file" : "") + '">' +
      '<div class="jr-card-stamp">Girard, PA<br>Lake Erie</div>' +
      '<div class="jr-kicker">Vacation Summary · Sand and Stay</div>' +
      '<h2 ' + (forFile ? "" : 'id="jrModalTitle"') + ' class="jr-card-title">My Lake Erie Experience</h2>' +
      '<div class="jr-card-place">Four Creeks Retreat · Girard, PA · Lake Erie</div>' +
      '<div class="jr-card-stats"><div><b>' + st.total + '</b><span>Places Visited</span></div><div><b>' + st.avgText + (st.rated ? " ★" : "") + '</b><span>Average Rating</span></div><div><b>' + st.favs.length + '</b><span>Top Favorites</span></div></div>';
    if (st.favs.length) {
      h += '<div class="jr-card-sec">Top Favorite Experiences</div><ol class="jr-card-favs">' + st.favs.map(e => "<li><b>" + esc(e.name) + "</b> " + starsHtml(e.rating, "sm") + "</li>").join("") + "</ol>";
    }
    h += '<div class="jr-card-sec">Places I’ve Visited</div>';
    if (!list.length) h += '<p class="jr-card-empty">No visits logged yet.</p>';
    else h += '<ul class="jr-card-list">' + list.map(e => '<li><div class="jr-card-row"><b>' + esc(e.name) + "</b>" + starsHtml(e.rating, "sm") + "</div>" +
      '<div class="jr-card-meta">' + esc(e.category) + (e.type === "custom" ? " · My Discovery" : "") + " · " + esc(fmtDate(e.visitedAt)) + "</div>" +
      (e.notes ? '<p class="jr-card-note">“' + esc(e.notes) + "”</p>" : "") + "</li>").join("") + "</ul>";
    h += '<div class="jr-card-foot">Thoughtfully curated by <b>Sand and Stay</b></div></div>';
    return h;
  }
  function openSummary() {
    openModal('<div class="jr-summary">' + postcardHtml(false) +
      '<div class="jr-sum-actions">' +
        '<button type="button" class="jr-btn primary" data-jr-share>' + SHARE + 'Share</button>' +
        '<button type="button" class="jr-btn ghost" data-jr-copy>Copy Summary</button>' +
        '<button type="button" class="jr-btn ghost" data-jr-download-html>Download Keepsake</button>' +
        '<button type="button" class="jr-btn text" data-jr-download-json>Download backup (.json)</button>' +
      "</div>" +
      '<p class="jr-privacy light">' + LOCK + '<span>Sharing only happens if you choose it. Your journal stays private on your device by default.</span></p>' +
      "</div>", "summary");
  }
  function keepsakeHtml() {
    const css = keepsakeCss();
    return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      "<title>My Lake Erie Experience · Sand and Stay</title>" +
      '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">' +
      "<style>" + css + "</style></head><body class=\"jr-keepsake\">" + postcardHtml(true) +
      '<p class="jr-keepsake-note">Saved from the Four Creeks Retreat Digital Concierge · Sand and Stay</p></body></html>';
  }
  function keepsakeCss() {
    return "body.jr-keepsake{margin:0;padding:32px 16px;background:#FAF6EF;color:#1D2B30;font-family:'Plus Jakarta Sans',system-ui,sans-serif}" +
      ".jr-card{position:relative;max-width:640px;margin:0 auto;background:#FFFDF9;border:1px solid #EADFCF;border-radius:22px;padding:34px 30px 26px;box-shadow:0 20px 50px -30px rgba(22,50,74,.45)}" +
      ".jr-card:before{content:'';position:absolute;inset:10px;border:1px dashed rgba(212,154,58,.55);border-radius:16px;pointer-events:none}" +
      ".jr-card-stamp{position:absolute;top:22px;right:22px;width:74px;height:74px;border-radius:50%;border:2px solid #C96F53;color:#C96F53;display:grid;place-items:center;text-align:center;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;transform:rotate(8deg);line-height:1.3}" +
      ".jr-kicker{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#0D5C63}" +
      ".jr-card-title{font-family:'Fraunces',Georgia,serif;font-weight:500;font-size:38px;line-height:1.05;margin:8px 0 4px;color:#16324A;padding-right:80px}" +
      ".jr-card-place{font-style:italic;font-family:'Fraunces',Georgia,serif;color:#5f6d70;margin-bottom:18px}" +
      ".jr-card-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 20px}.jr-card-stats div{background:#F6EFE4;border:1px solid #EADFCF;border-radius:14px;padding:12px 8px;text-align:center}" +
      ".jr-card-stats b{display:block;font-family:'Fraunces',Georgia,serif;font-size:26px;font-weight:500;color:#0D5C63}.jr-card-stats span{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#5f6d70}" +
      ".jr-card-sec{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C96F53;margin:18px 0 8px;border-bottom:1px solid #EADFCF;padding-bottom:6px}" +
      ".jr-card-favs,.jr-card-list{margin:0;padding-left:20px}.jr-card-list{list-style:none;padding-left:0}.jr-card-list li{padding:10px 0;border-bottom:1px dashed #EADFCF}" +
      ".jr-card-row{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap}.jr-card-meta{font-size:12px;color:#5f6d70;margin-top:2px}" +
      ".jr-card-note{margin:6px 0 0;font-family:'Fraunces',Georgia,serif;font-style:italic;color:#16324A}" +
      ".jr-stars-ro{display:inline-flex;gap:1px;vertical-align:middle}.jr-st{display:inline-flex;width:15px;height:15px;color:#D9CCB8}.jr-st.on{color:#D49A3A}.jr-st svg{width:100%;height:100%;fill:currentColor}" +
      ".jr-card-foot{margin-top:22px;text-align:center;font-family:'Fraunces',Georgia,serif;font-style:italic;color:#5f6d70}.jr-keepsake-note{text-align:center;font-size:12px;color:#8a8175;margin-top:18px}" +
      "@media print{body.jr-keepsake{background:#fff;padding:0}.jr-card{box-shadow:none}}";
  }

  /* ---------- optional feedback to Sand and Stay ---------- */
  function tipText(e) {
    const lines = ["Hi Sand and Stay,", "", "I'd like to share a recommendation from my stay at Four Creeks Retreat for possible inclusion in your local guide.", ""];
    if (e) {
      lines.push("Place: " + e.name);
      lines.push("Category: " + e.category + (e.type === "custom" ? " (a place I discovered)" : ""));
      lines.push("My rating: " + (e.rating ? e.rating + " / 5" : "Not rated"));
      lines.push("My tip: " + (e.notes || ""));
    } else {
      lines.push("Place: ");
      lines.push("Category: ");
      lines.push("My rating: ");
      lines.push("My tip: ");
    }
    lines.push("", "Thank you!");
    return lines.join("\n");
  }
  function openTip(entryId) {
    const list = sortRecent(entries);
    const sel = entryId && Journal.get(entryId) ? entryId : "";
    let h = '<div class="jr-tip" data-jr-tip-sel="' + esc(sel) + '"><div class="jr-kicker">Optional · Guest feedback</div>' +
      '<h2 id="jrModalTitle">Share a Recommendation with Sand and Stay</h2>' +
      '<p class="jr-tip-lead">Loved somewhere? You can suggest it for our curated local guide. Nothing is sent unless you choose to send it.</p>';
    if (list.length) {
      h += '<label class="jr-field"><span>Which place?</span><select id="jrTipSelect"><option value="">A new recommendation…</option>' +
        list.map(e => '<option value="' + esc(e.id) + '"' + (e.id === sel ? " selected" : "") + ">" + esc(e.name) + "</option>").join("") + "</select></label>";
    }
    h += '<div class="jr-field"><span>Preview of your message</span><pre class="jr-tip-preview" id="jrTipPreview"></pre></div>';
    h += '<label class="jr-consent"><input type="checkbox" id="jrTipConsent"><span>I give Sand and Stay permission to consider this recommendation for their local guide.</span></label>';
    h += '<div class="jr-edit-actions"><a class="jr-btn primary disabled" id="jrTipMail" href="#" aria-disabled="true">' + MAIL + 'Open in Email</a>' +
      '<button type="button" class="jr-btn ghost" id="jrTipCopy" disabled>Copy to Clipboard</button></div>';
    h += '<p class="jr-privacy light">' + LOCK + '<span>Your journal stays private on your device by default. Nothing is ever shared or published unless you choose to submit a tip.</span></p></div>';
    openModal(h, "tip");
    syncTip();
  }
  function syncTip() {
    const tip = $(".jr-tip", modal); if (!tip) return;
    const selEl = $("#jrTipSelect", tip);
    const id = selEl ? selEl.value : tip.dataset.jrTipSel;
    const e = id ? Journal.get(id) : null;
    const text = tipText(e);
    const subject = "Four Creeks Retreat guest recommendation" + (e ? ": " + e.name : "");
    $("#jrTipPreview", tip).textContent = text;
    const consent = $("#jrTipConsent", tip).checked;
    const mail = $("#jrTipMail", tip);
    mail.href = "mailto:hello@sandandstay.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    mail.classList.toggle("disabled", !consent);
    mail.setAttribute("aria-disabled", String(!consent));
    $("#jrTipCopy", tip).disabled = !consent;
    tip.dataset.text = text;
  }

  /* ---------- modal events ---------- */
  function onModalInput(e) {
    if (e.target.id === "jrTipSelect" || e.target.id === "jrTipConsent") syncTip();
    if (e.target.id === "jrCustomName") e.target.classList.remove("invalid");
  }
  function onModalClick(ev) {
    const t = ev.target;
    if (t.closest("[data-jr-close]")) { closeModal(); return; }
    const star = t.closest(".jr-rate-star");
    if (star) {
      const group = star.closest(".jr-rate");
      const n = +star.dataset.star;
      setStarInput(group, +group.dataset.value === n ? 0 : n); // tap the same star again to clear
      return;
    }
    const cat = t.closest("[data-jr-cat]");
    if (cat) {
      const wrap = cat.closest(".jr-cats");
      wrap.dataset.value = cat.dataset.jrCat;
      wrap.querySelectorAll(".jr-cat").forEach(b => { const on = b === cat; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
      return;
    }
    if (t.closest("[data-jr-save]")) { saveEditor(); return; }
    if (t.closest("[data-jr-delete-current]")) {
      const ed = $(".jr-edit", modal);
      const id = ed && (ed.dataset.jrId || (ed.dataset.jrSpot ? "s:" + ed.dataset.jrSpot : ""));
      if (id) askDelete(id);
      return;
    }
    if (t.closest("[data-jr-tip-current]")) {
      const ed = $(".jr-edit", modal);
      const id = ed && (ed.dataset.jrId || (ed.dataset.jrSpot ? "s:" + ed.dataset.jrSpot : ""));
      openTip(id && Journal.get(id) ? id : "");
      return;
    }
    if (t.closest("[data-jr-delete-confirm]")) {
      if (pendingDelete) { Journal.remove(pendingDelete); pendingDelete = null; toast("Removed from your journal"); }
      closeModal();
      return;
    }
    if (t.closest("[data-jr-copy]")) { copyText(summaryText()).then(ok => toast(ok ? "Summary copied — paste it anywhere" : "Couldn’t copy on this browser")); return; }
    if (t.closest("[data-jr-share]")) {
      const text = summaryText();
      if (navigator.share) {
        navigator.share({ title: "My Lake Erie Experience", text: text }).catch(() => {});
      } else {
        copyText(text).then(ok => toast(ok ? "Sharing isn’t available here — summary copied instead" : "Couldn’t share on this browser"));
      }
      return;
    }
    if (t.closest("[data-jr-download-html]")) { download("my-four-creeks-experience-keepsake.html", keepsakeHtml(), "text/html;charset=utf-8"); toast("Keepsake downloaded"); return; }
    if (t.closest("[data-jr-download-json]")) { download("my-four-creeks-experience-backup.json", JournalStorage.exportJSON(), "application/json"); toast("Backup downloaded"); return; }
    const mail = t.closest("#jrTipMail");
    if (mail && mail.classList.contains("disabled")) { ev.preventDefault(); toast("Please tick the permission box first"); return; }
    const cp = t.closest("#jrTipCopy");
    if (cp) {
      if (cp.disabled) return;
      const tip = $(".jr-tip", modal);
      const full = "To: hello@sandandstay.com\n\n" + (tip ? tip.dataset.text || "" : "");
      copyText(full).then(ok => toast(ok ? "Copied — paste into an email to hello@sandandstay.com" : "Couldn’t copy on this browser"));
      return;
    }
  }

  /* =====================================================================
     Detail sheet: "Log Visit & Rate" pill
     ===================================================================== */
  const sheetScroll = document.getElementById("sheetScroll");
  function sheetSpot() {
    if (!sheetScroll) return null;
    const m = sheetScroll.querySelector("#grMount[data-spot]");
    if (m && byId[m.dataset.spot]) return byId[m.dataset.spot];
    const fav = sheetScroll.querySelector("[data-fav]");
    if (fav && byId[fav.dataset.fav]) return byId[fav.dataset.fav];
    return null;
  }
  function pillHtml(spot) {
    const e = Journal.forSpot(spot.id);
    if (e) {
      return '<span class="jr-pill-check">' + CHECK + '</span><span class="jr-pill-txt">Visited' + (e.rating ? ' · <span class="jr-pill-stars">' + "★".repeat(e.rating) + '<i>' + "★".repeat(5 - e.rating) + "</i></span>" : " · Rate it") + '</span><span class="jr-pill-edit">' + PEN + "</span>";
    }
    return '<span class="jr-pill-check">' + BOOK + '</span><span class="jr-pill-txt">Log Visit &amp; Rate</span><span class="jr-pill-edit">' + STAR + "</span>";
  }
  function addSheetPill() {
    if (!sheetScroll) return;
    const body = sheetScroll.querySelector(".sheet-body");
    if (!body) return;
    const spot = sheetSpot();
    let pill = body.querySelector(".jr-sheet-pill");
    if (!spot) { if (pill) pill.remove(); return; }
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.className = "jr-sheet-pill";
      const anchor = body.querySelector(".save-row");
      if (anchor) anchor.insertAdjacentElement("afterend", pill); else body.appendChild(pill);
    }
    if (pill.dataset.spot !== spot.id || pill.dataset.state !== pillState(spot)) {
      pill.dataset.spot = spot.id;
      pill.dataset.state = pillState(spot);
      pill.innerHTML = pillHtml(spot);
      pill.classList.toggle("logged", !!Journal.forSpot(spot.id));
      pill.setAttribute("aria-label", (Journal.forSpot(spot.id) ? "Edit your journal entry for " : "Log a visit and rate ") + spot.name);
    }
  }
  function pillState(spot) { const e = Journal.forSpot(spot.id); return e ? "1:" + e.rating + ":" + e.updatedAt : "0"; }
  if (sheetScroll) new MutationObserver(addSheetPill).observe(sheetScroll, { childList: true, subtree: true });
  document.addEventListener("click", e => {
    const p = e.target.closest(".jr-sheet-pill");
    if (p) { e.preventDefault(); openSpotEditor(p.dataset.spot); }
  });

  /* =====================================================================
     "✓ Visited" badge on guide cards
     ===================================================================== */
  function decorateVisited() {
    document.querySelectorAll("[data-jump-spot], [data-calm-spot]").forEach(card => {
      const id = card.dataset.jumpSpot || card.dataset.calmSpot;
      const visited = !!(id && Journal.forSpot(id));
      const host = card.querySelector(".gimg, .cc-img") || card;
      let badge = host.querySelector(":scope > .jr-visited-badge");
      if (visited && !badge) {
        badge = document.createElement("span");
        badge.className = "jr-visited-badge";
        badge.innerHTML = CHECK + "Visited";
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
        host.appendChild(badge);
      } else if (!visited && badge) badge.remove();
    });
    document.querySelectorAll("main.guide .tcard[data-jump-spot]").forEach(() => {});
  }
  let decoQueued = false;
  function queueDecorate() { if (decoQueued) return; decoQueued = true; requestAnimationFrame(() => { decoQueued = false; decorateVisited(); addSheetPill(); }); }
  new MutationObserver(queueDecorate).observe(document.body, { childList: true, subtree: true });

  /* =====================================================================
     Journal view events
     ===================================================================== */
  document.addEventListener("click", e => {
    if (!journalRoot || !journalRoot.contains(e.target)) return;
    const t = e.target;
    if (t.closest("[data-jr-add]")) { openCustomEditor(); return; }
    if (t.closest("[data-jr-summary]")) { openSummary(); return; }
    const ed = t.closest("[data-jr-edit]"); if (ed) { openEntryEditor(ed.dataset.jrEdit); return; }
    const del = t.closest("[data-jr-delete]"); if (del) { askDelete(del.dataset.jrDelete); return; }
    const tip = t.closest("[data-jr-tip]"); if (tip) { openTip(tip.dataset.jrTip); return; }
    const os = t.closest("[data-jr-open-spot]"); if (os) { FC.openSheet(os.dataset.jrOpenSpot); return; }
  });
  // switching bottom-bar tabs away from Saved keeps the chosen segment; nothing to do.

  Journal.onChange(() => {
    updateSwitchCounts();
    if (tab === "journal") renderJournal();
    decorateVisited();
    addSheetPill();
  });
  document.addEventListener("fc:change", updateSwitchCounts);

  /* ---------- init ---------- */
  buildSwitcher();
  decorateVisited();
  addSheetPill();
  if (location.hash === "#journal") setTimeout(() => openJournal(), 400);

  window.FourCreeksJournal = {
    JournalStorage: JournalStorage,
    entries: () => Journal.all(),
    open: openJournal,
    openSpotEditor: openSpotEditor,
    summaryText: summaryText,
    KEY: KEY
  };
})();
