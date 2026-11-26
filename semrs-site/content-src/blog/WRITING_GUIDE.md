# SEMRS blog writing guide

The house style and SEO checklist for every semrs.com article. Sections 13 (speed, accessibility and dark mode) and 14 (indexing and search engines) apply to every page and post on the site. The first articles (October 2026) follow it and score 98–100 on the SEMRS SEO check. Use it for every article in the content plan (`keywords/semrs-keywords.xlsx`, sheet "3-Month Plan").

Last updated 2026-10-31: every indexed page and post on semrs.com now scores 100 on the SEMRS SEO check. **Section 15 is the strict 100-score checklist: follow it for every new article and page.** `build-blog.mjs` runs the same checks as SEMRS Core and must print `ok` before upload.

Updated 2026-11-26: section 5 now covers keyword research in SEMRS OS. It explains how to check focus keywords in Keyword Planner and what the check of 322 planned keywords showed (word order, navigational terms, low-volume industry topics, trends).

Updated 2026-11-26 (2), for every new article from batch 5 (plan item 41) on:
- **Length:** 1,500–2,000 words.
- **Supporting and related keywords:** each article gets the Keyword Planner keywords that no other article targets, and they go in its headings, paragraphs and FAQ without stuffing (section 5).
- **Front matter:** lists them in `supporting:` and `related:`, and `build-blog.mjs` checks both length and keyword use.
- Articles written before this keep their old length.

## 1. Who we write for

- Small and growing business owners in the US, UK, Canada and Australia, plus the industries in our plan (financial advisors, insurance, mortgage, law, dental, med spa, real estate, home services).
- They want a clear answer, a cost or a plan they can act on today.
- Write for a smart reader who is not a marketer: plain English, no jargon without a one-line explanation.

## 2. Voice and language

- **US spelling** (color, optimize, license, honor) and USD prices.
- Short sentences (most under 25 words) and paragraphs under 150 words.
- Active voice, second person ("you"), direct and calm. No hype, no "ultimate", no exclamation marks.
- Never promise rankings, income or results. Say what usually happens and what it depends on.
- Brand name: **SEMRS** (Search Engine Marketing & Ranking Solutions). Never mention or compare with Semrush.
- Every number needs a source. No invented statistics, testimonials, case studies or client names.

## 3. Article front matter (required)

```
---
title: <H1 shown on the page, can be longer>
slug: <lowercase-hyphenated, contains the focus keyword, under 75 characters>
seo_title: <30–60 characters, contains the focus keyword>
focus: <the focus keyword from the plan, lowercase>
description: <120–155 characters, contains the focus keyword, says what the reader gets>
category: <WordPress category ID, see section 10>
keyword: <primary keyword from the plan>
supporting: <the supporting keywords you used, comma separated, from the plan and section 5>
related: <the related keywords you used, comma separated>
---
```

`supporting:` and `related:` list only the phrases that actually appear in the article, exactly as written in it (lowercase). `build-blog.mjs` uses them for the length and keyword checks in section 5, and they are not published.

## 4. Structure (in this order)

1. **Opening paragraph** (2–4 sentences): answer the search question directly. The focus keyword appears in the first 100 words.
2. **Key takeaways** (`## Key takeaways` + 3 bullets): the three most useful points. It is an H2: an H3 straight after the title skips a heading level.
3. **Disclaimer callout** for legal, finance, tax, health or insurance topics (`! This article is general … not legal advice …`).
4. **H2 sections** (one idea each). At least one H2 contains the focus keyword. Use H3 for sub-steps. Never use H1 in the body (the title is the H1).
5. **One data graphic** after the section it illustrates (`@img chart`), see section 7.
6. **A table** wherever you compare options, prices or steps (`| a | b |`).
7. **Numbered steps** for any process, bullets for lists.
8. **Frequently asked questions** (`## Frequently asked questions` + 4–6 `? Question` blocks). These become FAQ schema automatically. Use real questions people search; the last one can mention the relevant SEMRS service.
9. **Closing call to action** as a callout linking to `/get-a-quote/` or the matching service page.
10. **Sources line** (`**Sources:** …`) when the article cites figures.

