---
title: "MVC Scaffolding and EF4CodeFirst–A data driven website in under a minute!"
date: "2011-06-15"
category: "Web & APIs"
tags: ["asp.net mvc", "entity framework", "sql server"]
---

Here’s a run through on how to create a data driven web application in under a minute. I’m going to create a simple part tracking system so as to manage the vast amount of helicopter parts lying about my garage. Some parts I’ll never use, some parts are missing little comprising bits. The idea is to deploy the application as part of the club website allowing members to quickly find a part in a hurry for the big upcoming competition.

Let's get started: 

1) Install MVC Scaffolding if you’ve not done so before, go to the package console and type Install-Package MvcScaffolding

![Package Manager Console with the command Install-Package MvcScaffolding](/images/blog/image_thumb_54.png)

  * Create a class for the part 

![PartModel class in Visual Studio with Id, FastLadPartReference and Description properties](/images/blog/image_thumb_55.png)

![Package Manager Console confirming that MvcScaffolding was added to PartsTracker](/images/blog/image_thumb_56.png)

Now type Scaffold Controller PartModel

![Output of Scaffold Controller PartModel listing the context, controller and views it added](/images/blog/image_thumb_57.png)

Here you see that all the views get created, hey and they are even [DRY](/blog/post/2011/02/09/DRY-out-your-MVC-Views.aspx).

If you want to make unit testing easier or support IoC etc you can use the –**Repository** flag.  
If you need to rescaffold then use –Force.

Ok so we’re 50 seconds into this at this stage, and we could just run the application now provided we’ve got sqlexpress installed. However if you don’t we can use the SqlCompact version.

Drop back into the Package Manager Console and 

```text
Install-Package EFCodeFirst.SqlServerCompact
```
![Package Manager Console output from installing EFCodeFirst.SqlServerCompact](/images/blog/image_thumb_58.png)

That’s it, Q.E.D.
