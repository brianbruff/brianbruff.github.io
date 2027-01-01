---
title: "Picking Files with Yazi Instead of Finder"
date: "2027-01-01"
category: "Tooling & Craft"
tags: ["yazi", "terminal", "macos", "hammerspoon", "iterm2"]
description: "I like Yazi so much that being dropped into a Finder dialog to choose a file had become infuriating. A hotkey and a short Hammerspoon script let me pick the file in Yazi instead."
image: "/images/yazi-picker-1-yazi.png"
---

I like [Yazi](https://github.com/sxyazi/yazi) so much that I find it infuriating when I have to use Finder to select a file. I can get to anything on my machine in a few keystrokes, then an app wants an attachment and I'm back clicking through folders in a little window.

So now I press **Cmd+Alt+Y** while the file dialog is open. Yazi opens in an iTerm2 window, I find the file and press **Enter**, and the file opens in the app that asked for it.

![Yazi in an iTerm2 window, with folders on the left, showcontextmenu.applescript highlighted in the middle and a preview of its contents on the right](/images/yazi-picker-1-yazi.png)

[The code is on GitHub](https://github.com/brianbruff/yazi-file-picker-macos). It's one short Lua script.

## Is it a replacement for Finder?

No. The macOS dialog still opens, and it's still the thing that hands the file to the app. I just don't have to browse in it any more.

I don't know of a clean way to swap that dialog for something else. What I can do is drive it from the keyboard, and two existing features make that possible:

- **Yazi can act as a file chooser.** Start it with `--chooser-file=<path>` and it writes your selection to that file when you press Enter.
- **The dialog accepts a typed path.** Press Cmd+Shift+G in a standard macOS dialog and you get "Go to folder", which takes a full path to a file too.

Something has to carry the path from one to the other, and that's the job of [Hammerspoon](https://www.hammerspoon.org), which lets you automate macOS with Lua.

## It works from Finder too

Press the same hotkey in an ordinary Finder window and Finder goes to the folder and selects the file you picked in Yazi:

![A Finder window showing the AppleScripts folder with showcontextmenu.applescript selected](/images/yazi-picker-2-finder.png)

That's because Finder has "Go to folder" as well. The script doesn't know or care which app it's typing into, so it works in any picker that supports that shortcut.

## How it works

When you press the hotkey, the script:

1. Remembers which app you were in.
2. Opens an iTerm2 window running Yazi in chooser mode.
3. Checks four times a second for a marker file, which is created when Yazi exits.
4. Reads the path you chose and switches back to the original app.
5. Presses Cmd+Shift+G, types the path, and presses Return twice. In a file dialog, that goes to the file and then opens it.

The last step is the heart of it:

```lua
app:activate()
hs.timer.doAfter(0.3, function()
  hs.eventtap.keyStroke({"cmd", "shift"}, "g")
  hs.timer.doAfter(0.4, function()
    hs.eventtap.keyStrokes(path)
    hs.eventtap.keyStroke({}, "return")
    hs.timer.doAfter(0.3, function()
      hs.eventtap.keyStroke({}, "return")
    end)
  end)
end)
```

Yes, those are hard-coded delays, and yes, it's pretending to be me at the keyboard. If you quit Yazi without choosing anything, it types nothing and the dialog is still there waiting.

## Setting it up

You need Yazi, iTerm2 and Hammerspoon:

```bash
brew install yazi
brew install --cask iterm2 hammerspoon
```

Then download the script and load it from your Hammerspoon config:

```bash
mkdir -p ~/.hammerspoon
curl -fsSL https://raw.githubusercontent.com/brianbruff/yazi-file-picker-macos/main/yazi-picker.lua -o ~/.hammerspoon/yazi-picker.lua
echo 'require("yazi-picker")' >> ~/.hammerspoon/init.lua
```

Open Hammerspoon and turn it on in System Settings → Privacy & Security → Accessibility, because it can't press keys for you without that. **Then quit and reopen it.** It often doesn't notice the permission until it restarts.

The script expects Yazi at `/opt/homebrew/bin/yazi`. If `whence -p yazi` prints something else, change the line at the top.

The repo also has a skill for coding agents, so you can ask something like Claude Code to do the setup and walk you through the permission.

## Where it falls short

- **It picks one file at a time.** Select several in Yazi and only the first is used.
- **It depends on timing.** If the path comes out garbled, the delays need to be longer.
- **It's tied to iTerm2.** Another terminal would need a different way to open the window.

It's ticking the box for now, until I think of something better. Where there's a will, there's a way.
