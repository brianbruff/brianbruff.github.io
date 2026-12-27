---
title: "var keyword comes to C++"
date: "2011-08-07"
category: ".NET & C#"
tags: ["c++", "linq"]
---

> Ok so it’s not the **var** keyword in C++, but in C++11 it’s called **auto**.  
> This is something I love in C#, life would be miserable without it, it’s magnificent especially in LINQ, in fact LINQ could become quite painful without it (and also dynamic comes in handy in LINQ).
> 
> So where’s the sample?

![C++ OnPaint method using auto to declare the pDc pointer](/images/blog/image_thumb_76.png)

The pDc has local scope and is of type CPaintDC*.

Now don’t be confused with the other place you may have used auto, i.e. back in the early days when we used to be concerned about putting things in registers (before the compilers took over this code generation heavy lifting).   
e.g. auto int i = 0;
