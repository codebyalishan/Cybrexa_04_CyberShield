/* =========================================================
   CyberShield — js/app.js
   Boot, tab switching, live clock, live monitor, glossary.
   ========================================================= */
"use strict";

/* ---------------------------------------------------------
   GLOSSARY DATA — 40 cybersecurity terms
   --------------------------------------------------------- */
var GLOSSARY = [
  { term:"APT",              def:"Advanced Persistent Threat — a prolonged, targeted attack where an intruder gains and maintains unauthorized access over time.", tag:"attack" },
  { term:"CVE",              def:"Common Vulnerabilities and Exposures — a standardised identifier for publicly disclosed security vulnerabilities.", tag:"standard" },
  { term:"Zero-Day",         def:"A vulnerability exploited before the vendor is aware or has issued a patch, giving defenders zero days to prepare.", tag:"attack" },
  { term:"Phishing",         def:"A social-engineering attack that uses deceptive emails or URLs to trick users into revealing credentials or installing malware.", tag:"attack" },
  { term:"Ransomware",       def:"Malware that encrypts a victim's files and demands payment for the decryption key.", tag:"malware" },
  { term:"SQL Injection",    def:"An attack where malicious SQL code is inserted into a query to manipulate or expose database contents.", tag:"web" },
  { term:"XSS",              def:"Cross-Site Scripting — injecting malicious scripts into web pages viewed by other users to steal data or session tokens.", tag:"web" },
  { term:"CSRF",             def:"Cross-Site Request Forgery — tricking a user's browser into making unauthorized requests on their behalf.", tag:"web" },
  { term:"Man-in-the-Middle",def:"An attack where the adversary secretly intercepts and optionally alters communication between two parties.", tag:"attack" },
  { term:"DDoS",             def:"Distributed Denial of Service — overwhelming a target with traffic from many sources to make it unavailable.", tag:"attack" },
  { term:"Botnet",           def:"A network of compromised devices (bots) controlled remotely, used for spam, DDoS, or credential stuffing.", tag:"malware" },
  { term:"Rootkit",          def:"Malware that hides itself and other software from the OS, giving attackers persistent, stealthy privileged access.", tag:"malware" },
  { term:"Backdoor",         def:"Hidden access intentionally built into software or introduced by an attacker to bypass normal authentication.", tag:"malware" },
  { term:"Buffer Overflow",  def:"A vulnerability where a program writes more data than a buffer can hold, corrupting adjacent memory and potentially enabling code execution.", tag:"vulnerability" },
  { term:"OWASP Top 10",     def:"A regularly updated list of the ten most critical web application security risks, maintained by the Open Web Application Security Project.", tag:"standard" },
  { term:"Penetration Test", def:"An authorized simulated cyberattack against a system to evaluate its defences and identify vulnerabilities before real attackers do.", tag:"defence" },
  { term:"Social Engineering",def:"Manipulating people into performing actions or revealing information, rather than exploiting software vulnerabilities.", tag:"attack" },
  { term:"Threat Intelligence",def:"Evidence-based knowledge about existing or emerging threats used to inform security decisions.", tag:"defence" },
  { term:"Firewall",         def:"A network security device that monitors and controls traffic based on predefined rules to separate trusted and untrusted networks.", tag:"defence" },
  { term:"IDS / IPS",        def:"Intrusion Detection System / Intrusion Prevention System — tools that monitor network traffic for suspicious patterns and optionally block them.", tag:"defence" },
  { term:"SIEM",             def:"Security Information and Event Management — a platform that aggregates and correlates security logs for real-time monitoring and alerting.", tag:"defence" },
  { term:"MFA",              def:"Multi-Factor Authentication — requiring two or more verification methods (password + OTP, biometric, etc.) to authenticate a user.", tag:"defence" },
  { term:"Encryption",       def:"Transforming data into an unreadable format using a key, so only authorized parties can read it.", tag:"cryptography" },
  { term:"Hashing",          def:"A one-way function that converts data into a fixed-size digest. Used to verify integrity and store passwords without plaintext.", tag:"cryptography" },
  { term:"PKI",              def:"Public Key Infrastructure — a framework for issuing, managing, and revoking digital certificates used in asymmetric cryptography.", tag:"cryptography" },
  { term:"TLS / SSL",        def:"Transport Layer Security / Secure Sockets Layer — protocols that encrypt communications between clients and servers.", tag:"cryptography" },
  { term:"Typosquatting",    def:"Registering a domain name similar to a popular site (paypa1.com) to capture users who mistype the legitimate address.", tag:"attack" },
  { term:"Credential Stuffing",def:"Using lists of breached username/password pairs to attempt logins on other services, exploiting password reuse.", tag:"attack" },
  { term:"Supply Chain Attack",def:"Compromising software or hardware before it reaches the end user, often through a trusted vendor or update mechanism.", tag:"attack" },
  { term:"Privilege Escalation",def:"Gaining higher permissions than originally granted, allowing an attacker to perform actions beyond their intended access level.", tag:"attack" },
  { term:"Sandbox",          def:"An isolated environment used to run and analyse suspicious code without risking the host system.", tag:"defence" },
  { term:"Honeypot",         def:"A decoy system designed to attract and detect attackers, gathering intelligence about their techniques.", tag:"defence" },
  { term:"OPSEC",            def:"Operations Security — the process of identifying and protecting information that could be used against you by an adversary.", tag:"standard" },
  { term:"Red Team",         def:"A group that simulates adversary attacks to test an organisation's defences. Opposed by the Blue Team (defenders).", tag:"defence" },
  { term:"IOC",              def:"Indicator of Compromise — artefacts such as IP addresses, file hashes, or domain names that suggest a breach has occurred.", tag:"standard" },
  { term:"WHOIS",            def:"A query protocol that retrieves registration information about domain names, IP addresses, and autonomous systems.", tag:"standard" },
  { term:"ASN",              def:"Autonomous System Number — a unique identifier assigned to a collection of IP networks managed by a single organisation.", tag:"standard" },
  { term:"Keylogger",        def:"Software or hardware that records keystrokes, used to steal passwords and other sensitive input.", tag:"malware" },
  { term:"Steganography",    def:"Hiding secret data within ordinary, non-secret data — for example, embedding a message inside an image file.", tag:"cryptography" },
  { term:"Lateral Movement", def:"The technique attackers use to progressively move through a network after initial compromise, seeking higher-value targets.", tag:"attack" }
];

