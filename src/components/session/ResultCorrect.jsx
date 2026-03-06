import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { playCorrect } from '../../hooks/useSound'

const CELEBRATION_LINES = [
  "That's P1 data, Engineer!",
  "Box, box — perfect call!",
  "Championship move right there.",
  "Fastest lap! The crew is impressed.",
  "Outstanding work in the pit lane.",
  "Radio back — that answer is confirmed!",
]

export default function ResultCorrect() {
  const { session, continueFromCorrect, viewExplanation, navigateTo, isLastQuestion } = useApp()
  const [celebration] = useState(() => CELEBRATION_LINES[Math.floor(Math.random() * CELEBRATION_LINES.length)])
  const [xpDisplay, setXpDisplay] = useState(0)
  const xpEarned = session.lastAnswer?.xpEarned ?? 15

  // Play correct sound on mount
  useEffect(() => { playCorrect() }, []) // eslint-disable-line

  // Animate XP counter
  useEffect(() => {
    let frame
    let start = null
    const duration = 600
    function tick(ts) {
      if (!start) start = ts
      const pct = Math.min((ts - start) / duration, 1)
      setXpDisplay(Math.round(pct * xpEarned))
      if (pct < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [xpEarned])

  const correctAnswer = session.lastAnswer?.correctAnswer ?? ''

  function handleContinue() {
    continueFromCorrect()
    if (isLastQuestion) {
      navigateTo('session_results')
    } else {
      navigateTo('question')
    }
  }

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
      background: 'radial-gradient(ellipse at center, rgba(0,230,118,0.08) 0%, var(--bg-deep) 70%)',
    }}>
      {/* Success icon */}
      <motion.div
        className="animate-correct"
        style={{
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'rgba(0, 230, 118, 0.15)',
          border: '3px solid var(--accent-green)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 52,
          boxShadow: 'var(--glow-green)',
        }}
      >
        ✓
      </motion.div>

      {/* XP earned */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ textAlign: 'center' }}
      >
        <div className="font-display" style={{
          fontSize: 56,
          fontWeight: 900,
          color: 'var(--accent-yellow)',
          letterSpacing: '0.04em',
          lineHeight: 1,
        }}>
          +{xpDisplay} XP
        </div>
        <div className="font-data text-green" style={{ fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>
          Correct Answer
        </div>
      </motion.div>

      {/* Celebration line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 22,
          fontStyle: 'italic',
          color: 'var(--text-primary)',
          maxWidth: 460,
          lineHeight: 1.4,
        }}
      >
        "{celebration}"
      </motion.div>

      {/* Correct answer display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 }}
        style={{
          padding: '12px 24px',
          background: 'rgba(0,230,118,0.1)',
          border: '1px solid rgba(0,230,118,0.3)',
          borderRadius: 'var(--radius-md)',
          fontFamily: 'var(--font-data)',
          fontSize: 18,
          color: 'var(--accent-green)',
          fontWeight: 600,
        }}
      >
        ✓ {correctAnswer}
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 380 }}
      >
        <button
          className="btn btn-primary"
          onClick={handleSeeExplanation}
          style={{ width: '100%', fontSize: 15, letterSpacing: '0.08em' }}
        >
          See How the Crew Solved It →
        </button>
        <button
          className="btn btn-ghost"
          onClick={handleContinue}
          style={{ width: '100%', fontSize: 13 }}
        >
          {isLastQuestion ? 'View Session Results' : 'I got it — next question'}
        </button>
      </motion.div>

      {/* Telemetry line */}
      <div className="telemetry-line" style={{ width: 200 }} />
    </div>
  )
}
