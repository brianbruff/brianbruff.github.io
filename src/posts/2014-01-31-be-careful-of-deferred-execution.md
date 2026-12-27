---
title: "Be careful of deferred execution"
date: "2014-01-31"
category: ".NET & C#"
tags: ["linq", "java", "performance"]
---

Take the following code, if you have ReSharper installed you’ll be warned that there is possible multiple enumeration of your IEnumerable, this means that Select will be repeated twice for everything in the array. ![C# code calling Count twice on a deferred Select, with a warning about possible multiple enumeration](/images/blog/image_thumb_292.png)

## ToArray()

One solution is to enumerate once and immediately after the select by calling .ToArray. ![The same query with ToArray added, so it is enumerated only once](/images/blog/image_thumb_293.png)

### Guava / Java

It’s not just C# that you need to be careful with, take the Google Java library Guava.

![Guava Collections2.transform call whose size is read twice, transforming lazily](/images/blog/image_thumb_294.png) We don’t get the same nice warning in IntelliJ* yet the solution in this case is much the same.

![The Guava transform wrapped in ImmutableList.copyOf so it runs only once](/images/blog/image_thumb_295.png)

#### *IntelliJ

If you’re from a MS background like me and doing any Java, then do yourself a favour and use IntelliJ, it’s much easier to use.
