---
title: "Hey AI Friend, Make Me an Agent Orchestrator"
date: "2027-01-01"
category: "Tooling & Craft"
tags: ["ai agents", "agentic coding", "terminal", "herdr", "developer experience", "macos"]
description: "I tried Orca, forked it, tried Herdr's desktop app, and went back to the terminal every time. So I had an agent build the one screen I was missing. You almost certainly shouldn't use it, and that's the point."
image: "/images/herdit-1-overview.jpg"
---

Running one coding agent is easy. You ask, you watch, you answer its questions. Running five, across three projects, is a different job. One has finished, one is still going, and one has been waiting twenty minutes for you to say yes.

Agent orchestrators exist for that second job. I've tried a few, and today I ended up with my own.

## What an orchestrator does

The details vary, but most of them do some mix of these:

- run several agents at once, usually each in its own git worktree so they don't trip over each other
- show which ones are working, finished or waiting on you
- keep them running when you close the window
- give you somewhere to review what they did

Some go further and let one agent split up a job and hand the pieces to others.

## Are they worth it?

| Pros | Cons |
| --- | --- |
| Work carries on in parallel while you think about something else. | You are still the reviewer. Five agents make five times the code to read. |
| You can see who's stuck without checking every terminal. | Switching between projects all day is tiring. |
| Worktrees keep each agent's changes apart. | Worktrees and branches pile up, and somebody has to clean them out. |
| Sessions outlive the window you started them in. | You take on someone else's idea of how you should work. |

For me they're worth it. But that last con is the one I kept running into.

## The ones I tried

**[Orca](https://github.com/stablyai/orca)** is a full desktop environment for running a fleet of agents. It does a great deal, but it didn't give me exactly what I needed. It's open source, so I forked it as [myorca](https://github.com/brianbruff/myorca) and started changing it. I took out the analytics and everything that wasn't English, and it was still bloated for my specific needs. That's no criticism of Orca. It's built for a lot of people, and I was trying to cut it down to one.

**[Herdr's desktop app](https://github.com/herdrdev/herdr-app)** should have been the easy answer, because I already live in the Herdr TUI. It was the living in the TUI that got in the way.

## I couldn't leave the terminal

I've written about this twice in the past year. In January I was [embracing the terminal](/blog/2026-01-07-embracing-the-terminal/). By September I thought [the GUI was making a serious case](/blog/2026-09-06-tui-versus-gui-in-the-age-of-coding-agents/), and I said I wasn't done choosing.

It turns out my fingers had already chosen. This is what I have open on a normal day:

- [Herdr](https://herdr.dev) for the agents
- [Neovim](https://neovim.io) for editing
- [tuicr](https://tuicr.dev) for reviewing diffs
- [lazydocker](https://github.com/jesseduffield/lazydocker) and [k9s](https://k9scli.io) for containers and clusters
- [btop](https://github.com/aristocratos/btop) for what's eating the machine
- and of course [Yazi](https://yazi-rs.github.io) for files

I've put a lot of time into learning those. A desktop app has to be better than all of them put together before I'll move, and none has been.

## What was actually missing

I didn't want to replace the Herdr TUI. I still like it. I wanted something richer beside it that could answer a few questions:

- Which agents are waiting on me, and for how long?
- What's going on across all my projects, not just the one in front of me?
- Can I drill into a worktree and see its commits, its changed files and its pull request?
- Which of these old branches can I safely delete?

That's a short list. It isn't a product. And I have an agent sitting right there.

## So I had one made

It's called [herdit](https://github.com/brianbruff/herdit), and it's a small Mac app that sits on top of Herdr:

![The herdit overview: gauges for agents waiting, working, done and idle, a list of agents with the ones that need attention first, a chart of recent commits, and panels for worktrees, uncommitted files and branch cleanup](/images/herdit-1-overview.jpg)

Herdr still does the hard part. It runs the agents and knows what state each one is in, and it shares that over a local socket. Herdit asks it every three seconds, adds what git and GitHub know, and draws the result. Agents that need me go to the top. **Open pane** takes me to the right place in the terminal, which is where I wanted to be anyway.

Each worktree has its own page, with a live copy of the terminal that I can type into. This is the one for this post, while I was writing it with an agent:

![A herdit worktree page: branch status along the top, a live terminal showing an agent session, and panels for panes, commits, changed files and actions](/images/herdit-2-worktree.jpg)

The branch cleanup page sorts branches into keep, safe to delete and check first, then checks each one again right before it deletes anything.

The first commit went in this morning at 03:35. The redesign with the gauges and charts landed 35 minutes later. Leaving aside the terminal display, which is [xterm.js](https://xtermjs.org), that version is about 1,600 lines.

## Should you use it?

Almost certainly not. It assumes you run Herdr, use a Mac, work in worktrees and care about the same four questions I do. It has exactly one user: me.

The point is that software is cheap now. For years the choice was to buy something close enough, or put up with the gap, because building your own tool for one person was never worth the time. I went through the old routine here: try the popular one, fork it, try the next one. The fork was the instructive bit. Cutting a big general tool down to fit me was harder than asking for a small one that fitted from the start.

It only works because there was something solid underneath. I wouldn't ask an agent to rebuild Herdr before breakfast. But a thin layer over a good tool with an open socket is exactly the right size. And it's mine to look after, so when it breaks, there's no support desk.

So don't install mine. Work out the three or four things your tools don't tell you, and then try:

> Hey AI friend... make me x.
