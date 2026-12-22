/* Lantana Beach Retreat · Delray Beach · Static Emergency & Essentials Renderer (100% GitHub Pages static, 0 API calls) */
(function () {
  "use strict";
  const FC = window.FC;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;

  function jump(id) { if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id); else FC.openSheet(id); }

  function dirLinks(s) {
    const d = s.lat + "," + s.lng;
    const o = FC.HOME.lat + "," + FC.HOME.lng;
    return {
      apple: "https://maps.apple.com/?saddr=" + o + "&daddr=" + d + "&dirflg=d",
      google: "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=driving"
    };
  }

  function emgRow(s) {
    const d = dirLinks(s);
    const tel = s.phone ? "tel:+1" + s.phone.replace(/\D/g, "") : "";
    return '<div class="emg-row" data-jump-spot="' + s.id + '">' +
      '<div class="emg-main">' +
        '<div class="emg-nm">' + esc(s.name) + (s.price ? ' <span class="pill price" style="margin-left:6px;font-size:11px">' + esc(s.price) + '</span>' : '') + '</div>' +
        '<div class="emg-addr">' + esc(s.address) + ' · <b>' + esc(s.time) + '</b></div>' +
        (s.desc ? '<div class="emg-desc">' + esc(s.desc) + '</div>' : '') +
      '</div>' +
      '<div class="emg-acts">' +
        (tel ? '<a class="emg-btn call" href="' + tel + '">Call ' + esc(s.phone) + '</a>' : '') +
        '<a class="emg-btn" href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
        '<a class="emg-btn" href="' + d.google + '" target="_blank" rel="noopener">Google Maps</a>' +
        (s.yelp ? '<a class="emg-btn" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '') +
      '</div></div>';
  }

  function renderEmergency() {
    const mount = $("emgGroups");
    if (!mount) return;
    const groups = window.FC_EMERG_GROUPS || [];
    const emgSpots = FC.SPOTS.filter(s => s.scope === "emergency" || (s.cats || []).includes("emergency"));
    mount.innerHTML = groups.map(g => {
      const items = emgSpots.filter(s => s.emgGroup === g.id);
      if (!items.length) return "";
      return '<div class="emg-group"><h3>' + esc(g.label) + '</h3>' + items.map(emgRow).join("") + '</div>';
    }).join("") +
    ((window.FC_NONEMERG && window.FC_NONEMERG.length)
      ? '<div class="emg-group"><h3>Non-Emergency Local Services</h3>' + window.FC_NONEMERG.map(n =>
          '<div class="emg-row"><div class="emg-main"><div class="emg-nm">' + esc(n.label) + '</div><div class="emg-addr">' + esc(n.src) + '</div></div><div class="emg-acts"><a class="emg-btn call" href="tel:+1' + n.phone.replace(/\D/g, "") + '">Call ' + esc(n.phone) + '</a></div></div>'
        ).join("") + '</div>'
      : '');
    mount.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const row = e.target.closest("[data-jump-spot]");
      if (row) jump(row.dataset.jumpSpot);
    });
  }

  renderEmergency();
})();
