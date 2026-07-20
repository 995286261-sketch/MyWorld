import React, { useEffect, useRef, useState } from 'react'

function RenderWhenNear({ children, delayMs = 0, rootMargin = '520px' }) {
  const sentinelRef = useRef(null)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (shouldRender) return undefined
    const sentinel = sentinelRef.current
    if (!sentinel) return undefined

    let timeoutId = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        timeoutId = window.setTimeout(() => setShouldRender(true), delayMs)
        observer.disconnect()
      },
      { rootMargin },
    )

    observer.observe(sentinel)
    return () => {
      observer.disconnect()
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [delayMs, rootMargin, shouldRender])

  if (shouldRender) return children

  return <span className="lazy-scene-sentinel" ref={sentinelRef} aria-hidden="true" />
}

export default RenderWhenNear
