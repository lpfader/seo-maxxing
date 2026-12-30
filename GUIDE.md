# Plain-English guide

The website shows these explanations under each check in [CHECKLIST.md](CHECKLIST.md). Each entry is matched by its ID.

How to edit:

- `## C1 · Title` gives a check its plain-English title. The paragraphs under it are the explanation, and a list of links at the end becomes its "Learn more" links.
- `## 2. Title` gives section 2 a plain-English name, and the paragraph under it describes the section.
- `## Words you'll see` is the glossary on the website.
- A check with no entry here still shows on the website, using its wording from CHECKLIST.md.

## Words you'll see

- **SEO**: search engine optimisation. Making your site easy for Google to find, understand and recommend.
- **Google Search Console**: Google's free dashboard that shows how your site does in Google search.
- **Crawling**: Google's robot (Googlebot) visiting your pages to read them.
- **Index**: Google's huge library of pages. A page must be in the index to appear in search. "Indexed" means it's in.
- **Ranking**: where your page appears in the results for a search. Position 1 is the top.
- **URL**: a page's web address, like `https://example.com/about`.
- **HTML**: the code a web page is made of. You can see it with right-click → View page source.
- **robots.txt**: a small file that tells search engines which parts of a site to stay out of.
- **Sitemap**: a file that lists the pages you want Google to find.
- **Redirect**: an automatic forward from an old address to a new one.
- **404**: the "page not found" message.
- **Canonical**: the one official address of a page that can be reached at several addresses.
- **Structured data**: hidden labels in a page's code that describe things like prices, reviews or events.
- **Snippet**: the title and short description Google shows for a page in results.
- **Backlink**: a link to your site from another website.
- **Core Web Vitals**: Google's three measurements of how fast and stable a page feels.

## 1. Get set up

Free tools that show how Google sees your site. Almost everything else on this list builds on them.

## S1 · Connect your site to Google Search Console

Google Search Console is Google's free dashboard for your website. It shows which searches bring people to your site and warns you when Google can't show your pages. Most of the other checks use it, so do this first.

**How:** Open Search Console, add your site, and prove you own it. The "Domain" option covers every version of your site at once, but you need to add a record at the company you bought your domain name from. "URL prefix" is easier if you can't do that.