**Length: 1,500–2,000 words** (about 1,750 on average; `build-blog.mjs` accepts 1,400–2,300). Reach it with depth, not padding:
- Each H2 section answers one question the reader has, with a worked example, a number with its source, a table or numbered steps.
- Six to eight H2 sections of 150–300 words, plus Key takeaways, the FAQ and the call to action, usually land in range.
- Supporting and related keywords (section 5) are a good map of the questions to cover. If the article still falls short, add a "Common mistakes", "Costs" or "How to choose" section rather than longer sentences.
- Never repeat a point to add words.
## 5. Keywords

- **Focus keyword**: in the slug, SEO title, meta description, first 100 words and at least one H2/H3.
- **One focus keyword per URL, never reused.** SEMRS uses it three ways: the SEO check, daily rank tracking (SEO → SEO Performance tracks every published focus keyword automatically) and automatic internal links (section 6). Two pages with the same focus keyword compete with each other and confuse all three. Check the list in SEO Performance before choosing one.
- **Make it specific**: "seo for attorneys", not "seo" or "pricing". Generic focus keywords turn common words into site-wide links.
- **Density** between 0.5% and 2.5% (the SEMRS check: uses × words in the keyword ÷ total words × 100; a 3-word keyword in 1,000 words needs 2–8 uses). Above 2.5% is flagged as keyword stuffing; use synonyms instead.
- **Supporting and related (LSI) keywords**: every article also targets the Keyword Planner phrases that sit around its focus keyword. These make it read like a complete, authentic answer and help it rank for many smaller searches. See "Supporting and related keywords" below.
- Answer the search intent shown in the plan (informational, commercial). Commercial articles should include costs, comparisons or "how to choose".

### Keyword research (SEMRS OS) and choosing the focus keyword

**Where the numbers come from.** SEMRS OS → Command Center → **Keyword Research — semrs.com** (os.semrs.com/dashboard). It needs the CEO admin login. It returns real Google Keyword Planner data:
- CPC and bids are in **PKR**, the ad account's currency. Divide by about 280 for USD.
- Volumes are ranges rounded by Google, because the account has little ad spend.
- "Competition" is **ad** competition (0–100), not how hard the term is to rank for. Use it as a hint only.
- CPC is the best AdSense-earnings signal we have: a high CPC means advertisers pay well for that reader.

**How to check keywords (about 10 seeds per run):**
1. Paste up to 10 seeds, comma separated, into the panel and press **Get Ideas**. One run returns 1,500–3,800 ideas.
2. For each seed, save the exact row plus the top close variants in `keywords/checked-YYYY-MM-DD.txt`. Use the format in the file header.
3. From the `semrs-site` folder, run `node content-src/blog/keywords/add-checked.mjs checked-YYYY-MM-DD.txt`. It adds the rows to `semrs-keywords-all.csv` and skips keywords already there.
4. Run `node content-src/blog/keywords/build-year-plan.mjs`. Written and scheduled items keep their date, slug and notes. The script rewrites `keywords-to-check.txt` with the topics that still have no data.
5. If you change a focus keyword, change it in `year-topics*.txt`, not only in `plan-12-month.json`. Every rebuild starts from the topic lists.

**Rules from the 2026-11-26 check (322 focus keywords, 320 with data):**
- **Use the phrasing people actually type.** The same idea can differ a lot between word orders. For example, "law firm google ads" gets 20 searches a month and "google ads for law firms" gets 390. "accounting firm seo" gets 30 and "seo for accounting firms" gets 320. "insurance seo" gets 320 and "seo for insurance agencies" gets 880. When the intent is the same, take the higher-volume phrasing. Fourteen planned focus keywords were switched this way.
- **Big numbers can be the wrong reader.** Some terms get huge volume, but most of those searchers want a login, an app or a free tool, not an article. Examples: "whatsapp business" (4.09M), "google search console" (3.35M), "ai image generator" (2.24M), "instagram reels" (mostly "download"), "youtube shorts", "image compression" and "website speed test" (mostly internet speed tests).
  - Write these as business how-to articles: what it is, how to set it up, and how to use it to get customers. Put "how to use …" variants in the H2s and FAQ.
  - Don't count on the headline volume when you forecast traffic.
  - The plan builder counts at most 10,000 searches a month when it orders topics (`VOL_CAP` in `build-year-plan.mjs`). High-CPC, winnable topics therefore come before these giants instead of after them.
