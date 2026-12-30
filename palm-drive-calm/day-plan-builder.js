/* Palm Drive · Create Your Own Day Plan builder (Sand and Stay)
   Self-contained: device-only storage behind a CustomPlanStorage adapter so a
   cloud backend can be added later without touching the UI code. */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const esc = FC.esc;
  const byId = FC.byId;
  const SPOTS = FC.SPOTS || [];
  const META = window.FC_CAT_META || {};
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* =====================================================================
     CustomPlanStorage — persistence adapter interface
     ---------------------------------------------------------------------
     Contract every adapter must implement:
       adapterType : string   — "localStorage" today; "cloud" later.
       load()               → Plan[]
       save(plans)          → boolean
       exportJSON()         → string
       importJSON(data)     → Plan[]
     UI code below only talks to this interface, never to localStorage
     directly, so swapping adapters is a one-line change.
     ===================================================================== */
  const KEY = "sandandstay_palm_drive_custom_plans_v1";
  const SLOTS = [
    { id: "morning", label: "Morning" },
    { id: "afternoon", label: "Afternoon" },
    { id: "evening", label: "Evening" },
    { id: "any", label: "Flexible" }
  ];
  const SLOT_IDS = SLOTS.map(s => s.id);
  const slotLabel = id => (SLOTS.find(s => s.id === id) || SLOTS[3]).label;
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function sanitizeStop(st) {
    if (!st || typeof st !== "object") return null;
    const custom = st.type === "custom" || (!st.spotId && !!st.title);
    let slot = String(st.slot || "any");
    if (!SLOT_IDS.includes(slot)) slot = "any";
    const base = {
      uid: String(st.uid || uid("u")),
      slot: slot,
      time: String(st.time || "").slice(0, 40),
      note: String(st.note || "").slice(0, 300)
    };
    if (custom) {
      const title = String(st.title || "").trim().slice(0, 120);
      if (!title) return null;
      return Object.assign(base, { type: "custom", spotId: null, title: title });
    }
    const spotId = String(st.spotId || "");
    if (!byId[spotId]) return null;
    return Object.assign(base, { type: "spot", spotId: spotId, title: byId[spotId].short || byId[spotId].name });
  }
  function sanitizePlan(p) {
    if (!p || typeof p !== "object") return null;
    const name = String(p.name || "").trim().slice(0, 80) || "My Day Plan";
    const now = new Date().toISOString();
    return {
      id: String(p.id || uid("p")),
      name: name,
      subtitle: String(p.subtitle || "").slice(0, 80),
      stops: (Array.isArray(p.stops) ? p.stops : []).map(sanitizeStop).filter(Boolean).slice(0, 40),
      createdAt: p.createdAt || now,
      updatedAt: p.updatedAt || p.createdAt || now
    };
  }
  function sanitizePlans(list) {
    const out = [], seen = new Set();
    (Array.isArray(list) ? list : []).forEach(raw => {
      const p = sanitizePlan(raw);
      if (p && !seen.has(p.id)) { seen.add(p.id); out.push(p); }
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
        return sanitizePlans(Array.isArray(data) ? data : (data && data.plans));
      } catch (err) { return []; }
    },
    save(plans) {
      try {
        window.localStorage.setItem(KEY, JSON.stringify({ version: 1, adapter: "localStorage", updatedAt: new Date().toISOString(), plans: plans }));
        return true;
      } catch (err) { return false; }
    },
    exportJSON() {
      return JSON.stringify({ app: "Sand and Stay · Palm Drive · My Custom Day Plans", version: 1, exportedAt: new Date().toISOString(), plans: this.load() }, null, 2);
    },
    importJSON(data) {
      let parsed = data;
      if (typeof data === "string") parsed = JSON.parse(data);
      const plans = sanitizePlans(Array.isArray(parsed) ? parsed : (parsed && parsed.plans));
      this.save(plans);
      Store.plans = plans; emit();
      return plans;
    }
  };
  const CustomPlanStorage = LocalStorageAdapter;

  const listeners = [];
  const Store = {
    plans: CustomPlanStorage.load(),
    all() { return this.plans.slice(); },
    get(id) { return this.plans.find(p => p.id === id) || null; },
    upsert(plan) {
      const clean = sanitizePlan(plan);
      clean.updatedAt = new Date().toISOString();
      const i = this.plans.findIndex(p => p.id === clean.id);
      if (i >= 0) this.plans[i] = clean; else this.plans.unshift(clean);
      CustomPlanStorage.save(this.plans);
      emit();
      return clean;
    },
    remove(id) {
      this.plans = this.plans.filter(p => p.id !== id);
      CustomPlanStorage.save(this.plans);
      emit();
    },
    duplicate(id) {
      const p = this.get(id); if (!p) return null;
      const copy = JSON.parse(JSON.stringify(p));
      copy.id = uid("p");
      copy.name = (p.name + " (copy)").slice(0, 80);
      copy.createdAt = new Date().toISOString();
      copy.stops.forEach(s => { s.uid = uid("u"); });
      const i = this.plans.findIndex(x => x.id === id);
      this.plans.splice(i + 1, 0, sanitizePlan(copy));
      this.plans[i + 1].updatedAt = copy.createdAt;
      CustomPlanStorage.save(this.plans);
      emit();
      return this.plans[i + 1];
    }
  };
  function emit() { renderPlansArea(); listeners.forEach(fn => { try { fn(); } catch (e) {} }); }
  window.addEventListener("storage", e => { if (e.key === KEY) { Store.plans = CustomPlanStorage.load(); emit(); } });

  /* =====================================================================
     Helpers
     ===================================================================== */
  const I = {
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m8.5 15 2.2 2.2 4.3-4.4"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4"/><path d="m8 7.5 4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14.5 7.5 3 3"/></svg>',
    dup: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="2.6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
  };
  function toast(msg) {
    let t = $("#dpbToast");
    if (!t) { t = document.createElement("div"); t.id = "dpbToast"; t.className = "dpb-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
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
  const driveOf = s => s && s.time ? s.time.replace(/\s*drive\s*$/i, " drive") : "";
  const catLabel = s => ((META[s.primary] || {}).label || s.primary || "").replace(/^⛳\s*/, "");
  // ordered view of stops: Morning → Afternoon → Evening → Flexible, keeping relative order inside each group
  function ordered(stops) {
    const out = [];
    SLOT_IDS.forEach(sl => stops.forEach(st => { if (st.slot === sl) out.push(st); }));
    return out;
  }
  function summaryOf(plan) {
    const n = plan.stops.length;
    const g = plan.stops.filter(s => s.type === "spot").length;
    const parts = [n + (n === 1 ? " stop" : " stops")];
    if (g) parts.push(g + " from the guide");
    if (n - g) parts.push((n - g) + " custom");
    return parts.join(" · ");
  }
  function planText(plan) {
    const lines = [plan.name];
    if (plan.subtitle) lines.push(plan.subtitle);
    lines.push(summaryOf(plan));
    const list = ordered(plan.stops);
    let n = 0, cur = null;
    list.forEach(st => {
      if (st.slot !== cur) { cur = st.slot; lines.push(""); lines.push(slotLabel(cur).toUpperCase()); }
      n++;
      const s = st.spotId && byId[st.spotId];
      let line = n + ". " + (st.time ? st.time + " · " : "") + st.title;
      if (s) line += " (" + driveOf(s) + " from Palm Drive)";
      lines.push(line);
      if (st.note) lines.push("   – " + st.note);
      if (s && s.address) lines.push("   " + s.address);
    });
    if (!list.length) { lines.push(""); lines.push("(No stops yet)"); }
    lines.push("");
    lines.push("— Planned with Sand and Stay · Palm Drive, 3206 Palm Drive, Delray Beach");
    return lines.join("\n");
  }
  function routeUrl(plan) {
    const pts = ordered(plan.stops).filter(st => st.spotId && byId[st.spotId]).map(st => byId[st.spotId]);
    if (!pts.length) return "";
    const o = FC.HOME.lat + "," + FC.HOME.lng;
    const dest = pts[pts.length - 1];
    const mids = pts.slice(0, -1);
    return "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + dest.lat + "," + dest.lng +
      (mids.length ? "&waypoints=" + mids.map(s => s.lat + "," + s.lng).join("%7C") : "") + "&travelmode=driving";
  }

  /* =====================================================================
     Day Plans view: Create button + My Custom Day Plans
     ===================================================================== */
  const planSec = document.getElementById("plan");
  let area = null;
  function buildPlansArea() {
    if (!planSec || area) return;
    area = document.createElement("div");
    area.className = "dpb-area";
    area.id = "dpbArea";
    const head = planSec.querySelector(".gsec-head");
    if (head) head.insertAdjacentElement("afterend", area); else planSec.insertBefore(area, planSec.firstChild);
    area.addEventListener("click", onAreaClick);
    renderPlansArea();
  }
  function stopRowHtml(st, n) {
    const s = st.spotId && byId[st.spotId];
    return '<li class="dpb-mini' + (s ? "" : " custom") + '"><span class="dpb-mini-n">' + n + '</span>' +
      '<span class="dpb-mini-body"><span class="dpb-mini-t">' + (st.time ? '<b class="dpb-mini-time">' + esc(st.time) + '</b> ' : "") + esc(st.title) + '</span>' +
      '<span class="dpb-mini-m">' + (s ? esc(driveOf(s)) + " from Palm Drive" : "Custom stop") + (st.note ? ' · <i>' + esc(st.note) + '</i>' : "") + '</span></span></li>';
  }
  function planCardHtml(p) {
    const list = ordered(p.stops);
    let n = 0, cur = null, body = "";
    list.forEach(st => {
      if (st.slot !== cur) { cur = st.slot; body += '<div class="dpb-slot-h">' + slotLabel(cur) + '</div><ol class="dpb-mini-list">'; }
      n++;
      body += stopRowHtml(st, n);
      const next = list[n];
      if (!next || next.slot !== cur) body += "</ol>";
    });
    if (!list.length) body = '<p class="dpb-card-empty">No stops yet — tap <b>Edit</b> to add some.</p>';
    return '<article class="dpb-card" data-dpb-plan="' + esc(p.id) + '">' +
      '<div class="dpb-card-head"><div class="dpb-card-kicker">My Custom Day Plan</div>' +
      '<h3 class="dpb-card-title">' + esc(p.name) + '</h3>' +
      (p.subtitle ? '<p class="dpb-card-sub">' + esc(p.subtitle) + '</p>' : "") +
      '<div class="dpb-card-sum">' + esc(summaryOf(p)) + '</div></div>' +
      '<div class="dpb-card-stops">' + body + '</div>' +
      '<div class="dpb-card-acts">' +
        '<button type="button" class="dpb-btn primary" data-dpb-map="' + esc(p.id) + '">' + I.map + '<span>Show My Plan on Map</span></button>' +
        '<button type="button" class="dpb-btn ghost" data-dpb-share="' + esc(p.id) + '">' + I.share + '<span>Share</span></button>' +
      '</div>' +
      '<div class="dpb-card-tools">' +
        '<button type="button" class="dpb-tool" data-dpb-edit="' + esc(p.id) + '">' + I.edit + '<span>Edit</span></button>' +
        '<button type="button" class="dpb-tool" data-dpb-dup="' + esc(p.id) + '">' + I.dup + '<span>Duplicate</span></button>' +
        '<button type="button" class="dpb-tool danger" data-dpb-del="' + esc(p.id) + '">' + I.trash + '<span>Delete</span></button>' +
      '</div></article>';
  }
  function renderPlansArea() {
    if (!area) return;
    const surpriseHold = document.getElementById("planSurpriseMe");
    if (surpriseHold && area.contains(surpriseHold) && planSec) planSec.appendChild(surpriseHold);
    const plans = Store.all();
    area.innerHTML =
      '<button type="button" class="dpb-create" data-dpb-new>' +
        '<span class="dpb-create-ico">' + I.plus + '</span>' +
        '<span class="dpb-create-txt"><b>Create Your Own Day Plan</b><small>Pick your favorite spots, add your own stops, and share it with your group.</small></span>' +
        '<span class="dpb-create-arrow" aria-hidden="true">›</span>' +
      '</button>' +
      (plans.length ?
        '<div class="dpb-mine" id="dpbMine"><div class="dpb-mine-head"><h3>My Custom Day Plans</h3><span class="dpb-count">' + plans.length + '</span></div>' +
        '<div class="dpb-cards">' + plans.map(planCardHtml).join("") + '</div>' +
        '<p class="dpb-device-note">' + I.pin + '<span>Your custom day plans are saved on this device only.</span></p></div>' : "") +
      '<div class="dpb-curated-h"><span>Curated by Sand and Stay</span></div>';
    const surprise = document.getElementById("planSurpriseMe");
    const curated = area.querySelector(".dpb-curated-h");
    if (surprise && curated) curated.insertAdjacentElement("beforebegin", surprise);
    else if (surprise) area.appendChild(surprise);
  }
  function onAreaClick(e) {
    const t = e.target;
    if (t.closest("[data-dpb-new]")) { openBuilder(null); return; }
    const m = t.closest("[data-dpb-map]"); if (m) { showOnMap(m.dataset.dpbMap); return; }
    const sh = t.closest("[data-dpb-share]"); if (sh) { openShare(sh.dataset.dpbShare); return; }
    const ed = t.closest("[data-dpb-edit]"); if (ed) { openBuilder(ed.dataset.dpbEdit); return; }
    const du = t.closest("[data-dpb-dup]"); if (du) { const c = Store.duplicate(du.dataset.dpbDup); if (c) toast("Duplicated as “" + c.name + "”"); return; }
    const dl = t.closest("[data-dpb-del]"); if (dl) { askDelete(dl.dataset.dpbDel); return; }
  }

  /* =====================================================================
     Modal shell (bottom sheet on mobile, centered card on desktop)
     ===================================================================== */
  let modal = null, lastFocus = null, view = null, draft = null, dirty = false, returnTo = null;
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "dpb-modal";
    modal.id = "dpbModal";
    modal.hidden = true;
    modal.innerHTML = '<div class="dpb-modal-backdrop" data-dpb-close></div>' +
      '<div class="dpb-modal-card" role="dialog" aria-modal="true" aria-labelledby="dpbModalTitle">' +
      '<div class="dpb-modal-handle" aria-hidden="true"></div>' +
      '<button type="button" class="dpb-modal-close" data-dpb-close aria-label="Close">' + I.x + '</button>' +
      '<div class="dpb-modal-body" id="dpbModalBody"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", onModalClick);
    modal.addEventListener("input", onModalInput);
    modal.addEventListener("change", onModalInput);
    // keep the search keyboard from dismissing (layout shift) before a tap on Add lands
    modal.addEventListener("mousedown", e => { if (e.target.closest("button") && /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || "")) e.preventDefault(); });
    return modal;
  }
  function openModal(html, kind) {
    ensureModal();
    if (modal.hidden) lastFocus = document.activeElement;
    $("#dpbModalBody").innerHTML = html;
    modal.dataset.kind = kind || "";
    modal.hidden = false;
    document.body.classList.add("dpb-modal-open");
    requestAnimationFrame(() => modal.classList.add("open"));
    const card = $(".dpb-modal-card", modal); if (card) card.scrollTop = 0;
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    document.body.classList.remove("dpb-modal-open");
    setTimeout(() => { if (!modal.classList.contains("open")) modal.hidden = true; }, 240);
    view = null;
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.hidden) { e.preventDefault(); requestClose(); }
  });

  /* =====================================================================
     Builder
     ===================================================================== */
  function newDraft(seedStop) {
    const now = new Date().toISOString();
    return { id: uid("p"), name: "", subtitle: "", stops: seedStop ? [seedStop] : [], createdAt: now, updatedAt: now, _new: true };
  }
  function openBuilder(planId, seedStop) {
    const p = planId && Store.get(planId);
    draft = p ? JSON.parse(JSON.stringify(p)) : newDraft(seedStop);
    if (!p) draft._new = true;
    dirty = !!seedStop;
    view = "builder";
    renderBuilder();
  }
  function stopEditorHtml(st, idxInGroup, groupLen, n) {
    const s = st.spotId && byId[st.spotId];
    const img = s && s.photo ? '<img src="' + esc(s.photo) + '" alt="" loading="lazy">' : '<span class="dpb-thumb-ico">' + (s ? I.pin : I.spark) + '</span>';
    return '<li class="dpb-stop' + (s ? "" : " custom") + '" data-dpb-stop="' + esc(st.uid) + '">' +
      '<div class="dpb-stop-top"><span class="dpb-thumb">' + img + '<span class="dpb-stop-n">' + n + '</span></span>' +
      '<div class="dpb-stop-info"><div class="dpb-stop-t">' + esc(st.title) + '</div>' +
      '<div class="dpb-stop-m">' + (s ? '<span class="dpb-badge">' + esc(catLabel(s)) + '</span><span>' + esc(driveOf(s)) + ' from Palm Drive</span>' : '<span class="dpb-badge custom">Custom stop</span>') + '</div></div>' +
      '<div class="dpb-stop-ctl">' +
        '<button type="button" class="dpb-ico" data-dpb-up="' + esc(st.uid) + '" aria-label="Move ' + esc(st.title) + ' up"' + (idxInGroup === 0 ? " disabled" : "") + '>' + I.up + '</button>' +
        '<button type="button" class="dpb-ico" data-dpb-down="' + esc(st.uid) + '" aria-label="Move ' + esc(st.title) + ' down"' + (idxInGroup === groupLen - 1 ? " disabled" : "") + '>' + I.down + '</button>' +
        '<button type="button" class="dpb-ico danger" data-dpb-rm="' + esc(st.uid) + '" aria-label="Remove ' + esc(st.title) + '">' + I.x + '</button>' +
      '</div></div>' +
      '<div class="dpb-stop-fields">' +
        '<div class="dpb-seg" role="group" aria-label="Time of day for ' + esc(st.title) + '">' + SLOTS.map(sl =>
          '<button type="button" class="dpb-seg-b' + (st.slot === sl.id ? " on" : "") + '" data-dpb-slot="' + sl.id + '" data-dpb-uid="' + esc(st.uid) + '" aria-pressed="' + (st.slot === sl.id) + '">' + sl.label + '</button>').join("") + '</div>' +
        '<div class="dpb-two">' +
          '<input type="text" class="dpb-in small" data-dpb-time="' + esc(st.uid) + '" maxlength="40" placeholder="Time (e.g. 10:00 AM)" aria-label="Time for ' + esc(st.title) + '" value="' + esc(st.time) + '">' +
          '<input type="text" class="dpb-in small" data-dpb-note="' + esc(st.uid) + '" maxlength="300" placeholder="Note (e.g. Reservation at 7pm)" aria-label="Note for ' + esc(st.title) + '" value="' + esc(st.note) + '">' +
        '</div>' +
      '</div></li>';
  }
  function builderStopsHtml() {
    if (!draft.stops.length) return '<div class="dpb-empty">No stops yet. Tap <b>Add a Stop</b> to pick from the 51 guide spots, or add your own.</div>';
    let n = 0, html = "";
    SLOT_IDS.forEach(sl => {
      const g = draft.stops.filter(st => st.slot === sl);
      if (!g.length) return;
      html += '<div class="dpb-slot-h big">' + slotLabel(sl) + '<span>' + g.length + '</span></div><ol class="dpb-stops">';
      g.forEach((st, i) => { n++; html += stopEditorHtml(st, i, g.length, n); });
      html += "</ol>";
    });
    return html;
  }
  function renderBuilder() {
    const isNew = !!draft._new;
    openModal(
      '<div class="dpb-kicker">' + I.cal + 'Sand and Stay · Day Plan Builder</div>' +
      '<h2 class="dpb-title" id="dpbModalTitle">' + (isNew ? "Create Your Own Day Plan" : "Edit Day Plan") + '</h2>' +
      '<label class="dpb-lbl" for="dpbName">Plan name</label>' +
      '<input type="text" id="dpbName" class="dpb-in" maxlength="80" placeholder="e.g. Our Beach &amp; Dinner Day" value="' + esc(draft.name) + '">' +
      '<label class="dpb-lbl" for="dpbSub">Short note or date <span>(optional)</span></label>' +
      '<input type="text" id="dpbSub" class="dpb-in" maxlength="80" placeholder="e.g. Thursday · relaxed pace" value="' + esc(draft.subtitle) + '">' +
      '<div class="dpb-stops-head"><h3>Your stops</h3><span class="dpb-sum" id="dpbSum">' + esc(summaryOf(draft)) + '</span></div>' +
      '<div id="dpbStopsWrap">' + builderStopsHtml() + '</div>' +
      '<div class="dpb-add-row">' +
        '<button type="button" class="dpb-btn outline" data-dpb-pick>' + I.plus + '<span>Add a Stop</span></button>' +
        '<button type="button" class="dpb-btn outline" data-dpb-custom>' + I.spark + '<span>Add Custom Stop</span></button>' +
      '</div>' +
      '<div id="dpbCustomForm" class="dpb-custom-form" hidden>' +
        '<label class="dpb-lbl" for="dpbCustomTitle">Custom stop</label>' +
        '<input type="text" id="dpbCustomTitle" class="dpb-in" maxlength="120" placeholder="e.g. Pool time at 3206 Palm Drive">' +
        '<input type="text" id="dpbCustomNote" class="dpb-in" maxlength="300" placeholder="Optional note (e.g. Nap &amp; shower)">' +
        '<div class="dpb-seg" role="group" aria-label="Time of day for custom stop" id="dpbCustomSlot">' + SLOTS.map(sl =>
          '<button type="button" class="dpb-seg-b' + (sl.id === "any" ? " on" : "") + '" data-dpb-cslot="' + sl.id + '">' + sl.label + '</button>').join("") + '</div>' +
        '<div class="dpb-form-acts"><button type="button" class="dpb-btn primary" data-dpb-custom-add>Add to Plan</button><button type="button" class="dpb-btn text" data-dpb-custom-cancel>Cancel</button></div>' +
      '</div>' +
      '<p class="dpb-device-note">' + I.pin + '<span>Saved on this device only — no account needed.</span></p>' +
      '<div class="dpb-foot">' +
        '<button type="button" class="dpb-btn primary big" data-dpb-save>' + I.check + '<span>Save Plan</span></button>' +
        '<button type="button" class="dpb-btn text" data-dpb-close>Cancel</button>' +
      '</div>', "builder");
  }
  function refreshStops() {
    const w = $("#dpbStopsWrap"); if (w) w.innerHTML = builderStopsHtml();
    const s = $("#dpbSum"); if (s) s.textContent = summaryOf(draft);
  }
  function findStop(u) { return draft && draft.stops.find(st => st.uid === u); }
  function moveStop(u, dir) {
    const st = findStop(u); if (!st) return;
    const group = draft.stops.filter(x => x.slot === st.slot);
    const gi = group.indexOf(st);
    const other = group[gi + dir]; if (!other) return;
    const a = draft.stops.indexOf(st), b = draft.stops.indexOf(other);
    draft.stops[a] = other; draft.stops[b] = st;
    dirty = true; refreshStops();
  }
  function addSpotToDraft(spotId, slot) {
    const s = byId[spotId]; if (!s || !draft) return;
    draft.stops.push({ uid: uid("u"), type: "spot", spotId: s.id, title: s.short || s.name, slot: slot || "any", time: "", note: "" });
    dirty = true;
  }

  /* ---------- spot picker ---------- */
  const PICK_CATS = [
    { id: "all", label: "All" }, { id: "restaurants", label: "Restaurants" }, { id: "essentials", label: "Essentials" },
    { id: "parks", label: "Beaches & Parks" }, { id: "golf", label: "Golf" }, { id: "coffee", label: "Coffee & Sweets" },
    { id: "kids", label: "Kid Fun" }, { id: "drinks", label: "Bars & Breweries" }
  ];
  const KID_IDS = (window.FC_SURPRISE_KID || []).map(x => x.id);
  const KID_EXTRA_IDS = ["atlanticdunes", "oceanfront", "spanishriver", "inlet", "greencay", "morikami", "koco", "garyrack"];
  const hasCat = (s, c) => (s.cats || []).includes(c);
  const hasTag = (s, t) => (s.tags || []).includes(t);
  const isAdultBar = s => hasCat(s, "drinks") && !hasTag(s, "family");
  const isKidSpot = s => (KID_IDS.includes(s.id) || KID_EXTRA_IDS.includes(s.id)) && hasTag(s, "family") && !isAdultBar(s);
  function inPickCat(s, c) {
    if (c === "all") return true;
    if (c === "restaurants") return hasCat(s, "food");
    if (c === "essentials") return hasCat(s, "essentials") || hasCat(s, "emergency");
    if (c === "kids") return isKidSpot(s);
    return hasCat(s, c) || hasTag(s, c);
  }
  const normQ = t => String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let pickQ = "", pickCat = "all", pickSlot = "any";
  function pickListHtml() {
    const q = normQ(pickQ).trim().split(/\s+/).filter(Boolean);
    const list = SPOTS.filter(s => inPickCat(s, pickCat)).filter(s => {
      if (!q.length) return true;
      const blob = normQ([s.name, s.short, s.desc, (s.cats || []).join(" "), (s.tags || []).join(" "), s.address].join(" "));
      return q.every(t => blob.includes(t));
    });
    if (!list.length) return '<p class="dpb-empty">No spots match. Try another word or category.</p>';
    return '<ul class="dpb-pick-list">' + list.map(s => {
      const added = draft ? draft.stops.filter(st => st.spotId === s.id).length : 0;
      return '<li class="dpb-pick"><span class="dpb-thumb">' + (s.photo ? '<img src="' + esc(s.photo) + '" alt="" loading="lazy">' : '<span class="dpb-thumb-ico">' + I.pin + '</span>') + '</span>' +
        '<span class="dpb-pick-info"><span class="dpb-pick-t">' + esc(s.short || s.name) + '</span>' +
        '<span class="dpb-stop-m"><span class="dpb-badge">' + esc(catLabel(s)) + '</span><span>' + esc(driveOf(s)) + '</span></span></span>' +
        '<button type="button" class="dpb-pick-add' + (added ? " added" : "") + '" data-dpb-addspot="' + esc(s.id) + '" aria-label="Add ' + esc(s.short || s.name) + ' to plan">' + (added ? I.check + '<span>Added</span>' : I.plus + '<span>Add</span>') + '</button></li>';
    }).join("") + '</ul>';
  }
  function openPicker() {
    view = "picker"; pickQ = ""; pickCat = "all";
    openModal(
      '<button type="button" class="dpb-back" data-dpb-back>' + I.back + '<span>Back to plan</span></button>' +
      '<h2 class="dpb-title" id="dpbModalTitle">Add a Stop</h2>' +
      '<p class="dpb-lead">Choose from the 51 verified Sand and Stay guide spots near Palm Drive.</p>' +
      '<div class="dpb-search">' + I.search + '<input type="search" id="dpbPickSearch" placeholder="Search spots by name…" aria-label="Search guide spots" autocomplete="off"></div>' +
      '<div class="dpb-chips" role="tablist" aria-label="Filter spots by category">' + PICK_CATS.map(c => '<button type="button" class="dpb-chip' + (c.id === pickCat ? " on" : "") + '" data-dpb-pcat="' + c.id + '">' + esc(c.label) + '</button>').join("") + '</div>' +
      '<div class="dpb-pickslot"><span>Add to</span><div class="dpb-seg" role="group" aria-label="Time of day for new stops">' + SLOTS.map(sl => '<button type="button" class="dpb-seg-b' + (sl.id === pickSlot ? " on" : "") + '" data-dpb-pslot="' + sl.id + '">' + sl.label + '</button>').join("") + '</div></div>' +
      '<div id="dpbPickList">' + pickListHtml() + '</div>' +
      '<div class="dpb-foot sticky"><button type="button" class="dpb-btn primary big" data-dpb-back>' + I.check + '<span>Done · <b id="dpbPickN">' + draft.stops.length + '</b> stops</span></button></div>', "picker");
  }
  function refreshPick() { const w = $("#dpbPickList"); if (w) w.innerHTML = pickListHtml(); const n = $("#dpbPickN"); if (n) n.textContent = draft.stops.length; }

  /* ---------- share ---------- */
  let shareId = null;
  function openShare(id) {
    const p = Store.get(id); if (!p) return;
    shareId = id; view = "share";
    const canShare = typeof navigator.share === "function";
    openModal(
      '<div class="dpb-kicker">' + I.share + 'Share Day Plan</div>' +
      '<h2 class="dpb-title" id="dpbModalTitle">' + esc(p.name) + '</h2>' +
      '<p class="dpb-lead">Send this plan to your travel group by text or email.</p>' +
      '<pre class="dpb-preview" id="dpbShareText">' + esc(planText(p)) + '</pre>' +
      '<div class="dpb-foot">' +
        '<button type="button" class="dpb-btn primary big" data-dpb-copy="' + esc(id) + '">' + I.copy + '<span>Copy Plan</span></button>' +
        (canShare ? '<button type="button" class="dpb-btn outline big" data-dpb-native="' + esc(id) + '">' + I.share + '<span>Share…</span></button>' : "") +
        (routeUrl(p) ? '<a class="dpb-btn ghost big" href="' + esc(routeUrl(p)) + '" target="_blank" rel="noopener">' + I.pin + '<span>Full Route in Google Maps</span></a>' : "") +
      '</div>', "share");
  }

  /* ---------- delete confirm ---------- */
  let deleteId = null;
  function askDelete(id) {
    const p = Store.get(id); if (!p) return;
    deleteId = id; view = "delete";
    openModal(
      '<div class="dpb-kicker danger">' + I.trash + 'Delete Day Plan</div>' +
      '<h2 class="dpb-title" id="dpbModalTitle">Delete “' + esc(p.name) + '”?</h2>' +
      '<p class="dpb-lead">This removes the plan and its ' + p.stops.length + (p.stops.length === 1 ? " stop" : " stops") + ' from this device. This can’t be undone.</p>' +
      '<div class="dpb-foot"><button type="button" class="dpb-btn danger big" data-dpb-del-yes>Delete Plan</button><button type="button" class="dpb-btn ghost big" data-dpb-close>Keep Plan</button></div>', "delete");
  }

  /* ---------- discard confirm ---------- */
  function requestClose() {
    if (view === "builder" && dirty) { view = "discard"; openModal(
      '<h2 class="dpb-title" id="dpbModalTitle">Save your changes?</h2>' +
      '<p class="dpb-lead">You have unsaved changes to this day plan.</p>' +
      '<div class="dpb-foot"><button type="button" class="dpb-btn primary big" data-dpb-save>Save Plan</button><button type="button" class="dpb-btn ghost big" data-dpb-discard>Discard Changes</button><button type="button" class="dpb-btn text" data-dpb-keepedit>Keep Editing</button></div>', "discard"); return; }
    if (view === "picker") { view = "builder"; renderBuilder(); return; }
    if (view === "addto") { view = null; }
    closeModal();
  }

  /* ---------- save ---------- */
  function saveDraft() {
    if (!draft) return;
    const nameEl = $("#dpbName"), subEl = $("#dpbSub");
    if (nameEl) draft.name = nameEl.value;
    if (subEl) draft.subtitle = subEl.value;
    if (!String(draft.name).trim()) draft.name = draft.stops.length ? "My Day Plan" : "My Day Plan";
    const isNew = !!draft._new;
    delete draft._new;
    const saved = Store.upsert(draft);
    dirty = false;
    closeModal();
    toast(isNew ? "Day plan saved" : "Day plan updated");
    if (window.CALM && CALM.getMode && CALM.getMode() === "map") CALM.showGuide();
    setTimeout(() => {
      const card = $('.dpb-card[data-dpb-plan="' + saved.id + '"]');
      if (card) card.scrollIntoView({ block: "center", behavior: "smooth" });
      else if (planSec) planSec.scrollIntoView({ block: "start" });
    }, 280);
  }

  /* =====================================================================
     Events inside modal
     ===================================================================== */
  function onModalInput(e) {
    const t = e.target;
    if (!draft) return;
    if (t.id === "dpbName") { draft.name = t.value; dirty = true; return; }
    if (t.id === "dpbSub") { draft.subtitle = t.value; dirty = true; return; }
    if (t.dataset && t.dataset.dpbTime != null) { const st = findStop(t.dataset.dpbTime); if (st) { st.time = t.value; dirty = true; } return; }
    if (t.dataset && t.dataset.dpbNote != null) { const st = findStop(t.dataset.dpbNote); if (st) { st.note = t.value; dirty = true; } return; }
    if (t.id === "dpbPickSearch") { pickQ = t.value; refreshPick(); }
  }
  function onModalClick(e) {
    const t = e.target;
    if (t.closest("[data-dpb-close]")) { requestClose(); return; }
    if (t.closest("[data-dpb-save]")) { saveDraft(); return; }
    if (t.closest("[data-dpb-discard]")) { dirty = false; draft = null; closeModal(); return; }
    if (t.closest("[data-dpb-keepedit]")) { view = "builder"; renderBuilder(); return; }
    if (!draft && view !== "share" && view !== "delete" && view !== "addto") return;

    // builder
    if (t.closest("[data-dpb-pick]")) { openPicker(); return; }
    if (t.closest("[data-dpb-custom]")) {
      const f = $("#dpbCustomForm"); if (!f) return;
      f.hidden = false; const i = $("#dpbCustomTitle"); if (i) i.focus();
      f.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    if (t.closest("[data-dpb-custom-cancel]")) { const f = $("#dpbCustomForm"); if (f) f.hidden = true; return; }
    const cs = t.closest("[data-dpb-cslot]");
    if (cs) { $$("#dpbCustomSlot .dpb-seg-b").forEach(b => b.classList.toggle("on", b === cs)); return; }
    if (t.closest("[data-dpb-custom-add]")) {
      const ti = $("#dpbCustomTitle"), no = $("#dpbCustomNote");
      const title = (ti && ti.value || "").trim();
      if (!title) { if (ti) ti.focus(); toast("Give your custom stop a name"); return; }
      const on = $("#dpbCustomSlot .dpb-seg-b.on");
      draft.stops.push({ uid: uid("u"), type: "custom", spotId: null, title: title.slice(0, 120), slot: on ? on.dataset.dpbCslot : "any", time: "", note: (no && no.value || "").trim().slice(0, 300) });
      dirty = true; renderBuilder();
      const w = $("#dpbStopsWrap"); if (w) w.scrollIntoView({ block: "end" });
      return;
    }
    const up = t.closest("[data-dpb-up]"); if (up) { moveStop(up.dataset.dpbUp, -1); return; }
    const dn = t.closest("[data-dpb-down]"); if (dn) { moveStop(dn.dataset.dpbDown, 1); return; }
    const rm = t.closest("[data-dpb-rm]"); if (rm) { draft.stops = draft.stops.filter(st => st.uid !== rm.dataset.dpbRm); dirty = true; refreshStops(); return; }
    const sl = t.closest("[data-dpb-slot]");
    if (sl) { const st = findStop(sl.dataset.dpbUid); if (st && st.slot !== sl.dataset.dpbSlot) { st.slot = sl.dataset.dpbSlot; dirty = true; refreshStops(); } return; }

    // picker
    if (t.closest("[data-dpb-back]")) { view = "builder"; renderBuilder(); return; }
    const pc = t.closest("[data-dpb-pcat]");
    if (pc) { pickCat = pc.dataset.dpbPcat; $$(".dpb-chip", modal).forEach(b => b.classList.toggle("on", b === pc)); pc.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); refreshPick(); return; }
    const ps = t.closest("[data-dpb-pslot]");
    if (ps) { pickSlot = ps.dataset.dpbPslot; $$("[data-dpb-pslot]", modal).forEach(b => b.classList.toggle("on", b === ps)); return; }
    const as = t.closest("[data-dpb-addspot]");
    if (as) { addSpotToDraft(as.dataset.dpbAddspot, pickSlot); refreshPick(); toast("Added " + (byId[as.dataset.dpbAddspot].short || byId[as.dataset.dpbAddspot].name)); return; }

    // share
    const cp = t.closest("[data-dpb-copy]");
    if (cp) { const p = Store.get(cp.dataset.dpbCopy); if (p) copyText(planText(p)).then(ok => { toast(ok ? "Day plan copied — paste it into a text" : "Couldn’t copy — select the text above to copy"); cp.dataset.copied = ok ? "1" : "0"; }); return; }
    const nv = t.closest("[data-dpb-native]");
    if (nv) { const p = Store.get(nv.dataset.dpbNative); if (p && navigator.share) navigator.share({ title: p.name, text: planText(p) }).catch(() => {}); return; }

    // delete
    if (t.closest("[data-dpb-del-yes]")) { if (deleteId) { Store.remove(deleteId); deleteId = null; toast("Day plan deleted"); } closeModal(); return; }

    // add-to chooser
    const at = t.closest("[data-dpb-addto]");
    if (at) { addSpotToPlan(at.dataset.dpbAddto, addToSpotId); return; }
    if (t.closest("[data-dpb-addnew]")) { startNewWithSpot(addToSpotId); return; }
  }

  /* =====================================================================
     Detail sheet: "+ Add to Day Plan"
     ===================================================================== */
  const sheetScroll = document.getElementById("sheetScroll");
  let addToSpotId = null;
  function sheetSpot() {
    if (!sheetScroll) return null;
    const m = sheetScroll.querySelector("#grMount[data-spot]");
    if (m && byId[m.dataset.spot]) return byId[m.dataset.spot];
    return null;
  }
  function addSheetButton() {
    if (!sheetScroll) return;
    const body = sheetScroll.querySelector(".sheet-body");
    if (!body) return;
    const spot = sheetSpot();
    let btn = body.querySelector(".dpb-sheet-btn");
    if (!spot) { if (btn) btn.remove(); return; }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dpb-sheet-btn";
      const anchor = body.querySelector(".jr-sheet-pill") || body.querySelector(".save-row");
      if (anchor) anchor.insertAdjacentElement("afterend", btn); else body.appendChild(btn);
    }
    const count = Store.plans.reduce((a, p) => a + p.stops.filter(st => st.spotId === spot.id).length, 0);
    const state = spot.id + ":" + count;
    if (btn.dataset.state !== state) {
      btn.dataset.state = state;
      btn.dataset.spot = spot.id;
      btn.innerHTML = '<span class="dpb-sb-ico">' + (count ? I.check : I.cal) + '</span><span class="dpb-sb-txt">' + (count ? "In " + count + (count === 1 ? " Day Plan" : " Day Plans") + ' · <u>Add to Day Plan</u>' : "+ Add to Day Plan") + '</span>';
      btn.classList.toggle("in", !!count);
      btn.setAttribute("aria-label", "Add " + spot.name + " to a day plan");
    }
  }
  if (sheetScroll) new MutationObserver(() => addSheetButton()).observe(sheetScroll, { childList: true, subtree: true });
  listeners.push(addSheetButton);
  document.addEventListener("click", e => {
    const b = e.target.closest(".dpb-sheet-btn");
    if (b) { e.preventDefault(); openAddTo(b.dataset.spot); }
  });
  function openAddTo(spotId) {
    const s = byId[spotId]; if (!s) return;
    addToSpotId = spotId; view = "addto";
    const plans = Store.all();
    openModal(
      '<div class="dpb-kicker">' + I.cal + 'Add to Day Plan</div>' +
      '<h2 class="dpb-title" id="dpbModalTitle">' + esc(s.short || s.name) + '</h2>' +
      '<p class="dpb-lead">' + esc(driveOf(s)) + ' from 3206 Palm Drive · choose a plan or start a new one.</p>' +
      (plans.length ? '<ul class="dpb-choose">' + plans.map(p => '<li><button type="button" class="dpb-choose-b" data-dpb-addto="' + esc(p.id) + '"><span class="dpb-choose-ico">' + I.cal + '</span><span class="dpb-choose-t"><b>' + esc(p.name) + '</b><small>' + esc(summaryOf(p)) + (p.subtitle ? " · " + esc(p.subtitle) : "") + '</small></span><span class="dpb-choose-plus">' + I.plus + '</span></button></li>').join("") + '</ul>' : "") +
      '<button type="button" class="dpb-btn outline big full" data-dpb-addnew>' + I.plus + '<span>Start a New Day Plan</span></button>' +
      '<p class="dpb-device-note">' + I.pin + '<span>Your custom day plans are saved on this device only.</span></p>', "addto");
  }
  function addSpotToPlan(planId, spotId) {
    const p = Store.get(planId), s = byId[spotId]; if (!p || !s) return;
    const copy = JSON.parse(JSON.stringify(p));
    copy.stops.push({ uid: uid("u"), type: "spot", spotId: s.id, title: s.short || s.name, slot: "any", time: "", note: "" });
    Store.upsert(copy);
    closeModal();
    toast("Added to “" + p.name + "”");
  }
  function startNewWithSpot(spotId) {
    const s = byId[spotId]; if (!s) return;
    try { FC.closeSheet(); } catch (e) {}
    openBuilder(null, { uid: uid("u"), type: "spot", spotId: s.id, title: s.short || s.name, slot: "any", time: "", note: "" });
  }

  /* =====================================================================
     Map: show a custom plan with numbered stops
     ===================================================================== */
  let planLayer = null, banner = null, activeMapPlan = null;
  function clearMapPlan() {
    if (planLayer) { try { FC.map.removeLayer(planLayer); } catch (e) {} planLayer = null; }
    if (banner) banner.hidden = true;
    activeMapPlan = null;
  }
  function ensureBanner() {
    if (banner) return banner;
    banner = document.createElement("div");
    banner.className = "dpb-map-banner";
    banner.id = "dpbMapBanner";
    banner.hidden = true;
    banner.innerHTML = '<span class="dpb-mb-ico">' + I.cal + '</span><span class="dpb-mb-txt"><small>My Custom Day Plan</small><b id="dpbMapBannerT"></b></span>' +
      '<button type="button" class="dpb-mb-edit" id="dpbMapBannerEdit">Edit</button>' +
      '<button type="button" class="dpb-mb-x" id="dpbMapBannerX" aria-label="Clear plan from map">' + I.x + '</button>';
    (document.getElementById("app") || document.body).appendChild(banner);
    banner.querySelector("#dpbMapBannerX").addEventListener("click", clearMapPlan);
    banner.querySelector("#dpbMapBannerEdit").addEventListener("click", () => { const id = activeMapPlan; clearMapPlan(); if (window.CALM && CALM.showGuide) CALM.showGuide("plan"); if (id) openBuilder(id); });
    return banner;
  }
  function showOnMap(id) {
    const p = Store.get(id); if (!p) return;
    if (modal && !modal.hidden) closeModal();
    if (window.CALM && CALM.showMap) CALM.showMap();
    try { FC.setCat("all"); } catch (e) {}
    try { FC.closeSheet(); } catch (e) {}
    clearMapPlan();
    activeMapPlan = id;
    const list = ordered(p.stops);
    const pts = [[FC.HOME.lat, FC.HOME.lng]];
    const line = [[FC.HOME.lat, FC.HOME.lng]];
    planLayer = L.layerGroup();
    let n = 0;
    list.forEach(st => {
      n++;
      const s = st.spotId && byId[st.spotId];
      if (!s) return; // custom stops have no coordinates — kept in the list, skipped on the map
      const icon = L.divIcon({ className: "dpb-num-wrap", iconSize: [28, 28], iconAnchor: [-6, 44], html: '<span class="dpb-num">' + n + '</span>' });
      const mk = L.marker([s.lat, s.lng], { icon: icon, zIndexOffset: 900, title: n + ". " + st.title, keyboard: false });
      mk.on("click", () => FC.openSheet(s.id));
      planLayer.addLayer(mk);
      pts.push([s.lat, s.lng]); line.push([s.lat, s.lng]);
    });
    if (line.length > 1) planLayer.addLayer(L.polyline(line, { color: "#C96F53", weight: 3, opacity: .75, dashArray: "6 8" }));
    setTimeout(() => {
      if (activeMapPlan !== id) return;
      const map = FC.map;
      map.invalidateSize();
      FC.refreshMarkers();
      planLayer.addTo(map);
      if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [40, 170], paddingBottomRight: [40, 120], maxZoom: 15 });
      else map.setView([FC.HOME.lat, FC.HOME.lng], 14);
      const b = ensureBanner();
      $("#dpbMapBannerT").textContent = p.name + " · " + summaryOf(p);
      b.hidden = false;
    }, 260);
  }
  // leaving the map clears the plan highlight; curated plan "show on map" also clears it
  document.addEventListener("click", e => {
    if (!activeMapPlan) return;
    if (e.target.closest("#calmCloseMap, .calm-map-switch [data-calm-view='guide'], #calmTogGuide, #planShowMap")) clearMapPlan();
  }, true);
  document.addEventListener("click", e => {
    const cb = e.target.closest("#calmBottom [data-cb]");
    if (cb && activeMapPlan && cb.dataset.cb !== "book") { /* keep highlight until leaving map */ }
  });

  /* ---------- init ---------- */
  buildPlansArea();
  addSheetButton();

  window.PalmDriveDayPlans = {
    CustomPlanStorage: CustomPlanStorage,
    plans: () => Store.all(),
    openBuilder: openBuilder,
    showOnMap: showOnMap,
    planText: id => { const p = Store.get(id); return p ? planText(p) : ""; },
    KEY: KEY
  };
})();
