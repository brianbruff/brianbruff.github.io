---
title: "How SEO Works Now: Lessons From Rebuilding One Small Shop's Site"
date: "2026-12-29"
category: "Web & APIs"
tags: ["seo", "aeo", "structured data", "sitemaps", "web design"]
description: "A practical guide to SEO today: page structure, canonical links, sitemaps, structured data and AI search. Then a case study: 21 Google searches comparing a small shop's own site with a rebuilt version, including the ones the rebuild lost."
---

I recently built a new version of a small shop's website as an exercise, to learn what makes a difference in search today. The shop already had a perfectly good site. For a few days both were online, so I could run the same Google searches against each and compare.

I'm not naming the shop, and I've left out details that would identify it. The code samples use a made-up garden centre. The numbers are real.

First, how SEO works and what I did. Then the results, including the searches where the original site won.

## What a search engine has to do

A search engine has three jobs, and most SEO work helps with one of them:

1. **Find your pages.** It follows links and reads sitemaps.
2. **Understand them.** It works out what each page is about, and which addresses are copies of the same page.
3. **Choose between them.** It decides which page best answers a search, out of everything on the web.

You have a lot of control over the first two. The third also depends on things you can't add in an afternoon, such as reputation, links from other sites and how long you've been around.

## 1. Give each thing its own page

Google ranks pages, so if you want to be found for something, it helps to have a page about it.

Many small sites list a whole department on one page, with a section for each product type. It's a sensible layout, and it's easy to maintain. But someone searching for "greenhouse heaters" is then competing for attention with everything else on that page.

In my version, every product type got its own page with:

- a title and one main heading that say what the page is about
- a sentence or two on what the product is for
- the brands in stock
- links to related products and back to the department

That took the number of pages linked from the home page from 23 to 55. More pages aren't better in themselves. Fifty near-empty pages would be worse than ten good ones, so only split a page where a customer would look for that thing by name.

## 2. Say which address is the real one

The same page can often be reached at several addresses. Filters, tracking codes and trailing slashes all create new ones. A canonical link tells search engines which address you'd like them to use:

```text
<link rel="canonical" href="https://example.com/heating/greenhouse-heaters.html">
```

I got this wrong at first. Links that preselected a brand had created 70 extra addresses for pages that already existed, and I had no canonical links. The shop's own site did.

Google treats the tag as a strong signal, not an order, and may still [choose a different address](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

## 3. Publish a sitemap

A sitemap is a list of the pages you want found:

```text
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/heating/greenhouse-heaters.html</loc>
    <lastmod>2026-12-20</lastmod>
  </url>
</urlset>
```

A few things are worth knowing:

- **Generate it from the same data as the pages**, so it can't go out of date.
- **Skip `<priority>` and `<changefreq>`.** [Google ignores both](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). It uses `<lastmod>` only if the dates prove accurate.
- **Submit it in Search Console**, which also tells you about any errors.

A sitemap helps pages get found. It doesn't make them rank.

## 4. Label the facts with structured data

People can spot an address or opening hours at a glance. Structured data gives machines the same facts in a fixed format, usually as JSON-LD inside a `<script type="application/ld+json">` tag:

```json
{
  "@context": "https://schema.org",
  "@type": "GardenStore",
  "name": "Example Garden Centre",
  "url": "https://example.com/",
  "telephone": "+353 1 555 0100",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1 Main Street",
    "addressLocality": "Exampletown",
    "addressCountry": "IE"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  }]
}
```

For a local business, Google [requires only the name and address](https://developers.google.com/search/docs/appearance/structured-data/local-business), but suggests adding more. I also marked up the breadcrumbs, which show where a page sits in the site.

Only label facts that people can see on the page. And don't expect too much: Google doesn't promise to show any of it. I added FAQ markup too, but Google [stopped showing FAQ results](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/) in May 2026. The questions and answers are still useful to customers. The markup now does very little.

## 5. Get the basics right

- **Return a real 404 for missing pages.** If a wrong address shows a normal page instead, search engines can mistake it for a real one.
- **Keep pages light.** The home page files went from 2.5 MB to 0.7 MB, mostly helpful to people on phones.
- **Describe your images** in the alt text.
- **Add sharing tags**, so a link sent on WhatsApp has a title and a picture. They're for people, not rankings.

## What about AI search?

You'll see this called AEO, for answer engine optimisation: getting assistants and AI answers to use your content.

For Google, there's little extra to do. [Its guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says you don't need special files or markup to appear in its AI features. It does say your site must be included in those features in Search Console, so check that setting.

I also added an `llms.txt` file, a plain-text summary of the site for AI tools. Google says it ignores these files. Other services may read them, so I'd call it optional.

What helps is what helps everyone: put the answers on the page in plain words. Where are you? When are you open? Which brands do you stock? Do you do repairs?

## How the two sites compared

On 28 December 2026, I ran 21 searches on both sites, using signed-out Google results for Ireland and leaving out map listings. Eighteen were for products and services, and three were for the shop's name.

**The rebuilt site reached page one for 11 of the 18 product and service searches. The original reached it for 8.** The type of search mattered more than the totals:

| Type of search | Searches | Original on page one | Rebuild on page one | Placed higher |
|---|:---:|:---:|:---:|---|
| Product + county | 9 | 2 | 5 | Rebuild in all 5 |
| Brand + product + county | 5 | 3 | 3 | 2 each |
| Product or service + town | 4 | 3 | 3 | Original in all 3 |
| The shop's name | 3 | 3 | 0 | Original in all 3 |

Neither site reached page one for the other six.

**Where the rebuild did well.** Searches for a specific type of product were its best group. For one product it was first where the original was fifth, and for another it was third where the original was ninth. These were the searches where it had a page on exactly that subject.

**Where the original did well.** It came first every time for the shop's name, and it was ahead on every search that named the town, when either site appeared. In the seven product and service searches where both reached page one, it placed higher in four. People know that site, and so does Google. My changes didn't alter that.

**Where neither did well.** Most of the six misses were everyday products that plenty of bigger retailers sell. I suspect no amount of tagging fixes that.

### What this doesn't prove

- **It's one snapshot**, taken while both sites were live. Rankings change by day and by location, and my version is now offline, so the same searches will look different today.
- **I changed many things at once.** Separate pages look like the biggest factor, but I can't isolate them from the rest.
- **The conditions weren't equal.** The rebuild was only days old, but it sat on my own long-established domain.
- **I didn't test AI assistants**, so I can't say whether either site gets mentioned more.

I took my version down after the test. Two sites for one business is fine for a short test, but it would confuse customers.

## What I'd do again

1. **Start with structure.** Give each thing people search for its own useful page.
2. **Review SEO as a separate job.** I built my version with an AI coding tool. It looked good, but had no canonical links, sitemap, structured data or sharing tags until I asked for a review.
3. **Look at what the current site does well.** This one had things mine was missing, and a reputation I couldn't copy.
4. **Improve the site you have, if you can.** The best result here would be the original's name and history combined with the rebuild's product pages.
5. **Add what only you know.** Which size suits which job? What does a service cost? No tool can write that for you, and it's what Google's guide asks for too: content people can't get everywhere else.
6. **Measure before and after.** Write down 20 searches your customers would make, check them signed out, and check again a month later.

None of this is a trick. Most of it is making a site clear enough that a stranger, or a machine, can tell what you do and where to find it.
