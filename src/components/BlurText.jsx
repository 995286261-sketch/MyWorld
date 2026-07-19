import React from 'react'
import './BlurText.css'

function splitText(text, animateBy) {
  if (animateBy === 'letters') {
    return Array.from(text).map((value, index) => ({
      value,
      isSpace: value === ' ',
      key: `${value}-${index}`,
    }))
  }

  return text.split(/(\s+)/).map((value, index) => ({
    value,
    isSpace: /^\s+$/.test(value),
    key: `${value}-${index}`,
  }))
}

function BlurText({
  text = '',
  className = '',
  delay = 70,
  animateBy = 'words',
  direction = 'bottom',
  stepDuration = 0.56,
  tag = 'p',
}) {
  const Tag = tag
  const units = splitText(text, animateBy)

  return (
    <Tag className={`blur-text ${className}`} aria-label={text}>
      {units.map((unit, index) => (
        <span
          className="blur-text-unit"
          style={{
            '--blur-delay': `${index * delay}ms`,
            '--blur-duration': `${stepDuration}s`,
            '--blur-y': direction === 'top' ? '-18px' : '18px',
          }}
          aria-hidden="true"
          key={unit.key}
        >
          {unit.isSpace ? '\u00a0' : unit.value}
        </span>
      ))}
    </Tag>
  )
}

export default BlurText
