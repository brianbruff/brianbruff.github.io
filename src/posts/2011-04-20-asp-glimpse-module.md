---
title: "ASP Glimpse Module"
date: "2011-04-20"
category: "Tooling & Craft"
tags: ["visual studio", "nuget", "asp.net mvc"]
---

Now there’s a pretty sweet way of looking at what’s happening on your server, I’ve picked this tip up from watching Scott Hanselman’s MS Stack Of Love (recommended watch) @ MIX11 this year.

Here’s how (pardon the screenshot file sizes as usual...)

1) Create an application

![New ASP.NET MVC 3 Project dialog with the Internet Application template and Razor engine](/images/blog/image_thumb_42.png)

2) Add a package

![Project context menu with Add Library Package Reference highlighted](/images/blog/image_thumb_43.png)

3) Search online for glimpse and install

![NuGet search results showing the Glimpse package](/images/blog/image_thumb_44.png)

4) Add at least one Trace to demo an additional Glimpse feature

![HomeController Index action writing a message with Trace.TraceInformation](/images/blog/image_thumb_45.png)

5) Fire up your app and go to /Glimpse/Config, and Turn Glimpse On

![Glimpse configuration page with the Turn Glimpse On button](/images/blog/image_thumb_46.png)

6) Click on the beady little eye on the bottom right corner of your webpage

![MVC home page with the Glimpse eye icon in the bottom right corner](/images/blog/image_thumb_47.png)

7) Voilà

![Glimpse panel open below the MVC home page, with the Trace tab showing the home controller message](/images/blog/image_thumb_48.png)
