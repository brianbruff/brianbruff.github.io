---
title: "Silverlight Fluid Motion"
date: "2011-09-19"
category: "XAML & Desktop"
tags: ["silverlight", "expression blend"]
---

You know what?   
I love Silverlight!

The only reason I don’t spend more time in it is that ASP is more suited to non enterprise applications.   
However tonight for you dear reader I’ve got an enterprise application (below).

![Silverlight app with a list of thumbnails and the selected photo, a glass of beer, enlarged](/images/blog/image_thumb_90.png)

(because every enterprise had an application that shows pictures; yes really this was a requirement honest)

## Blend

So you are writing a Silverlight app, of course you could code it all by hand.

In the last year, I’ve even met Silverlight/WPF programmers, let's call them Xamlers, that turn their nose up at using a designer, hey I’m sure it’s got its advantages and these people know XAML better than me, but IMO life is too short and programmers are too expensive to be living in notepad. Would you code your designer code in a windows forms app? Not use scaffolding in MVC? etc etc...

For me Blend is a blessing in disguise, I’m not sure the mythical devigner that is both an amazing designer AND an amazing coder (term coined by Scott Hanselman I think) exists, but Blend does really help.

## Overview

The application is simple, it selects some pictures in a folder and displays them in a list. When an item is selected in the list the picture should zoom out from the listbox item and scale to its full size.

Simple ey… yes of course (when you know how).

## Steps

### 1\. Create a new Expression Blend Silverlight project

![Expression Blend New Project dialog with Silverlight Application + Website selected](/images/blog/image_thumb_91.png)

### 2\. Add a sample datasource, some text and a picture

![Expression Blend Data panel with the Create sample data button](/images/blog/image_thumb_92.png)

![Create sample data menu with New Sample Data highlighted](/images/blog/image_thumb_93.png)

![Sample data collection with the type of Property2 being changed to Image](/images/blog/image_thumb_94.png)

### 3\. Drag the collection onto the page

### ![List of sample items, each with a caption and a thumbnail, on the page](/images/blog/image_thumb_95.png)

### 4) Select details mode in the properties pane, and drag out property 2

![Details Mode tooltip in the Expression Blend Data panel](/images/blog/image_thumb_96.png)

![Page with the thumbnail list on the left and the large picture placed on the right](/images/blog/image_thumb_97.png)

If you were now to run your application you’d see that when you select a picture it appears in the main picture also. But our requirements were to slide out the picture from the list itself.

### 5) Select the big picture and drag fluid move behaviour onto it

![FluidMoveBehavior being dropped onto the image in the Objects and Timeline panel](/images/blog/image_thumb_98.png)

### 6) Change the tag property to datacontext

![FluidMoveBehavior properties with the initial tag set to DataContext](/images/blog/image_thumb_99.png)

Now do the same for the Itemtemplate

![List box context menu for editing the current generated item template](/images/blog/image_thumb_100.png)

### 7) Drop a FluidMotionSetTagBehaviour onto the image part, setting the datacontext

![FluidMoveSetTagBehavior on the template image with its Tag set to DataContext](/images/blog/image_thumb_101.png)

That’s all that’s needed, your app should now run, animations and all.

![Finished app with an item selected in the list and its building photo enlarged](/images/blog/image_thumb_102.png)

I would provide the sample but I’ve used 11megs of pictures so it’s a little too big to expect you to wait for.

I might get some time to reproduce this app in HTML5, Android, C++, Java, would be nice to compare and contrast.

Start blending xamlers!
