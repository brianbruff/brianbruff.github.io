---
title: "I Let AI Rebuild a Local Shop's Website. Now It Has to Outrank the Original"
date: "2026-12-24"
category: "AI & Agents"
tags: ["ai agents", "seo", "aeo", "web design", "structured data", "llms.txt"]
description: "AI redesigned a farm machinery shop's website, then audited its own SEO and found plenty missing. Both sites are now live, and I want to see which one Google and the AI assistants prefer."
---

Mervyn Shorten has been selling farm machinery in Croom, Co. Limerick since 1979. The shop has [a website](https://mervynshorten.ie/), and it does its job: you can see what they stock, find the phone number and ring them.

I wanted to know how much better AI could make it. That meant the design, but also the parts you can't see: how Google reads the site, and how assistants like ChatGPT read it.

So there are now two versions. The original is still the shop's real website. [Mine](https://briankeating.net/mervynshorten.ie/) is a redesign concept, and I've left it open to search engines on purpose. I want to see if it can win.

## What I wanted to fix

I used Claude Code, with a few design skills I already had installed, and started by pointing it at the existing site. Three things bothered me about the original:

- **It was hard to find things.** Every type of farm machine sits on one long page, and there's no search.
- **It was easy to get stranded.** Click "Slurry Tanks" in the menu and you land halfway down a mostly white page. The menu has scrolled out of sight. If you clicked the wrong thing by mistake, there's nothing at the top of the screen to click instead.
- **It looked a little basic.** Fair enough for a local shop, but there was room to do better.

## The redesign

![The original home page, with a Christmas banner above a short introduction to the shop](/images/shop-redesign-before.jpg)

![The redesigned home page, with a search box and the four departments shown side by side](/images/shop-redesign-after.jpg)

The new home page puts the stock first. There's a search box at the top, and all four departments are visible on a laptop without scrolling. The menu stays on screen wherever you are, so a wrong click costs you one more click.

The biggest change is the structure. Each type of machine now has its own page, so there's one for slurry tanks, one for hedge cutters and one for ride-on lawnmowers.

I did that for the customers, but much of the SEO improvement came from it too. Someone looking for "slurry tanks Limerick" can now land on a page about slurry tanks. A site that's easier for people to find their way around is usually easier for Google as well.

| | Original | Redesign |
|---|---|---|
| Pages | 23 | 54 |
| Pages with no main heading | 17 | 0 |
| Home page on mobile | 2.5 MB | 1.5 MB |
| Farm machinery page on mobile | 3.8 MB | 1.3 MB |

### On a phone

The gap is widest on a phone, where the original struggles most. (The phone is a mock-up, but the screenshots are real.)

![The two home pages on a phone. The original shows a Christmas banner and an introduction. The redesign shows a phone number, a search box and a list of farm machinery](/images/shop-redesign-mobile-home.jpg)

The original opens with a banner and an introduction, the stock doesn't start until near the bottom of the screen, and the page slides sideways because it's slightly too wide. The redesign opens with the phone number, a search box and the full list of farm machinery.

![Slurry tanks on a phone. The original shows a photo partway down a long page with no menu. The redesign has its own slurry tanks page, with a menu at the top and buttons along the bottom](/images/shop-redesign-mobile-slurry-tanks.jpg)

This is the stranded problem at its worst. On the original, slurry tanks are about five screens down the farm machinery page, and the menu is long gone by the time you reach them. On the redesign they have their own page, and Browse, Search, Call and Directions stay at the bottom of the screen.

## Looking better wasn't enough

Structure only gets you so far. When I asked Claude Code to review the SEO of both sites, the redesign came out ahead on structure but was missing some basics:

- **No canonical tags.** Links that preselect a brand had created 70 extra addresses for pages that already existed. Nothing told Google which address was the real one.
- **No sitemap.** Google had no list of the pages.
- **No business data.** The address and opening hours were there for people to read, but not in the structured format search engines look for.
- **No sharing tags.** A link sent on WhatsApp had no picture or description set.

The original site had two of those four, the canonical tags and the sharing tags. My good-looking new version had gone backwards.

None of this shows up when you look at the page, and I only found it because I asked. If you use AI to redesign a site, make the SEO review a separate job. "Make it better" gets you a better-looking site.

## Then came AEO

AEO is answer engine optimisation. SEO helps people find your page. AEO helps an assistant answer a question using your page, and ideally name you when it does.

It isn't a separate system. Assistants lean heavily on search indexes and their own crawlers, so good SEO is still the foundation. On top of that, there were four jobs:

1. **Checked the door was open.** The site answers requests that identify themselves as the main AI crawlers, and the content loads without JavaScript.
2. **Answered real questions in plain words.** Where is the shop? When is it open? Which brands are in stock? Do they service machines?
3. **Labelled the facts.** The name, address, phone number, opening hours and departments are all in structured data.
4. **Added an `llms.txt` file.** It's a plain-text summary of the site for AI tools. Support for it is patchy, so I'd call it a cheap bet and nothing more.

## What AI couldn't do

**It couldn't know what the shop knows.** The product pages are still thin. Which slurry tank suits a small farm? What sizes are in the yard? What does a service cost? Those answers would probably help more than any tag, and only Mervyn and his team have them. The AI could have made something up, which is exactly why the rule was to use only facts already on the site.

**It couldn't make the decisions.** Its advice was to hide my version from Google until launch, so customers wouldn't find two sites for one shop. That's sensible advice for a normal project. This is an experiment, so I overruled it.

**It couldn't make Google care.** The original has the shop's own domain and a head start. Google may decide the two sites are near-duplicates and favour the older one, however tidy my tags are.

## The experiment

Both sites are live, and I'll be watching three things:

- **Does Google find it?** That could take a few days or a couple of weeks.
- **Does it rank?** I'm more interested in searches like "slurry tanks Limerick" than in the shop's name. This one could take months.
- **Do the assistants mention it?** I'll ask a few of them where to buy a slurry tank near Croom, and see which site they use.

It isn't a perfectly fair test. This post links to my version, and links help. But a new site on a borrowed address needs some way to be discovered.

I'll write a follow-up with the results, including if the original wins. If it does, that's worth knowing too: AI can rebuild a website quickly, but it can't rebuild the years of trust behind the old one.

If you're in Croom and need a slurry tank, skip both websites and ring Mervyn.
