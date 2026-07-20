import React, { useEffect, useRef } from 'react'
import './ElectricBorder.css'

const PAD = 28

function noise(value) {
  const n = Math.sin(value * 12.9898) * 43758.5453
  return n - Math.floor(n)
}

function smoothNoise(x) {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return noise(i) * (1 - u) + noise(i + 1) * u
}

function roundedRectPoint(t, width, height, radius) {
  const straightW = width - radius * 2
  const straightH = height - radius * 2
  const arc = Math.PI * radius * 0.5
  const perimeter = straightW * 2 + straightH * 2 + arc * 4
  let d = t * perimeter

  if (d <= straightW) return { x: radius + d, y: 0, nx: 0, ny: -1 }
  d -= straightW
  if (d <= arc) {
    const a = -Math.PI / 2 + d / radius
    return { x: width - radius + Math.cos(a) * radius, y: radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) }
  }
  d -= arc
  if (d <= straightH) return { x: width, y: radius + d, nx: 1, ny: 0 }
  d -= straightH
  if (d <= arc) {
    const a = d / radius
    return {
      x: width - radius + Math.cos(a) * radius,
      y: height - radius + Math.sin(a) * radius,
      nx: Math.cos(a),
      ny: Math.sin(a),
    }
  }
  d -= arc
  if (d <= straightW) return { x: width - radius - d, y: height, nx: 0, ny: 1 }
  d -= straightW
  if (d <= arc) {
    const a = Math.PI / 2 + d / radius
    return { x: radius + Math.cos(a) * radius, y: height - radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) }
  }
  d -= arc
  if (d <= straightH) return { x: 0, y: height - radius - d, nx: -1, ny: 0 }
  d -= straightH
  const a = Math.PI + d / radius
  return { x: radius + Math.cos(a) * radius, y: radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) }
}

function drawPath(ctx, width, height, radius, time, chaos, color, alpha, lineWidth, blur = 0) {
  const samples = Math.max(120, Math.floor((width + height) * 0.75))

  ctx.save()
  ctx.strokeStyle = color
  ctx.globalAlpha = alpha
  ctx.lineWidth = lineWidth
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.shadowBlur = blur
  ctx.shadowColor = color
  ctx.beginPath()

  for (let index = 0; index <= samples; index += 1) {
    const t = index / samples
    const p = roundedRectPoint(t, width, height, radius)
    const crackle =
      (smoothNoise(t * 82 + time * 2.2) - 0.5) * chaos +
      (smoothNoise(t * 231 - time * 3.4) - 0.5) * chaos * 0.45
    const burst = smoothNoise(t * 19 + Math.floor(time * 5) * 7) > 0.76 ? chaos * 0.42 : 0
    const displacement = crackle + burst
    const x = PAD + p.x + p.nx * displacement
    const y = PAD + p.y + p.ny * displacement

    if (index === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }

  ctx.closePath()
  ctx.stroke()
  ctx.restore()
}

function drawBolts(ctx, width, height, radius, time, chaos, color) {
  const boltCount = 7

  for (let bolt = 0; bolt < boltCount; bolt += 1) {
    const seed = bolt * 37.73
    const head = (time * 0.18 + noise(seed) + bolt * 0.137) % 1
    const length = 0.035 + noise(seed + 4) * 0.052
    const segments = 13

    ctx.save()
    ctx.strokeStyle = bolt % 3 === 0 ? '#f7fff9' : color
    ctx.globalAlpha = 0.5 + noise(seed + Math.floor(time * 7)) * 0.42
    ctx.lineWidth = bolt % 3 === 0 ? 1.25 : 1.8
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.shadowBlur = 16
    ctx.shadowColor = color
    ctx.beginPath()

    for (let index = 0; index <= segments; index += 1) {
      const t = (head + (index / segments) * length) % 1
      const p = roundedRectPoint(t, width, height, radius)
      const zigzag = (index % 2 === 0 ? 1 : -1) * (2 + noise(seed + index * 9 + Math.floor(time * 10)) * chaos * 0.45)
      const drift = (smoothNoise(t * 150 + time * 5 + seed) - 0.5) * chaos * 0.5
      const x = PAD + p.x + p.nx * (zigzag + drift)
      const y = PAD + p.y + p.ny * (zigzag + drift)

      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }

    ctx.stroke()
    ctx.restore()
  }
}

function ElectricBorder({
  children,
  color = '#7df9ff',
  accentColor = '#caff55',
  className = '',
  speed = 1,
  chaos = 10,
  borderRadius = 8,
  maxFps = 30,
  ...rest
}) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let frame = 0
    let isVisible = false
    let width = 1
    let height = 1
    let dpr = 1
    let start = performance.now()
    let lastPaint = 0
    const frameInterval = 1000 / Math.max(1, maxFps)

    const resize = () => {
      const rect = container.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor((width + PAD * 2) * dpr)
      canvas.height = Math.floor((height + PAD * 2) * dpr)
      canvas.style.width = `${width + PAD * 2}px`
      canvas.style.height = `${height + PAD * 2}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const render = (now) => {
      if (now - lastPaint < frameInterval) {
        if (isVisible) frame = window.requestAnimationFrame(render)
        return
      }
      lastPaint = now
      const time = ((now - start) / 1000) * speed
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width + PAD * 2, height + PAD * 2)

      drawPath(ctx, width, height, borderRadius, time, chaos * 0.8, color, 0.18, 10, 28)
      drawPath(ctx, width, height, borderRadius, time + 2.4, chaos * 0.68, accentColor, 0.22, 5, 18)
      drawPath(ctx, width, height, borderRadius, time, chaos, color, 0.78, 1.7, 8)
      drawPath(ctx, width, height, borderRadius, time + 1.1, chaos * 0.55, '#f7fff9', 0.72, 0.85, 5)
      drawBolts(ctx, width, height, borderRadius, time, chaos, color)

      if (isVisible) frame = window.requestAnimationFrame(render)
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !frame) {
          start = performance.now()
          lastPaint = 0
          frame = window.requestAnimationFrame(render)
        }
        if (!isVisible && frame) {
          window.cancelAnimationFrame(frame)
          frame = 0
        }
      },
      { rootMargin: '160px' },
    )

    resizeObserver.observe(container)
    intersectionObserver.observe(container)
    resize()

    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [accentColor, borderRadius, chaos, color, maxFps, speed])

  return (
    <div className={`electric-border ${className}`} ref={containerRef} style={{ borderRadius }} {...rest}>
      <div className="electric-border-canvas-wrap">
        <canvas className="electric-border-canvas" ref={canvasRef} />
      </div>
      <div className="electric-border-content">{children}</div>
    </div>
  )
}

export default ElectricBorder
