---
title: "Using jQuery UI Autocomplete"
date: "2012-03-21"
category: "Front-end & JavaScript"
tags: ["jquery", "asp.net mvc"]
---

Hi all, here’s an example of how to use jQuery UI Autocomplete in ASP MVC3.

The sample app I will show actually connects to a work related webservice, but you could use any repository you so wish.

## Steps

### Create a MVC3 application

### Add jQuery UI (use nuget) 

![References context menu with Manage NuGet Packages highlighted](/images/blog/image_thumb_166.png)

![NuGet package list with jQuery UI (Combined Library) selected](/images/blog/image_thumb_167.png)

### Create your UX

I just added the following to my Home/Index.cshtml view

![Razor form with a text input whose id is uris](/images/blog/image_thumb_168.png)

### Add a new script to your scripts folder

![jQuery autocomplete on #uris with /Home/GetModels as its source and a minimum length of 3](/images/blog/image_thumb_169.png)

Here you can see that on the page load, I wrap my input “#uris” and call the jQuery UI auto complete on it.

I set the source to /Home/GetModels i.e. the GetModels function on the HomeController.cs

### Add the GetModels function (click to enlarge)

![HomeController with a GetModels action that searches by term and returns JSON](/images/blog/image_thumb_172.png)

Here you can see that I’m just using a webservice to search for entities called modelUris (just strings) and I return the first 10 matches.

For testing you could just use:

return Json(new string[] {“one”, “two”}, JsonRequestBehavior.AllowGet);

### Here’s what it looks like

![Autocomplete list of matching models after typing ecb](/images/blog/image_thumb_171.png)
