# seo-maxxing

**A checklist that gets the most out of a website's SEO.** 84 checks in priority order, based on Google's own guidance (checked December 2026). Run it by hand or with a coding agent.

🌐 **[Use it on the website](https://lpfader.github.io/seo-maxxing/)**: a beginner-friendly version where every check is explained in plain English, with links to Google's help.
➡️ **[Read the full checklist](CHECKLIST.md)**

## How it works

1. **Copy** [CHECKLIST.md](CHECKLIST.md) to `audits/<your-domain>.md`.
2. **Work top to bottom**, P1 items first.
3. **Tick** an item only when it passes. If it doesn't, write `FAIL`, `N/A` or `NEEDS YOU` under it, with one line on why.
4. **Fix** the failures that matter most, then rerun the checklist every quarter.

| Label | Meaning |
|---|---|
| **P1** | Can keep pages out of Google, or costs the most traffic. Do these first. |
| **P2** | Clear benefit on most sites. |
| **P3** | Polish, once P1 and P2 are done. |
| 🔑 | Needs a login (Search Console, analytics, business profile) or a decision from you. |

## What it covers

| # | Section | Checks | What it's about |
|---|---|---|---|
| 1 | [Setup and baseline](CHECKLIST.md#1-setup-and-baseline) | 5 | Search Console, analytics, a starting point to measure from |
| 2 | [Crawling and indexing](CHECKLIST.md#2-crawling-and-indexing) | 18 | Can Google find, fetch and index every important page? |
| 3 | [Speed and page experience](CHECKLIST.md#3-speed-and-page-experience) | 9 | Core Web Vitals, images, mobile, pop-ups |
| 4 | [On-page basics](CHECKLIST.md#4-on-page-basics) | 8 | Titles, headings, descriptions, link text, alt text |
| 5 | [Content](CHECKLIST.md#5-content) | 11 | Search intent, originality, trust, freshness |
| 6 | [Structured data](CHECKLIST.md#6-structured-data) | 5 | Markup for rich results, done honestly |
| 7 | [Reputation and links](CHECKLIST.md#7-reputation-and-links) | 6 | Earning links without breaking spam rules |
| 8 | [AI search](CHECKLIST.md#8-ai-search) | 5 | Showing up in Google's AI results and other AI tools |
| 9 | [Only if it applies](CHECKLIST.md#9-only-if-it-applies) | 12 | Local businesses, online shops, multi-language sites |
| 10 | [Keep it going](CHECKLIST.md#10-keep-it-going) | 5 | Monthly, quarterly and pre-launch routines |

Plus a list of [things to skip](CHECKLIST.md#skip-these): popular SEO advice that Google says doesn't help.

## Do these first: the P1 checks

If you only have an hour, check these. Any one of them failing can wipe out the rest.

- [ ] **S1** 🔑 The site is verified in Google Search Console.
- [ ] **S2** 🔑 Search Console shows no manual actions or security issues.
- [ ] **C1** Important pages load (HTTP 200) without a login.
- [ ] **C2** `robots.txt` doesn't block important pages or their CSS and JavaScript.
- [ ] **C3** No important page has `noindex`.
- [ ] **C4** 🔑 Important pages are indexed.
- [ ] **C5** Main content and links are in the rendered HTML.
- [ ] **C6** HTTPS works, and every version of the domain redirects to one.
- [ ] **C7** The mobile version has the same content as desktop.
- [ ] **V8** The back button works normally.
- [ ] **O1** Each important page has a unique, specific `<title>`.
- [ ] **T1** Each important page targets one topic and matches what searchers want.
- [ ] **T2** Each important page offers something the top results don't.
- [ ] **T3** No mass-produced, scraped or near-copy pages.
- [ ] **D3** Structured data matches what visitors see. No invented reviews or prices.
- [ ] **R1** No bought links or automated link building.
- [ ] **A1** Important pages are allowed to show a snippet.

Plus, if they apply: **L1** Google Business Profile (local), **E1** Merchant Center (shops), **I1–I2** language URLs and `hreflang` (multi-language).

Full details and how to check each one are in [the checklist](CHECKLIST.md).

## Run it with a coding agent

Open a terminal in this folder (for example in herdr) and give the agent the site:

```
claude "Audit https://example.com with the checklist"
```

The agent follows [AGENTS.md](AGENTS.md): it fills in `audits/<domain>.md` with evidence for every item and a "Fix first" list at the top. Then ask for fixes by ID, for example "fix C8 and O1". Codex reads the same instructions: use `codex` instead of `claude`.

## Editing the website

The website builds itself from two files every time it loads, so **edit them and push**. Nothing else needs updating.

- **`CHECKLIST.md`** sets the checks, their order and priority. Keep each check on one line: `- [ ] **C1** (P1) 🔑 What must be true.` A `## 1. Name` heading starts a section, and a `### Name` heading starts a group the reader can mark "Not my kind of site".
- **`GUIDE.md`** has the plain-English title, explanation and links the website shows for each check, matched by ID. The instructions are at the top of the file.

| To change | Edit |
|---|---|
| The checks | `CHECKLIST.md` |
| Beginner explanations and links | `GUIDE.md` |
| Page wording (hero, "Start here", footer) | `index.html` |
| Colours, fonts, spacing | `assets/style.css` (colours are variables at the top) |
| Behaviour | `assets/app.js` |

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly doesn't work, because browsers block it from reading `CHECKLIST.md`.

The site is served by GitHub Pages from the `main` branch. When you change `assets/style.css` or `assets/app.js`, also change the `?v=` tag after their names in `index.html`, so visitors' browsers fetch the new version instead of an old saved copy.

## Privacy

The `audits/` folder is ignored by Git, because audits list a site's weak spots and this repo is public.
