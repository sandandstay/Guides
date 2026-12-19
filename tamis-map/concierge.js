/* The Tamis Hideaway · Wellington · Sand and Stay Digital Concierge (Date Night plans, Surprise Date Night & Kid Fun pickers, Passport celebration) */
(function () {
  "use strict";
  const FC = window.FC;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;

  function jump(id) {
    if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id);
    else { FC.openSheet(id); }
  }

  /* ---------- Plan Date Night interactive section ---------- */
  const datePlans = window.FC_DATE_PLANS || [];
  let activeDn = datePlans[0] ? datePlans[0].id : "";

  function renderDatePlans() {
    const tabsEl = $("dnTabs");
    const stepsEl = $("dnSteps");
    if (!tabsEl || !stepsEl || !datePlans.length) return;
    tabsEl.innerHTML = datePlans.map(p =>
      '<button type="button" class="dn-tab' + (p.id === activeDn ? ' active' : '') + '" role="tab" aria-selected="' + (p.id === activeDn) + '" data-dn="' + p.id + '">' + esc(p.title) + '</button>'
    ).join("");
    const cur = datePlans.find(p => p.id === activeDn) || datePlans[0];
    stepsEl.innerHTML =
      '<p class="dn-blurb">' + esc(cur.blurb) + '</p>' +
      '<div class="dn-list">' + cur.steps.map((st, idx) => {
        const s = byId[st.id];
        if (!s) return "";
        return '<div class="dn-step" role="button" tabindex="0" data-jump-spot="' + s.id + '">' +
          '<div class="dn-step-img"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '"><span class="dn-step-num">0' + (idx + 1) + '</span></div>' +
          '<div class="dn-step-body">' +
            '<div class="dn-slot">' + esc(st.slot) + ' · <span>' + esc(st.leg) + '</span></div>' +
            '<div class="dn-name">' + esc(s.name) + (s.price ? ' <b class="gprice">' + esc(s.price) + '</b>' : '') + '</div>' +
            '<p class="dn-tip">' + esc(st.tip) + '</p>' +
            '<div class="dn-links"><span class="go">View on map ›</span>' + (s.yelp ? '<a class="g-yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '') + '</div>' +
          '</div></div>';
      }).join("") + '</div>';
  }

  const dnTabs = $("dnTabs");
  if (dnTabs) dnTabs.addEventListener("click", e => {
    const b = e.target.closest("[data-dn]");
    if (!b) return;
    activeDn = b.dataset.dn;
    renderDatePlans();
  });
  const dnSteps = $("dnSteps");
  if (dnSteps) {
    dnSteps.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const card = e.target.closest("[data-jump-spot]");
      if (card) jump(card.dataset.jumpSpot);
    });
    dnSteps.addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-jump-spot]")) {
        e.preventDefault();
        jump(e.target.dataset.jumpSpot);
      }
    });
  }
  renderDatePlans();

  /* ---------- Interactive Surprise Picker Modal (Date Night & Kid Fun) ---------- */
  const modal = $("surpriseModal");
  const stage = $("spStage");
  const titleEl = $("spTitle");
  const kickerEl = $("spKicker");
  const spinBtn = $("spSpinAgain");
  const openBtn = $("spOpenSpot");
  let currentMode = "date";
  let currentPick = null;
  let lastIdx = -1;

  function renderSurprisePick(mode) {
    const pool = mode === "kid" ? (window.FC_SURPRISE_KID || []) : (window.FC_SURPRISE_DATE || []);
    if (!pool.length) return;
    let idx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && idx === lastIdx) idx = (idx + 1) % pool.length;
    lastIdx = idx;
    const item = pool[idx];
    const s = byId[item.id];
    if (!s) return;
    currentPick = s;

    kickerEl.textContent = mode === "kid" ? "Sand and Stay · Family Concierge" : "Sand and Stay · Date Night Concierge";
    titleEl.textContent = mode === "kid" ? "Surprise Kid Fun Activity" : "Surprise Date Night";

    stage.classList.remove("sp-reveal");
    void stage.offsetWidth;
    stage.innerHTML =
      '<div class="sp-photo">' +
        '<img src="' + s.photo + '" alt="' + esc(s.name) + '">' +
        '<span class="sp-vibe">' + esc(item.vibe) + '</span>' +
        (s.price ? '<span class="gimg-price">' + esc(s.price) + '</span>' : '') +
      '</div>' +
      '<div class="sp-info">' +
        '<h4>' + esc(s.name) + '</h4>' +
        '<div class="sp-meta"><span>' + esc(s.time) + '</span>' + (s.yelp ? '<a class="g-yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '') + '</div>' +
        '<p class="sp-tip">' + esc(item.tip) + '</p>' +
        '' +
      '</div>';
    stage.classList.add("sp-reveal");
  }

  function openSurprise(mode) {
    currentMode = mode;
    renderSurprisePick(mode);
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("show"));
  }
  function closeSurprise() {
    modal.classList.remove("show");
    setTimeout(() => { modal.hidden = true; }, 180);
  }

  if ($("spClose")) $("spClose").addEventListener("click", closeSurprise);
  if ($("spBackdrop")) $("spBackdrop").addEventListener("click", closeSurprise);
  if (spinBtn) spinBtn.addEventListener("click", () => renderSurprisePick(currentMode));
  if (openBtn) openBtn.addEventListener("click", () => {
    const id = currentPick && currentPick.id;
    closeSurprise();
    if (id) jump(id);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal && !modal.hidden) closeSurprise(); });

  /* ---------- Wire Concierge Hero & Section Buttons ---------- */
  if ($("qaSurpriseDate")) $("qaSurpriseDate").addEventListener("click", () => openSurprise("date"));
  if ($("qaSurpriseKid")) $("qaSurpriseKid").addEventListener("click", () => openSurprise("kid"));
  if ($("btnSpinDateSec")) $("btnSpinDateSec").addEventListener("click", () => openSurprise("date"));
  if ($("btnSpinKidSec")) $("btnSpinKidSec").addEventListener("click", () => openSurprise("kid"));
  if ($("qaDatePlans")) $("qaDatePlans").addEventListener("click", () => {
    const el = $("sec-dateplans");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if ($("qaEquestrian")) $("qaEquestrian").addEventListener("click", () => {
    const el = $("sec-equestrian");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if ($("qaGolf")) $("qaGolf").addEventListener("click", () => {
    const el = $("sec-golf");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if ($("qaSecrets")) $("qaSecrets").addEventListener("click", () => {
    const el = $("sec-secrets");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Passport Celebration Replay ---------- */
  const celReplay = $("celReplay");
  if (celReplay) celReplay.addEventListener("click", () => {
    if (typeof window.FC_CONFETTI === "function") {
      window.FC_CONFETTI();
      setTimeout(window.FC_CONFETTI, 320);
    }
  });

  window.FC_CONCIERGE = { openSurprise, closeSurprise };
})();
