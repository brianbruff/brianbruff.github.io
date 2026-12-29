---
title: "Building Zeus Again: Would I Choose Rust This Time?"
date: "2026-12-24"
category: "Radio & Signals"
tags: ["sdr", "zeus", "rust", "rune", "qt", "dotnet", "photino", "architecture"]
description: "Why OpenHPSDR Zeus was built as a .NET web server with a thin desktop window around it, what that cost, and whether I'd use Rust and Rune, or C++ and Qt, if I started again."
---

OpenHPSDR Zeus is a software-defined radio application I started in April 2026. It runs on Windows, macOS and Linux, and you can also open it from a browser or a phone. I've since moved on, and [Apache Labs carry it forward](https://github.com/abhishekprakash22/zeus), but I still think about how it was put together.

This post covers why I built it the way I did, and whether I'd do the same again.

## Why .NET

Zeus set out to modernise [Thetis](https://github.com/ramdor/Thetis), the long-running OpenHPSDR application. Zeus isn't a fork, but Thetis was my system of reference. When I needed to know how a radio should behave, I read the Thetis source.

Thetis is largely C#, so .NET made sense. I could read a piece of Thetis and write its modern equivalent without changing language. The heavy signal processing is in WDSP, a C library, and .NET can call that directly.

## Why a web app

The backend is an ASP.NET Core web server. It talks to the radio over the network, runs the signal processing, and exposes everything through a web API. A WebSocket carries the live data: spectrum, meters and audio. The front end is React and WebGL, served by the same process.

That gave me a lot from one codebase:

- **Windows, macOS and Linux**, with the same interface on each
- **Remote use**, by opening the page from another machine on the network
- **Phones**, which get their own mobile layout
- **Headless use**, on something like a Raspberry Pi beside the radio

## Why a desktop window

The first Mac installer started the server and opened your browser. Zeus was also a progressive web app, so you could install it from there and get something close to a native application.

That's quite powerful, but I don't think most people find it intuitive. They expect to download an app, double-click it and see a window.

So I gave them a window. It's easy to assume it's Electron, but it's [Photino](https://github.com/tryphotino/photino.NET). Electron ships its own copy of Chromium. Photino uses the web view the operating system already has, and it runs from .NET, so the window and the server fit in one process. The window is only a light shell, and the application inside it is the same web app.

## Getting at the real audio

Being a desktop app also got Zeus out of the browser's audio system.

In a browser, received audio crosses a WebSocket, sits in a buffer and plays through the browser. The microphone needs the browser's permission, and it needs HTTPS if you're on another machine.

In the desktop version, the .NET process opens the sound card itself, using a small C library called [miniaudio](https://miniaud.io/). Audio goes straight from the signal processing to the speakers, and from the microphone straight back in. The page never touches it.

The window isn't what makes that possible. It works because the backend is an ordinary native program running on the same machine as your speakers.

## What it cost

Even on one machine, Zeus is a web server talking to a web page. Every spectrum frame is packed up, sent over a socket, unpacked in JavaScript and handed to the GPU.

I measured it in May, on a Mac mini with a Hermes Lite 2 receiving and Chrome showing the interface. [After a round of tuning](https://github.com/brianbruff/openhpsdr-zeus/blob/develop/docs/performance_tuning.md), it looked like this:

| Part | CPU, as a share of one core |
|---|---|
| Front end (Chrome's page and GPU processes) | 34% |
| Backend (radio and signal processing) | 24% |

Drawing the radio cost more than running it.

The backend figure is interesting too. When I [profiled it](https://github.com/brianbruff/openhpsdr-zeus/blob/develop/docs/perf/perf_pass_3_baseline.md), nearly all of the time was in WDSP and in network calls. Garbage collection pauses were negligible. .NET wasn't the problem.

## What Rust and Rune would change

[Rune](https://github.com/anomalyco/rune) is a new Rust UI framework from Anomaly, the team behind OpenCode. It draws its own interface on the GPU, with no browser and no web view. It targets Windows, macOS, Linux, iOS, Android and the web.

For Zeus, the desktop app could become a single native program:

<div class="figure">
<figure>
<svg viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two paths from the radio to the screen. Zeus today: radio, then the .NET server with WDSP, then a WebSocket, then a web page in JavaScript, then the GPU. With Rust and Rune: radio, then one Rust process holding the engine, WDSP and the interface, then the GPU.">
  <defs>
    <marker id="bz-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#b26a3c"/></marker>
  </defs>
  <text class="f-label" x="8" y="18">Zeus today</text>
  <rect x="8" y="32" width="90" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="53" y="64" text-anchor="middle">radio</text>
  <line x1="98" y1="59" x2="132" y2="59" stroke="#b26a3c" marker-end="url(#bz-a)"/>
  <rect x="134" y="32" width="170" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="219" y="55" text-anchor="middle">.NET server</text>
  <text class="f-note" x="219" y="74" text-anchor="middle">protocol + WDSP</text>
  <line x1="304" y1="59" x2="430" y2="59" stroke="#e39b4a" marker-end="url(#bz-a)"/>
  <text class="f-note f-warm" x="366" y="50" text-anchor="middle">WebSocket</text>
  <rect x="432" y="32" width="170" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="517" y="55" text-anchor="middle">web page</text>
  <text class="f-note" x="517" y="74" text-anchor="middle">React + WebGL</text>
  <line x1="602" y1="59" x2="660" y2="59" stroke="#b26a3c" marker-end="url(#bz-a)"/>
  <rect x="662" y="32" width="90" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="707" y="64" text-anchor="middle">GPU</text>
  <text class="f-label" x="8" y="136">With Rust and Rune, on the desktop</text>
  <rect x="8" y="150" width="90" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="53" y="182" text-anchor="middle">radio</text>
  <line x1="98" y1="177" x2="132" y2="177" stroke="#b26a3c" marker-end="url(#bz-a)"/>
  <rect x="134" y="150" width="468" height="54" fill="#26180f" stroke="#e39b4a"/>
  <text class="f-node" x="368" y="173" text-anchor="middle">one Rust process</text>
  <text class="f-note" x="368" y="192" text-anchor="middle">protocol + WDSP + interface</text>
  <line x1="602" y1="177" x2="660" y2="177" stroke="#b26a3c" marker-end="url(#bz-a)"/>
  <rect x="662" y="150" width="90" height="54" fill="#26180f" stroke="#b26a3c"/>
  <text class="f-node" x="707" y="182" text-anchor="middle">GPU</text>
</svg>
<figcaption>On the desktop, the server, the socket and the web page all disappear.</figcaption>
</figure>
</div>

- **Less overhead.** The interface could read the spectrum straight from memory, with no packing, no socket and no JavaScript.
- **Direct access to the machine.** Audio, USB and the GPU would be available to the whole application, not just the half behind the web server.
- **Predictable timing.** Rust has no garbage collector, which is a comfort in audio code, even though garbage collection wasn't hurting Zeus.

WDSP would stay. Rust can call a C library just as .NET does, so I'd expect the backend's share of the work to stay about the same. The saving would be in the interface, and that's where most of the cost was.

## What it wouldn't change

**The browser version still needs a server.** A web page can't talk to the radio directly, because browsers don't allow raw UDP. Remote and phone use would still need the engine running near the radio, with a socket between the two.

**Rune is very new.** It's pre-release, and the advice is to pin an exact commit. Its docs call the [web target experimental](https://github.com/anomalyco/rune/blob/dev/WEB.md). It uses WebGPU, and falls back to drawing on the CPU where that's missing, which wouldn't suit a waterfall.

**I'd lose the web's head start.** React gave me layouts, maps and a huge choice of ready-made components. Plenty of developers already know it too.

**I'd lose the easy route from Thetis.** Going from C# to C# helped me move quickly. Going from C# to Rust means rethinking each piece as you go.

## Why not C++ and Qt?

It's the obvious alternative, and the safe one. [Gqrx](https://github.com/gqrx-sdr/gqrx), [SDRangel](https://github.com/f4exb/sdrangel) and [AetherSDR](https://github.com/aethersdr/AetherSDR) are all C++ and Qt.

Here's why I'd choose it:

- **It's proven.** Qt has decades behind it, and there are real SDR applications to learn from.
- **It would cut the same overhead.** Qt gives you one native program too, with no web page and no socket in the middle.
- **WDSP fits naturally.** C++ can call a C library with no binding layer at all.
- **It can reach the browser.** Qt [supports WebAssembly](https://doc.qt.io/qt-6/wasm.html), though with fewer modules than on the desktop.

Licensing wouldn't put me off either. Qt has open source licences, and Zeus is open source.

What pulls me towards Rust is safety. An SDR has network, signal processing, audio and interface code all running at once and sharing data. In C++, a mistake there can be a crash that appears once a week. Safe Rust rejects most of those mistakes, including data races, before the program runs. That protection stops at the call into WDSP, so that part would still need care.

Cargo also makes builds and dependencies much simpler than they usually are in C++.

So if I had to ship something dependable next month, I'd pick Qt. Rust and Rune is the bet on where things are going.

## So, would I?

For the Zeus I built, in the time I built it, I'd make the same choices. .NET matched my reference, and the web gave me every platform at once.

Starting today, I'd be tempted by Rust. I'd write the engine as a Rust library with no interface in it. The desktop app would use it directly, and a small server would wrap it for browsers and phones.

I'd prove the hard part first: a panadapter and waterfall in Rune, fed by a real radio, measured against that 34%. If the number didn't drop sharply, or Rune turned out to be too young, I'd look at Qt next.
