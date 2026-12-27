---
title: "Charts in MVC3"
date: "2011-07-04"
category: "Web & APIs"
tags: ["asp.net mvc", "charts"]
---

So you want to draw a chart in MVC and don’t know where to start?

Step 1) Create a new MVC3 project

Step 2) Open NuGet and add a library reference to “microsoft-web-helpers”

![References context menu with Add Library Package Reference highlighted](/images/blog/image_thumb_64.png)

![NuGet package list with microsoft-web-helpers selected](/images/blog/image_thumb_65.png)

Step 3) Change your action method to create a new chart and write it to the response stream

![Index action creating a pie chart of ages with the Chart helper and writing it to the response](/images/blog/image_thumb_66.png)

Result)

![Browser showing the pie chart of ages, with Brian and Dee the largest slices](/images/blog/image_thumb_67.png)

Step Additional)

You could return a partial view and even call it from Ajax if you wanted, you could just return JSON and use a client side vector graphics library.   
Or you could create your own HTML helpers / function to make life easier. (many ways to skin a cat). 
