import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import StartLights from '../ui/StartLights'

export default function SplashScreen() {
  const { navigateTo } = useApp()
  const [phase, setPhase] = useState('lights') // lights | logo | done

  function handleLightsComplete() {
    setPhase('logo')
    setTimeout(() => navigateTo('dashboard'), 1800)
  }

  function handleSkip() {
    navigateTo('dashboard')
  }

  return (
    <div
      className="screen"
      onClick={handleSkip}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        background: 'var(--bg-deep)',
        cursor: 'pointer',
      }}
    >
      {/* Background circuit lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="telemetry-line-blue" style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${15 + i * 14}%`,
            opacity: 0.3,
            animationDelay: `${i * 0.6}s`,
          }} />
        ))}
      </div>

      {/* Start lights sequence */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}
      >
        {/* Light gantry frame */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          padding: '20px 32px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
        }}>
          <div className="font-data text-muted" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Pit Wall Academy
          </div>
          <StartLights onComplete={handleLightsComplete} />
          <div className="font-data text-muted" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Season 1 — Round 1
          </div>
        </div>
      </motion.div>

      {/* Logo reveal */}
      <AnimatePresence>
        {phase === 'logo' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}
          >
            <h1 className="font-display" style={{
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              margin: 0,
              background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}>
              Pit Wall
            </h1>
            <h1 className="font-display" style={{
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              margin: 0,
              color: 'var(--text-primary)',
            }}>
              Academy
            </h1>
            <div className="telemetry-line" style={{ width: 200, marginTop: 4 }} />
            <motion.p
              className="font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                color: 'var(--text-secondary)',
                fontSize: 16,
                fontStyle: 'italic',
                margin: 0,
                letterSpacing: '0.02em',
              }}
            >
              Train your brain. Win the championship.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 32,
          color: 'var(--text-muted)',
          fontSize: 13,
          letterSpacing: '0.08em',
          fontFamily: 'var(--font-data)',
          textTransform: 'uppercase',
        }}
      >
        Tap to skip
      </motion.p>
    </div>
  )
}
