---
title: "Why I love the Task library"
date: "2011-08-10"
category: ".NET & C#"
tags: ["async", "concurrency", "wpf"]
---

Ok, forget about mvvm, that’s not the point of this quick post…

![WPF click handler that builds a list on a background task and binds it in ContinueWith on the UI thread](/images/blog/image_thumb_78.png)

Have a look at that, ain’t it a thing of beauty!?

No more having to get back onto the gui thread, even webforms people have to do it with Control.Invoke   
(or sync context).

Parallel task library rocks.
