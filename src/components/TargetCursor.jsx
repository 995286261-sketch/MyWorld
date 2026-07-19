import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './TargetCursor.css'

function TargetCursor({
  targetSelector = '.cursor-target',
  spinDuration = 2,
  hoverDuration = 0.2,
  parallaxOn = true,
  cursorColor = '#caff55',
  cursorColorOnTarget = '#caff55',
}) {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const cornersRef = useRef([])
  const targetRef = useRef(null)
  const spinRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return undefined
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (isTouchDevice) return undefined

    cornersRef.current = Array.from(cursor.querySelectorAll('.target-cursor-corner'))
    gsap.set(cursor, { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    gsap.set(cornersRef.current, {
      x: (index) => [-18, 18, 18, -18][index],
      y: (index) => [-18, -18, 18, 18][index],
    })

    spinRef.current = gsap.to(cursor, {
      rotation: '+=360',
      duration: spinDuration,
      ease: 'none',
      repeat: -1,
    })

    const moveCursor = (event) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.12,
        ease: 'power3.out',
        overwrite: 'auto',
      })

      const target = targetRef.current
      if (!target || !parallaxOn) return
      const rect = target.getBoundingClientRect()
      const dx = (event.clientX - rect.left) / rect.width - 0.5
      const dy = (event.clientY - rect.top) / rect.height - 0.5
      gsap.to(cornersRef.current, {
        x: (index) => [-20 - dx * 8, 20 - dx * 8, 20 - dx * 8, -20 - dx * 8][index],
        y: (index) => [-20 - dy * 8, -20 - dy * 8, 20 - dy * 8, 20 - dy * 8][index],
        duration: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    const enterTarget = (event) => {
      const target = event.target.closest(targetSelector)
      if (!target) return
      targetRef.current = target
      const rect = target.getBoundingClientRect()
      spinRef.current?.pause()

      gsap.to(cursor, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        rotation: 0,
        autoAlpha: 1,
        duration: hoverDuration,
        ease: 'power3.out',
      })
      gsap.to(dotRef.current, {
        scale: 0.85,
        backgroundColor: cursorColorOnTarget,
        duration: hoverDuration,
      })
      gsap.to(cornersRef.current, {
        borderColor: cursorColorOnTarget,
        x: (index) => [-20, 20, 20, -20][index],
        y: (index) => [-20, -20, 20, 20][index],
        duration: hoverDuration,
        ease: 'power3.out',
      })
    }

    const leaveTarget = (event) => {
      const target = event.target.closest(targetSelector)
      if (!target || target !== targetRef.current) return
      targetRef.current = null
      spinRef.current?.resume()

      gsap.to(cursor, { autoAlpha: 0, duration: 0.22, ease: 'power2.out' })
      gsap.to(dotRef.current, {
        scale: 1,
        backgroundColor: cursorColor,
        duration: 0.2,
      })
      gsap.to(cornersRef.current, {
        borderColor: cursorColor,
        x: (index) => [-18, 18, 18, -18][index],
        y: (index) => [-18, -18, 18, 18][index],
        duration: 0.26,
        ease: 'power3.out',
      })
    }

    window.addEventListener('pointermove', moveCursor)
    document.addEventListener('pointerover', enterTarget)
    document.addEventListener('pointerout', leaveTarget)

    return () => {
      window.removeEventListener('pointermove', moveCursor)
      document.removeEventListener('pointerover', enterTarget)
      document.removeEventListener('pointerout', leaveTarget)
      spinRef.current?.kill()
      gsap.killTweensOf([cursor, dotRef.current, ...cornersRef.current])
    }
  }, [cursorColor, cursorColorOnTarget, hoverDuration, parallaxOn, spinDuration, targetSelector])

  return (
    <div className="target-cursor-wrapper" ref={cursorRef} aria-hidden="true">
      <div className="target-cursor-dot" ref={dotRef} style={{ backgroundColor: cursorColor }} />
      <div className="target-cursor-corner corner-tl" style={{ borderColor: cursorColor }} />
      <div className="target-cursor-corner corner-tr" style={{ borderColor: cursorColor }} />
      <div className="target-cursor-corner corner-br" style={{ borderColor: cursorColor }} />
      <div className="target-cursor-corner corner-bl" style={{ borderColor: cursorColor }} />
    </div>
  )
}

export default TargetCursor