- [Open Google Search Console](https://search.google.com/search-console)
- [Google's help: add your website](https://support.google.com/webmasters/answer/34592)

## S2 · Check Google hasn't penalised your site

If Google finds spam on your site, a reviewer can apply a "manual action" that pushes pages down or removes them from search. Google also warns you if your site has been hacked. Both are rare, but if either has happened, fix it before anything else.

**How:** In Search Console, open the Manual actions report and the Security issues report. Both should say no issues were found.

- [Google's help: Manual actions report](https://support.google.com/webmasters/answer/9044175)
- [Google's help: Security issues report](https://support.google.com/webmasters/answer/9044101)

## S3 · Set up visitor tracking

Analytics counts who visits your site and what they do there. You need it to know whether search brings you customers, not just visitors. Your "main goal" is the thing you want visitors to do, such as buy, book or send a contact form.

**How:** Set up an analytics tool such as Google Analytics. Then do your main goal yourself, for example send a test contact form, and check it shows up in the reports.

- [Google Analytics](https://marketingplatform.google.com/about/analytics/)
- [Google's help: set up Analytics for a website](https://support.google.com/analytics/answer/9304153)

## S4 · Write down your starting numbers

Before you change anything, save where you are now. Otherwise you can't tell later whether your work helped.

**How:** In Search Console, open the Performance report, set the dates to the last 3 months and click Export. Keep the file. It shows clicks, impressions (how often you appeared in results), your top pages and your top searches.

- [Google's help: Performance report](https://support.google.com/webmasters/answer/7576553)

## S5 · Connect your site to Bing too

Bing is a separate search engine with its own free version of Search Console. It takes about five minutes once Google Search Console is set up.

**How:** Sign in to Bing Webmaster Tools and choose Import. It copies your sites from Google Search Console, so you don't have to prove you own them again.

- [Open Bing Webmaster Tools](https://www.bing.com/webmasters)
- [Bing's help: import from Google Search Console](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)

## 2. Can Google find your pages?

If Google can't reach or store a page, it can never appear in search. Problems here hurt the most, and they're often a single wrong setting.

## C1 · Your important pages open for everyone

Google visits your site like a stranger who isn't logged in. If a page is broken, missing or behind a login, Google can't see it. "HTTP 200" is the code a server sends to say "here's the page, all fine".

**How:** Open each important page in a private or incognito window. For proof, paste its address into the search bar at the top of Search Console and click "Test live URL".

- [Google's help: URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [How Google handles HTTP status codes](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

## C2 · Your robots.txt isn't blocking Google

robots.txt is a small file at `yoursite.com/robots.txt` that tells search engines which parts of your site to stay out of. One wrong line can hide your whole site from Google.

**How:** Open `yoursite.com/robots.txt` in your browser. `Disallow: /` under `User-agent: *` blocks everything. If you see `Disallow` lines and don't know why they're there, ask whoever built your site. Having no robots.txt file at all is fine.

- [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google's help: robots.txt report](https://support.google.com/webmasters/answer/6062598)
- [How Google reads robots.txt, including when there isn't one](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)

## C3 · No "noindex" on important pages

"noindex" is a hidden instruction that tells Google "don't show this page in search". Website builders often switch it on while a site is being built, and nobody switches it off at launch.

**How:** Open the page, right-click, choose "View page source", then press Ctrl+F (Cmd+F on a Mac) and search for `noindex`. Also look in your website builder's settings for an option like "hide from search engines" or "discourage search engines".

- [Block search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## C4 · Google has your important pages

Only pages in Google's index can appear in search results. If an important page isn't indexed, nobody can find it on Google.

**How:** In Search Console, paste a page address into the search bar at the top. It says "URL is on Google", or explains why not. The Pages report shows the whole site.

- [Google's help: URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [Google's help: Page indexing report](https://support.google.com/webmasters/answer/7440203)

## C5 · Google can see your content

Some sites build their pages in the visitor's browser with JavaScript. Google usually manages this, but not always, and then it sees a page with nothing on it.

**How:** In Search Console, inspect the page, click "Test live URL", then "View tested page". Your main text and menu links should appear in the screenshot and the HTML.

- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## C6 · Your site has one secure address

The padlock and "https" mean the connection is secure. Your site can usually be reached in four ways: with or without "www", and with http or https. All of them should end up at one version, or Google may split your site's credit between them.

**How:** Type each version into your browser: `http://example.com`, `http://www.example.com`, `https://example.com` and `https://www.example.com`. All four should land on the same address, with the padlock.

- [Why HTTPS matters](https://web.dev/articles/why-https-matters)
- [Duplicate addresses and how Google picks one](https://developers.google.com/search/docs/crawling-indexing/canonicalization)

## C7 · The phone version has everything

Google looks at the phone version of your site to decide where it ranks. If text, links or images are missing on phones, Google doesn't count them.

**How:** Open your site on a phone and on a computer, side by side. The menu, text and important links should all be there on the phone, even if they're laid out differently.

- [Mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)

## C8 · Each page has one official address

The same page can often be reached at several addresses, for example with a slash at the end or with tracking codes added. A "canonical" tag tells Google which address is the official one, so it doesn't treat the others as copies.

**How:** Most website builders and SEO plugins set this for you. To check, inspect a page in Search Console and compare "User-declared canonical" with "Google-selected canonical". Both should be the address you normally link to.

- [What canonical addresses are](https://developers.google.com/search/docs/crawling-indexing/canonicalization)
- [How to set the canonical address](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

## C9 · You have a sitemap, and Google knows about it

A sitemap is a list of the pages you want Google to find, usually at `yoursite.com/sitemap.xml`. Most website builders make one automatically.

**How:** Try `yoursite.com/sitemap.xml`, or look for a `Sitemap:` line in your robots.txt. Add it under "Sitemaps" in Search Console and check it says "Success". It should only list real pages you want in search.

- [What a sitemap is](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google's help: Sitemaps report](https://support.google.com/webmasters/answer/7451001)

## C10 · Your sitemap's dates are honest

A sitemap can say when each page last changed. Google uses that date to decide what to look at again, but only if it can trust it.

**How:** Open your sitemap and look at the dates. If every page shows today's date even though you didn't change them, your software is faking them. Check your SEO plugin's settings or ask your developer.

- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## C11 · Moved pages forward to their new address

When a page moves, a redirect sends visitors and Google to the new address. A "301" or "308" redirect means "moved for good" and passes the old page's credit on. Each redirect should go straight to the new page. Forwarding through several steps (A → B → C) slows things down, and Google stops following after 10 steps.

**How:** Visit an old address and check where you land. Your website builder or SEO plugin usually has a "Redirects" setting where you can see and fix them all.

- [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- [How Google handles status codes and redirects](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

## C12 · Missing pages say "not found"

When a page doesn't exist, your server should say so with a "404" (not found) or "410" (gone). If it shows a "sorry" page but tells Google everything is fine, Google calls it a "soft 404".

**How:** Visit a made-up address on your site, like `yoursite.com/this-does-not-exist`. You should see a "not found" page, not your homepage. Then, in Search Console's Pages report, check whether "Soft 404" appears in the list of reasons pages aren't indexed.

- [How Google handles status codes and soft 404s](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)
- [Google's help: Page indexing report](https://support.google.com/webmasters/answer/7440203)

## C13 · No broken links between your pages

A broken link leads to a missing page. It frustrates visitors and stops Google following the path.

**How:** In Search Console, open the Pages report and look at "Not found (404)". It lists broken addresses Google found, and inspecting one shows which pages link to it. Click through your menus now and then too.

- [Google's help: Page indexing report](https://support.google.com/webmasters/answer/7440203)

## C14 · Your links are real links

Google finds pages by following links, but only proper ones. A "button" that moves you to another page with code alone is invisible to Google.

**How:** Right-click a menu link. If you see "Open link in new tab", it's a real link. If you don't, ask your developer to change it.

- [Make your links crawlable](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## C15 · Every important page is easy to reach

Pages that nothing links to are hard for Google to find, and they look unimportant. Pages buried many clicks deep get less attention.

**How:** Start on your homepage and click through to each important page. If it takes more than about 3 clicks, or there's no way to get there, add it to your menu or link to it from a related page.

- [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## C16 · Filters don't create endless copies of pages

Shops and listings often create a new address for every filter or sort option, like `?colour=red&sort=price`. That can produce thousands of near-identical pages that waste Google's time.

**How:** Click some filters and watch the address bar. If the address changes, ask your developer how these pages are kept out of Google. This mostly matters for larger shops.

- [Managing filters and faceted navigation](https://developers.google.com/crawling/docs/faceted-navigation)

## C17 · Test copies of your site are hidden

Developers often keep a test copy of a site, called "staging". If Google finds it, it can show up in search instead of your real site.

**How:** Search Google for `site:yourdomain.com` and look for odd addresses starting with `staging.`, `test.` or `dev.`. Test sites should ask for a password.

- [Keep pages out of Google](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## C18 · Web addresses are short and readable

An address like `yoursite.com/blue-running-shoes` tells people what's on the page before they click. Changing addresses that already work can lose traffic, though, so only apply this to new pages.

**How:** For new pages, use a few plain words separated by hyphens. Leave existing addresses alone unless they're really bad.

- [URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure)

## 3. Is your site fast and easy to use?

Google prefers pages that load quickly and work well on phones, and so do your visitors. One free tool, PageSpeed Insights, covers most of this section.

## V1 · Your main content appears quickly

"Largest Contentful Paint" measures how long the biggest thing on screen, usually the main image or headline, takes to appear. 2.5 seconds or less is good.

**How:** Paste your address into PageSpeed Insights. Use the top section, which shows real visitors' experience. If it says there isn't enough data, your site is new or small. Use the test results lower down as a guide instead.

- [Open PageSpeed Insights](https://pagespeed.web.dev/)
- [What Largest Contentful Paint means](https://web.dev/articles/lcp)

## V2 · The page reacts quickly when you tap

"Interaction to Next Paint" measures how fast the page responds when someone taps or clicks. 200 milliseconds (a fifth of a second) or less is good.

**How:** Look for "Interaction to Next Paint" in PageSpeed Insights. Slow results usually come from heavy scripts, which a developer can fix.

- [Open PageSpeed Insights](https://pagespeed.web.dev/)
- [What Interaction to Next Paint means](https://web.dev/articles/inp)

## V3 · Nothing jumps around while the page loads

"Cumulative Layout Shift" measures how much the page jumps while it loads, like when a banner pushes the text down just as you tap. 0.1 or less is good.

**How:** Look for "Cumulative Layout Shift" in PageSpeed Insights. The usual causes are images without a set size and banners that appear late.

- [Open PageSpeed Insights](https://pagespeed.web.dev/)
- [What Cumulative Layout Shift means](https://web.dev/articles/cls)

## V4 · Images are small and the right size

Images are often the biggest part of a page, so large image files make pages slow. Setting each image's width and height lets the browser save space for it, so the page doesn't jump.

**How:** PageSpeed Insights lists images that are too big. Shrink photos before you upload them, with a free tool like Squoosh. Make them as small as you can without them looking blurry.

- [Squoosh: shrink images for free](https://squoosh.app/)
- [Google's image best practices](https://developers.google.com/search/docs/appearance/google-images)
- [Why images without a size make pages jump](https://web.dev/articles/cls)

## V5 · The top image loads first

"Lazy loading" waits to load images until you scroll to them, which speeds pages up. But the main image at the top should load straight away, or it delays what people see first.

**How:** Most website builders handle this for you. If you're not sure, PageSpeed Insights checks how your main image loads and flags problems.

- [Lazy loading images, explained](https://web.dev/articles/browser-level-image-lazy-loading)

## V6 · Your site is easy to use on a phone

Most searches happen on phones. Text should be readable without zooming, buttons easy to tap, and nothing should make you scroll sideways.

**How:** Open your site on a phone and do the main things a visitor would: read a page, use the menu, fill in a form.

- [Making a site work on every screen size](https://web.dev/articles/responsive-web-design-basics)

## V7 · No pop-up covers the page when it opens

Pop-ups that cover the content as soon as someone arrives, like sign-up boxes or big ads, annoy visitors. Google says they also make your content harder for it to understand, which can hurt how you do in search. Pop-ups the law requires, like age checks, are fine.

**How:** Open your pages on a phone in a private window. If something covers the content before you can read it, swap it for a small banner or show it later.

- [Avoid intrusive pop-ups](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)

## V8 · The back button works normally

Some sites trap visitors by breaking the back button or sending them somewhere else. Google treats this as spam.

**How:** Search for your site on Google, click through to it, then press back. You should land straight back on Google.

- [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

## V9 · Remove add-ons you don't use

Chat widgets, trackers and old plugins each add code that slows your pages down.

**How:** Go through the plugins and tools installed on your site and remove any you no longer use. PageSpeed Insights also points out code that slows your pages down.

- [Open PageSpeed Insights](https://pagespeed.web.dev/)

## 4. The basics on every page

Small pieces of text on each page tell Google and searchers what the page is about. You can usually change them in your website builder's SEO settings.

## O1 · Every page has a clear, unique title

The page title is the text on the browser tab, and usually what Google shows as the blue clickable headline in its results. If a title is vague or the same on every page, Google may write its own instead.

**How:** Search Google for `site:yourdomain.com` to see your titles. Each one should be different and say what's on the page, like "Emergency plumber in Leeds | Smith Plumbing", not "Home". Change titles in your website builder's SEO settings.

- [How Google creates title links](https://developers.google.com/search/docs/appearance/title-link)

## O2 · Each page has one main heading

The main heading, often called "H1", is the big headline at the top of the page. It should agree with the title, so visitors know they've come to the right place. Google also looks at it when it writes the headline for your page in results.

**How:** Look at the top of each page and check one clear headline says what it's about. In most website builders, this style is called "Heading 1" or "H1". Google doesn't mind how many headings you use or in what order, so don't fuss over the rest.

- [How Google creates title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## O3 · Each page has a description that makes people click

The meta description is a short summary that Google sometimes shows under your title in results. Its job is to persuade people to click, so it should be different on every page.

**How:** In your website builder's SEO settings, write one or two sentences per page: what's on it and why it's worth a click.

- [How Google creates snippets](https://developers.google.com/search/docs/appearance/snippet)

## O4 · You use your customers' words

People search in their own words, like "cheap flights", not "discounted air travel solutions". If your page never uses their words, Google may not connect it to their search.

**How:** Think about how customers describe what you offer, or look at the Queries tab in Search Console's Performance report. Use those words naturally in your titles, headings and text, without repeating them over and over.

- [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## O5 · Link text says where the link goes

The clickable words of a link tell people and Google what's on the other side. "See our prices" is much better than "click here".

**How:** Look through your pages for "click here", "read more" or bare web addresses, and rewrite them.

- [Writing good link text](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## O6 · Images have descriptions

"Alt text" is a short description of an image. Screen readers read it aloud to blind visitors, and Google uses it to understand the image and show it in Google Images.

**How:** In your website builder, open each important image and fill in its "alt text" with what it shows, like "red trail running shoe, side view". Purely decorative images can be left empty.

- [Google's image best practices](https://developers.google.com/search/docs/appearance/google-images)

## O7 · Shared links show a good preview

When someone shares your page on social media or in a chat app, the preview card with its title, description and image comes from "Open Graph" tags.

**How:** Most SEO plugins have a "Social" tab where you set these. To see the result, paste your address into a chat with yourself.

- [The Open Graph protocol](https://ogp.me/)

## O8 · Your site has an icon

The favicon is the little icon on the browser tab. Google can also show it next to your site in search results.

**How:** Look at your browser tab. If it's blank or shows your website builder's logo, upload your own icon in your site settings.

- [Favicons in Google Search](https://developers.google.com/search/docs/appearance/favicon-in-search)

## 5. Is your content worth finding?

Google ranks the pages that answer a searcher's question best. These checks matter more than any technical trick.

## T1 · Each page is about one thing, and fits the search

Each page should answer one kind of search, and be the right kind of page for it. Someone searching "how to fix a leaking tap" wants a guide. Someone searching "plumber near me" wants local businesses.

**How:** Google the main phrase you want a page to appear for, and look at the top results. Are they guides, shops, tools or maps? If your page is a different kind, Google probably won't rank it for that phrase.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## T2 · Each page offers something extra

Why should Google show your page instead of the ten already there? Give it something they don't have: your own experience, real photos, actual prices, examples or data.

**How:** Read the top three results for your main phrase. Write down what's missing from them, and add it to your page.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## T3 · No copied or mass-produced pages

Pages copied from other sites, churned out in bulk, or repeated with only a town name swapped break Google's spam rules. Sites that do this can rank lower or disappear from results.

**How:** Look for groups of pages that are almost the same. Merge them into one, or rewrite each so it's genuinely different.

- [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

## T4 · Get to the point

Searchers want the answer fast. If they have to scroll past a long introduction, many give up and go back.

**How:** Read the first screen of each important page on a phone. Does it answer the question, or say what you offer? If not, move the key part to the top.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## T5 · Your pages don't compete with each other

If two of your pages are about the same thing, Google has to choose between them, and often neither does well.

**How:** In Search Console's Performance report, click a search phrase, then the Pages tab. If several of your pages show up for the same phrase, combine them into one strong page and redirect the others to it.

- [Google's help: Performance report](https://support.google.com/webmasters/answer/7576553)
- [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

## T6 · It's clear who's behind the content

People and Google trust content more when they know who wrote it and why that person knows the subject.

**How:** Put the author's name and a short bio on articles, have an About page for the business, and link to your sources for facts and figures.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## T7 · Information is up to date

Old prices, out-of-date screenshots or advice that no longer works make visitors leave. Changing only the date, without updating the page, doesn't fool Google.

**How:** Go through your most important pages and fix anything out of date. Only change an "updated" date when you've really changed something.

- [How Google handles page dates](https://developers.google.com/search/docs/appearance/publication-dates)
- [Google on changing dates without changing content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## T8 · You know what customers want to read

New pages should answer questions your customers actually ask.

**How:** List the questions customers ask you by email, by phone or in person. Add the searches in Search Console's Queries tab, and the "People also ask" box when you Google your main topics. Write about the most common questions you haven't answered yet.

- [Google's help: Performance report](https://support.google.com/webmasters/answer/7576553)

## T9 · Improve pages that are nearly there

Pages that already appear around positions 5 to 20, on Google's first or second page, are your quickest wins. A small improvement can move them up to where people actually click.

**How:** In Search Console's Performance report, turn on "Average position" and look at the Pages tab. Improve pages that sit between 5 and 20 before writing new ones.

- [Google's help: Performance report](https://support.google.com/webmasters/answer/7576553)

## T10 · Related pages link to each other

Links between your own pages help visitors find more, and show Google which pages matter. Your most popular pages can pass some of their strength to pages you want to grow.

**How:** On each important page, add links to 2 or 3 related pages, using words that describe them. Search Console's Links report shows which of your pages have the most links.

- [Google's help: Links report](https://support.google.com/webmasters/answer/9049606)

## T11 · Clear out pages nobody needs

Old, thin pages that get no visitors and serve no purpose make your site look lower quality overall.

**How:** In the Performance report, find pages with no clicks in the last 12 months. Improve them, merge them into a better page with a redirect, or delete them.

- [Google's help: Performance report](https://support.google.com/webmasters/answer/7576553)

## 6. Extra labels for Google

Optional code that can earn your pages extras in search results, like star ratings, prices or event dates. Many website builders and plugins add it for you.

## D1 · Add structured data where it fits

Structured data is hidden code that labels things on a page, such as "this is a price" or "this is a recipe". Google can then show extras in the results.

**How:** Check Google's list of supported types for ones that match your pages, like Product, Article, Local business or Event. Then see whether your website builder or SEO plugin can add them.

- [Structured data, explained](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google's list of supported types](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)

## D2 · Structured data has no errors

Mistakes in structured data can stop your page getting the extras in search results.

**How:** Paste a page address into the Rich Results Test and fix anything marked as an error. Items marked "valid" with warnings still work, so warnings can wait.

- [Open the Rich Results Test](https://search.google.com/test/rich-results)
- [Google's help: using the Rich Results Test](https://support.google.com/webmasters/answer/7445569)

## D3 · Structured data tells the truth

The labels must match what visitors see. Fake star ratings, made-up reviews or prices that aren't on the page break Google's rules. Google can then stop showing extras for your pages.

**How:** Compare what the Rich Results Test finds with what's actually on the page.

- [Google's structured data rules](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## D4 · Your homepage tells Google who you are

"Organization" structured data tells Google your business name, logo and official social media profiles.

**How:** Many SEO plugins have a setting for this, often called "Site representation" or "Knowledge Graph". Check the result with the Schema Markup Validator.

- [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Open the Schema Markup Validator](https://validator.schema.org/)

## D5 · Breadcrumbs match your site

Breadcrumbs show where a page sits on your site, like Home › Shoes › Running. On computers, Google can show them in results instead of the web address.

**How:** If your pages show breadcrumbs, check that the Rich Results Test finds them and that they match your menu.

- [Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)

## 7. Other sites vouching for you

Links from other trustworthy websites tell Google your site is worth showing. Earn them; never buy them.

## R1 · No bought links

Links from other sites help you rank, so some people sell them. Google treats bought or swapped links as spam, and can ignore them or penalise your site. Offers like "100 backlinks for $10" are a trap.

**How:** Don't buy links or join link schemes. If someone worked on your SEO before, ask them what they did.

- [Google's spam policies: link spam](https://developers.google.com/search/docs/essentials/spam-policies)

## R2 · Paid links are labelled

If you link to someone because they paid you, or it's an affiliate link, the link needs a label in the code: `rel="sponsored"`. Google also recommends `rel="ugc"` for links that visitors post in comments or forums.

**How:** Most website builders and affiliate plugins have a "sponsored" or "nofollow" option when you add a link.

- [How to label outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)

## R3 · People who know you link to you

Suppliers, partners, clubs, associations and local press that already mention your business are the easiest honest links to get.

**How:** Google your business name in quotes, like `"Smith Plumbing"`, and look for pages that mention you without a link. Politely ask those sites to add one.

- [Google's SEO starter guide: promoting your site](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## R4 · You have something worth linking to

Other sites link to things that are useful in themselves: original data, a handy tool or calculator, or the best guide on a topic.

**How:** Pick one topic you know better than anyone and make the best page on the internet about it. Then tell the people who'd care.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## R5 · Old addresses that other sites link to still work

If other sites link to a page you've since moved or deleted, the value of those links is lost unless the old address forwards to a new one.

**How:** In Search Console's Links report, look at your most-linked pages. If any of them now show "not found", redirect each to the closest current page.

- [Google's help: Links report](https://support.google.com/webmasters/answer/9049606)
- [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

## R6 · Your About and Contact pages are real

Visitors and Google trust a site more when it's clear who runs it and how to get in touch.

**How:** Have an About page, a Contact page, and a privacy policy (plus delivery and returns pages if you sell online), linked from every page, usually in the footer.

- [Creating helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## 8. AI search

Google's AI answers mostly use the same pages as normal search, so everything above helps here too. These are the few extra checks.

## A1 · Google is allowed to quote your pages

Google's AI answers quote from web pages. Settings like `nosnippet` or `max-snippet:0` stop Google quoting you, which can keep you out of AI answers.

**How:** View the page source and search for `nosnippet` and `max-snippet`. Unless someone added them on purpose, remove them.

- [Robots meta tag settings](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google's guide to its AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## A2 · Your site is included in Google's AI features

Search Console has a setting for whether your site can appear in Google's AI search features. Leave it on unless you've decided you don't want to be in them.

**How:** In Search Console, find the "Search generative AI features" setting and check your site is included.

- [Google's guide to its AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## A3 · You've decided which AI tools can read your site

Other AI companies also send robots to read websites, for their AI search or to train their models. You can allow or block each one.

**How:** Decide which ones you want. Then check your robots.txt, and the settings of any service like Cloudflare that sits in front of your site, because these can block AI robots too.

- [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google's own crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)

## A4 · Key facts are written as text

Write your key facts as text on the page, not only inside an image or a video. This is common advice rather than a Google rule, but text is the clearest way to make sure search engines and AI tools pick up your prices, opening hours or address.

**How:** Check that what you offer, your prices, where you are and who it's for are all written in normal text on the page.

- [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## A5 · You check how you're doing in AI search

Search Console shows how people find you through Google's AI features, like AI Overviews and AI Mode.

**How:** When you do your monthly Search Console check, open the Insights report. It shows which searches brought your site up in AI answers, and how often AI answers on your topics link to you.

- [Google's guide to its AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## 9. Only for some sites

Skip any group that doesn't describe your site.

## L1 · Your Google Business Profile is complete

For a local business, the Business Profile is what appears on Google Maps and in the map box in search results. Google says complete, accurate, verified profiles are more likely to show up in local searches.

**How:** Claim or create your profile and verify it. Then fill in everything: main category, opening hours, services, photos and description.

- [Google Business Profile](https://www.google.com/business/)
- [Google's help: improve your local ranking](https://support.google.com/business/answer/7091)

## L2 · Your name, address and phone match everywhere

Your business details should be the same everywhere. Google says wrong details can stop your profile showing up. Matching them across other sites is common advice too, so customers don't find an old address or number.

**How:** Compare your website, your Business Profile, your social media pages and directories like Yelp. Fix any differences.

- [Google's help: improve your local ranking](https://support.google.com/business/answer/7091)

## L3 · You ask for reviews, and reply to them

Reviews affect where you appear on Maps and whether people choose you. Offering rewards for reviews breaks Google's rules.

**How:** After a job, send customers the review link from your Business Profile. Reply politely to every review, good and bad.

- [Google's help: get more reviews](https://support.google.com/business/answer/3474122)

## L4 · Each location has its own page

If you have several branches, each needs its own page with its own address, opening hours, photos and directions. The same text with the town name swapped doesn't count.

**How:** Make one page per real location and link them all from a "Locations" page.

- [Google's spam policies: doorway pages](https://developers.google.com/search/docs/essentials/spam-policies)
- [Local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)

## E1 · Your products are in Google Merchant Center

Merchant Center lets your products appear in Google Shopping and with prices in search results, often for free.

**How:** Create an account and connect your shop. Most shop platforms have a Google integration. Check that prices and stock in Merchant Center match your site.

- [Google Merchant Center](https://merchants.google.com/)
- [Google's help: free product listings](https://support.google.com/merchants/answer/9199328)

## E2 · Product descriptions are your own

If you copy the manufacturer's description, hundreds of other shops have the same text, and Google has no reason to pick yours.

**How:** Rewrite descriptions for your best sellers first. Add your own photos and the details customers ask you about.

- [Google on original content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## E3 · Product pages include full details for Google

Product structured data lets Google show the price, stock, delivery cost and returns policy right in the results.

**How:** Most shop platforms add it. Test a product page in the Rich Results Test and check that price, availability, shipping and returns all appear.

- [Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Open the Rich Results Test](https://search.google.com/test/rich-results)

## E4 · Sold-out products are handled well

Deleting product pages loses their Google traffic, but keeping dead ones frustrates shoppers. Google doesn't have one rule for this, so this is common practice.

**How:** If a product is coming back, keep its page and say when. If it's gone for good, redirect it to a close alternative, or let it show "not found" if there isn't one.

- [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- [Google's help: marking products out of stock](https://support.google.com/merchants/answer/6324448)

## I1 · Each language has its own address

Google needs a separate address for each language, like `example.com/fr/` for French. A language switcher that keeps the same address hides the other languages from Google.

**How:** Switch language on your site and watch the address bar. It should change.

- [Sites in several languages or countries](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

## I2 · Language versions point to each other

"hreflang" is code that tells Google "this page also exists in French, German…". Each version has to list every version, including itself, and they all have to list each other.

**How:** This is usually set by a translation plugin. If you're not sure it's right, ask your developer to check it.

- [Tell Google about language versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## I3 · Language codes are correct

Codes are the language first, then an optional country: `en-GB` for British English. `en-UK` is wrong, because the country code for the United Kingdom is GB.

**How:** Look at the hreflang codes in your page source or plugin settings.

- [Tell Google about language versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## I4 · There's a default for everyone else

"x-default" tells Google which version to show people whose language you don't cover. Usually it's a language picker or your main language.

**How:** Check that your translation plugin sets an x-default version.

- [Tell Google about language versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## 10. Keep it going

SEO is never done once and for all. Small, regular checks catch problems before they cost you traffic.

## M1 · Look at Search Console once a month

Problems like pages dropping out of Google rarely announce themselves. A monthly look catches them early.

**How:** Once a month, open Search Console. Check the Pages report for new errors, the Performance report for drops, and the Queries tab for new searches you could write about. Also read any emails Google sends about your site.

- [Open Google Search Console](https://search.google.com/search-console)

## M2 · Recheck the basics after every website change

Updates and redesigns are when sites most often block Google by accident.

**How:** After any big change to your site, go back over [C1](#c1), [C2](#c2), [C3](#c3), [C6](#c6) and [C8](#c8) for your important pages.

## M3 · Refresh and recheck every few months

Content gets out of date, and Google's advice changes.

**How:** Every three months, update your most valuable pages and work through this checklist again.

- [Google Search Central blog](https://developers.google.com/search/blog)

## M4 · Plan carefully before a redesign or move

Redesigns and moving to a new domain name are the most common ways sites lose their Google traffic overnight. The key is forwarding every old address to its new one.

**How:** Before launch, make a list of every old address and where it will go. After launch, test them all.

- [Moving a site to new addresses](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## M5 · Keep a diary of changes

When your traffic jumps or drops, a dated list of what changed tells you why.

**How:** Keep a simple spreadsheet: the date, what changed, and which pages. Also note when Google announces updates.

- [Google Search Status Dashboard](https://status.search.google.com/)
