import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './ChromaGrid.css'

function ChromaGrid({ items, className = '', radius = 360, damping = 0.42, fadeOut = 0.5, ease = 'power3.out' }) {
  const rootRef = useRef(null)
  const fadeRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const targetPos = useRef({ x: 0, y: 0 })
  const setX = useRef(null)
  const setY = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    setX.current = gsap.quickSetter(root, '--x', 'px')
    setY.current = gsap.quickSetter(root, '--y', 'px')
    const rect = root.getBoundingClientRect()
    pos.current = { x: rect.width * 0.55, y: rect.height * 0.42 }
    setX.current(pos.current.x)
    setY.current(pos.current.y)

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      gsap.killTweensOf(pos.current)
      gsap.killTweensOf(fadeRef.current)
    }
  }, [])

  const scheduleMove = (x, y) => {
    targetPos.current = { x, y }
    if (frameRef.current) return

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0
      gsap.to(pos.current, {
        x: targetPos.current.x,
        y: targetPos.current.y,
        duration: damping,
        ease,
        onUpdate: () => {
          setX.current?.(pos.current.x)
          setY.current?.(pos.current.y)
        },
        overwrite: true,
      })
    })
  }

  const handlePointerMove = (event) => {
    const root = rootRef.current
    if (!root) return
    const rect = root.getBoundingClientRect()
    scheduleMove(event.clientX - rect.left, event.clientY - rect.top)
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.22, overwrite: true })
  }

  const handlePointerLeave = () => {
    gsap.to(fadeRef.current, { opacity: 1, duration: fadeOut, overwrite: true })
  }

  const handleCardMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      className={`chroma-grid ${className}`}
      ref={rootRef}
      data-motion-card-group
      style={{ '--r': `${radius}px` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {items.map((item) => (
        <article
          className="chroma-card"
          key={item.title}
          data-motion-card
          onPointerMove={handleCardMove}
          style={{
            '--card-border': item.borderColor,
            '--card-gradient': item.gradient,
          }}
        >
          <div className="chroma-img-wrapper">
            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
          </div>
          <footer className="chroma-info">
            <span className="chroma-tag">{item.subtitle}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a href={item.url} target="_blank" rel="noreferrer" aria-label={`${item.title} project link`}>
              Open
            </a>
          </footer>
        </article>
      ))}
      <div className="chroma-overlay" />
      <div className="chroma-fade" ref={fadeRef} />
    </div>
  )
}

export default ChromaGrid
