import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const HELMETS = [
  { emoji: '🔴', label: 'Red Racer' },
  { emoji: '🔵', label: 'Blue Falcon' },
  { emoji: '🟡', label: 'Gold Rush' },
  { emoji: '⚪', label: 'Silver Arrow' },
]

export default function Settings() {
  const { progress, setPilotName, setHelmet, resetProgress, navigateTo } = useApp()

  const [nameInput, setNameInput] = useState(progress.pilotName)
  const [nameError, setNameError] = useState('')
  const [nameSaved, setNameSaved] = useState(false)

  const currentHelmetIdx = HELMETS.findIndex(h => h.emoji === progress.pilotHelmet)
  const [selectedHelmet, setSelectedHelmet] = useState(currentHelmetIdx >= 0 ? currentHelmetIdx : 0)
  const [helmetSaved, setHelmetSaved] = useState(false)

  const [confirming, setConfirming] = useState(false)

  const totalSessions = Object.keys(progress.completedSessions ?? {}).length

  function handleSaveName() {
    const trimmed = nameInput.trim()
    if (!trimmed || trimmed.length < 2) {
      setNameError('Name must be at least 2 characters.')
      return
    }
    setPilotName(trimmed)
    setNameError('')
    setNameSaved(true)
    setTimeout(() => setNameSaved(false), 2000)
  }

  function handleSaveHelmet() {
    setHelmet(HELMETS[selectedHelmet].emoji)
    setHelmetSaved(true)
    setTimeout(() => setHelmetSaved(false), 2000)
  }

  function handleReset() {
    resetProgress()
    navigateTo('splash')
  }

  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        padding: '12px 24px',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div className="font-display" style={{ fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--accent-orange)' }}>
          ⚙️ Settings
        </div>
        <button className="btn btn-ghost" onClick={() => navigateTo('dashboard')} style={{ fontSize: 12 }}>
          ← Pit Wall
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '28px 40px', display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Section: Pilot Profile */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            style={{ padding: '20px 24px' }}
          >
            <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
              Pilot Profile
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: 'var(--bg-raised)', border: '2px solid var(--border-orange)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              }}>
                {progress.pilotHelmet || '🏎️'}
              </div>
              <div>
                <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {progress.pilotName}
                </div>
                <div className="font-data" style={{ fontSize: 12, color: 'var(--accent-orange)' }}>
                  {progress.totalXP.toLocaleString()} XP
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={nameInput}
                onChange={e => { setNameInput(e.target.value); setNameError(''); setNameSaved(false) }}
                onKeyDown={e => e.key === 'Enter' && handleSaveName()}
                maxLength={20}
                placeholder="New pilot name..."
                style={{
                  flex: 1, fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600,
                  padding: '10px 14px', background: 'var(--bg-input)',
                  border: `1px solid ${nameError ? 'var(--accent-red)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', outline: 'none',
                  textTransform: 'uppercase',
                }}
              />
              <button
                className="btn btn-primary"
                onClick={handleSaveName}
                style={{ fontSize: 13, padding: '10px 18px' }}
              >
                {nameSaved ? '✓ Saved' : 'Save'}
              </button>
            </div>
            {nameError && (
              <div className="font-data" style={{ fontSize: 11, color: 'var(--accent-red)', marginTop: 6 }}>
                {nameError}
              </div>
            )}
          </motion.div>

          {/* Section: Helmet */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ padding: '20px 24px' }}
          >
            <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
              Helmet
            </div>
            <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
              {HELMETS.map((h, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setSelectedHelmet(i); setHelmetSaved(false) }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: 56, height: 56, borderRadius: '50%',
                    border: `2px solid ${selectedHelmet === i ? 'var(--accent-orange)' : 'var(--border-subtle)'}`,
                    background: selectedHelmet === i ? 'rgba(255,107,0,0.12)' : 'var(--bg-raised)',
                    fontSize: 24, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: selectedHelmet === i ? 'var(--glow-orange)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {h.emoji}
                </motion.button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="font-data text-orange" style={{ fontSize: 12 }}>
                {HELMETS[selectedHelmet].label}
              </div>
              <button
                className="btn btn-ghost"
                onClick={handleSaveHelmet}
                style={{ fontSize: 13 }}
              >
                {helmetSaved ? '✓ Saved' : 'Save Helmet'}
              </button>
            </div>
          </motion.div>

          {/* Section: Academy Stats */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{ padding: '20px 24px' }}
          >
            <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
              Academy Stats
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Total XP', value: progress.totalXP.toLocaleString() },
                { label: 'Sessions', value: totalSessions },
                { label: 'Best Streak', value: progress.longestStreak },
                { label: 'Champ Points', value: progress.championshipPoints },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  padding: '10px 14px',
                  background: 'var(--bg-raised)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                }}>
                  <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-yellow)' }}>
                    {value}
                  </div>
                  <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section: Danger Zone */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ padding: '20px 24px', border: '1px solid rgba(255,61,87,0.2)' }}
          >
            <div className="font-data" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10, color: 'var(--accent-red)' }}>
              ⚠️ Danger Zone
            </div>
            <div className="font-body text-secondary" style={{ fontSize: 13, marginBottom: 14, lineHeight: 1.5 }}>
              Reset all progress — XP, badges, session history, and championship points will be permanently erased.
            </div>
            {!confirming ? (
              <button
                className="btn btn-danger"
                onClick={() => setConfirming(true)}
                style={{ fontSize: 13 }}
              >
                Reset All Progress
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="font-data" style={{ fontSize: 12, color: 'var(--accent-red)', letterSpacing: '0.06em' }}>
                  Are you sure? This cannot be undone.
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    className="btn btn-danger"
                    onClick={handleReset}
                    style={{ flex: 1, fontSize: 13 }}
                  >
                    Yes, Reset Everything
                  </button>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setConfirming(false)}
                    style={{ flex: 1, fontSize: 13 }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  )
}
