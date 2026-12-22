/* Four Creeks Retreat · v17 seasonal crawl switch (Sand and Stay)
   October–April visits  → "Lake Erie Coffee Crawl" (5 verified year-round coffee shops)
   May–September / All Year → the original "Ice Cream Crawl".
   Driven by "When are you visiting?" (season.js state, persisted in localStorage).
   Coffee stamps are saved separately in localStorage so Ice Cream Crawl stamps are never lost. */
(function () {
  "use strict";
  var FC = window.FC;
  if (!FC || !FC.byId) return;
  var COFFEE_IDS = ["mamabears", "brewhaha", "pressed", "emberforge", "tipsybean"].filter(function (id) { return !!FC.byId[id]; });
  var KEY = "sandandstay_four_creeks_coffee_crawl_v1";
  var ICE_KEY = "sandandstay_four_creeks_passport_v1";
  var NAME = "Lake Erie Coffee Crawl";
  var byId = FC.byId;
  var esc = FC.esc || function (s) { return String(s == null ? "" : s); };

  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v.filter(function (id) { return COFFEE_IDS.indexOf(id) >= 0; }) : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  var stamps = load();

  function visit() {
    if (window.FC_VISIT && window.FC_VISIT.get) return window.FC_VISIT.get();
    try { return JSON.parse(localStorage.getItem("sandandstay_four_creeks_visit_v1") || "{}") || {}; } catch (e) { return {}; }
  }
  /* Off-season = October–April.
     A chosen month is exact. Season pills: Winter (Dec–Mar) and Fall (Sep–Nov, mostly Oct–Nov) → coffee;
     Spring (Apr–May) → ice cream unless April is picked in the month dropdown; Summer → ice cream; All Year → ice cream. */
  function isCoffee() {
    var st = visit(), m = Number(st.month) || 0;
    if (m) return m >= 10 || m <= 4;
    return st.season === "winter" || st.season === "fall";
  }
  window.FC_COFFEE_CRAWL_ACTIVE = isCoffee;

  var CUP = '<path d="M20 30h20v9a10 10 0 0 1-20 0z"/><path d="M40 32h4a4 4 0 0 1 0 8h-4"/><path d="M25 26c-2-3 2-4 0-7M31 26c-2-3 2-4 0-7M36 26c-2-3 2-4 0-7"/><path d="M17 46h26"/>';
  var ART = {
    mamabears: { c: "#8C5A3C", art: CUP },
    brewhaha: { c: "#2F6F6A", art: '<path d="M21 29h18v8a9 9 0 0 1-18 0z"/><path d="M39 31h3.5a3.5 3.5 0 0 1 0 7H39"/><path d="M18 45h26"/><path d="M30 25c-3-3 3-5 0-8"/>' },
    pressed: { c: "#3E5578", art: '<path d="M18 28h13v17H18z"/><path d="M31 28h11v17H31z"/><path d="M31 28v17"/><path d="M21 33h7M34 33h5"/>' },
    emberforge: { c: "#B5564A", art: '<path d="M30 22c5 6 8 9 8 14a8 8 0 0 1-16 0c0-3 1.5-5 3-7 .5 2 1.5 3 3 3.5C27.5 29 28 25.5 30 22z"/><path d="M19 46h22"/>' },
    tipsybean: { c: "#6B4E37", art: '<ellipse cx="30" cy="34" rx="7" ry="10" transform="rotate(25 30 34)"/><path d="M26 27c3 4 5 9 8 14"/>' }
  };
  function stampSvg(id, on) {
    var st = ART[id] || ART.mamabears;
    return '<svg class="pstamp' + (on ? " on" : "") + '" viewBox="0 0 60 60" style="--sc:' + st.c + '" aria-hidden="true">' +
      '<circle cx="30" cy="30" r="27" class="ring"/><circle cx="30" cy="30" r="22.5" class="ring2"/>' +
      '<g class="art">' + st.art + '</g>' +
      '<text x="30" y="15.5" class="t1">COFFEE</text><text x="30" y="55" class="t2">CRAWL</text></svg>';
  }
  function count() { return COFFEE_IDS.filter(function (id) { return stamps.indexOf(id) >= 0; }).length; }
  function iceCount() {
    var saved; try { saved = JSON.parse(localStorage.getItem(ICE_KEY) || "[]"); } catch (e) { saved = []; }
    if (!Array.isArray(saved)) saved = [];
    return saved.filter(function (id) { return byId[id] && byId[id].crawl; }).length;
  }

  var TXT = {};
  function remember(key, el) { if (el && !(key in TXT)) TXT[key] = el.innerHTML; }
  function restore(key, el) { if (el && key in TXT && el.innerHTML !== TXT[key]) el.innerHTML = TXT[key]; }
  function setHTML(el, html) { if (el && el.innerHTML !== html) el.innerHTML = html; }
  function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }

  var els = {};
  function grab() {
    els.passport = document.getElementById("passport");
    els.stops = document.getElementById("stops");
    els.title = document.getElementById("passportTitle");
    els.tag = document.querySelector("#passport .pp-season-tag");
    els.intro = document.querySelector("#passport .passport-intro");
    els.sub = document.querySelector("#passport .progress-sub > span");
    els.fill = document.getElementById("progressFill");
    els.label = document.getElementById("progressLabel");
    els.dots = document.getElementById("ppDots");
    els.bonusBadge = document.getElementById("bonusBadge");
    els.celebrate = document.getElementById("celebrate");
    els.alts = document.querySelector("#passport .pp-winter-alts");
    els.callout = document.querySelector("#passport .season-callout span");
    els.resetTxt = document.querySelector("#resetConfirm span");
    els.pill = document.getElementById("crawlBtn");
    els.pillName = document.querySelector("#crawlBtn .crawl-txt b");
    els.mini = document.getElementById("crawlMini");
    els.strip = document.getElementById("sec-passport-strip");
    els.stripK = document.querySelector("#sec-passport-strip .ps-kicker");
    els.stripT = document.querySelector("#sec-passport-strip .ps-title");
    els.stripS = document.querySelector("#sec-passport-strip .ps-sub");
    els.stripBtn = document.querySelector("#sec-passport-strip .ps-btn");
    els.cnt = document.getElementById("compactPassportCount");
    els.cdots = document.getElementById("compactPassportDots");
  }

  function renderCoffeeStops() {
    var html = COFFEE_IDS.map(function (id, i) {
      var s = byId[id], checked = stamps.indexOf(id) >= 0;
      var thumb = s.photo ? '<img loading="lazy" src="' + s.photo + '" alt="' + esc(s.short || s.name) + '">' : "";
      return '<li class="stop coffee-stop' + (checked ? " checked" : "") + '" data-id="' + id + '">' +
        '<button class="stampbtn" data-coffee-toggle="' + id + '" aria-pressed="' + checked + '" aria-label="' + (checked ? "Remove stamp for " : "Stamp ") + esc(s.short || s.name) + '">' + stampSvg(id, checked) + '<span class="stamp-hint">' + (checked ? "Stamped" : "Tap to stamp") + "</span></button>" +
        '<div class="sbody" data-coffee-open="' + id + '"><div class="snum">Stop 0' + (i + 1) + " · " + NAME + '</div><div class="snm">' + esc(s.name) + '</div><div class="smeta">' + esc(s.address) + " · " + esc(s.time) + '</div><div class="sthumb-mini">' + thumb + "</div></div>" +
        "</li>";
    }).join("");
    if (els.stops && (els.stops.dataset.coffeeHtml !== html || !els.stops.querySelector("[data-coffee-toggle]"))) { els.stops.innerHTML = html; els.stops.dataset.coffeeHtml = html; }
  }

  function apply() {
    grab();
    var coffee = isCoffee();
    document.body.classList.toggle("fc-coffee-crawl", coffee);
    var n, total = 5;
    if (coffee) {
      n = count();
      remember("title", els.title); setText(els.title, NAME);
      remember("tag", els.tag); setText(els.tag, "October–April · Year-Round Coffee Shops");
      remember("intro", els.intro); setHTML(els.intro, "Five year-round local coffee shops — <b>Mama Bears Coffee &amp; Gelato</b> on Main Street in Girard, then Brew Ha Ha at the Colony, Pressed Books &amp; Coffee, Ember + Forge, and Tipsy Bean Café in Erie. Collect a stamp at every stop.");
      remember("sub", els.sub); setText(els.sub, "coffee stops stamped · October–April Coffee Crawl");
      remember("callout", els.callout); setHTML(els.callout, "<b>Good to know:</b> Every Coffee Crawl stop is open year-round. Mama Bears is closed Sundays, so plan that stop Monday–Friday. Hours can change, so check before you go.");
      remember("resetTxt", els.resetTxt); setText(els.resetTxt, "Clear all your stamps and start the Lake Erie Coffee Crawl over?");
      remember("pillName", els.pillName); setText(els.pillName, "Coffee Crawl");
      if (els.pill) els.pill.setAttribute("aria-label", "Open " + NAME);
      if (els.alts) els.alts.hidden = true;
      if (els.bonusBadge) els.bonusBadge.hidden = true;
      renderCoffeeStops();
      if (els.strip) { els.strip.classList.remove("fc-crawl-offseason"); els.strip.classList.add("fc-coffee-strip"); }
      remember("stripK", els.stripK); setText(els.stripK, "October – April · Cozy Season");
      remember("stripT", els.stripT); setText(els.stripT, "Lake Erie Coffee Crawl Passport");
      remember("stripS", els.stripS); setText(els.stripS, "Collect 5 stamps at year-round coffee shops, starting with Mama Bears on Main Street in Girard and continuing to four Erie coffee shops.");
      remember("stripBtn", els.stripBtn); setText(els.stripBtn, "Open Passport");
      if (els.celebrate) {
        var ck = els.celebrate.querySelector(".cel-kicker"), cb = els.celebrate.querySelector(".cel-body > b"), cp = els.celebrate.querySelector(".cel-body > p"), cbo = document.getElementById("celBonus");
        remember("celK", ck); setText(ck, "Coffee Crawl Champion!");
        remember("celB", cb); setText(cb, "Coffee Crawl Complete!");
        remember("celP", cp); setText(cp, "You collected all five Lake Erie Coffee Crawl stamps — thank you for exploring Girard & Lake Erie like a local during your stay at Four Creeks Retreat.");
        if (cbo) cbo.hidden = true;
        els.celebrate.hidden = n !== total;
      }
    } else {
      if (els.stops) delete els.stops.dataset.coffeeHtml;
      restore("title", els.title); restore("tag", els.tag); restore("intro", els.intro); restore("sub", els.sub);
      restore("callout", els.callout); restore("resetTxt", els.resetTxt); restore("pillName", els.pillName);
      if (els.pill) els.pill.setAttribute("aria-label", "Open Ice Cream Crawl");
      if (els.alts) els.alts.hidden = false;
      if (els.strip) els.strip.classList.remove("fc-coffee-strip");
      if (els.stripK && /Coffee Crawl|Cozy Season/.test(els.stripK.textContent)) setText(els.stripK, "Seasonal · May – Late September");
      restore("stripK", els.stripK); restore("stripT", els.stripT); restore("stripS", els.stripS); restore("stripBtn", els.stripBtn);
      if (els.stripK && /Coffee Crawl|Cozy Season/.test(els.stripK.textContent)) setText(els.stripK, "Seasonal · May – Late September");
      if (els.celebrate) {
        restore("celK", els.celebrate.querySelector(".cel-kicker"));
        restore("celB", els.celebrate.querySelector(".cel-body > b"));
        restore("celP", els.celebrate.querySelector(".cel-body > p"));
      }
      n = iceCount();
    }
    /* progress + compact strip + map pill: always reflect the active crawl's own saved stamps */
    if (els.fill) { els.fill.style.width = (n / total * 100) + "%"; els.fill.classList.toggle("complete", n === total); }
    setText(els.label, n + " of " + total);
    if (els.dots) Array.prototype.forEach.call(els.dots.children, function (d, i) { d.classList.toggle("on", i < n); });
    setText(els.mini, n === total ? "Complete · 5 of 5" : "Passport · " + n + " of 5");
    setText(els.cnt, n + " of 5 stamped");
    if (els.cdots) { var dh = [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i < n ? "on" : "") + '"></i>'; }).join(""); if (els.cdots.innerHTML !== dh) els.cdots.innerHTML = dh; }
    if (!coffee && els.celebrate) els.celebrate.hidden = n !== total;
    syncSheetButton();
  }

  var queued = false;
  function schedule() { if (queued) return; queued = true; setTimeout(function () { queued = false; apply(); }, 0); }
  function scheduleLater() { schedule(); setTimeout(apply, 60); setTimeout(apply, 250); }

  function toggle(id) {
    if (COFFEE_IDS.indexOf(id) < 0) return;
    var was = count(), adding = stamps.indexOf(id) < 0;
    stamps = adding ? stamps.concat(id) : stamps.filter(function (x) { return x !== id; });
    save(stamps);
    apply();
    if (adding && els.stops) { var el = els.stops.querySelector('.stop[data-id="' + id + '"] .pstamp'); if (el) { el.classList.remove("slam"); void el.getBoundingClientRect(); el.classList.add("slam"); } }
    if (adding && count() === 5 && was < 5 && els.passport) {
      els.passport.classList.add("won");
      var cel = document.getElementById("celReplay"); if (cel) { try { cel.click(); } catch (e) {} }
    }
  }

  /* Passport modal: stamp + open detail (capture so the ice-cream handlers never see coffee ids) */
  document.addEventListener("click", function (e) {
    if (!isCoffee()) return;
    var t = e.target.closest && e.target.closest("[data-coffee-toggle]");
    if (t) { e.preventDefault(); e.stopPropagation(); toggle(t.dataset.coffeeToggle); return; }
    var o = e.target.closest && e.target.closest("[data-coffee-open]");
    if (o) {
      e.preventDefault(); e.stopPropagation();
      var pc = document.getElementById("passportClose"); if (pc) pc.click();
      setTimeout(function () { FC.openSheet(o.dataset.coffeeOpen); }, 180);
      return;
    }
    if (e.target.closest && e.target.closest("#resetConfirm [data-reset-yes]")) {
      e.preventDefault(); e.stopPropagation();
      stamps = []; save(stamps);
      var rc = document.getElementById("resetConfirm"); if (rc) rc.hidden = true;
      if (els.passport) els.passport.classList.remove("won");
      apply();
      if (FC.toast) FC.toast("Lake Erie Coffee Crawl reset — happy exploring!");
      return;
    }
    var sb = e.target.closest && e.target.closest("[data-coffee-stamp]");
    if (sb) { e.preventDefault(); e.stopPropagation(); toggle(sb.dataset.coffeeStamp); }
  }, true);

  /* Detail sheet: stamp button for coffee stops (Mama Bears keeps its Ice Cream Crawl button, re-labeled) */
  function syncSheetButton() {
    var sc = document.getElementById("sheetScroll"); if (!sc) return;
    var coffee = isCoffee();
    var existing = sc.querySelector("[data-coffee-stamp]");
    if (!coffee) { if (existing && !existing.classList.contains("check-crawl")) existing.remove(); var mb = sc.querySelector('.check-crawl[data-coffee-relabel]'); if (mb) { mb.removeAttribute("data-coffee-relabel"); } } 
    var sid = null;
    var sr = sc.querySelector("[data-fav]"); if (sr) sid = sr.dataset.fav;
    if (!sid || COFFEE_IDS.indexOf(sid) < 0) return;
    var idx = COFFEE_IDS.indexOf(sid) + 1, checked = stamps.indexOf(sid) >= 0;
    var lbl = NAME + " stop #" + idx;
    var ice = sc.querySelector('.check-crawl[data-crawl="' + sid + '"]');
    if (sid === "mamabears" && ice) {
      if (coffee) {
        ice.setAttribute("data-coffee-stamp", sid); ice.setAttribute("data-coffee-relabel", "1");
        ice.classList.toggle("checked", checked);
        ice.innerHTML = '<span class="box">' + FC.svg("check") + "</span>" + (checked ? "Stamped · " : "Stamp my passport · ") + lbl;
      } else if (ice.hasAttribute("data-coffee-stamp")) {
        ice.removeAttribute("data-coffee-stamp");
        var c2 = FC.getCrawl().indexOf(sid) >= 0;
        ice.classList.toggle("checked", c2);
        ice.innerHTML = '<span class="box">' + FC.svg("check") + "</span>" + (c2 ? "Stamped · " : "Stamp my passport · ") + "Ice Cream Crawl stop #" + byId[sid].crawl;
      }
      return;
    }
    if (!coffee) return;
    if (!existing) {
      existing = document.createElement("button");
      existing.type = "button";
      existing.className = "check-crawl coffee-stamp";
      var anchor = sc.querySelector(".save-row");
      if (anchor) anchor.insertAdjacentElement("afterend", existing); else sc.appendChild(existing);
    }
    existing.setAttribute("data-coffee-stamp", sid);
    existing.classList.toggle("checked", checked);
    existing.innerHTML = '<span class="box">' + FC.svg("check") + "</span>" + (checked ? "Stamped · " : "Stamp my passport · ") + lbl;
  }

  document.addEventListener("fc:visit", scheduleLater);
  document.addEventListener("fc:change", scheduleLater);
  document.addEventListener("change", function (e) { if (e.target && e.target.id === "fcVisitMonth") scheduleLater(); }, true);
  document.addEventListener("click", function (e) { if (e.target.closest && (e.target.closest("[data-visit-season]") || e.target.closest("#crawlBtn") || e.target.closest("#openPassportInline") || e.target.closest("[data-jump-spot='passport']"))) scheduleLater(); }, true);
  var sc = document.getElementById("sheetScroll");
  if (sc && window.MutationObserver) new MutationObserver(function () { syncSheetButton(); }).observe(sc, { childList: true });
  /* Keep the compact strip honest if another script rewrites it (it reads a legacy key). */
  var cc = document.getElementById("compactPassportCount");
  if (cc && window.MutationObserver) new MutationObserver(function () { var n = isCoffee() ? count() : iceCount(); if (cc.textContent !== n + " of 5 stamped") schedule(); }).observe(cc, { childList: true, characterData: true, subtree: true });

  /* app.js re-renders the passport (ice cream rows) whenever it opens or stamps change: re-apply right after */
  ["renderPassport", "openPassport"].forEach(function (fn) {
    var orig = FC[fn];
    if (typeof orig !== "function") return;
    FC[fn] = function () { var r = orig.apply(this, arguments); apply(); return r; };
  });
  var stopsNode = document.getElementById("stops");
  if (stopsNode && window.MutationObserver) new MutationObserver(function () {
    if (isCoffee() && !stopsNode.querySelector("[data-coffee-toggle]")) apply();
  }).observe(stopsNode, { childList: true });
  var stripEl = document.getElementById("sec-passport-strip");
  if (stripEl && window.MutationObserver) new MutationObserver(function () {
    if (!isCoffee()) return;
    var k = stripEl.querySelector(".ps-kicker");
    if (k && k.textContent !== "October – April · Cozy Season") schedule();
  }).observe(stripEl, { childList: true, characterData: true, subtree: true });

  window.FC_COFFEE_CRAWL = { active: isCoffee, ids: COFFEE_IDS.slice(), stamps: function () { return stamps.slice(); }, apply: apply };
  apply();
  scheduleLater();
})();
