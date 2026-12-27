---
title: "DRY out your MVC Views"
date: "2011-02-09"
category: "Web & APIs"
tags: ["asp.net mvc", "design patterns"]
---

For those of you that don’t know DRY: Don’t Repeat Yourself.

Take the following two screens.

![Vendor edit page with name and description fields and a Save button](/images/blog/image_thumb_10.png)

![Vendor create page with empty name and description fields and a Create button](/images/blog/image_thumb_11.png)

They are nearly identical.

MVC3/Razor provides two ways to make things DRYer.

1) Layouts (same as ASP.NET master pages, not covered in this post)

2) Partial views 

Here’s how.

![Create.cshtml calling @Html.Partial("EditPartial") inside the form](/images/blog/image_thumb_12.png)

###### Shows the create page, using the Html.Partial extension method

![Edit.cshtml calling the same @Html.Partial("EditPartial") with a hidden Id field](/images/blog/image_thumb_13.png)

###### Shows the edit page, using the Html.Partial extension method on the same partial view as well

![EditPartial.cshtml with the label, editor and validation helpers for Name and Description](/images/blog/image_thumb_14.png)

###### Shows the partial view that gets injected (for want of a better word) into the two views shown previously.
