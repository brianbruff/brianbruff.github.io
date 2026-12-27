---
title: "WebAPI OData DTO"
date: "2015-04-22"
category: "Web & APIs"
tags: ["odata", "web api", "json"]
---

So I’ve started using OData in anger and pretty much immediately stumbled on a problem when using Data Transfer Objects (DTOs). This post explains that problem and the solution.

## Problem

The following error is encountered when trying to access the exposed entity by key:

```text
No routing convention was found to select an action for the OData path with template '~/entityset/key'.","type":""
```
![Browser showing the OData error that no HTTP resource matches TimeSheets(1007)](/images/image_thumb_371.png)  

## Cause Code

### OData configuration

Here I show the simple entity I’m exposing.

![OData configuration exposing TimeSheetDto as the TimeSheets entity set](/images/image_thumb_372.png)  

### Timesheet Controller

Here you can see that the underlying timesheets are just projected using Automapper to their DTO counterparts.

![Timesheet controller with a GetTimeSheets action and a GetTimeSheet action that takes a key](/images/image_thumb_373.png)  

### Automapper config

Here I show the automapper configuration (not that it makes any difference to the problem encountered).

![Automapper mapping from TimeSheet to TimeSheetDto that sets UserName from the user](/images/image_thumb_374.png)  

## Solution

To fix this problem I needed to set the EntityType.Name property on my OData entity type.

![OData configuration with EntityType.Name set to TimeSheet highlighted](/images/image_thumb_375.png)  

And thereafter, success!

![Browser showing a single timesheet returned as OData JSON](/images/image_thumb_376.png)  

