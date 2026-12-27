---
title: "CSS and custom jQuery filter selectors"
date: "2011-11-02"
category: "Front-end & JavaScript"
tags: ["jquery", "css"]
---

I’ve discovered a nice set of jQuery filter selectors.

Take this example of selecting the checked radio button in a group.

![Web page with four radio buttons and the message that the element with value two is checked](/images/blog/image_thumb_109.png)

### Markup

![HTML form with four radio buttons, a Show button and a result div](/images/blog/image_thumb_110.png)

### Script

> ![jQuery click handler reading the checked radio button with the :radio:checked selector](/images/blog/image_thumb_111.png)

There are many many others, e.g. @contains, :disabled, :not(selector), :parent, :password, etc etc, more info in jQuery docs.
