import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function Counter({
  value,
  decimals = 0,
  suffix = '',
  duration = 1800,
}) {
  const ref = useRef(null)

  const inView = useInView(ref, {
    once: true,
    margin: '-80px',
  })

  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return

    const numericValue = Number(value) || 0

    let startTime = null
    let rafId

    const step = (timestamp) => {
      if (!startTime) {
        startTime = timestamp
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      )

      // Smooth ease-out
      const eased =
        progress === 1
          ? 1
          : 1 - Math.pow(2, -10 * progress)

      setDisplay(numericValue * eased)

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [inView, value, duration])

  const formattedValue = display.toFixed(decimals)

  return (
    <span
      ref={ref}
      aria-label={`${value}${suffix}`}
      className="tabular-nums"
    >
      {formattedValue}
      {suffix}
    </span>
  )
}