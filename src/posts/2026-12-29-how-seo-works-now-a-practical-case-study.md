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

For AI search, [Google's advice](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) is much the same. It needs no special files or markup.

## An agent did most of it

I didn't have to do much of the SEO myself. I have an SEO agent that runs on a schedule. It:

1. scans my GitHub for repositories with Pages enabled
2. checks each site for SEO problems
3. opens a pull request with the fixes
4. reviews the pull request, and approves it automatically if it's good enough
5. once it's approved, submits the site to Google and Bing, so I don't have to do it by hand

Checklist work suits an agent well. It's easy to forget and easy to verify, and it needs doing again every time a site changes.

## The results

I ran 21 searches in December 2026. This is how often each site reached page one of Google:

| Type of search | Original | New version |
|---|:---:|:---:|
| Products and services (18) | 8 | **11** |
| Business name (3) | **3** | 0 |

The new version did best on searches for a specific product, where it now had a page to match. The original came first every time for the business name, and stayed ahead on searches that named the town. You can't add that kind of reputation with a sitemap.

It's one snapshot, and I changed several things at once, so treat it as a clue and not proof. My version is offline again now.

## What I'd take from it

- Give everything people search for its own page, with its own address.
- Let an agent handle the checklist.
- Spend your own time on what only you know about your products.
