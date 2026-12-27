---
title: "Authenticate, Authorise Web API with HttpClient"
date: "2012-04-17"
category: "Web & APIs"
tags: ["web api", "authentication", "json"]
---

Hi all, I said I’d post this because I didn’t manage to find a suitable blog post or documentation indicating how to do this with the HttpClient (beta). (bleeding edge again ey).

This post outlines how to create a simple test server that has a JSON Logon endpoint.   
Then it shows how to login with the .NET 4.5 HttpClient class. Lots of other posts I saw were trying to set Channels on this HttpClient, I’ll have to assume this was from the developer preview or the WCF predecessor. It appears now the solution comes in the form of a HttpClientHandler!

It’s been a long day, up at 4am for a flight and then a long day at work, so let’s cut to the chase…

## Server

For setup, create a new MVC4 internet application

![New ASP.NET MVC 4 Project dialog with the Internet Application template selected](/images/blog/image_thumb_185.png)

Why? Because it gives me an AccountController with a JsonLogin action.

![AccountController with the JsonLogin action marked AllowAnonymous and HttpPost](/images/blog/image_thumb_186.png)

Add a new ApiController

![Controllers folder context menu with Add and then Controller](/images/blog/image_thumb_187.png)

![Add Controller dialog using the API controller with empty read/write actions template](/images/blog/image_thumb_188.png)

Add the Authorize attribute

![ValuesController API class marked with the Authorize attribute](/images/blog/image_thumb_189.png)

Now we have a simple server setup for testing (no https etc, but let’s not overcomplicate this just now).

## Client

I just created a WPF client and called the following function on a button click.

```csharp
private async void Login()
{
    var handler = new HttpClientHandler();
    CookieContainer cookieContainer = new CookieContainer();
    handler.CookieContainer = cookieContainer;

    var client = new System.Net.Http.HttpClient(handler);

    var content = new FormUrlEncodedContent(new Dictionary<string, string>
    {
        {"UserName", "brianbruff1"},
        {"Password", "password"}
    });

    var response = await client.PostAsync("http://localhost:2122/account/jsonlogin", content);
    response.EnsureSuccessStatusCode();
    var msg = await response.Content.ReadAsStringAsync();

    // just get the default value from the starter project
    response = await client.GetAsync("http://localhost:2122/api/values");
    response.EnsureSuccessStatusCode();
    var list = await response.Content.ReadAsAsync<List<string>>();


}
```
That’s it, next steps to clean up this code are all yours, but hopefully I’ve helped someone out.   
Remember to register the user the first time you run your MVC app, or your msg variable will indicate you couldn’t be logged on.

[Remember to include Http.Formatters for the ReadAsAsync extension.](/post/2012/04/11/Deserializing-Json.aspx)

Brian.

Credit to @tomasmcguinness for pointing me in the right direction (my other approach was to use PKI).  
Credit to Microsoft for releasing the source so I could figure this out!
