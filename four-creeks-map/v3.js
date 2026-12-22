/* Four Creeks Retreat · Lake Erie · Winter Adventures & Static Emergency/Essentials Renderer */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;

  function jump(id) { if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id); else FC.openSheet(id); }

  /* ---------- Winter Adventures & What's Open in Winter (#sec-winter) ---------- */
  let gWinterSub = "all";
  const winterSpots = () => FC.SPOTS.filter(s => (s.tags || []).includes("winter"));
  function winterCard(s) {
    const pill = window.FC_SEASON_PILL ? window.FC_SEASON_PILL(s, "in-gcard") : "";
    return '<button class="gcard" type="button" data-jump-spot="' + s.id + '">' +
      '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
      '<span class="gtag winter-tag">❄️ Winter</span></div>' +
      '<div class="gbody"><div class="gnm">' + esc(s.short || s.name) + '</div>' +
      (pill ? '<div class="gseason">' + pill + '</div>' : '') +
      '<div class="gwhy">' + esc(s.desc) + '</div>' +
      (s.hours ? '<div class="gwhy ghrs"><b>Hours:</b> ' + esc(s.hours) + '</div>' : '') +
      '<div class="gmeta"><span>' + esc(s.time) + ' from home</span><span class="go">View on map ›</span></div></div></button>';
  }
  function renderWinterGuide() {
    const subs = $("winterSubs"), grid = $("winterGrid");
    if (!subs || !grid) return;
    subs.innerHTML = (window.FC_WINTER_SUBS || []).map(w =>
      '<button type="button" class="subchip' + (w.id === gWinterSub ? ' active' : '') + '" data-gwsub="' + w.id + '" role="tab" aria-selected="' + (w.id === gWinterSub) + '">' + esc(w.label) + '</button>'
    ).join("");
    if (gWinterSub === "w-holiday") {
      grid.innerHTML = '<div class="empty-fav winter-empty"><b>Holiday events</b><span>Local Erie County holiday traditions and dates shift each year. Check Visit Erie’s events calendar during your stay for current holiday happenings.</span><a class="act outline" href="https://www.visiterie.com/events/" target="_blank" rel="noopener">Visit Erie Events ↗</a></div>';
      return;
    }
    const list = winterSpots().filter(s => gWinterSub === "all" || (s.tags || []).includes(gWinterSub));
    grid.innerHTML = list.map(winterCard).join("");
  }
  if ($("winterSubs")) $("winterSubs").addEventListener("click", e => {
    const b = e.target.closest("[data-gwsub]"); if (!b) return;
    gWinterSub = b.dataset.gwsub; renderWinterGuide();
  });

  /* ---------- Emergency & Essentials (#emgGroups) ---------- */
  function dirLinks(s) {
    const d = s.lat + "," + s.lng;
    return {
      apple: "https://maps.apple.com/?daddr=" + d + "&q=" + encodeURIComponent(s.name) + "&dirflg=d",
      google: "https://www.google.com/maps/dir/?api=1&destination=" + d + "&travelmode=driving"
    };
  }

  function emgRow(s) {
    const d = dirLinks(s);
    const phone = s.phone ? '<a class="emg-phone" href="tel:+1' + s.phone.replace(/\D/g, "") + '">' + esc(s.phone) + '</a>' : '';
    return '<article class="emg-row">' +
      '<button class="emg-thumb" type="button" data-jump-spot="' + s.id + '" aria-label="View ' + esc(s.name) + ' on map">' +
        (s.photo ? '<img loading="lazy" src="' + esc(s.photo) + '" alt="' + esc(s.name) + '">' : '') +
      '</button>' +
      '<div class="emg-info">' +
        '<button class="emg-name" type="button" data-jump-spot="' + s.id + '">' + esc(s.name) + '</button>' +
        '<div class="emg-addr">' + esc(s.address) + '</div>' +
        '<div class="emg-meta"><span>' + esc(s.time) + '</span>' + (phone ? ' · ' + phone : '') + '</div>' +
        (s.hours ? '<div class="emg-note emg-hrs">' + esc(s.hours) + '</div>' : '') +
        (s.note ? '<div class="emg-note">' + esc(s.note) + '</div>' : '') +
        '<div class="emg-links">' +
          '<button type="button" class="v15-map-btn" data-show-on-map="' + s.id + '">Show on Map</button>' +
          '<a href="' + d.google + '" target="_blank" rel="noopener">Google Maps</a>' +
          '<a href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
          (s.website ? '<a href="' + esc(s.website) + '" target="_blank" rel="noopener">Website</a>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderEmergency() {
    const mount = $("emgGroups");
    if (!mount) return;
    const groups = window.FC_EMERG_GROUPS || [];
    const emgSpots = FC.SPOTS.filter(s => s.scope === "emergency" || (s.cats || []).includes("emergency") || (s.tags || []).includes("emergency"));
    mount.innerHTML = groups.map(g => {
      const items = emgSpots.filter(s => s.egroup === g.id || (s.egroups || []).includes(g.id));
      if (!items.length) return "";
      return '<details class="emg-acc"><summary class="emg-acc-sum"><span class="emg-acc-title">' + esc(g.label) + '</span><span class="emg-acc-meta">' + items.length + (items.length === 1 ? ' location' : ' locations') + '</span></summary><div class="emg-acc-body">' + items.map(emgRow).join("") + '</div></details>';
    }).join("") + (
      (window.FC_NONEMERG && window.FC_NONEMERG.length)
        ? '<details class="emg-acc"><summary class="emg-acc-sum"><span class="emg-acc-title">Non-Emergency Local Services</span><span class="emg-acc-meta">' + window.FC_NONEMERG.length + ' contacts</span></summary><div class="emg-acc-body">' + window.FC_NONEMERG.map(n =>
            '<a class="nonemerg-row" href="tel:+1' + n.phone.replace(/\D/g, "") + '"><span><b>' + esc(n.label) + '</b><small>' + esc(n.src) + '</small></span><strong>' + esc(n.phone) + '</strong></a>'
          ).join("") + '</div></details>'
        : ""
    );
  }

  document.addEventListener("click", e => {
    const j = e.target.closest("#sec-winter [data-jump-spot], #emgGroups [data-jump-spot]");
    if (j) jump(j.dataset.jumpSpot);
  });

  renderWinterGuide();
  renderEmergency();
})();
