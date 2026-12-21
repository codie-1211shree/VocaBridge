import React, { useState, useEffect } from 'react'

export default function AnimatedCounter({ value, duration = 1200, prefix = '', suffix = '' }) {
  // Parse target number from value string or number (e.g., "50,000+" -> 50000)
  const isString = typeof value === 'string'
  const numericTarget = isString 
    ? parseInt(value.replace(/[^0-9]/g, ''), 10) || 0 
    : value

  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp = null
    let animationFrameId = null

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress)
      setCount(Math.floor(easedProgress * numericTarget))

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step)
      } else {
        setCount(numericTarget)
      }
    }

    animationFrameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrameId)
  }, [numericTarget, duration])

  // Format with commas if large
  const formattedCount = count.toLocaleString()

  if (isString) {
    if (value.includes('+')) return <>{prefix}{formattedCount}+{suffix}</>
    if (value.includes('%')) return <>{prefix}{formattedCount}%{suffix}</>
    if (value.includes('★')) return <>{prefix}{(count / 10).toFixed(1)}★{suffix}</>
    return <>{prefix}{formattedCount}{suffix}</>
  }

  return <>{prefix}{formattedCount}{suffix}</>
}
