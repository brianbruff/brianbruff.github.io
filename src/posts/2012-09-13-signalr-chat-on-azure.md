---
title: "SignalR chat on Azure"
date: "2012-09-13"
category: "Web & APIs"
tags: ["web api", "asp.net mvc", "azure"]
---

At lunch today I created a little fun website and it only took about 15 minutes (as you can plainly see from the styling).

## Technologies

### The technologies involved were

  * ### Azure (website)

  * ### SignalR

  * ### ASP MVC 4

  * ### .NET 4 (because at the time of writing Azure doesn’t support .NET 4.5 not that I need it).

Let me explain how I did it, the reason I did it was simple, I was sick to death of seeing all these posts on **SignalR** without actually having used it. **ASP MVC** is my choice of web tech these days so that was a foregone conclusion, and **Azure** has provided 10 free **Azure websites** for these sort of sites. Here we see the main page with an educational video   
![Man Flu Anonymous home page with an embedded video](/images/blog/image_thumb_219.png)   
  
Here we see a test with two local browsers
![Two browser windows side by side, both showing the broadcast message Test](/images/blog/image_thumb_220.png)

Step 1. Create an ASP MVC4 Web internet web application, add a Chat controller. Add a view for the Index method.
![Index view with a message box, a broadcast button and the SignalR script references](/images/blog/image_thumb_221.png)

Step 2. Import the SignalR package
![NuGet package manager with the SignalR package installed](/images/blog/image_thumb_222.png)

Step 3. Add the following class to your project.
![Chat hub class whose Send method passes the message to all clients](/images/blog/image_thumb_223.png)

Step 4. Add the following JavaScript to your project.

![Chat.js, which appends incoming messages to the page and sends new ones to the hub](/images/blog/image_thumb_224.png)

Step 5. Check it out for yourself, [www.manfluanonymous.com](http://www.manfluanonymous.com).

I left it running earlier and these are the messages that people entered over the last few hours.

![Man Flu Anonymous chat page listing messages from visitors](/images/blog/image_thumb_225.png)

Disclaimer: I copied the SignalR code from someone on the net, if I could remember who I’d give credit.
