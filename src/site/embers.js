/**
 * Embers drifting up and to the left off the résumé's sunset.
 *
 * Any `<canvas data-embers="count">` gets a field of them. `data-embers-from`
 * is how far across the canvas they start, as a share of its width, so they
 * can rise from the light and leave the words alone.
 *
 * With reduced motion the field is drawn once and holds still.
 */

const TAU = Math.PI * 2

function spark(from, anywhere) {
  return {
    x: from + Math.random() * (1.1 - from),
    y: anywhere ? Math.random() : 1.03,
    r: 0.6 + Math.random() * 1.7,
    rise: 0.03 + Math.random() * 0.06,
    drift: 0.012 + Math.random() * 0.03,
    phase: Math.random() * TAU,
  }
}

function draw(field, dt) {
  const { canvas, ctx, from, sparks } = field
  const density = Math.min(window.devicePixelRatio || 1, 2)
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const w = Math.round(width * density)
  const h = Math.round(height * density)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }

  ctx.setTransform(density, 0, 0, density, 0, 0)
  ctx.clearRect(0, 0, width, height)
  ctx.globalCompositeOperation = "lighter"

  sparks.forEach((s, i) => {
    s.phase += dt * 1.6
    s.y -= s.rise * dt
    s.x -= (s.drift + Math.sin(s.phase) * 0.008) * dt
    if (s.y < -0.03 || s.x < -0.02) sparks[i] = spark(from, false)

    /* Fades out towards the top, and flickers on the way. */
    const alpha =
      Math.max(0, Math.min(1, s.y * 1.6)) *
      (0.5 + 0.4 * Math.sin(s.phase * 1.7))
    for (const [colour, strength, radius] of [
      ["255 150 50", 0.22, 3.4],
      ["255 215 140", 1, 1],
    ]) {
      ctx.fillStyle = `rgb(${colour} / ${alpha * strength})`
      ctx.beginPath()
      ctx.arc(s.x * width, s.y * height, s.r * radius, 0, TAU)
      ctx.fill()
    }
  })
}

export function mountEmbers() {
  const moving = document.documentElement.dataset.motion === "full"
  const fields = [...document.querySelectorAll("[data-embers]")].map(canvas => {
    const from = Number(canvas.dataset.embersFrom) || 0
    const count = Number(canvas.dataset.embers)
    return {
      canvas,
      from,
      ctx: canvas.getContext("2d"),
      sparks: Array.from({ length: count }, () => spark(from, true)),
      onScreen: false,
    }
  })

  let frame = 0
  let last = 0
  const tick = now => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const showing = fields.filter(field => field.onScreen)
    showing.forEach(field => draw(field, dt))
    frame = showing.length ? requestAnimationFrame(tick) : 0
  }

  /* Resizing clears a canvas, so a still field has to be drawn again. */
  const resized = new ResizeObserver(() => fields.forEach(f => draw(f, 0)))
  const seen = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      fields.find(f => f.canvas === entry.target).onScreen =
        entry.isIntersecting
    })
    if (moving && !frame) frame = requestAnimationFrame(tick)
  })
  fields.forEach(({ canvas }) => {
    resized.observe(canvas)
    seen.observe(canvas)
  })

  return () => {
    cancelAnimationFrame(frame)
    resized.disconnect()
    seen.disconnect()
  }
}