- **Low volume is fine when the CPC is high and the buyer is the reader.** Most industry topics get 10–600 searches a month at very high CPC. Examples: "criminal defense marketing" (390 at PKR 26,932), "family law marketing" (210 at PKR 11,836) and "revenue based financing" (2,400 at PKR 25,742). Write them for authority and leads, not traffic.
- **No data is not "no demand."** Eighteen topics returned no row, mostly "local seo for <trade>" plus a few niche terms. Keep them for topical coverage. Use the trade's own words in H2s and the FAQ, for example "salon SEO" or "Google Business Profile for salons".
- **Check the 12-month trend:**
  - A fall of 60% or more (for example "immigration lawyer marketing" −85% or "ppc for plumbers" −90%) means you should check Google Trends before writing. Lead with the angle that is still searched.
  - A sharp rise (for example "uptime monitoring" +1,582%, "patient reviews" +1,710% or "how long does seo take" +336%) means the topic is worth writing early.
- **Supporting keywords** come from the close variants in the check and appear in the plan CSV. Use them in H2s, the FAQ and body text, never as another page's focus keyword.
- **Never use a brand-name variant** (ahrefs, hubspot, wix, canva, chase and so on) as a focus or supporting keyword, even when it has the most volume.

### Supporting and related keywords (LSI)

**Where they come from.** `build-year-plan.mjs` gives each planned article two lists. The lists are in the plan CSV and the workbook's 12-Month Plan sheet: "Supporting / LSI keywords" and "Related keywords".

| List | What it holds | Use it in |
|---|---|---|
| **Supporting** (up to 6) | Close variants of the focus keyword: same words plus one or two, or most of the same words ("google ads quality score" for "quality score") | One or two H2/H3 headings, the opening sections and the FAQ |
| **Related** (up to 12) | Other phrases on the same topic, low volume welcome ("quality score in google ads", "facebook quality score") | Body paragraphs, H3 sub-steps, FAQ questions, table rows and image captions |

**How the lists are built:**
- Every keyword from Keyword Planner that no article targets yet goes to the **one** article it fits best. Two articles never share a supporting or related keyword, so they never compete in Google or in SEMRS's automatic links.
- The builder leaves out:
  - word-order duplicates (only the most searched phrasing is kept);
  - brand names;
  - app and login searches ("download", "login", "near me", "pdf");
  - phrases with a past year in them.
- Written articles keep the lists they were written with.

**Before you write, top up the list (5 minutes):**
1. Run the focus keyword alone in the SEMRS OS Keyword Research panel (section 5 above).
2. Add the 5–10 ideas that match the article's angle, whatever their volume. Questions ("how to…", "what is…", "… cost", "… vs …", "… examples") make the best H3s and FAQ entries.
3. Skip anything that is another planned article's focus keyword. Check it in the plan CSV.

**How to use them:**
- **Choose, don't force.** Use **3–5 supporting** and **4–8 related** keywords that fit the article's angle. Leave out any that would need an awkward sentence or that belong to a different reader ("financial advisor leads for sale" in an SEO article).
- **Headings:** put one supporting keyword in one or two H2/H3s, worded as the reader would ask it ("How much does Google Ads quality score affect cost?").
  - Put at most one keyword phrase in a heading: the focus keyword **or** one supporting or related keyword, never two.
  - Keep the focus keyword in one or two headings only (section 15).
- **Paragraphs:** use each phrase **once, at most three times**, where it says exactly what you mean. Small natural changes are fine ("quality scores", "your Quality Score"). The meaning matters more than the exact string.
- **FAQ:** turn two or three related questions into `? Question` blocks. They become FAQ schema and match the "People also ask" style searches.
- **Tables, steps, captions and alt text** can carry a related keyword when it describes what is really there.
- **Fix Keyword Planner wording before you use it.** Keyword Planner shows phrases the way people type them ("robots txt", "ai imagegenerator", "google google search console"). In the article, write correct English ("robots.txt", "AI image generator"), or skip the phrase.
- **No stuffing:**
  - The focus keyword stays at 0.5–2.5% density.
  - Each supporting or related phrase appears at most three times.
  - All of them together stay under 3% of the words.
  - Read every paragraph aloud: if a phrase sounds like it is there for Google, rewrite or remove it.
- **List what you used** in the front matter (`supporting:` and `related:`, section 3), exactly as the phrases appear in the text.

