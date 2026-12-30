# SEO checklist

Work from top to bottom. Copy this file once per site (see [README](README.md)) and tick the copy.

- **P1**: can keep pages out of search, or costs the most traffic. Do these first.
- **P2**: clear benefit on most sites.
- **P3**: polish, once P1 and P2 are done.
- 🔑: needs a login (Search Console, analytics, business profile) or a decision from you.

Tick an item only when it passes. Under an item that doesn't, add `Result: FAIL`, `N/A` or `NEEDS YOU` and one line on why.

**Site:**
**Date:**
**Main goal (leads, sales, readers):**
**Pages that matter most:**

## 1. Setup and baseline

- [ ] **S1** (P1) 🔑 The site is verified in Google Search Console, ideally as a domain property. *Check: Performance and Page indexing reports load.*
- [ ] **S2** (P1) 🔑 No manual actions or security issues. *Check: both reports in Search Console are clear.*
- [ ] **S3** (P2) 🔑 Analytics records visits and the main goal. *Check: do a test conversion and find it.*
- [ ] **S4** (P2) 🔑 A baseline is saved: clicks, impressions, top pages and top queries for the last 3 months.
- [ ] **S5** (P3) 🔑 The site is verified in Bing Webmaster Tools.

## 2. Crawling and indexing

- [ ] **C1** (P1) Important pages return HTTP 200 without a login. *Check: `curl -I` each one.*
- [ ] **C2** (P1) `robots.txt` doesn't block important pages, or the CSS and JavaScript they need.
- [ ] **C3** (P1) No important page has `noindex`. *Check: the robots meta tag and the `X-Robots-Tag` header.*
- [ ] **C4** (P1) 🔑 Important pages are indexed. *Check: URL Inspection in Search Console.*
- [ ] **C5** (P1) Main content and links are in the rendered HTML. *Check: compare page source with the rendered page; on JavaScript sites use URL Inspection's live test.*
- [ ] **C6** (P1) HTTPS works everywhere, and http/https and www/non-www all redirect to one version.
- [ ] **C7** (P1) The mobile version has the same content, links and structured data as desktop. *Google indexes the mobile version.*
- [ ] **C8** (P2) Each page has one canonical URL: absolute, returns 200, and matches the URL used in internal links and the sitemap.
- [ ] **C9** (P2) An XML sitemap lists only canonical, indexable, 200 pages, and is submitted in Search Console. *Limit: 50,000 URLs or 50 MB uncompressed per file.*
- [ ] **C10** (P2) Sitemap `lastmod` changes only when the page significantly changes.
- [ ] **C11** (P2) Moved pages use a 301 or 308 straight to the new URL, with no chains or loops.
- [ ] **C12** (P2) Missing pages return a real 404 or 410, not a 200 "not found" page or a redirect to the homepage.
- [ ] **C13** (P2) No broken internal links.
- [ ] **C14** (P2) Links are real `<a href>` elements, not click handlers.
- [ ] **C15** (P2) Every important page is linked from another page, and is within about 3 clicks of the homepage.
- [ ] **C16** (P2) Filters, sorting, internal search and tracking parameters don't create piles of duplicate URLs.
- [ ] **C17** (P2) Staging and test sites are behind a login.
- [ ] **C18** (P3) URLs are short, readable and stable. *Don't rename working URLs just for keywords.*

## 3. Speed and page experience

Targets are for the 75th percentile of real visits, mobile and desktop separately. *Check: PageSpeed Insights field data. Lab scores help diagnose, but aren't the target.*

- [ ] **V1** (P2) Largest Contentful Paint is 2.5 s or less.
- [ ] **V2** (P2) Interaction to Next Paint is 200 ms or less.
- [ ] **V3** (P2) Cumulative Layout Shift is 0.1 or less.
- [ ] **V4** (P2) Images are compressed, sized for the screen, and have `width` and `height` set.
- [ ] **V5** (P2) The main image at the top is not lazy-loaded; images further down are.
- [ ] **V6** (P2) Text and buttons are usable on a phone, with no sideways scrolling.
- [ ] **V7** (P2) No pop-up covers the content on arrival. *Legally required notices are fine.*
- [ ] **V8** (P1) The back button works normally. *Hijacking it breaks Google's spam policies.*
- [ ] **V9** (P3) Unused third-party scripts are removed.

## 4. On-page basics

- [ ] **O1** (P1) Each important page has a unique, specific `<title>` that says what the page is.
- [ ] **O2** (P2) Each important page has one clear main heading that agrees with the title.
- [ ] **O3** (P2) Each important page has a unique meta description that gives a reason to click. *It affects clicks, not ranking.*
- [ ] **O4** (P2) Pages use the words customers search with, where they fit naturally.
- [ ] **O5** (P2) Link text describes the destination, not "click here".
- [ ] **O6** (P2) Meaningful images have useful `alt` text and sit near related text.
- [ ] **O7** (P3) Open Graph title, description and image are set, for link previews.
- [ ] **O8** (P3) A favicon is set and crawlable.

## 5. Content

