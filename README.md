# CyberShield — Cyber Security News Dashboard

Cybrexa Cybersecurity Internship — **Capstone Project 04/04**

**Live demo:** cybrexa-cybershield.netlify.app

## Modules

| # | Module | Description |
|---|--------|-------------|
| 01 | News Aggregator | Live cybersecurity stories from HackerNews API with category filters |
| 02 | Threat Analytics | 4 visual charts — threat categories, attack vectors, severity trends, targeted industries |
| 03 | Live Monitor | Auto-refresh feed, 3-second ticker, new-story highlighting |
| 04 | IP & Source Intel | IP geolocation, ISP, ASN, proxy/VPN/hosting detection via ip-api.com |
| 05 | Knowledge Hub | 40-term cybersecurity glossary with live search |

## APIs Used

- **HackerNews Firebase API** — `hacker-news.firebaseio.com/v0` (free, no key)
- **ip-api.com** — IP geolocation (free, non-commercial tier)
- **Chart.js 4.4** — via cdnjs CDN

## File Structure

```
CyberShield/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   ├── news.js
│   ├── charts.js
│   ├── ip-intel.js
│   └── app.js
└── README.md
```

## Running Locally

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`. Requires internet access for live API calls.

## Deployment

Static site — deploy via Netlify (drag-and-drop folder) or GitHub Pages. No build step needed.

---
Built as Capstone Project 4/4 for the Cybrexa Cybersecurity Internship Program — Ali Shan.
