/* =========================================================
   CyberShield — js/ip-intel.js
   IP geolocation via ip-api.com (free, no key needed).
   ========================================================= */
"use strict";

var IPIntel = (function () {

  var API = "https://ip-api.com/json/";

  function escHtml(s) {
    return String(s || "—")
      .replace(/&/g,"&amp;").replace(/</g,"&lt;")
      .replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function lookup(ip, resultEl) {
    if (!resultEl) return;
    resultEl.innerHTML = '<div class="loading-state" style="padding:24px 0;"><div class="spinner"></div><p class="mono">Looking up ' + escHtml(ip) + '…</p></div>';

    fetch(API + encodeURIComponent(ip) + "?fields=status,message,country,countryCode,region,regionName,city,zip,lat,lon,timezone,isp,org,as,query,proxy,hosting,mobile")
      .then(function(r) { return r.json(); })
      .then(function(d) { renderResult(d, resultEl); })
      .catch(function()  {
        resultEl.innerHTML = '<p class="mono" style="color:var(--red);font-size:13px;">Lookup failed — check your connection or try a different IP.</p>';
      });
  }

  function renderResult(d, el) {
    if (d.status === "fail") {
      el.innerHTML = '<p class="mono" style="color:var(--red);font-size:13px;">Error: ' + escHtml(d.message) + '</p>';
      return;
    }

    var flagUrl  = "https://flagcdn.com/32x24/" + d.countryCode.toLowerCase() + ".png";
    var isProxy  = d.proxy  ? '<span class="result-warn">YES — Proxy/VPN detected</span>' : '<span class="result-ok">No</span>';
    var isHost   = d.hosting ? '<span class="result-warn">YES — Data centre IP</span>' : '<span class="result-ok">No</span>';
    var isMobile = d.mobile  ? "Yes" : "No";

    el.innerHTML =
      '<table class="ip-result-table">' +
        row("IP",        escHtml(d.query)) +
        row("Country",   '<img src="' + flagUrl + '" alt="" style="height:14px;margin-right:6px;vertical-align:middle;">' + escHtml(d.country) + ' (' + escHtml(d.countryCode) + ')') +
        row("Region",    escHtml(d.regionName) + ', ' + escHtml(d.city)) +
        row("ISP",       escHtml(d.isp)) +
        row("Org",       escHtml(d.org)) +
        row("ASN",       escHtml(d.as)) +
        row("Timezone",  escHtml(d.timezone)) +
        row("Lat / Lon", escHtml(d.lat) + " / " + escHtml(d.lon)) +
        row("Proxy / VPN", isProxy) +
        row("Hosting IP",  isHost) +
        row("Mobile",      isMobile) +
      '</table>' +
      '<p class="mono dim" style="font-size:11px;margin-top:14px;">Source: ip-api.com (free tier, non-commercial use)</p>';
  }

  function row(label, val) {
    return '<tr><td>' + escHtml(label) + '</td><td>' + val + '</td></tr>';
  }

  /* Detect the user's own IP */
  function detectMyIP(el) {
    if (!el) return;
    fetch(API + "?fields=query,country,countryCode,city,isp,proxy")
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d.status === "fail") { el.textContent = "Unavailable"; return; }
        el.innerHTML =
          '<strong style="color:var(--amber);font-size:16px;">' + escHtml(d.query) + '</strong>' +
          '<br><span style="color:var(--mute);">' + escHtml(d.city) + ', ' + escHtml(d.country) + ' · ' + escHtml(d.isp) + '</span>' +
          (d.proxy ? '<br><span style="color:var(--red);">⚠ Proxy/VPN detected</span>' : '');
      })
      .catch(function() { el.textContent = "Unavailable — check connection."; });
  }

  function init() {
    var input   = document.getElementById("ip-input");
    var btn     = document.getElementById("ip-lookup-btn");
    var resultEl = document.getElementById("ip-result");
    var myIpEl  = document.getElementById("my-ip-result");

    detectMyIP(myIpEl);

    if (btn && input && resultEl) {
      btn.addEventListener("click", function() {
        var ip = input.value.trim();
        if (!ip) return;
        lookup(ip, resultEl);
      });
      input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") { btn.click(); }
      });
    }

    document.querySelectorAll(".quick-ip").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var ip = btn.getAttribute("data-ip");
        if (input) input.value = ip;
        lookup(ip, resultEl);
      });
    });
  }

  return { init: init, lookup: lookup };
})();
