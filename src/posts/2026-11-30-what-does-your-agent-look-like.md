---
title: "What Does Your Agent Look Like? Who Draws the Screen When an Agent Answers"
date: "2026-11-30"
category: "AI & Agents"
tags: ["ai agents", "mcp", "mcp apps", "a2ui", "generative ui", "typescript"]
description: "Agents can now answer with a screen instead of a paragraph. That screen can be written by your developers, composed by a model from your parts, or written outright by the model. One rule decides which: code on the action path must exist before the call."
---

Imagine you run an online shop, and you've put a support agent in front of your customers. It's an MCP server, so customers reach it from inside Claude or ChatGPT. One of them types:

> My order 7731 arrived broken. Can I get a refund?

Until recently the agent could only reply in text: an apology, the order details written out, and "reply YES to confirm the refund". Now it can reply with a small screen inside the chat, showing the order, a photo of the item, the refund amount and a button that says **Refund £42**.

That screen can come from three places. Your server can ship it, the model can assemble it from parts you provide, or the model can write it from scratch. All three work in a demo. Only some of them should be allowed near the button.

## Where things stand in November 2026

- **MCP Apps** has been the first official MCP extension [since 26 January](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/). A tool points at a `ui://` HTML resource, and the host renders it in a sandboxed iframe. OpenAI's docs now say ["ChatGPT implements the open MCP Apps standard"](https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt), and `window.openai` is only for what the spec doesn't cover.
- **Claude draws inline visuals.** Since [March](https://www.theregister.com/2026/03/13/claude_charts_a_new_course/), Claude can write HTML and SVG charts and diagrams mid-conversation. They are disposable, and are not saved as artifacts.
- **A2UI reached 1.0** on [11 November](https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/). The agent sends JSON that names components from a catalog, and the client draws them with its own native widgets. The web renderer also runs inside an MCP App.
- **The vocabulary settled.** The [OpenUI report](https://www.openui.com/blog/state-of-generative-ui-report) (a vendor's, but a useful map) separates *transport* from *generation*, and splits generation into static, declarative and open-ended. It puts MCP Apps "closer to Static than Open-Ended", because the HTML is declared before anyone asks.

## There are four authors, not two

"Server or model" hides two splits. One is who writes the code that runs in the browser. The other is who decides the layout for this particular answer.

<div class="figure">
<figure>
<svg viewBox="0 0 760 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four columns, one per author of the screen. First, the host's developers: native components such as an elicitation form; the code is the host's own components; everything is fixed before the call; it can take actions, mediated by the host. Second, your developers: a ui:// template, the MCP App; the code is your HTML and JavaScript; the template is fixed before the call; it can act through app-only tools. Third, your agent's model: A2UI JSON forming a catalog surface; the code is your catalog's components; the parts are fixed, the layout is not; it acts through named actions handled by your code. Fourth, the host's model: HTML and SVG, an inline visual; the code is the model's own HTML and JavaScript; nothing is fixed before the call; it should not take actions, shown in red. An arrow along the bottom runs from fixed per release on the left to generated per request on the right.">
  <defs>
    <marker id="wd-c" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#b26a3c"/></marker>
  </defs>
  <text class="f-label" x="98" y="18" text-anchor="middle">Host's devs</text>
  <text class="f-label" x="286" y="18" text-anchor="middle">Your devs</text>
  <text class="f-label" x="474" y="18" text-anchor="middle">Your agent's model</text>
  <text class="f-label" x="662" y="18" text-anchor="middle">Host's model</text>
  <rect x="8" y="30" width="180" height="54" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="98" y="54" text-anchor="middle">native component</text>
  <text class="f-note" x="98" y="72" text-anchor="middle">e.g. elicitation form</text>
  <rect x="196" y="30" width="180" height="54" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="286" y="54" text-anchor="middle">ui:// template</text>
  <text class="f-note" x="286" y="72" text-anchor="middle">an MCP App</text>
  <rect x="384" y="30" width="180" height="54" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="474" y="54" text-anchor="middle">A2UI JSON</text>
  <text class="f-note" x="474" y="72" text-anchor="middle">a catalog surface</text>
  <rect x="572" y="30" width="180" height="54" fill="#26180f" stroke="#e39b4a" stroke-width="1"/>
  <text class="f-node" x="662" y="54" text-anchor="middle">HTML + SVG</text>
  <text class="f-note" x="662" y="72" text-anchor="middle">an inline visual</text>
  <text class="f-label" x="8" y="114">Code that runs</text>
  <text class="f-note" x="98" y="136" text-anchor="middle">host's own widgets</text>
  <text class="f-note" x="286" y="136" text-anchor="middle">your HTML + JS</text>
  <text class="f-note" x="474" y="136" text-anchor="middle">your catalog's widgets</text>
  <text class="f-note f-warm" x="662" y="136" text-anchor="middle">the model's HTML + JS</text>
  <line x1="8" y1="152" x2="752" y2="152" stroke="rgb(240 231 218 / 0.14)" stroke-width="1"/>
  <text class="f-label" x="8" y="174">Fixed before the call</text>
  <text class="f-note" x="98" y="196" text-anchor="middle">everything</text>
  <text class="f-note" x="286" y="196" text-anchor="middle">the template</text>
  <text class="f-note" x="474" y="196" text-anchor="middle">the parts, not layout</text>
  <text class="f-note f-warm" x="662" y="196" text-anchor="middle">nothing</text>
  <line x1="8" y1="212" x2="752" y2="212" stroke="rgb(240 231 218 / 0.14)" stroke-width="1"/>
  <text class="f-label" x="8" y="234">Can it take an action?</text>
  <text class="f-note" x="98" y="256" text-anchor="middle">yes · host-mediated</text>
  <text class="f-note" x="286" y="256" text-anchor="middle">yes · app-only tools</text>
  <text class="f-note" x="474" y="256" text-anchor="middle">yes · named actions</text>
  <text class="f-note f-hot" x="662" y="256" text-anchor="middle">it shouldn't</text>
  <line x1="20" y1="286" x2="740" y2="286" stroke="#b26a3c" stroke-width="1" marker-end="url(#wd-c)"/>
  <text class="f-note" x="20" y="306">fixed per release</text>
  <text class="f-note" x="740" y="306" text-anchor="end">generated per request</text>
</svg>
<figcaption>Left to right, less of the screen exists before the question is asked. The middle two columns are where most real products land.</figcaption>
</figure>
</div>

The rule that falls out of the figure: **code on the action path must exist before the call.** A button that moves money, deletes data or sends email has to be code someone could review before the customer pressed it. The layout around that button can be as generated as you like.

## Two ways to put the refund button on screen

<div class="duel">
<div class="duel__side duel__side--armour">
<p class="duel__label">Server writes it · MCP Apps</p>

```typescript
const ui = "ui://shop/orders.html";

// The model sees this and decides when to call it.
registerAppTool(server, "show-order", {
  description: "Show one order with its refund options",
  inputSchema: z.object({ orderId: z.string() }),
  _meta: { ui: { resourceUri: ui, visibility: ["model"] } },
}, async ({ orderId }) => {
  const order = await getOrder(orderId);
  return {
    // content → model · structuredContent → view
    content: [{ type: "text", text: summarise(order) }],
    structuredContent: { order },
  };
});

// Only the view can call this. The model never sees it.
registerAppTool(server, "refund-order", {
  description: "Refund one order",
  inputSchema: z.object({ orderId: z.string() }),
  _meta: { ui: { resourceUri: ui, visibility: ["app"] } },
}, async ({ orderId }) => refundIfAllowed(orderId));
```

</div>
<div class="duel__side duel__side--armour">
<p class="duel__label">Model composes it · A2UI 1.0</p>

```json
{
  "version": "1.0",
  "updateComponents": {
    "surfaceId": "order-7731",
    "components": [
      { "id": "root", "component": "Card", "child": "col" },
      { "id": "col", "component": "Column",
        "children": ["title", "refund"] },
      { "id": "title", "component": "Text",
        "text": { "@path": "/order/title" } },
      { "id": "refund", "component": "Button",
        "child": "refund_label",
        "action": { "event": {
          "name": "refund_order",
          "context": { "orderId": { "@path": "/order/id" } }
        } } },
      { "id": "refund_label", "component": "Text",
        "text": "Refund" }
    ]
  }
}
```

</div>
</div>

On the left, the [ext-apps SDK](https://github.com/modelcontextprotocol/ext-apps) (v2.0.4) registers two tools against one `ui://` template. The model can only see `show-order`. `refund-order` is marked `visibility: ["app"]`, so the host keeps it out of the model's tool list and only the iframe can call it. The `ui://` HTML (not shown) is a file you build and ship. The [spec](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx) lets the host prefetch, cache and review it, and by default it gets a CSP of `connect-src 'none'`.

On the right, the model wrote JSON and no code. `Card`, `Column` and `Button` are your widgets from your catalog. The button doesn't call anything. It emits a named `refund_order` event, and your code decides what that means. The amount and order ID come from the data model through `@path`, so the model never has to repeat them correctly.

Both are safe in the way that matters. In both cases, the thing that refunds is code you wrote last week.

## The open end: let the model write it

Claude's inline visuals are the far right of the figure. The model writes HTML and SVG for this answer only, and then throws it away. For explaining something, nothing else comes close: you get a chart of *this* customer's delivery delays without anyone having built a chart. You pay in tokens, consistency and review. Nobody saw that code before it ran.

So keep model-written UI **read-only**. It can show things and it can answer questions. It must not hold a button that writes.

## Both at once

The patterns stack. A2UI's [MCP Apps guide](https://github.com/a2ui-project/a2ui/blob/main/docs/site/src/content/docs/guides/a2ui-in-mcp-apps.mdx) ships the A2UI renderer and your catalog *as* the `ui://` template. The template is fixed and reviewable, and the model only fills it with JSON.

<div class="figure">
<figure>
<svg viewBox="0 0 760 404" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequence diagram with three lifelines: the host's model on the left, the host with its sandboxed iframe in the middle, and your MCP server on the right. First, the model sends tools/call show-order to the server. The server's agent composes A2UI from your catalog. The server returns content, a text summary, to the model, and structuredContent, the A2UI messages, to the iframe; the latter is not added to model context. The iframe holds ui://shop/orders.html: your renderer and catalog, prefetched, hashed and CSP-locked. The user clicks Refund; the iframe sends tools/call refund-order, which is app-only and never seen by the model, to the server, which checks the refund rules and then refunds. Finally the iframe sends ui/update-model-context to the model, read on the next turn.">
  <defs>
    <marker id="wd2-c" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#b26a3c"/></marker>
    <marker id="wd2-w" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#e39b4a"/></marker>
  </defs>
  <rect x="10" y="8" width="180" height="36" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="100" y="31" text-anchor="middle">host's model</text>
  <rect x="270" y="8" width="220" height="36" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="380" y="31" text-anchor="middle">host · sandboxed iframe</text>
  <rect x="570" y="8" width="180" height="36" fill="#26180f" stroke="#b26a3c" stroke-width="1"/>
  <text class="f-node" x="660" y="31" text-anchor="middle">your MCP server</text>
  <line x1="100" y1="44" x2="100" y2="396" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line x1="380" y1="44" x2="380" y2="206" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line x1="380" y1="266" x2="380" y2="396" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line x1="660" y1="44" x2="660" y2="86" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line x1="660" y1="122" x2="660" y2="324" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line x1="660" y1="354" x2="660" y2="396" stroke="rgb(240 231 218 / 0.18)" stroke-width="1" stroke-dasharray="2 4"/>
  <line class="f-route" x1="104" y1="74" x2="654" y2="74" stroke="#b26a3c" stroke-width="1" marker-end="url(#wd2-c)"/>
  <text class="f-note" x="240" y="68" text-anchor="middle">tools/call show-order</text>
  <rect x="580" y="86" width="160" height="36" fill="none" stroke="rgb(240 231 218 / 0.3)" stroke-width="1"/>
  <text class="f-note" x="660" y="101" text-anchor="middle">agent composes A2UI</text>
  <text class="f-note" x="660" y="115" text-anchor="middle">from your catalog</text>
  <line class="f-route f-route--2" x1="656" y1="146" x2="106" y2="146" stroke="#b26a3c" stroke-width="1" marker-end="url(#wd2-c)"/>
  <text class="f-note" x="240" y="140" text-anchor="middle">content · text summary</text>
  <line class="f-route f-route--3" x1="656" y1="178" x2="386" y2="178" stroke="#b26a3c" stroke-width="1" marker-end="url(#wd2-c)"/>
  <text class="f-note" x="520" y="172" text-anchor="middle">structuredContent · A2UI</text>
  <text class="f-note f-warm" x="520" y="194" text-anchor="middle">not added to model context</text>
  <rect x="270" y="206" width="220" height="60" fill="#26180f" stroke="#e39b4a" stroke-width="1"/>
  <text class="f-node" x="380" y="226" text-anchor="middle">ui://shop/orders.html</text>
  <text class="f-note" x="380" y="243" text-anchor="middle">your renderer + catalog</text>
  <text class="f-note" x="380" y="258" text-anchor="middle">prefetched · hashed · CSP</text>
  <text class="f-note f-warm" x="372" y="292" text-anchor="end">user clicks Refund</text>
  <line class="f-route" x1="384" y1="300" x2="654" y2="300" stroke="#e39b4a" stroke-width="1" marker-end="url(#wd2-w)"/>
  <text class="f-note" x="520" y="294" text-anchor="middle">tools/call refund-order</text>
  <text class="f-note" x="520" y="316" text-anchor="middle">app-only · model never sees it</text>
  <rect x="574" y="324" width="172" height="30" fill="none" stroke="rgb(240 231 218 / 0.3)" stroke-width="1"/>
  <text class="f-note" x="660" y="343" text-anchor="middle">checks rules · refunds</text>
  <line class="f-route f-route--2" x1="376" y1="368" x2="106" y2="368" stroke="#b26a3c" stroke-width="1" marker-end="url(#wd2-c)"/>
  <text class="f-note" x="240" y="362" text-anchor="middle">ui/update-model-context</text>
  <text class="f-note" x="240" y="386" text-anchor="middle">read on the next turn</text>
</svg>
<figcaption>The host's model picks the tool. Your server's agent picks the layout. Your template draws it, and your server decides whether the refund happens.</figcaption>
</figure>
</div>

Two "models" appear in that diagram, and they are not the same one. The host's model, Claude or ChatGPT, only decides to call `show-order`. The A2UI layout comes from *your* agent, behind your server, with your model key and your prompt. That's the version you can test.

## The model can't see the screen

Everything the user does inside the iframe is invisible to the conversation. The spec says `structuredContent` is "not added to model context". If the user refunds and then types "thanks, and the other one?", the model has no idea what "the other one" means unless the view tells it:

```typescript
app.addEventListener("toolresult", ({ structuredContent }) => render(structuredContent));

async function onRefund(orderId: string) {
  await app.callServerTool({ name: "refund-order", arguments: { orderId } });
  await app.updateModelContext({
    content: [{ type: "text", text: `User refunded order ${orderId} in the order view.` }],
  });
}
```

Each `updateModelContext` call overwrites the previous one, and the host usually waits for the next user message before passing it on. Send a summary of the current state, not an event log.

## Pick the author

Try each one before you open it.

<details class="reveal">
<summary>A chart of one customer's delivery delays, for a support lead who asked once</summary>
<div class="reveal__body">

**The host's model.** It's read-only, a one-off and thrown away. Building a template for it would be wasted effort.

</div>
</details>

<details class="reveal">
<summary>The refund screen from the opening</summary>
<div class="reveal__body">

**Your developers, or your catalog.** Use an MCP App if the screen is always the same shape, or A2UI inside one if the layout should change with the order. Either way, the refund itself happens in an app-only tool that checks your rules.

</div>
</details>

<details class="reveal">
<summary>Confirming a shipping address before rebooking a courier</summary>
<div class="reveal__body">

**The host's developers.** It's a short form with a yes/no answer, which is exactly what MCP elicitation exists for. No iframe needed.

</div>
</details>

<details class="reveal">
<summary>A dashboard in your own web app, not inside Claude or ChatGPT</summary>
<div class="reveal__body">

**Your catalog, over your own transport.** You control the host, so you don't need MCP Apps at all. Send A2UI over AG-UI or A2A and render it with native components.

</div>
</details>

## What breaks first

- **Host lists disagree.** The [official overview](https://modelcontextprotocol.io/extensions/apps/overview) doesn't name ChatGPT, while OpenAI's own docs say it implements the standard. Check for capabilities at runtime, not host names.
- **Payload channels differ by client.** In [a2ui#4440](https://github.com/a2ui-project/a2ui/issues/4440), opened on 28 November, Claude for Android flattens an A2UI embedded resource to plain text and the view renders empty. The proposed fix moves the payload to `structuredContent`. Put view data there from the start.
- **The host isn't your security boundary.** The spec only says a host *may* ask the user before running a tool call the UI starts. Treat every app-only tool as a public endpoint: authorise inside the tool, every time.

The useful question was never "server or model". It's which part of the screen has to exist before the customer asks. Make that part the button, and let everything else be generated.
