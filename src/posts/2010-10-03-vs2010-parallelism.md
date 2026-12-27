---
title: "VS2010 parallelism"
date: "2010-10-03"
category: ".NET & C#"
tags: ["concurrency", "async", "visual studio"]
---

Take some time to explore the new VS2010 debugger.

Those of you who have experience with multithreading know that it can be a right old PIA (and I'm not talking Primary interop assembly here!).

Try the parallel tasks/stacks in VS2010 and see just how valuable a friend they become :-)

In recent times, CPU clock speeds have stagnated and manufacturers have shifted their focus to increasing core counts.   
This is problematic for us as programmers because our standard single-threaded code will not automatically run faster as a result of those extra cores.  
  
Spend some time investigating the new Tasks in .NET 4.0.

![Visual Studio debugging a Parallel.For loop, with the Parallel Stacks window showing its threads](/images/blog/2010/10/Parallel.png)
