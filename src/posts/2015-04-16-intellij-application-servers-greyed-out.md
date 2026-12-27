---
title: "IntelliJ Application Servers Greyed Out"
date: "2015-04-16"
category: "Java & JVM"
tags: ["visual studio", "jboss"]
---

If you ever come across the problem of the IntelliJ Application Servers menu greyed out like this:

![IntelliJ View menu, Tool Windows list, with Application Servers greyed out](/images/image_thumb_365.png)  

This is simply because you need at least one Run Configuration.

I’m using JBoss just now so here’s what I do to add a run config:

![IntelliJ run configuration drop-down with Edit Configurations highlighted](/images/image_thumb_366.png)  

![Add New Configuration list with JBoss Server and Local selected](/images/image_thumb_367.png)  

![Run/Debug Configurations dialog for a local JBoss EAP 6 server](/images/image_thumb_368.png)   

Once this is done you can now see your application servers tools window menu item becomes enabled.

![Tool Windows menu with Application Servers now enabled](/images/image_thumb_369.png) | ![Application Servers tool window listing the local JBoss EAP 6 server](/images/image_thumb_370.png)  
---|---