**`build-blog.mjs` checks** (for articles with `supporting:` or `related:` in the front matter):
- 1,400–2,300 words;
- at least 4 of the listed phrases used (or all of them, if fewer are listed);
- one supporting keyword in an H2/H3;
- no phrase more than 3 times;
- no heading with two keyword phrases;
- all phrases together 3% of the text or less.

The `ok` line shows `lsi used/listed share%`.

## 6. Links

- **Internal (3–5)**: the category pillar article, one sibling article, the matching SEMRS service page and, where useful, a free tool (`/tools/...`). Use descriptive anchor text, never "click here".
- **External (1–2)**: official or primary sources that back a specific claim (government, regulator, Google documentation, original research). They open in a new tab automatically.
- No vendor or affiliate links unless the article discloses them. No links to "write for us" or guest-post sites.
- Post URLs sit at the root: link `/slug/`, not `/blog/slug/`.
- **Only link pages that exist.** Service pages: `/services/seo/` (SEO & GEO), `/services/seo-content-writing/`, `/services/content-marketing/`, `/services/content-management/`, `/services/social-media-management/`, `/services/web-design/`, `/services/paid-ads-lead-generation/`. Others: `/pricing/`, `/get-a-quote/`, `/contact-us/`, `/tools/`, `/semrs-pro/`. A guessed URL (the audit found `/services/ai-search-optimization/`) becomes a broken link.
- **Automatic internal links are on** (SEO → Link Assistant): every page's focus keyword links to that page, once per page, at most 3 per page, never in headings or buttons, and never to the page itself. Don't add a manual link for a phrase that is already another page's focus keyword; it would link twice.
- **Broken links**: Link Assistant checks every link weekly. Before you publish, its "Broken links" count must be 0. If an official page (Google help, government) shows as broken but opens in a browser, click "Check again".

## 7. Images

