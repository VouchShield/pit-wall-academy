import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const HELMETS = [
  { emoji: '🔴', label: 'Red Racer' },
  { emoji: '🔵', label: 'Blue Falcon' },
  { emoji: '🟡', label: 'Gold Rush' },
  { emoji: '⚪', label: 'Silver Arrow' },
]

export default function Onboarding() {
  const { setPilotName, setHelmet } = useApp()
  const [selectedHelmet, setSelectedHelmet] = useState(0)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function handleJoin() {
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Enter your pilot name to continue!')
      return
    }
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters.')
      return
    }
    setHelmet(HELMETS[selectedHelmet].emoji)
    setPilotName(trimmed)
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'var(--bg-deep)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          maxWidth: 480,
          width: '100%',
        }}
      >
        {/* Logo / Header */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>🏎️</div>
          <h1 className="font-display" style={{
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--accent-orange)',
            margin: 0,
          }}>
            Pit Wall Academy
          </h1>
          <p className="font-body text-secondary" style={{ fontSize: 15, marginTop: 6 }}>
            Choose your helmet. Enter your name. Join the grid.
          </p>
        </div>

        {/* Helmet selector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Choose Your Helmet
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {HELMETS.map((h, i) => (
              <motion.button
                key={i}
                onClick={() => setSelectedHelmet(i)}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  border: `2px solid ${selectedHelmet === i ? 'var(--accent-orange)' : 'var(--border-subtle)'}`,
                  background: selectedHelmet === i ? 'rgba(255,107,0,0.12)' : 'var(--bg-raised)',
                  fontSize: 28,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                  boxShadow: selectedHelmet === i ? 'var(--glow-orange)' : 'none',
                }}
              >
                {h.emoji}
              </motion.button>
            ))}
          </div>
          <div className="font-data text-orange" style={{ fontSize: 12, letterSpacing: '0.08em' }}>
            {HELMETS[selectedHelmet].label}
          </div>
        </div>

        {/* Name input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Your Pilot Name
          </div>
          <input
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleJoin()}
            placeholder="e.g. Max, Lena, Charlie..."
            maxLength={20}
            autoComplete="off"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.04em',
              padding: '14px 18px',
              background: 'var(--bg-panel)',
              border: `1px solid ${error ? 'var(--accent-red)' : 'var(--border-subtle)'}`,
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              textTransform: 'uppercase',
            }}
          />
          {error && (
            <div className="font-data" style={{ fontSize: 12, color: 'var(--accent-red)', letterSpacing: '0.06em' }}>
              {error}
            </div>
          )}
        </div>

        {/* Join button */}
        <motion.button
          className="btn btn-primary"
          onClick={handleJoin}
          whileTap={{ scale: 0.97 }}
          style={{ width: '100%', fontSize: 17, letterSpacing: '0.1em', minHeight: 64 }}
        >
          {HELMETS[selectedHelmet].emoji} Join the Academy
        </motion.button>

        <div className="font-data text-muted" style={{ fontSize: 11, letterSpacing: '0.06em', textAlign: 'center' }}>
          8 Grand Prix rounds · 256 questions · Build your LEGO car!
        </div>
      </motion.div>
    </div>
  )
}
