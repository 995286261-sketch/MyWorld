import React from 'react'
import './ElectricBorder.css'

function ElectricBorder({
  children,
  color = '#caff55',
  className = '',
  speed = 3.2,
  borderRadius = 8,
  intensity = 0.42,
}) {
  return (
    <div
      className={`electric-border ${className}`}
      style={{
        '--electric-color': color,
        '--electric-speed': `${speed}s`,
        '--electric-radius': `${borderRadius}px`,
        '--electric-intensity': intensity,
      }}
    >
      <span className="electric-border-line" />
      <span className="electric-border-glow" />
      <div className="electric-border-content">{children}</div>
    </div>
  )
}

export default ElectricBorder