| Image | Rule |
|---|---|
| Featured image | One photo, 1200 × 675, WebP, under 100 KB (its 768 px phone copy under 30 KB), file name `{slug}-featured.webp`, uploaded to the Media Library (never by URL). It is the page's main image and loads first; see section 13. Own photos or CC0 / commercial-use license; record the credit in the media description. |
| Data graphic | One per article, in the body, drawn in SEMRS colors (blue #0b2fd1, orange #f7941d) with `content-src/blog/graphics.mjs`. Use only cited figures or the article's own steps. Label examples as examples. |
| Graphic uniqueness (strict) | Every article gets its own graphic, designed from that article's content and angle, never picked at random and never a generic step grid. Ask "what is the one idea this reader should see?" and draw that: a matrix for trade-offs, layers for dependencies, a wireframe for page anatomy, badges for two options, phone mock-ups for ad formats, a hub for rules around one thing, a flowchart for a decision, a map for local channels, a form for paperwork, a house for property, bars only for cited figures. Never reuse the same layout within a batch or on two posts in a row; when no existing layout fits the angle, build a new one in `graphics.mjs` (new designs, new generations). Rotate the `light`, `warm` and `dark` themes, use the line icons where they add meaning, and check every graphic at full size for overlapping or cut-off text before upload. |
| Alt text | Describe what the image actually shows; include the topic naturally, never stuff keywords. |
| Caption | One sentence that adds meaning (what the reader should take from it). |
| No GIFs | Heavy files hurt Core Web Vitals. Use a still graphic instead. |

### SEMRS stamp on images

| Image source | Stamp |
|---|---|
| Photos from free image sites (CC0 / free-license stock: StockSnap, Rawpixel, Pixabay, Unsplash, Pexels and similar) | Always: the word **SEMRS** in plain text, white on a soft dark pill, bottom-right corner. |
| Generated images (AI-made images, SEMRS data graphics) | Only when necessary, for example an image likely to be shared or copied on its own. Then the word **SEMRS** in plain text. SEMRS data graphics already print "SEMRS" in their footer, so they get no extra stamp. |
| Own photos, client photos, screenshots | No stamp. |

- Write the word **SEMRS** only: never the SEMRS logo, emblem or a badge, and no other words (no URL, slogan or "©").
- Keep the stamp small and in a corner, away from faces, products and text in the image.
- A stamp never replaces the credit: record the photo credit and license in the media description as before.

Build images with `node content-src/blog/blog-images.mjs` from the `semrs-site` folder (needs `npm i --no-save sharp`). It crops and stamps free-stock photos and renders the graphics to WebP. In its `CHARTS` list, add `{ stamp: true }` to an item only when a generated image needs the stamp.

## 8. Technical SEO checklist

- 1,500–2,000 words for new articles (section 4); depth over length. Articles written before 2026-11-26 are 600–1,450 words and stay as they are.
- One H1 (the title), logical H2 → H3 order, short slug that contains the focus keyword (the SEO audit flags pages without it).
- SEO title 30–60 characters, meta description 120–155 characters, both unique across the site (the SEO audit lists duplicates).
- Noindex pages (thank-you, forms, My Licenses) still get a meta description; PageSpeed flags a missing one even on noindex pages. Their PageSpeed SEO score of 54–63 comes from the noindex tag itself and is expected.
- Featured image set; every in-body image has alt text and a caption.
- Free-stock photos carry the plain-text **SEMRS** stamp (never the logo); see section 7.
- FAQ section present (FAQPage schema is added by SEMRS automatically).
- Article, BreadcrumbList and Organization schema come from SEMRS; nothing to add by hand.
- Run `node content-src/blog/build-blog.mjs` from the `semrs-site` folder: every article must print `ok`.
- After publishing, the SEMRS SEO score must be **100**, with every **Speed & accessibility** check green (section 15).
- PageSpeed Insights 100 / 100 / 100 / 100 and Agentic Browsing 3/3, mobile and desktop: follow section 13.

## 9. Local SEO requirements

- Use real US, UK, Canadian or Australian cities and services in examples ("emergency plumber in Denver").
- For local-service topics, link the [Google Business Profile guide](/google-business-profile-optimization/) and mention reviews, categories and service areas.
- Mention local rules where they matter (state bar rules, state insurance departments, FINRA/SEC, ADA).
- Keep the SEMRS name, email and website identical everywhere (NAP consistency).

## 10. Categories (WordPress IDs)

Each category page has its own description, SEO title, meta description and focus keyword (Posts → Categories → Edit → SEMRS SEO). Category pages with no posts are noindexed automatically until the first post is published. Don't target a category's focus keyword in an article.

| ID | Category | Workbook sheet | Category focus keyword |
|---|---|---|---|
| 1 | Digital Marketing | Digital Marketing | small business marketing |
| 293 | SEO & AI Search | SEO & AI Search | seo and ai search |
| 26 | Local SEO | Local SEO | local seo |
| 27 | PPC & Paid Ads | PPC & Paid Ads | ppc advertising |
| 24 | Web Design & WordPress | Web Design & WordPress | wordpress website design |
| 294 | Content & Social Media | Content & Social Media | content and social media marketing |
| 296 | AI Marketing | AI Marketing | ai marketing |
| 292 | Marketing Costs & ROI | Marketing Costs & ROI | marketing costs |
| 25 | Finance & Insurance Marketing | Industry Marketing (Finance & Insurance) | financial services marketing |
| 298 | Legal & Healthcare Marketing | Industry Marketing (Legal & Health) | legal and healthcare marketing |
| 297 | Business Finance | Business Finance (loans, credit, merchant services) | small business finance |
| 299 | Business Insurance | Business Finance (keywords containing "insurance") | small business insurance |

The old `/category/industry-marketing/` URL redirects to Finance & Insurance Marketing.

## 11. Google and AdSense content rules

- Helpful, original, first-hand content; no thin, copied or mass-produced pages.
- Finance, legal, health and insurance (YMYL) articles need a qualified reviewer and a disclaimer.
- No ads on contact, quote, thank-you, pricing or sales pages. SEMRS Ads skips the paths listed under SEMRS → Ads → Excluded paths (services, pricing, contact, quote, thank-you, about, how we work, legal pages, portfolio, SEMRS Pro, My Licenses and others). **When you publish a new sales or conversion page, add its path there**: an ad on it costs conversions and PageSpeed points (the SEMRS Pro page went from 81 to 100 once excluded).
- Business finance articles (loans, credit cards, insurance) describe options and trade-offs; they never give personal financial advice and must disclose any affiliate relationship.

## 12. Publishing workflow

1. Pick the next article in the 3-Month Plan sheet; copy the article template sheet into `content-src/blog/articles/NN-slug.md`.
2. Write it to this guide; add the graphic to `graphics.mjs` and the photo to `blog-images.mjs`, then run it (free-stock photos get the SEMRS text stamp; generated images only if necessary).
3. Build and check (`build-blog.mjs` prints `ok`).
4. Upload to staging, set the featured image, check the SEMRS score (98+) with every "Speed & accessibility" check green, then a person approves it before it goes live.
5. **Scheduling rule (owner decision, 26 November 2026):** each checked batch is uploaded as **Scheduled** with its planned date and time, and the SEMRS Scheduler publishes it on time (Core 1.3.62+, with the server cron every 5 minutes and an hourly recheck that re-publishes any missed post and re-runs overdue site tasks). The owner can hold any post by switching it to Pending Review or Draft before its date. Posts may only link to posts that publish earlier. Check SEMRS → Content Calendar for the next post due and the last recheck. On publish, auto-indexing sends the URL to Bing and the other IndexNow engines straight away and updates the sitemap for Google.
6. After it goes live, run [PageSpeed Insights](https://pagespeed.web.dev/) on the URL (mobile and desktop) and meet the targets in section 13.
7. Indexing (section 14): the Posts and Pages lists show **Status** (published, live), **Index status** (Google's own verdict: Indexed, Waiting, Discovered, not crawled, Crawled, not indexed, Unknown to Google, noindex) and **Traffic** (Google clicks, impressions, position, 90 days). New pages appear in SEMRS → Index Status → **Request these today**; click Request indexing there, then Mark requested.
8. Share it with the one-click share buttons in the post's SEMRS SEO box (or the Content Calendar).
9. Mark it "Written" in the plan. Two weeks later, check its focus keyword in SEO → SEO Performance and its row in Index Status ("Live & indexed").

## 13. Speed, accessibility and dark mode (PageSpeed 100)

These rules apply to **every page and post** on semrs.com, not only articles. The SEMRS SEO box checks most of them automatically in its **Speed & accessibility** group.

**Targets (PageSpeed Insights, mobile and desktop). Strict: every new or changed page must meet them before it counts as done.** Set on 2026-10-31 from a full check of all 75 published pages with SEMRS Core 1.3.38:

| Page type | Performance | Accessibility, Best Practices, SEO | Agentic Browsing | CLS |
|---|---|---|---|---|
| Ad-free pages (home, services, pricing, about, contact, sales, legal, user manual, products, portfolio) | 100 mobile and desktop (measured: 100 on all 16 sales pages, 97–100 on legal and manual pages) | 100 | 3/3 | under 0.01 |
| Tool pages and tool hubs (ads on) | 98+ mobile, 97+ desktop (measured: 98–100 / 97–100) | 100 | 3/3 | under 0.01 |
| Blog articles (ads on) | 94+ mobile, 97+ desktop; most articles score 98–100 (measured average about 96 mobile) | 100 | 3/3 | under 0.01 |
| Noindex pages (thank-you, forms, My Licenses) | 99+ | 100, except SEO 63 from the noindex tag (expected) | 3/3 | under 0.01 |

**How to judge a score (mobile scores move a few points between runs):**
1. Run PageSpeed Insights on the live URL (not a URL with `?…`, which skips the page cache). If the page was just published or a plugin was just updated, open it once first so the cache is warm.
2. Below target? Run it again. One low run is test noise (the same page scored 88 and then 100 in the same session).
3. Below target on **two runs in a row** is a real problem: open the report and fix what it names before moving on.
4. The only accepted loss is the AdSense script on ad pages ("Reduce unused JavaScript" and "cache lifetimes" for `googlesyndication.com`). Anything else flagged (layout shift, image size, render-blocking file, unlabeled control, low contrast) must be fixed.
5. Local Lighthouse blocks ad scripts and shows 100 for ad pages; always judge on PageSpeed Insights.

**Layout: nothing may jump (Cumulative Layout Shift 0)**
- Every image has a `width` and `height` (WordPress adds them for Media Library images; never paste images by URL without them).
- Animated or typing text must not change the height of the page. The SEMRS Fancy Heading reserves the space of its longest word; don't build moving text any other way.
- Don't insert banners, notices or embeds above content after the page loads. Ads go only in the SEMRS ad slots, which reserve their space: a slot for another screen size never shows, and an empty ad keeps its space while it is on screen (SEMRS Core 1.3.23+). Never paste raw ad code into content.

**Images and media**
- WebP (or AVIF/SVG), sized to how they show: 1200 px wide at most for full-width images. Featured images under 100 KB, any image under 150 KB.
- **The featured image is the main image (it decides Largest Contentful Paint on phones).** Upload it at 1200 × 675 through the Media Library, never by URL, so WordPress makes the 768 px and 1116 px copies. Phones load the 768 px copy: keep it under 30 KB (the October 2026 articles are 10–26 KB).
- SEMRS Core (1.3.38+, "main image first") preloads the featured image in the exact size the theme shows, loads only that image straight away, and lets every image below it wait until the reader scrolls. Keep it working: one featured image per post, no second large image or slider above the first heading, and no image added to the top of the content with custom code.
- Don't add `preconnect`, `preload` or third-party script tags to content or Custom HTML blocks: an unused early connection takes bandwidth from the main image on slow phones.
- Measured result (PageSpeed mobile, 6 runs on 3 articles): average 92 → 95, lowest 88 → 94. On ad pages the AdSense script still costs a few points; that is expected (see the targets above).
- No GIFs. Use a still image or a short, muted video.
- Videos and maps are embedded with lazy loading (the default WordPress embed blocks do this).

**Structure that screen readers and AI agents understand**
- One H1 (the title); headings in order (H2 → H3 → H4), never skipping a level.
- Lists contain only list items. Don't put a role on a list item, and don't put `role="img"` on a figure that has a caption; put the role on the image or SVG inside.
- Every link and button has readable text (or an `aria-label` for icon-only buttons). No "click here".
- Every form field has a visible label, including sliders and other controls built by scripts (an unlabeled slider cost the Image Compressor tool its accessibility 100 and Agentic 3/3).

**Colour and dark mode**
- Use the theme's colours (block colour settings from the SEMRS palette). Don't type fixed light backgrounds such as `#fff`, `#f6f7f9` or `#fbf4e0` into blocks: they turn into light boxes with unreadable white text in dark mode.
- Text must stay readable in **both** light and dark mode, including on hover: links and outline buttons on blue bands are white, and button hovers use the theme's button hover colours.
- Check new pages in dark mode (moon icon in the header) before publishing.

**Scripts and caching (site setup, not per article)**
- No extra tracking or chat scripts in content. Third-party scripts (Google tags) load through Site Kit and are delayed until the visitor interacts.
- CSS and JS are versioned (`?ver=`) and cached for a year (the `# BEGIN SEMRS cache` block in `.htaccess`); images for four months. Keep that block when editing `.htaccess`.

## 14. Indexing and search engines (Google, Bing)

Site-wide settings, checked and set on 2026-10-28. Keep them this way; content work depends on them.

**SEMRS settings (already on)**

| Where | Setting | Why |
|---|---|---|
| SEO → Indexing & sitemap | XML sitemap `/wp-sitemap.xml` on; image and video sitemaps on (Sitemaps Pro) | Google and Bing find every page and image. The news sitemap stays off: it is only for Google News publishers. |
| SEO → Indexing & sitemap | Noindex tag, author and date archives; attachment pages redirect to their post | Thin duplicate pages stay out of the index (semrs.com has one author, so the author archive repeats the blog). |
| SEO → Indexing & sitemap | llms.txt on | AI assistants get a clean map of the important pages. |
| Index Status | Auto-indexing on | Every new, updated or deleted page goes to IndexNow (Bing, Yandex, Seznam, Naver) at once. |
| IndexNow | On, key file at the site root | Required by Bing for IndexNow. |
| Link Assistant | Automatic internal links on (focus keywords, 3 per page); broken link checker on | Internal links help pages get found and ranked; broken links waste crawl budget. |
| Speed | Page cache, deferred and delayed scripts, unused CSS removal, WebP images | Core Web Vitals are a ranking signal. |
| SEO Performance | Daily rank tracking of every focus keyword, Search Console data via Site Kit | Shows what ranks and what needs work. |

**Google**
- Search Console is connected through Site Kit (verified). SEMRS submitted `/wp-sitemap.xml`, `/sitemap-images.xml` and `/sitemap-videos.xml` on 2026-10-29 (they had never been submitted, which is why 13 pages were "Unknown to Google"). It re-submits missing sitemaps daily and after every publish (at most every 6 hours); Index Status shows when Google last read each one.
- Index Status asks Google about every page daily (Search Console URL Inspection through Site Kit), so each page's status is Google's own verdict, with the last crawl date.
- Google does not use IndexNow and has no public "request indexing" API (the Indexing API is only for job postings and livestreams). Use **Request these today** in Index Status: the 10 pages that most need a request, within Search Console's daily limit.
- "Crawled, not indexed" pages, and any page not indexed after four weeks, need more internal links from indexed pages and a content check (unique, helpful, not thin).

**Bing**
- Bing Webmaster Tools: sign in with the site owner's account and choose **Import from Google Search Console** (fastest), or paste Bing's verification code in SEO → Social, verification & breadcrumbs → Bing verification code. Then submit `https://semrs.com/wp-sitemap.xml`.
- Bing also reads IndexNow, which SEMRS sends automatically.

**Still to fill in (only with real details)**
- SEO → Business: phone, street address, city and country, only if SEMRS has a real public address (never a virtual office).
- SEO → Default share image (1200 × 630) for pages without a featured image.
- AI SEO: an API key of your own (Claude, OpenAI or Gemini) if you want AI-written titles and descriptions; a person always reviews them.

## 15. The 100-score checklist (strict, every article and page)

These are the exact checks SEMRS Core scores (`modules/seo/analysis.php`). Meet all of them and the page scores 100; `build-blog.mjs` prints `FIX …` for any that fail. Never reach a number by stuffing keywords: use synonyms, and let the topic name carry the keyword.

**Keyword (one specific focus keyword per URL)**
- In the slug, the SEO title (near the start), the meta description, the first 10% of the text, and at least one H2/H3.
- Density 0.5–2.5%. The table of contents repeats every H2, so headings that contain the keyword count twice: keep it in one or two headings, not all of them.

**Title and description**
- SEO title 30–60 characters with: the keyword near the start, a **number** (a real count, or the year), a **sentiment word** (easy, simple, smart, honest, real, helpful, avoid, mistakes…) and a **power word** (guide, simple, practical, essential, step-by-step, smart…). Only words that are true for the page: no "proven", "best" or "ultimate" without proof.
- Meta description 120–160 characters, with the keyword, saying what the reader gets.

**Content**
- Posts 600+ words to score (pillar articles 1,500+), pages 300+. House rule for new articles: 1,500–2,000 words, with supporting and related keywords used as section 5 describes. One H1 (the title; full-width pages carry their own single H1), headings in order, a subheading at least every 350 words.
- No more than 25% of sentences over 25 words, paragraphs under 120 words, Flesch reading ease 50+.
- A **collapsed table of contents** on anything over 600 words with 3+ H2 (`build-blog.mjs` adds it after the summary graphic; on pages, add the SEMRS Table of Contents block with "Start closed").

**Images and graphics**
- Posts need **2+** images or graphics; pages need 1+. The featured image does not count, because it sits outside the content.
- At least one image alt text or graphic label names the topic, which naturally contains the keyword (for example "Google Ads cost at a glance").
- The easy way: a **summary graphic** after Key takeaways, written as `[glance: Topic at a glance | point | point | point | point]`. It is a light inline SVG in theme colors, with no file to load, so PageSpeed is unaffected. Points come from the article itself, each under about 30 characters.
- A featured image is always set (share cards). It is the page's main image: 1200 × 675 WebP from the Media Library, phone copy (768 px) under 30 KB, and nothing large above the first heading, so it loads first (section 13). Free-stock photos carry the plain-text SEMRS stamp, never the logo.

**Links**
- 3–5 internal links, plus **at least one outside link to an official source** (Google, government, regulator, standards body). Check that the URL opens before you use it.

**Before and after publishing**
1. `node content-src/blog/build-blog.mjs` prints `ok` for the article.
2. After upload, the SEMRS SEO box shows **100**, with every Speed & accessibility check green.
3. PageSpeed Insights meets the section 13 targets on mobile and desktop: 100 on ad-free pages, 98+ on tools, 94+ on articles, and 100 for Accessibility, Best Practices and SEO everywhere. Below target on two runs in a row means fix it before moving on.
4. If you change a live page's text, copy the change back into its source file (`content-src/…`) the same day, so a rebuild never undoes it.
