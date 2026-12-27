---
title: "The lazy singleton pattern revisited."
date: "2012-10-30"
category: ".NET & C#"
tags: ["design patterns", "concurrency"]
---

If you want to get a feel for the singleton pattern in C# one of the best resources I always revisit is on Jon Skeet’s (@jonskeet) website [http://www.yoda.arachsys.com/csharp/singleton.html](http://www.yoda.arachsys.com/csharp/singleton.html)

I encourage you to read the above article to appreciate the little intricacies of requiring static constructor, BeforeFieldInit, volatile etc.

However: If you just want the easiest lazy evaluation solution in .NET 4+, then you’ve come to the right place.

![C# LazySingleton class that holds its instance in a static Lazy field](/images/blog/image_thumb_230.png)

Lazy guarantees thread-safe lazy construction.

## UPDATE: 

If I’d followed Jon’s notice, at the top of the page I linked to, I would have seen the post is now located [here](http://csharpindepth.com/Articles/General/Singleton.aspx) and moreover, he covers the Lazy approach there.