/* ---------------------------------------------------------
   TAB SYSTEM
   --------------------------------------------------------- */
(function () {
  var navItems   = document.querySelectorAll(".nav-item");
  var panels     = document.querySelectorAll(".panel-content");
  var topbarTitle = document.getElementById("topbar-title");

  var TITLES = {
    news:      "News Aggregator",
    analytics: "Threat Analytics",
    monitor:   "Live Monitor",
    intel:     "IP & Source Intel",
    glossary:  "Knowledge Hub"
  };

  var chartsInitialized = false;

  navItems.forEach(function(item) {
    item.addEventListener("click", function() {
      var target = item.getAttribute("data-panel");

      navItems.forEach(function(n) { n.classList.remove("active"); });
      panels.forEach(function(p) { p.classList.remove("active"); });

      item.classList.add("active");
      var panel = document.getElementById("panel-" + target);
      if (panel) panel.classList.add("active");
      if (topbarTitle) topbarTitle.textContent = TITLES[target] || target;

      // Lazy init charts
      if (target === "analytics" && !chartsInitialized) {
        ChartsModule.init();
        chartsInitialized = true;
      }

      // Close mobile sidebar
      document.getElementById("sidebar").classList.remove("open");
    });
  });

  // Mobile sidebar toggle
  var sidebarToggle = document.getElementById("sidebar-toggle");
  var sidebar = document.getElementById("sidebar");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", function() {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", function(e) {
      if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove("open");
      }
    });
  }
})();

/* ---------------------------------------------------------
   LIVE CLOCK
   --------------------------------------------------------- */
(function () {
  var el = document.getElementById("live-clock");
  if (!el) return;
  function tick() {
    var now = new Date();
    var h = String(now.getHours()).padStart(2,"0");
    var m = String(now.getMinutes()).padStart(2,"0");
    var s = String(now.getSeconds()).padStart(2,"0");
    el.textContent = h + ":" + m + ":" + s;
  }
  tick();
  setInterval(tick, 1000);
})();

/* ---------------------------------------------------------
   NEWS MODULE — initial load + filter buttons + refresh
   --------------------------------------------------------- */
(function () {
  var container    = document.getElementById("news-container");
  var filterBtns   = document.querySelectorAll(".filter-btn");
  var refreshBtn   = document.getElementById("refresh-news");
  var activeFilter = "all";

  function showLoading(el) {
    el.innerHTML = '<div class="loading-state"><div class="spinner"></div><p class="mono">Fetching stories…</p></div>';
  }

  function init() {
    showLoading(container);
    NewsModule.load(function(stories) {
      if (!stories.length) {
        container.innerHTML = '<p class="mono dim" style="padding:24px 0;font-size:13px;">Could not load stories — check your connection. HackerNews API may be temporarily unavailable.</p>';
        return;
      }
      NewsModule.render(container, activeFilter);
      LiveMonitor.feed(stories);
    });
  }

  filterBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      filterBtns.forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      NewsModule.render(container, activeFilter);
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", function() {
      showLoading(container);
      NewsModule.load(function(stories) {
        NewsModule.render(container, activeFilter);
        if (stories.length) LiveMonitor.feed(stories);
      });
    });
  }

  init();
})();