- [ ] **T1** (P1) Each important page has one target topic and matches what searchers want. *Check: search the main query and see whether the results are guides, products, tools or local listings.*
- [ ] **T2** (P1) Each important page offers something the current top results don't: first-hand experience, original data, photos, prices or examples.
- [ ] **T3** (P1) No pages are mass-produced, scraped or near-copies with only a city or keyword swapped.
- [ ] **T4** (P2) The main answer comes early, not after a long introduction.
- [ ] **T5** (P2) No two pages compete for the same query. *Merge them and redirect the weaker one.*
- [ ] **T6** (P2) It's clear who wrote the content and why to trust them: author, credentials, sources.
- [ ] **T7** (P2) Facts, prices and screenshots are current, and dates change only when content does.
- [ ] **T8** (P2) 🔑 Topics customers ask about but the site doesn't cover are listed and prioritised.
- [ ] **T9** (P2) 🔑 Pages ranking around positions 5–20 are improved before new ones are written.
- [ ] **T10** (P2) Related pages link to each other, and strong pages link to the ones you want to grow.
- [ ] **T11** (P3) Pages with no visits and no purpose are improved, merged or removed.

## 6. Structured data

- [ ] **D1** (P2) Pages use the types that fit them and that [Google supports](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), such as Product, Article, Local business, Event, Recipe or Video.
- [ ] **D2** (P2) Markup passes the [Rich Results Test](https://search.google.com/test/rich-results) without errors.
- [ ] **D3** (P1) Markup matches what visitors see. No invented reviews, ratings or prices.
- [ ] **D4** (P3) The homepage has Organization markup with name, logo and official profiles.
- [ ] **D5** (P3) Breadcrumb markup matches the site's structure.

## 7. Reputation and links

- [ ] **R1** (P1) No bought links, link exchanges for ranking, or automated link building.
- [ ] **R2** (P2) Paid, sponsored and affiliate links use `rel="sponsored"`; links in user posts use `rel="ugc"`.
- [ ] **R3** (P2) 🔑 Partners, suppliers, associations and press that already mention the business link to it.
- [ ] **R4** (P2) At least one page is worth citing by itself, such as data, a tool or a definitive guide.
- [ ] **R5** (P2) Old URLs with links from other sites redirect to the closest current page.
- [ ] **R6** (P2) About, contact and policy pages are real, complete and easy to find.

## 8. AI search

Google's advice is that ordinary SEO is what gets pages into its AI results. These are the few extra checks.

- [ ] **A1** (P1) Important pages are indexed and allowed to show a snippet. *Check: no unintended `nosnippet` or `max-snippet:0`.*
- [ ] **A2** (P2) 🔑 The site is included in "Search generative AI features" in Search Console, unless you've chosen to opt out.
- [ ] **A3** (P2) 🔑 You've decided which other AI crawlers to allow, and `robots.txt` and any firewall or CDN match that decision.
- [ ] **A4** (P2) Key facts (what it is, price, location, who it's for) are in plain text, not only in images or video.
- [ ] **A5** (P3) 🔑 AI performance in Search Console is reviewed along with normal search.

## 9. Only if it applies

### Local business

- [ ] **L1** (P1) 🔑 The Google Business Profile is verified and complete: category, hours, services, photos.
- [ ] **L2** (P2) Name, address and phone match on the site, the profile and major directories.
- [ ] **L3** (P2) 🔑 Real customers are asked for reviews, without incentives, and reviews get replies.
- [ ] **L4** (P2) Each real location has its own page with details unique to it.

### Online shop

- [ ] **E1** (P1) 🔑 Products are in Google Merchant Center, with prices and stock matching the site.
- [ ] **E2** (P2) Product pages have original descriptions and photos, not just the manufacturer's.
- [ ] **E3** (P2) Product markup includes price, availability, shipping and returns.
- [ ] **E4** (P2) Out-of-stock pages stay up if the product is returning; discontinued ones redirect to a close replacement or return 404.

### Several languages or countries

- [ ] **I1** (P1) Each language version has its own URL.
- [ ] **I2** (P1) `hreflang` lists every version including itself, with full URLs, and all versions link back.
- [ ] **I3** (P2) Codes are valid: language first, then an optional region (`en-GB`, not `en-UK` or `GB`).
- [ ] **I4** (P3) `x-default` points to the fallback or language-picker page.

## 10. Keep it going

- [ ] **M1** (P2) 🔑 Monthly: check Search Console for indexing errors, lost clicks and new queries.
- [ ] **M2** (P2) After each release: recheck C1–C3, C6 and C8 on the important pages.
- [ ] **M3** (P2) Quarterly: refresh the most valuable pages and rerun this checklist.
- [ ] **M4** (P2) Before a redesign or domain move: map every old URL to a new one and test the redirects.
- [ ] **M5** (P3) Keep a dated log of changes, so traffic shifts can be explained.

## Skip these

Google says these don't help, or no longer work:

- The meta keywords tag.
- `llms.txt` or special "AI" markup, for Google Search. It neither helps nor hurts there.
- Splitting content into chunks, or rewriting it for AI.
- FAQ rich results. Google stopped showing them in May 2026.
- Sitemap `priority` and `changefreq`. Google ignores both.
- A target word count, or a perfect number and order of headings.
- Choosing a domain name for its keywords.
- Chasing E-E-A-T as a score. It isn't a ranking factor itself, though being trustworthy still matters.

## Sources

Checked December 2026. Items without a rule from these pages are common SEO practice.

- [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Language versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Search documentation updates](https://developers.google.com/search/updates)
