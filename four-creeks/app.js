/* four-creeks · Digital House Manual (home only) · Sand and Stay */
(function () {
  "use strict";
  const I = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M5 16V12l1.6-4.2A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.3L19 12v4"/><path d="M3.5 12h17V17h-17z"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>',
    nav: '<svg viewBox="0 0 24 24"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="14" r="4"/><path d="M11 11.5 20 3M16 7l3 3M14 9l2 2"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M3 9.5a13 13 0 0 1 18 0M6 12.8a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".8"/></svg>',
    pool: '<svg viewBox="0 0 24 24"><path d="M3 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/><path d="M3 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M8 15V5.5A1.5 1.5 0 0 1 9.5 4M16 15V5.5A1.5 1.5 0 0 0 14.5 4M8 8h8M8 11.5h8"/></svg>',
    fish: '<svg viewBox="0 0 24 24"><path d="M3 12c3-4.5 7-6 11-6 3 0 5.5 2 7 6-1.5 4-4 6-7 6-4 0-8-1.5-11-6z"/><path d="M3 12 1 8.5v7z"/><circle cx="16.5" cy="10.8" r=".7"/></svg>',
    tree: '<svg viewBox="0 0 24 24"><path d="M12 3 6 11h3l-4 6h14l-4-6h3z"/><path d="M12 17v4"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
    rules: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r=".6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2z"/><path d="M9 4.5v13M15 6.5v13"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>'
  };
  document.querySelectorAll("[data-ico]").forEach(el => { const k = el.getAttribute("data-ico"); if (I[k]) el.innerHTML = I[k]; });

  /* ---------------- Copy buttons ---------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta); ok ? resolve() : reject(new Error("copy failed"));
    });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".copy-btn");
    if (!b) return;
    const t = b.getAttribute("data-copy-target");
    const text = t ? (document.getElementById(t) || {}).textContent : b.getAttribute("data-copy");
    if (!text) return;
    copyText(text.trim()).then(() => {
      const old = b.textContent; b.textContent = "Copied!"; b.classList.add("done");
      setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1600);
    }).catch(() => { b.textContent = "Select & copy"; });
  });


  /* ---------------- Navigation ---------------- */
  function topOffset() {
    const tb = document.getElementById("topbar");
    return (tb ? tb.getBoundingClientRect().height : 0) + 4;
  }
  function scrollToEl(el) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - topOffset();
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  document.querySelectorAll("[data-jump]").forEach(a => {
    a.addEventListener("click", e => {
      const el = document.getElementById(a.getAttribute("data-jump"));
      if (!el) return;
      e.preventDefault();
      scrollToEl(el);
    });
  });
  const brand = document.querySelector(".brand[href='#top']");
  if (brand) brand.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Active state highlighting on scroll
  const sections = [
    { id: "glance", key: "glance" }, { id: "house", key: "house" }, { id: "contact", key: "contact" },
    { id: "local-guide", key: "local-guide" }, { id: "emergency", key: "emergency" }, { id: "book", key: "book" }
  ];
  const bottomKey = k => (k === "contact" ? "contact" : (k === "emergency" || k === "local-guide" || k === "book") ? "emergency" : "house");
  function updateActive() {
    // At the very top (hero / welcome), no section is in view yet: keep "At a Glance" subtly active.
    if (window.scrollY <= 8) {
      document.querySelectorAll(".bottomnav a[data-jump]").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === "house"));
      document.querySelectorAll(".jump a[data-jump]").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === "glance"));
      return;
    }
    const y = window.scrollY + topOffset() + 40;
    let active = null, best = -1;
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const t = el.getBoundingClientRect().top + window.scrollY;
      if (t <= y && t >= best) { best = t; active = s.key; }
    });
    document.querySelectorAll(".bottomnav a[data-jump]").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === bottomKey(active)));
    const jumpKey = active === "contact" ? "contact" : active;
    document.querySelectorAll(".jump a[data-jump]").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === jumpKey));
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("load", () => { measure(); updateActive(); });
  window.addEventListener("pageshow", () => { measure(); updateActive(); });

  // Measure topbar for sticky offsets
  function measure() {
    const tb = document.getElementById("topbar");
    if (!tb) return;
    const h = tb.getBoundingClientRect().height - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat")) || 0);
    document.documentElement.style.setProperty("--topbar-h", Math.round(h) + "px");
  }
  window.addEventListener("resize", measure);

  measure();
  updateActive();
})();
