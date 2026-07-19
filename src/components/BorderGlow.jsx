import React, { useCallback, useMemo, useRef } from 'react'
import './BorderGlow.css'

function parseHsl(value) {
  const match = value.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
  if (!match) return { h: 84, s: 100, l: 66 }
  return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) }
}

function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHsl(glowColor)
  const base = `${h}deg ${s}% ${l}%`
  const opacities = [100, 62, 46, 32, 20, 12]
  const keys = ['', '-60', '-45', '-30', '-20', '-10']

  return opacities.reduce((vars, opacity, index) => {
    vars[`--glow-color${keys[index]}`] = `hsl(${base} / ${Math.min(opacity * intensity, 100)}%)`
    return vars
  }, {})
}

function BorderGlow({
  children,
  className = '',
  glowColor = '84 100 66',
  borderRadius = 28,
  glowRadius = 34,
  glowIntensity = 1,
  coneSpread = 26,
  fillOpacity = 0.22,
}) {
  const cardRef = useRef(null)
  const styleVars = useMemo(
    () => ({
      '--border-radius': `${borderRadius}px`,
      '--glow-padding': `${glowRadius}px`,
      '--cone-spread': coneSpread,
      '--fill-opacity': fillOpacity,
      ...buildGlowVars(glowColor, glowIntensity),
    }),
    [borderRadius, coneSpread, fillOpacity, glowColor, glowIntensity, glowRadius],
  )

  const handlePointerMove = useCallback((event) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = x - cx
    const dy = y - cy
    const edgeX = Math.abs(dx) / cx
    const edgeY = Math.abs(dy) / cy
    const edge = Math.min(Math.max(Math.max(edgeX, edgeY), 0), 1)
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90
    if (angle < 0) angle += 360

    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(2)}`)
    card.style.setProperty('--cursor-angle', `${angle.toFixed(2)}deg`)
    card.style.setProperty('--pointer-x', `${x}px`)
    card.style.setProperty('--pointer-y', `${y}px`)
  }, [])

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--edge-proximity', '0')
  }, [])

  return (
    <div
      className={`border-glow-card ${className}`}
      ref={cardRef}
      style={styleVars}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="edge-light" />
      <span className="cursor-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  )
}

export default BorderGlow
