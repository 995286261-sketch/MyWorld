import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './TargetCursor.css'

const REST_SIZE = 48
const TARGET_PADDING = 10

function TargetCursor({
  targetSelector = '.cursor-target',
  activeAreaSelector = null,
  spinDuration = 2,
  hoverDuration = 0.2,
  parallaxOn = true,
  cursorColor = '#caff55',
  cursorColorOnTarget = '#caff55',
}) {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const cornersRef = useRef([])
  const spinRef = useRef(null)
  const activeTargetRef = useRef(null)
  const isActiveRef = useRef(!activeAreaSelector)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return undefined
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (isTouchDevice) return undefined

    cornersRef.current = Array.from(cursor.querySelectorAll('.target-cursor-corner'))

    const isInsideActiveArea = (event) => {
      if (!activeAreaSelector) return true
      if (!isActiveRef.current) return false
      const area = document.querySelector(activeAreaSelector)
      if (!area) return true
      const rect = area.getBoundingClientRect()
      return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
    }

    const placeCorners = (width, height, offsetX = 0, offsetY = 0, duration = hoverDuration) => {
      const halfW = width / 2
      const halfH = height / 2
      const positions = [
        { x: -halfW + offsetX, y: -halfH + offsetY },
        { x: halfW + offsetX, y: -halfH + offsetY },
        { x: halfW + offsetX, y: halfH + offsetY },
        { x: -halfW + offsetX, y: halfH + offsetY },
      ]

      gsap.to(cornersRef.current, {
        x: (index) => positions[index].x,
        y: (index) => positions[index].y,
        duration,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      autoAlpha: 0,
      scale: 0.96,
    })
    placeCorners(REST_SIZE, REST_SIZE, 0, 0, 0)

    spinRef.current = gsap.to(cursor, {
      rotation: '+=360',
      duration: spinDuration,
      ease: 'none',
      repeat: -1,
    })

    const setCursorActive = (active) => {
      isActiveRef.current = active
      if (active) {
        spinRef.current?.resume()
        return
      }

      activeTargetRef.current = null
      spinRef.current?.pause()
      gsap.to(cursor, { autoAlpha: 0, duration: 0.16, ease: 'power2.out' })
    }

    let activeAreaObserver = null
    if (activeAreaSelector) {
      const area = document.querySelector(activeAreaSelector)
      if (area) {
        activeAreaObserver = new IntersectionObserver(
          ([entry]) => setCursorActive(entry.isIntersecting),
          { rootMargin: '120px' },
        )
        activeAreaObserver.observe(area)
        setCursorActive(area.getBoundingClientRect().bottom > -120 && area.getBoundingClientRect().top < window.innerHeight + 120)
      }
    }

    const moveCursor = (event) => {
      if (!isInsideActiveArea(event)) {
        activeTargetRef.current = null
        gsap.to(cursor, { autoAlpha: 0, duration: 0.2, ease: 'power2.out' })
        return
      }

      const target = activeTargetRef.current
      if (!target) {
        gsap.to(cursor, {
          x: event.clientX,
          y: event.clientY,
          autoAlpha: 1,
          duration: 0.14,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        return
      }

      const rect = target.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = (event.clientX - centerX) / Math.max(rect.width, 1)
      const dy = (event.clientY - centerY) / Math.max(rect.height, 1)

      gsap.to(cursor, {
        x: centerX + (parallaxOn ? dx * 12 : 0),
        y: centerY + (parallaxOn ? dy * 12 : 0),
        autoAlpha: 1,
        duration: 0.18,
        ease: 'power3.out',
        overwrite: 'auto',
      })

      if (parallaxOn) {
        placeCorners(rect.width + TARGET_PADDING * 2, rect.height + TARGET_PADDING * 2, -dx * 10, -dy * 10, 0.18)
      }
    }

    const enterTarget = (event) => {
      const target = event.target.closest(targetSelector)
      if (!target || activeTargetRef.current === target) return

      activeTargetRef.current = target
      const rect = target.getBoundingClientRect()
      spinRef.current?.pause()

      gsap.to(cursor, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        rotation: 0,
        scale: 1,
        autoAlpha: 1,
        duration: hoverDuration,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      gsap.to(dotRef.current, {
        scale: 0.72,
        backgroundColor: cursorColorOnTarget,
        duration: hoverDuration,
      })
      gsap.to(cornersRef.current, {
        borderColor: cursorColorOnTarget,
        duration: hoverDuration,
      })
      placeCorners(rect.width + TARGET_PADDING * 2, rect.height + TARGET_PADDING * 2)
    }

    const leaveTarget = (event) => {
      const target = event.target.closest(targetSelector)
      if (!target || activeTargetRef.current !== target) return

      activeTargetRef.current = null
      spinRef.current?.resume()

      gsap.to(cursor, {
        scale: 0.96,
        duration: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      })
      gsap.to(dotRef.current, {
        scale: 1,
        backgroundColor: cursorColor,
        duration: 0.18,
      })
      gsap.to(cornersRef.current, {
        borderColor: cursorColor,
        duration: 0.18,
      })
      placeCorners(REST_SIZE, REST_SIZE, 0, 0, 0.24)
    }

    const mouseDown = () => {
      gsap.to(cursor, { scale: activeTargetRef.current ? 0.96 : 0.86, duration: 0.12 })
      gsap.to(dotRef.current, { scale: 0.6, duration: 0.12 })
    }

    const mouseUp = () => {
      gsap.to(cursor, { scale: activeTargetRef.current ? 1 : 0.96, duration: 0.16 })
      gsap.to(dotRef.current, { scale: activeTargetRef.current ? 0.72 : 1, duration: 0.16 })
    }

    window.addEventListener('pointermove', moveCursor)
    window.addEventListener('pointerdown', mouseDown)
    window.addEventListener('pointerup', mouseUp)
    document.addEventListener('pointerover', enterTarget)
    document.addEventListener('pointerout', leaveTarget)

    return () => {
      window.removeEventListener('pointermove', moveCursor)
      window.removeEventListener('pointerdown', mouseDown)
      window.removeEventListener('pointerup', mouseUp)
      document.removeEventListener('pointerover', enterTarget)
      document.removeEventListener('pointerout', leaveTarget)
      activeAreaObserver?.disconnect()
      spinRef.current?.kill()
      gsap.killTweensOf([cursor, dotRef.current, ...cornersRef.current])
    }
  }, [activeAreaSelector, cursorColor, cursorColorOnTarget, hoverDuration, parallaxOn, spinDuration, targetSelector])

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
