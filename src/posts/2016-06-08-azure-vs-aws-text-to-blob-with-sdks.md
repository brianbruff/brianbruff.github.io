---
title: "Azure vs. AWS Text to Blob with SDKs"
date: "2016-06-08"
category: "Cloud & Infrastructure"
tags: ["azure", "aws", "storage"]
---

This demonstrates what is involved in writing and reading some text to an Azure and an AWS blob.

## Use case

What I set out to achieve was to demonstrate how to read and write some text to a blob with the SDKs. Just to make it a little more interesting I decided to use .NET for the reading and Java for the writing.

## Obtaining the SDKs

Adding the SDKs was a seamless process, for .NET NuGet was used and for Java Maven was used.

**.NET** | **Java**  
---|---  
| ![WindowsAzure.Storage NuGet package](/images/blog/image_thumb_424.png)  

![AWSSDK NuGet package, version 2.3.55](/images/blog/image_thumb_425.png)  
![Maven dependencies for azure-storage and aws-java-sdk-s3](/images/blog/image_thumb_426.png)  
  
### Write

#### Azure

![Java method that uploads text to an Azure block blob](/images/blog/image_thumb_420.png)  

#### AWS

![Java method that creates an S3 bucket if needed and uploads a text file to it](/images/blog/image_thumb_421.png)  

### Read

#### Azure

![C# method that downloads the blob text from Azure storage](/images/blog/image_thumb_422.png)  

#### AWS

![C# method that reads the object from S3 through a StreamReader](/images/blog/image_thumb_423.png)  

## Conclusions

Both SDK’s were trivial to install and use, the Azure SDK’s suited my use case a little better in that they didn’t need me to deal with files in my Application code (I expect text is not a mainstream use case).

AWS as always relies on the region being specified which I can’t say I like that much.
