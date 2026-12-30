---
title: "A Better-Looking SDR Waterfall, in an Evening"
date: "2026-12-30"
category: "Radio & Signals"
tags: ["sdr", "rust", "rune", "waterfall", "thetis", "zeus", "ai agents"]
description: "A Christmas experiment: could an AI agent build a waterfall that looks closer to Thetis, in Rust, with little effort from me? How it's put together, how I'd approach it, and the code to try yourself."
image: "/images/rust-waterfall-1-window.jpg"
---

I've seen a lot of vibe-coded SDRs lately, and most of them have a poor waterfall. The radio might work, but the display is noisy, jumpy and hard to read.

So this was a Christmas whim: could I get something closer to [Thetis](https://github.com/ramdor/Thetis) with minimal effort? It also gave me an excuse to try [Rune](https://github.com/anomalyco/rune), the Rust UI framework I mentioned in [my last post on Zeus](/blog/2026-12-24-building-zeus-again-in-rust/).

![The finished app: a spectrum trace over a mountain sunset, a black waterfall with coloured signals under it, and an analogue S-meter on a carbon fibre panel](/images/rust-waterfall-1-window.jpg)

It's a proof of concept, not a radio. The signals are simulated, there's no audio, and it doesn't use WDSP. The FFT and everything you see drawn from it are real.

[The code is on GitHub](https://github.com/brianbruff/rune.me), with [a Mac download](https://github.com/brianbruff/rune.me/releases/latest) for Apple silicon if you'd like to try it.

## How it was built

Claude Opus 5.6 wrote all the code. I wrote short prompts and gave opinions. The first was a single line asking for a sample Rust app that shows an SDR waterfall. The app pictured above came together in just over an hour and ten minutes.

This is where it was before I asked for something prettier:

![The first version: the same spectrum and waterfall in a plain dark window with standard buttons](/images/rust-waterfall-2-first.jpg)

## What makes a waterfall look good

The first attempt scrolled far too fast, so I pointed the agent at the Thetis source and asked it to see which options were there. That was the most useful thing I did all evening. Most of what makes Thetis pleasant to look at is in its settings:

- **Averaging.** Raw FFTs flicker. Averaging them over about a tenth of a second calms the noise and leaves the signals sharp.
- **A steady pace.** The waterfall adds ten rows a second, however fast the trace above it is drawn.
- **Levels that follow the noise floor.** The noise stays nearly black and the signals stand out.
- **Peaks that drop slowly.** A signal's peak hangs over the trace, then falls at a set number of decibels a second.

You can see the last one here, with shading turned on. The pale shape is where the signal on the left was a moment ago:

![Close-up of a voice signal, with a shaded area above the live trace where the peaks are slowly dropping](/images/rust-waterfall-3-peaks.jpg)

## How it's put together

In [the Zeus post](/blog/2026-12-24-building-zeus-again-in-rust/), I said that if I started again I'd write the engine as a Rust library with no interface in it. That's what this does:

```text
engine/        samples in, decibels out
src/           the desktop app
  app.rs       connects the engine, the window and the user
  controls.rs  every setting, in one table
  ui/          scope, panadapter, waterfall, meter, dial, bench, setup
```

The engine doesn't depend on Rune, so interface code can't creep into it. The app calls it directly, with no server, socket or web page in between.

Each part of the window is a Rust function that returns what to draw. There's no HTML or CSS, but the ideas are familiar: rows, columns, gradients and shadows. The S-meter is a few arcs and lines, with a needle that turns:

![Close-up of the lit analogue S-meter, amber frequency digits and graphite keys on carbon fibre](/images/rust-waterfall-4-meter.jpg)

Rune is pre-release, so I've pinned the app to one version of it. One feature I'd recommend to anyone working with an agent: it can draw the window straight to a picture, without opening it. The agent could look at its own work, and it didn't take over my screen.

## How I'd approach it

1. **Start with fake signals.** They're the same on every run, and you don't need a radio on the desk. Real samples can go in the same place later.
2. **Give the agent a reference.** "Make it like Thetis, here's the source" beats any description I could write.
3. **Get it behaving well before making it pretty.** Speed, averaging and levels matter more than colours.
4. **Be blunt about looks.** I told it one version was AI slop and another was a horrible purple. Both comments helped.
5. **Tidy up last, with a safety net.** The agent compared screenshots before and after splitting up the code.

## It isn't about Rust

You could do all of this in Qt, WPF or WebGL. I think most vibe-coded waterfalls look poor because nobody asked for anything better, not because of the framework underneath.

I'm biased, but I like this one more than most I've seen. It's still a long way from Thetis, which is a complete radio. The next real test would be a live receiver, with WDSP doing the hard work.
