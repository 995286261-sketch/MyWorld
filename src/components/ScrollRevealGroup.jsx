import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function ScrollRevealGroup({
  children,
  className = '',
  selector = '.reveal-item',
  threshold = 0.28,
  rootMargin = '0px 0px -12% 0px',
  stagger = 0.1,
  duration = 0.72,
  y = 28,
}) {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const targets = Array.from(root.querySelectorAll(selector))
    if (!targets.length) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(targets, { opacity: 1, y: 0, filter: 'blur(0px)' })
      return undefined
    }

    gsap.set(targets, { opacity: 0, y, filter: 'blur(10px)' })

    const context = gsap.context(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return

          gsap.to(targets, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration,
            ease: 'power3.out',
            stagger,
            overwrite: true,
          })
          observer.disconnect()
        },
        { threshold, rootMargin },
      )

      observer.observe(root)

      return () => observer.disconnect()
    }, root)

    return () => context.revert()
  }, [duration, rootMargin, selector, stagger, threshold, y])

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  )
}

export default ScrollRevealGroup
