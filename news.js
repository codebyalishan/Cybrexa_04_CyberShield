/* =========================================================
   CyberShield — js/news.js
   Fetches cybersecurity stories from HackerNews Firebase API.
   No API key required.
   ========================================================= */
"use strict";

var NewsModule = (function () {

  var HN_BASE   = "https://hacker-news.firebaseio.com/v0";
  var HN_TOP    = HN_BASE + "/topstories.json";
  var HN_ITEM   = HN_BASE + "/item/";

  /* Keywords that mark a story as cybersecurity-relevant */
  var CYBER_KEYS = [
    "hack","security","vulnerabilit","breach","malware","ransomware",
    "phishing","exploit","cve","zero.day","backdoor","cyberattack",
    "cyber","password","encryption","firewall","intrusion","threat",
    "infosec","pentest","xss","sql injection","ddos","botnet","trojan",
    "spyware","worm","rootkit","forensic","2fa","authentication"
  ];

  var FILTER_KEYWORDS = {
    hack:    ["hack","exploit","pentest","intrusion","backdoor","rootkit","zero.day"],
    vuln:    ["vulnerabilit","cve","xss","sql","injection","patch","zero.day"],
    breach:  ["breach","leak","exfil","stolen","data","compromise","credential"],
    malware: ["malware","ransomware","trojan","worm","botnet","spyware","virus"]
  };

  var allStories = [];
  var activeFilter = "all";

  /* -------------------------------------------------------
     Fetch top story IDs, then fetch up to 300 items in
     parallel batches, keeping only cyber-relevant ones.
     ------------------------------------------------------- */
  function isCyber(story) {
    if (!story || !story.title) return false;
    var t = (story.title + " " + (story.url || "")).toLowerCase();
    return CYBER_KEYS.some(function(k) { return t.indexOf(k) !== -1; });
  }

  function timeAgo(unix) {
    var diff = Math.floor(Date.now() / 1000) - unix;
    if (diff < 60)    return diff + "s ago";
    if (diff < 3600)  return Math.floor(diff/60) + "m ago";
    if (diff < 86400) return Math.floor(diff/3600) + "h ago";
    return Math.floor(diff/86400) + "d ago";
  }

  function domain(url) {
    try { return new URL(url).hostname.replace("www.", ""); }
    catch(e) { return "news.ycombinator.com"; }
  }

  function fetchItem(id) {
    return fetch(HN_ITEM + id + ".json")
      .then(function(r) { return r.json(); })
      .catch(function()  { return null; });
  }

  function fetchBatch(ids) {
    return Promise.all(ids.map(fetchItem));
  }

  function load(onDone) {
    fetch(HN_TOP)
      .then(function(r) { return r.json(); })
      .then(function(ids) {
        /* Take first 300 IDs and fetch in 3 batches of 100 */
        var slice = ids.slice(0, 300);
        var b1 = slice.slice(0,   100);
        var b2 = slice.slice(100, 200);
        var b3 = slice.slice(200, 300);

        return Promise.all([fetchBatch(b1), fetchBatch(b2), fetchBatch(b3)]);
      })
      .then(function(batches) {
        var items = [].concat(batches[0], batches[1], batches[2]);
        allStories = items.filter(isCyber).slice(0, 60);
        if (onDone) onDone(allStories);
      })
      .catch(function(err) {
        console.error("HN fetch error:", err);
        if (onDone) onDone([]);
      });
  }

  /* -------------------------------------------------------
     Render
     ------------------------------------------------------- */
  function renderCard(story) {
    var url  = story.url || ("https://news.ycombinator.com/item?id=" + story.id);
    var src  = domain(story.url || "");
    var ago  = timeAgo(story.time || 0);
    var hnUrl = "https://news.ycombinator.com/item?id=" + story.id;

    return (
      '<div class="news-card">' +
        '<div class="nc-meta">' +
          '<span class="nc-score">▲ ' + (story.score || 0) + '</span>' +
          '<span class="nc-domain">' + src + '</span>' +
          '<span class="nc-time">' + ago + '</span>' +
        '</div>' +
        '<h3><a href="' + url + '" target="_blank" rel="noopener noreferrer">' +
          escHtml(story.title) +
        '</a></h3>' +
        '<div class="nc-footer">' +
          '<span>by ' + escHtml(story.by || "unknown") + '</span>' +
          '<a class="nc-comments" href="' + hnUrl + '" target="_blank" rel="noopener noreferrer">' +
            (story.descendants || 0) + ' comments ↗' +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;")
      .replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function filterStories(filter) {
    if (filter === "all") return allStories;
    var keys = FILTER_KEYWORDS[filter] || [];
    return allStories.filter(function(s) {
      var t = (s.title + " " + (s.url || "")).toLowerCase();
      return keys.some(function(k) { return t.indexOf(k) !== -1; });
    });
  }

  function render(container, filter) {
    filter = filter || "all";
    var stories = filterStories(filter);
    if (!stories.length) {
      container.innerHTML = '<p class="mono dim" style="padding:24px 0;font-size:13px;">No stories found for this filter.</p>';
      return;
    }
    container.innerHTML = stories.map(renderCard).join("");
  }

  return {
    load:   load,
    render: render,
    get all() { return allStories; },
    timeAgo: timeAgo
  };
})();
