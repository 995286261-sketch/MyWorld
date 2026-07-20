import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function ScrollRevealGroup({
  children,
  className = '',
  selector = '.reveal-item',
  threshold = 0.22,
  rootMargin = '0px 0px -18% 0px',
  stagger = 0.14,
  duration = 0.95,
  y = 42,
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

    const hiddenState = { opacity: 0, y, filter: 'blur(14px)' }
    const visibleState = { opacity: 1, y: 0, filter: 'blur(0px)' }

    gsap.set(targets, hiddenState)

    const context = gsap.context(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            gsap.to(targets, {
              ...visibleState,
              duration,
              ease: 'power3.out',
              stagger,
              overwrite: true,
            })
            return
          }

          gsap.set(targets, hiddenState)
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
