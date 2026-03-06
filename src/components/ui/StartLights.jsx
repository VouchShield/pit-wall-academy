import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function StartLights({ onComplete }) {
  const [lit, setLit] = useState(0)   // 0–5: how many lights are on
  const [out, setOut] = useState(false) // all lights go out = race starts

  useEffect(() => {
    const timers = []
    // Light up 1 by 1
    for (let i = 1; i <= 5; i++) {
      timers.push(setTimeout(() => setLit(i), i * 280))
    }
    // All out after 1.8s
    timers.push(setTimeout(() => {
      setOut(true)
      setLit(0)
    }, 1900))
    // Callback
    timers.push(setTimeout(() => {
      onComplete?.()
    }, 2400))
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className={`start-light ${lit > i && !out ? 'on' : out ? 'out' : ''}`}
          animate={lit > i && !out ? {
            scale: [1, 1.15, 1],
          } : { scale: 1 }}
          transition={{ duration: 0.15 }}
        />
      ))}
    </div>
  )
}
