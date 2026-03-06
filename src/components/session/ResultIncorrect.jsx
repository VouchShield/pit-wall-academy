import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { playIncorrect } from '../../hooks/useSound'

const EMPATHY_LINES = [
  "Not quite — but this is how champions learn.",
  "Close call. Let's look at the data together.",
  "The crew's got you. Here's what they found.",
  "Every champion misses one. Let's debrief.",
  "Good attempt, Engineer. The crew has the answer.",
]

export default function ResultIncorrect() {
  const { session, viewExplanation, navigateTo } = useApp()
  const [empathy] = useState(() => EMPATHY_LINES[Math.floor(Math.random() * EMPATHY_LINES.length)])

  // Play incorrect sound on mount
  useEffect(() => { playIncorrect() }, []) // eslint-disable-line

  const lastAnswer = session.lastAnswer
  const userAnswer = lastAnswer?.userAnswer ?? ''
  const correctAnswer = lastAnswer?.correctAnswer ?? ''

  function handleSeeExplanation() {
    viewExplanation()
    navigateTo('explanation')
  }

  return (
    <div className="screen" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 24,
      padding: 40,
      background: 'radial-gradient(ellipse at center, rgba(255,61,87,0.06) 0%, var(--bg-deep) 70%)',
    }}>
      {/* Soft error icon */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 0.5 }}
        style={{
          width: 90,
          height: 90,
          borderRadius: '50%',
          background: 'rgba(255, 61, 87, 0.1)',
          border: '2px solid rgba(255, 61, 87, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
        }}
      >
        🔧
      </motion.div>

      {/* Empathy message */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 22,
          fontStyle: 'italic',
          color: 'var(--text-primary)',
          maxWidth: 420,
          lineHeight: 1.4,
        }}
      >
        "{empathy}"
      </motion.div>

      {/* Answer comparison */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          width: '100%',
          maxWidth: 380,
        }}
      >
        <div style={{
          padding: '12px 20px',
          background: 'rgba(255, 61, 87, 0.08)',
          border: '1px solid rgba(255, 61, 87, 0.25)',
          borderRadius: 'var(--radius-md)',
          fontFamily: 'var(--font-data)',
          fontSize: 16,
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <span>✕</span>
          <span>Your answer: <span style={{ color: 'var(--accent-red)' }}>{userAnswer}</span></span>
        </div>
        <div style={{
          padding: '12px 20px',
          background: 'rgba(0, 230, 118, 0.08)',
          border: '1px solid rgba(0, 230, 118, 0.25)',
          borderRadius: 'var(--radius-md)',
          fontFamily: 'var(--font-data)',
          fontSize: 16,
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <span>✓</span>
          <span>Correct answer: <span style={{ color: 'var(--accent-green)' }}>{correctAnswer}</span></span>
        </div>
      </motion.div>

      {/* No XP lost note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="font-data text-muted"
        style={{ fontSize: 12, letterSpacing: '0.06em', textAlign: 'center', margin: 0 }}
      >
        No points lost — you earn XP for attempting every question.
      </motion.p>

      {/* Mandatory: See explanation */}
      <motion.button
        className="btn btn-primary"
        onClick={handleSeeExplanation}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ width: '100%', maxWidth: 380, fontSize: 15, letterSpacing: '0.08em' }}
        whileTap={{ scale: 0.97 }}
      >
        See How the Crew Solved It →
      </motion.button>

      <div className="telemetry-line" style={{ width: 180 }} />
    </div>
  )
}

