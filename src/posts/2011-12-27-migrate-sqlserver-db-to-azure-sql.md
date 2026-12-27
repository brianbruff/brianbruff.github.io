---
title: "Migrate SQL Server DB to Azure SQL"
date: "2011-12-27"
category: "Data & Persistence"
tags: ["sql server", "azure", "deployment"]
---

Here’s one way to migrate your SQL Server Database to the Azure platform.

1) Get the SQL Azure Migration Wizard <http://sqlazuremw.codeplex.com/>

![SQL Azure Migration Wizard v3.8 download page on CodePlex](/images/blog/image_thumb_129.png)

2) Start the wizard and select SQL Database Migrate option

![Migration wizard with the Analyze / Migrate SQL Database option selected](/images/blog/image_thumb_130.png)

3) Select your source database

![Migration wizard with the LiveCV source database selected](/images/blog/image_thumb_131.png)

4) Choose the objects you wish to migrate (all in my case)

![Migration wizard set to script all database objects](/images/blog/image_thumb_132.png)

![Migration wizard summary listing the database, options and objects](/images/blog/image_thumb_133.png)

5) See the results and review the SQL Script if necessary.

![Migration wizard results showing the exported tables and a completed analysis](/images/blog/image_thumb_134.png)

6) Now we need SQL Azure in the cloud for the next part, log into your <http://windows.azure.com> account (get a 3 month free trial if you don’t have one)

Select your Azure Server and create a new database. 

![Azure Create Database wizard asking for a subscription and server](/images/blog/image_thumb_135.png)

7) You’ll be prompted to select where you want your server located if you don’t already have one.

![Azure Create Database wizard with the North Europe region selected](/images/blog/image_thumb_136.png)

![Azure Create Database wizard asking for an administrator login and password](/images/blog/image_thumb_137.png)

8) Add some rules to your database, you’ll need to do this to allow access for MS Services and Visual Studio

![Azure Create Database wizard page for adding firewall rules](/images/blog/image_thumb_138.png)

![Azure Create Database wizard naming a 1 GB Web edition database LiveCV](/images/blog/image_thumb_139.png)

9) So now that you have a database in the cloud you’ll need to continue with your migration wizard by selecting this database.

![Connect to Server dialog with the SQL Azure server name and user name filled in](/images/blog/image_thumb_140.png)

![Prompt asking whether to execute the script against the destination server](/images/blog/image_thumb_141.png)

![Migration wizard showing the data uploaded to the target server](/images/blog/image_thumb_142.png)

10) That’s pretty much it. Hope these screenshots help someone out.
