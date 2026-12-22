/* Tamis Hideaway · v9 refinements (Sand and Stay)
   - View More / Show Less on Equestrian & Polo (2), Local Picks (4), Kid Fun & Family (4), Public Golf (2)
   - Surprise Me moved into Day Plans
   - Bottom bar "This Week" jumps to What's Happening This Week (#sec-events) */
(function () {
  "use strict";
  const LIMITS = { equestrian: 2, picks: 4, family: 4, golf: 2 };
  const expanded = {};

  function applySection(secId) {
    const sec = document.getElementById("sec-" + secId);
    if (!sec) return;
    const grid = sec.querySelector(".hscroll");
    if (!grid) return;
    const cards = Array.from(grid.children);
    const limit = LIMITS[secId];
    let btn = sec.querySelector(".v9-more");
    if (cards.length <= limit) {
      cards.forEach(c => { c.hidden = false; c.classList.remove("v9-collapsed"); });
      if (btn) btn.remove();
      return;
    }
    const open = !!expanded[secId];
    cards.forEach((c, i) => {
      const hide = !open && i >= limit;
      c.hidden = hide;
      c.classList.toggle("v9-collapsed", hide);
    });
    if (!btn) {
      const wrap = document.createElement("div");
      wrap.className = "v9-more-wrap";
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v9-more";
      btn.setAttribute("aria-controls", grid.id || (grid.id = "grid-" + secId));
      wrap.appendChild(btn);
      grid.insertAdjacentElement("afterend", wrap);
      btn.addEventListener("click", () => {
        expanded[secId] = !expanded[secId];
        applySection(secId);
        if (!expanded[secId]) {
          const head = sec.querySelector(".gsec-head") || sec;
          const sticky = Array.from(document.querySelectorAll("body *")).filter(el => { const cs = getComputedStyle(el); return (cs.position === "sticky" || cs.position === "fixed") && el.getBoundingClientRect().top <= 1 && el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().height < 200 && el.getBoundingClientRect().width > window.innerWidth * 0.5; }).reduce((m, el) => Math.max(m, el.getBoundingClientRect().bottom), 0);
          const y = head.getBoundingClientRect().top + window.scrollY - sticky - 12;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      });
    }
    const more = cards.length - limit;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.innerHTML = open
      ? '<span>Show Less</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>'
      : '<span>View More (' + more + ' more)</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  }
  function applyAll() { Object.keys(LIMITS).forEach(applySection); }

  /* Surprise Me inside Day Plans */
  function addDayPlansSurprise() {
    const plan = document.getElementById("plan");
    if (!plan || document.getElementById("v9PlanSurprise")) return;
    const box = document.createElement("div");
    box.className = "v9-plan-surprise";
    box.id = "v9PlanSurprise";
    box.innerHTML =
      '<div class="v9-ps-text"><div class="v9-ps-kicker">Not sure what to do?</div>' +
      '<p>Let us pick a spot for you — date night, kid-friendly, dinner, beach &amp; outdoors, or coffee &amp; treats.</p></div>' +
      '<button type="button" class="v9-surprise-btn" id="v9SurpriseBtn">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="2.6"/></svg>' +
      '<span>Surprise Me</span></button>';
    const area = document.getElementById("dpbArea");
    const head = plan.querySelector(".gsec-head");
    if (area) area.insertAdjacentElement("afterend", box);
    else if (head) head.insertAdjacentElement("afterend", box);
    else plan.insertBefore(box, plan.firstChild);
    box.querySelector("#v9SurpriseBtn").addEventListener("click", () => {
      if (typeof window.FC_OPEN_SURPRISE === "function") window.FC_OPEN_SURPRISE();
    });
  }

  /* Bottom bar: This Week -> What's Happening This Week */
  const bottom = document.getElementById("calmBottom");
  if (bottom) {
    bottom.addEventListener("click", e => {
      const b = e.target.closest('[data-cb="week"]');
      if (!b) return;
      const guideBtn = bottom.querySelector('[data-cb="guide"]');
      if (document.body.classList.contains("calm-map") && guideBtn) guideBtn.click();
      const target = document.getElementById("sec-events") || document.getElementById("sec-happening");
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      bottom.querySelectorAll(".cb-item").forEach(el => el.classList.remove("active"));
      b.classList.add("active");
    });
    // highlight the active bottom tab as the guest scrolls
    const weekBtn = bottom.querySelector('[data-cb="week"]');
    const guideBtn = bottom.querySelector('[data-cb="guide"]');
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const wk = document.getElementById("sec-happening");
        if (!wk || !weekBtn) return;
        const r = wk.getBoundingClientRect();
        const inWeek = r.top < window.innerHeight * 0.5 && r.bottom > 80;
        if (inWeek && !weekBtn.classList.contains("active")) {
          bottom.querySelectorAll(".cb-item").forEach(el => el.classList.remove("active"));
          weekBtn.classList.add("active");
        } else if (!inWeek && weekBtn.classList.contains("active") && guideBtn) {
          weekBtn.classList.remove("active");
          guideBtn.classList.add("active");
        }
      });
    }, { passive: true });
  }

  function init() { applyAll(); addDayPlansSurprise(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.addEventListener("load", init);
})();
