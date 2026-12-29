---
title: "How SEO Works Now: A Practical Case Study"
date: "2026-12-29"
category: "Web & APIs"
tags: ["seo", "aeo", "structured data", "sitemaps", "ai agents"]
description: "I built a second version of an established website and ran the same Google searches against both. What made the difference, what didn't, and the scheduled agent that did most of the SEO work."
---

I took a well-made, established website and built a second version of it around current SEO advice. Then I ran the same Google searches against both. Here's what I learned.

## Every product needs its own address

The original grouped its products on a few long pages, and each menu link jumped to a section:

```text
/heating#greenhouse-heaters
/heating#patio-heaters
/heating#propagators
```

That's a common pattern, and it works fine for visitors. But Google [generally ignores everything after the `#`](https://developers.google.com/search/docs/crawling-indexing/url-structure), so those three links are one page to a search engine. No product has a page of its own to rank.

In my version, each product type got a real page:

```text
/heating/greenhouse-heaters
/heating/patio-heaters
/heating/propagators
```

I think this mattered more than anything else I changed.

## The rest of the checklist

- **Sitemap:** a list of every page, so search engines can find them all.
- **Structured data:** the name, address and opening hours in a format machines can read.
- **Canonical links:** these tell Google which address to use when a page has several.
- **One clear heading per page**, and a real 404 for pages that don't exist.
- **A lighter home page:** 0.7 MB, down from 2.5 MB.

## Answering the AI assistants

People now ask assistants like ChatGPT as well as searching Google. Getting your site used in those answers is called AEO, or answer engine optimisation.

For the new version, I added a short list of questions and answers in plain words:

- Where are you, and when are you open?
- What do you sell, and which brands?
- Do you service what you sell?
- How do I get a price?

An assistant can lift a clear answer straight from the page, and customers find it useful too. You don't need special files or markup for Google's AI features, [according to its own guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

I also tried it out with a few different AI agents, and the new version gave good results every time. That was an informal check, separate from the Google searches below.

## An agent did most of it

I didn't have to do much of the SEO myself. I have an SEO agent that runs on a schedule. It:

1. scans my GitHub for repositories with Pages enabled
2. checks each site for SEO problems
3. opens a pull request with the fixes
4. reviews the pull request, and approves it automatically if it's good enough
5. once it's approved, submits the site to Google and Bing, so I don't have to do it by hand

<div class="figure">
<figure>
<svg viewBox="0 0 440 506" style="max-width:440px;margin:0 auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow of the SEO agent, top to bottom. It runs on a schedule, scans my GitHub for repositories with Pages on, checks each site, opens a pull request with the fixes, and reviews it. If it is good enough, the agent approves it automatically and submits the site to Google and Bing. If not, the pull request stays open. The whole flow repeats on the next scheduled run.">
  <defs>
    <marker id="seo-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#b26a3c"/></marker>
  </defs>
  <rect x="60" y="4" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="25" text-anchor="middle">Runs on a schedule</text>
  <text class="f-note" x="175" y="43" text-anchor="middle">no one has to remember</text>
  <line x1="175" y1="54" x2="175" y2="77" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="78" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="99" text-anchor="middle">Scans my GitHub</text>
  <text class="f-note" x="175" y="117" text-anchor="middle">repositories with Pages on</text>
  <line x1="175" y1="128" x2="175" y2="151" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="152" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="173" text-anchor="middle">Checks each site</text>
  <text class="f-note" x="175" y="191" text-anchor="middle">sitemap, headings, links…</text>
  <line x1="175" y1="202" x2="175" y2="225" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="226" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="247" text-anchor="middle">Opens a pull request</text>
  <text class="f-note" x="175" y="265" text-anchor="middle">with the fixes</text>
  <line x1="175" y1="276" x2="175" y2="299" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="300" width="230" height="50" fill="#26180f" stroke="#e39b4a" stroke-width="1"/>
  <text class="f-node" x="175" y="321" text-anchor="middle">Reviews it</text>
  <text class="f-note" x="175" y="339" text-anchor="middle">is it good enough?</text>
  <line x1="175" y1="350" x2="175" y2="373" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="374" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="395" text-anchor="middle">Approves it</text>
  <text class="f-note" x="175" y="413" text-anchor="middle">automatically</text>
  <line x1="175" y1="424" x2="175" y2="447" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <rect x="60" y="448" width="230" height="50" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="175" y="469" text-anchor="middle">Submits the site</text>
  <text class="f-note" x="175" y="487" text-anchor="middle">to Google and Bing</text>
  <text class="f-note f-warm" x="185" y="366">yes</text>
  <line x1="290" y1="325" x2="337" y2="325" stroke="#b26a3c" stroke-width="1" marker-end="url(#seo-a)"/>
  <text class="f-note f-warm" x="306" y="318">no</text>
  <text class="f-note" x="344" y="322">pull request</text>
  <text class="f-note" x="344" y="337">stays open</text>
  <path d="M60 473 H24 V29 H59" fill="none" stroke="#b26a3c" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#seo-a)"/>
  <text class="f-note" x="15" y="251" text-anchor="middle" transform="rotate(-90 15 251)">next scheduled run</text>
</svg>
<figcaption>The SEO agent, from schedule to submission.</figcaption>
</figure>
</div>

Checklist work suits an agent well. It's easy to forget and easy to verify, and it needs doing again every time a site changes.

## The results

I ran 21 searches in December 2026. This is how often each site reached page one of Google:

| Type of search | Original | New version |
|---|:---:|:---:|
| Products and services (18) | 8 | **11** |
| Business name (3) | **3** | 0 |

Here is every search that put at least one of the sites on page one, with the position each reached. A dash means not on page one. The positions are real, but the product names have been changed to preserve anonymity.

| Search | Original | New version |
|---|:---:|:---:|
| greenhouse heaters + county | 5 | **1** |
| pond pumps + county | – | **2** |
| garden sheds + county + brand | 6 | **3** |
| bird feeders + county | 9 | **3** |
| cold frames + county | – | **4** |
| compost bins + county | – | **6** |
| water butts + county + brand | – | **7** |
| garden centre + town | **2** | 4 |
| patio heaters + brand + county | **2** | 4 |
| garden furniture + town | **3** | 7 |
| tool repairs + town | **3** | 8 |
| compost bin + brand + county | **9** | – |
| business name | **1** | – |
| business name + town | **1** | – |
| business name + county | **1** | – |

Neither site reached page one for the other six searches.

The new version did best on searches for a specific product, where it now had a page to match. The original came first every time for the business name, and stayed ahead on searches that named the town. You can't add that kind of reputation with a sitemap.

It's one snapshot, and I changed several things at once, so treat it as a clue and not proof. My version is offline again now.

## What I'd take from it

- Give everything people search for its own page, with its own address.
- Let an agent handle the checklist.
- Spend your own time on what only you know about your products.
