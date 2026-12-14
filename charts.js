/* =========================================================
   CyberShield — js/charts.js
   Threat analytics charts using Chart.js.
   ========================================================= */
"use strict";

var ChartsModule = (function () {

  /* Shared Chart.js defaults for dossier theme */
  Chart.defaults.color         = "#8A97A8";
  Chart.defaults.borderColor   = "#232C38";
  Chart.defaults.font.family   = "'JetBrains Mono', monospace";
  Chart.defaults.font.size     = 12;

  var COLORS = {
    red:    "rgba(226,87,76,",
    orange: "rgba(232,129,59,",
    yellow: "rgba(232,195,57,",
    teal:   "rgba(73,197,187,",
    amber:  "rgba(232,179,57,",
    green:  "rgba(136,192,87,",
    blue:   "rgba(100,160,220,"
  };

  function c(key, alpha) { return COLORS[key] + alpha + ")"; }

  /* ── Chart 1: Threat Categories (Doughnut) ─────────── */
  function initCategory() {
    var ctx = document.getElementById("chart-category");
    if (!ctx) return;
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Phishing","Ransomware","Data Breach","Malware","Zero-Day","DDoS","Supply Chain"],
        datasets: [{
          data: [32, 18, 22, 15, 6, 4, 3],
          backgroundColor: [
            c("red","0.8"), c("orange","0.8"), c("yellow","0.8"),
            c("amber","0.8"), c("teal","0.8"), c("green","0.8"), c("blue","0.8")
          ],
          borderColor: "#0A0E12",
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: "62%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { padding: 14, boxWidth: 12, boxHeight: 12 }
          },
          tooltip: {
            callbacks: {
              label: function(ctx) { return " " + ctx.label + ": " + ctx.parsed + "%"; }
            }
          }
        }
      }
    });
  }

  /* ── Chart 2: Attack Vectors (Horizontal Bar) ───────── */
  function initVector() {
    var ctx = document.getElementById("chart-vector");
    if (!ctx) return;
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Email","Web App","Credential","Social Eng.","Physical","Insider"],
        datasets: [{
          label: "Incidents",
          data: [38, 26, 17, 11, 5, 3],
          backgroundColor: [
            c("red","0.75"), c("orange","0.75"), c("yellow","0.75"),
            c("teal","0.75"), c("green","0.75"), c("blue","0.75")
          ],
          borderColor: "transparent",
          borderWidth: 0,
          borderRadius: 0
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return " " + ctx.parsed.x + "% of incidents"; }
            }
          }
        },
        scales: {
          x: {
            grid: { color: "#1A2129" },
            ticks: { callback: function(v) { return v + "%"; } },
            max: 45
          },
          y: { grid: { display: false } }
        }
      }
    });
  }

  /* ── Chart 3: Severity Trends (Line) ────────────────── */
  function initSeverity() {
    var ctx = document.getElementById("chart-severity");
    if (!ctx) return;
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Feb","Mar","Apr","May","Jun","Jul"],
        datasets: [
          {
            label: "Critical",
            data: [28, 34, 29, 41, 38, 45],
            borderColor: c("red","1"),
            backgroundColor: c("red","0.08"),
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: c("red","1")
          },
          {
            label: "High",
            data: [52, 48, 61, 55, 67, 71],
            borderColor: c("orange","1"),
            backgroundColor: c("orange","0.06"),
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: c("orange","1")
          },
          {
            label: "Medium",
            data: [88, 79, 93, 86, 102, 98],
            borderColor: c("yellow","1"),
            backgroundColor: c("yellow","0.04"),
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: c("yellow","1")
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: "bottom", labels: { padding: 14, boxWidth: 12, boxHeight: 2 } }
        },
        scales: {
          x: { grid: { color: "#1A2129" } },
          y: { grid: { color: "#1A2129" }, beginAtZero: true }
        }
      }
    });
  }

  /* ── Chart 4: Top Targeted Industries (Bar) ─────────── */
  function initIndustry() {
    var ctx = document.getElementById("chart-industry");
    if (!ctx) return;
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Finance","Healthcare","Govt","Education","Retail","Energy","Tech"],
        datasets: [{
          label: "Attack Share %",
          data: [24, 19, 17, 13, 10, 9, 8],
          backgroundColor: c("amber","0.7"),
          borderColor: c("amber","1"),
          borderWidth: 1,
          borderRadius: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return " " + ctx.parsed.y + "% of attacks"; }
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#1A2129" },
            beginAtZero: true,
            ticks: { callback: function(v) { return v + "%"; } }
          }
        }
      }
    });
  }

  function init() {
    initCategory();
    initVector();
    initSeverity();
    initIndustry();
  }

  return { init: init };
})();
