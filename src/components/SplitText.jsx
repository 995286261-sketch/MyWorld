import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function splitContent(text, splitType) {
  if (splitType === 'words') {
    return text.split(/(\s+)/).map((part, index) => ({
      value: part,
      isSpace: /^\s+$/.test(part),
      key: `${part}-${index}`,
    }))
  }

  return Array.from(text).map((char, index) => ({
    value: char,
    isSpace: char === ' ',
    key: `${char}-${index}`,
  }))
}

function SplitText({
  text,
  className = '',
  delay = 50,
  duration = 1,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  tag = 'p',
  onLetterAnimationComplete,
}) {
  const ref = useRef(null)
  const onCompleteRef = useRef(onLetterAnimationComplete)

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete
  }, [onLetterAnimationComplete])

  useEffect(() => {
    if (!ref.current || !text) return undefined

    const context = gsap.context(() => {
      const targets = ref.current.querySelectorAll('.split-unit')

      gsap.fromTo(targets, from, {
        ...to,
        duration,
        ease,
        stagger: delay / 1000,
        onComplete: () => onCompleteRef.current?.(),
      })
    }, ref)

    return () => context.revert()
  }, [text, delay, duration, ease, splitType])

  const Tag = tag
  const units = splitContent(text, splitType)

  return (
    <Tag ref={ref} className={`split-parent ${className}`} aria-label={text}>
      {units.map((unit) => (
        <span className="split-unit" aria-hidden="true" key={unit.key}>
          {unit.isSpace ? '\u00a0' : unit.value}
        </span>
      ))}
    </Tag>
  )
}

export default SplitText