/* ---------------------------------------------------------
   LIVE MONITOR
   --------------------------------------------------------- */
var LiveMonitor = (function () {
  var feedEl    = document.getElementById("monitor-feed");
  var tickerEl  = document.getElementById("monitor-ticker");
  var countEl   = document.getElementById("monitor-count");
  var updateEl  = document.getElementById("last-update");
  var stories   = [];
  var ticker    = 0;
  var displayed = [];

  function timeStr() {
    var d = new Date();
    return d.toLocaleTimeString();
  }

  function renderItem(story, idx, isNew) {
    var url = story.url || ("https://news.ycombinator.com/item?id=" + story.id);
    return (
      '<div class="monitor-item">' +
        '<span class="mi-index">' + String(idx+1).padStart(2,"0") + '</span>' +
        '<div class="mi-body">' +
          '<div class="mi-title"><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + escHtml(story.title) + '</a></div>' +
          '<div class="mi-meta">▲ ' + (story.score||0) + ' · by ' + escHtml(story.by||"unknown") + ' · ' + NewsModule.timeAgo(story.time||0) + '</div>' +
        '</div>' +
        '<span class="mi-score">▲' + (story.score||0) + '</span>' +
        (isNew ? '<span class="mi-new">NEW</span>' : '') +
      '</div>'
    );
  }

  function escHtml(s) {
    return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function updateTicker() {
    if (!stories.length) return;
    var s = stories[ticker % stories.length];
    tickerEl.textContent = "⚡ " + (s.title || "");
    ticker++;
  }

  function feed(newStories) {
    var isFirst = stories.length === 0;
    stories = newStories;

    if (countEl)  countEl.textContent  = stories.length + " stories loaded";
    if (updateEl) updateEl.textContent = timeStr();

    var html = stories.slice(0,20).map(function(s,i) {
      var isNew = !isFirst && displayed.indexOf(s.id) === -1;
      return renderItem(s, i, isNew);
    }).join("");

    displayed = stories.slice(0,20).map(function(s) { return s.id; });

    if (feedEl) {
      feedEl.innerHTML = html || '<p class="mono dim" style="padding:24px 0;font-size:13px;">No stories loaded yet.</p>';
    }

    updateTicker();
  }

  /* Auto-refresh ticker every 3 seconds */
  setInterval(updateTicker, 3000);

  return { feed: feed };
})();

/* ---------------------------------------------------------
   GLOSSARY
   --------------------------------------------------------- */
(function () {
  var grid   = document.getElementById("glossary-grid");
  var search = document.getElementById("glossary-search");
  var countEl = document.getElementById("glossary-count");

  var TAG_COLORS = {
    attack:      "var(--red)",
    malware:     "var(--orange)",
    web:         "var(--yellow)",
    defence:     "var(--teal)",
    cryptography:"var(--amber)",
    standard:    "var(--mute)",
    vulnerability:"var(--red)"
  };

  function escHtml(s) {
    return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }

  function renderGlossary(items) {
    if (!grid) return;
    if (!items.length) {
      grid.innerHTML = '<p class="mono dim" style="font-size:13px;padding:24px 0;">No matching terms.</p>';
      if (countEl) countEl.textContent = "0 terms";
      return;
    }
    if (countEl) countEl.textContent = items.length + " terms";
    grid.innerHTML = items.map(function(item) {
      var tc = TAG_COLORS[item.tag] || "var(--mute)";
      return (
        '<div class="glossary-card">' +
          '<div class="g-term">' + escHtml(item.term) + '</div>' +
          '<div class="g-def">'  + escHtml(item.def)  + '</div>' +
          '<span class="g-tag" style="border-color:' + tc + ';color:' + tc + ';">' + escHtml(item.tag) + '</span>' +
        '</div>'
      );
    }).join("");
  }

  renderGlossary(GLOSSARY);

  if (search) {
    search.addEventListener("input", function() {
      var q = search.value.toLowerCase().trim();
      if (!q) { renderGlossary(GLOSSARY); return; }
      renderGlossary(GLOSSARY.filter(function(g) {
        return g.term.toLowerCase().indexOf(q) !== -1 ||
               g.def.toLowerCase().indexOf(q)  !== -1 ||
               g.tag.toLowerCase().indexOf(q)  !== -1;
      }));
    });
  }
})();

/* ---------------------------------------------------------
   IP INTEL BOOT
   --------------------------------------------------------- */
IPIntel.init();
