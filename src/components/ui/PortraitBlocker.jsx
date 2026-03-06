import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PortraitBlocker() {
  const [isPortrait, setIsPortrait] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)')
    setIsPortrait(mq.matches)
    const handler = (e) => setIsPortrait(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <AnimatePresence>
      {isPortrait && (
        <motion.div
          className="portrait-blocker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ zIndex: 9999 }}
        >
          <div style={{ fontSize: 64 }}>↻</div>
          <h2 className="font-display" style={{
            fontSize: 22,
            color: 'var(--accent-orange)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            margin: 0,
          }}>
            Rotate Your Device
          </h2>
          <p className="font-body" style={{
            color: 'var(--text-secondary)',
            fontSize: 16,
            maxWidth: 280,
            textAlign: 'center',
            lineHeight: 1.6,
            margin: 0,
          }}>
            Pit Wall Academy is designed for landscape mode. Rotate your iPad to continue.
          </p>
          <div className="telemetry-line" style={{ width: 120, marginTop: 8 }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
