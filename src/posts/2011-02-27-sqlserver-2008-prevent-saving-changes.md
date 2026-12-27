---
title: "SQL Server 2008 Prevent Saving changes"
date: "2011-02-27"
category: "Data & Persistence"
tags: ["sql server", "database design"]
---

When you modify a table in SQL Server and this change requires the table to be dropped and recreated, it’s necessary that SSMS is configured to allow this.

![SQL Server Management Studio error: Saving changes is not permitted, listing the Feeds table](/images/blog/image_thumb_28.png)

Go to SSMS/Tools/Options designers and uncheck this option.

See below.

![Management Studio designer options with "Prevent saving changes that require table re-creation" unticked](/images/blog/image_thumb_29.png)
