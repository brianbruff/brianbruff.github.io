---
title: "Too easy to be simple"
date: "2011-02-21"
category: "Web & APIs"
tags: ["sql server", "asp.net mvc", "visual studio"]
---

Was having a conversation this evening with an ex colleague of mine, he’s recently ventured into the world of Silverlight which he loves, for him; even though it didn’t start out that way; this has become a stepping stone to the wonderful world of web development.

Those of you that follow my blog know that I’m leaning more and more towards MVC where possible, so I ran through a demo of what’s involved doing a simple Master Details pattern with ASP MVC3 and razor and it didn’t go down all that well, sure it worked quite well but the tooling, or lack thereof, was a big let down for him. Now let’s recap here, back in the 90s when I was plodding along with php/asp and iframes (*shiver*) ASP.NET was being conceived; this technology was widely accepted for a number of reasons, most people may quote the postback but another one is most definitely the tooling. 

At some stage in our developer life, we’ve all watched an MSDN how to video etc, and the demo objective is often remarkably and simplistically achieved, either through 

  * A few lines of code 
  * Tooling 
  * Some [hocus pocus](http://en.wikipedia.org/wiki/Hocus_Pocus) of some sort. 

The problem is only to know what combination of the above to apply, i.e. it’s too easy to be simple. Below I outline the easy and simple way of creating a master/details page with no lines of code.

## Demo

##### 1) Open Visual Studio and create a new ASP.NET web application (I’m using .NET 4.0)

![Visual Studio New Project dialog with ASP.NET Web Application selected](/images/blog/image_thumb_23.png)

##### 2) Drag a SqlDataSource onto the default.aspx webpage and configure it, I’ve chosen a database I have lying around, (note for membership please consider the ASP.NET Membership API/Providers and associated schemas)

![SqlDataSource wizard selecting the ID and NAME columns from the SEC_USER table](/images/blog/image_thumb_18.png)

##### 3) Drag a DropDownList from the toolbox and set its DataSourceID to be the ID you provided in the step above.   
also set the DataTextField and DataTextValue to something that makes sense for your application. Here’s my generated code

```xml
<asp:DropDownList ID="lstUsers" runat="server" DataSourceID="SqlDataSourceUsers" DataTextField="NAME" DataValueField="ID" AutoPostBack="True" />
```
If you view your webpage now you’ll see the dropdown list populated with a list of users. Now we want to populate the details part of the page. Note: I set AutoPostBack to true, this ensures that the page is posted back each time the list selection gets changed.

##### 4) Create another datasource and set this to the details table you wish considered.

![SqlDataSource wizard selecting distinct WORKGROUP values from the SEC_USER_WORKGROUP table](/images/blog/image_thumb_19.png)

##### 5) Add a where clause setting the restriction to the selected value of the DropDownList you just created.

![Add WHERE Clause dialog matching USER_ID to the selected value of the lstUsers control](/images/blog/image_thumb_20.png)

![Add WHERE Clause dialog with the USER_ID condition added to the list](/images/blog/image_thumb_21.png)

##### 6) Now drag a GridView onto your page and set its datasource to the Datasource in step 5.

And ceca! Open your webpage in a browser now and you’ll be able to view all the workgroup IDs associated with each user.

![Web page with a user drop-down and a grid of that user's workgroup IDs](/images/blog/image_thumb_22.png)
