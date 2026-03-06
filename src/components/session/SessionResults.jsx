import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { playComplete } from '../../hooks/useSound'

function getRating(accuracy) {
  if (accuracy >= 1)    return { label: 'Fastest Lap', subtitle: '100% Correct — No Hints', className: 'rating-gold',    emoji: '🏆' }
  if (accuracy >= 0.8)  return { label: 'Podium Finish', subtitle: '80%+ Correct',          className: 'rating-silver',  emoji: '🥈' }
  if (accuracy >= 0.6)  return { label: 'Points Finish', subtitle: '60%+ Correct',          className: 'rating-bronze',  emoji: '🥉' }
  return                       { label: 'Keep Pushing',  subtitle: 'You\'ll get there, Engineer!', className: 'rating-neutral', emoji: '🔧' }
}

const SESSION_IDS = ['maths_1', 'maths_2', 'english_1', 'english_2']

export default function SessionResults() {
  const { session, buildSessionRecord, completeSession, resetSession, navigateTo, accuracy, unlockBadge, progress } = useApp()
  const [xpDisplay, setXpDisplay] = useState(0)
  const [sessionRecord] = useState(() => buildSessionRecord())

  const totalXP = sessionRecord.xpEarned
  const rating = getRating(sessionRecord.accuracy)
  const correctCount = sessionRecord.correct
  const totalQ = sessionRecord.totalQuestions

  // Persist on mount + trigger badge unlocks + fanfare
  useEffect(() => {
    playComplete()
    completeSession(sessionRecord)

    // Achievement badges
    if (sessionRecord.hintsUsed === 0) unlockBadge('no_hints')
    if (sessionRecord.accuracy >= 1) unlockBadge('fastest_lap')
    if (sessionRecord.subject === 'maths' && sessionRecord.hintsUsed === 0) unlockBadge('no_scratch')

    // Streak badges — compute new streak from current state
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yStr = yesterday.toISOString().split('T')[0]
    const newStreak = progress.lastSessionDate === today
      ? progress.streak
      : progress.lastSessionDate === yStr
      ? progress.streak + 1
      : 1
    if (newStreak >= 3) unlockBadge('streak_3')
    if (newStreak >= 5) unlockBadge('streak_5')
    if (newStreak >= 8) unlockBadge('streak_8')

    // Round badge — only unlock when this session completes the week
    const w = sessionRecord.week
    const othersDone = SESSION_IDS
      .filter(id => id !== sessionRecord.sessionId)
      .every(id => !!progress.completedSessions[`${w}_${id}`])
    if (othersDone) {
      if (w < 8) {
        unlockBadge(`round${w}`)
      } else {
        // Round 8 earns champion instead of round8
        unlockBadge('champion')
      }
    }

    // Skill badges (5× correct per skill tag)
    const SKILL_BADGE_MAP = {
      'EMOTIONAL INFERENCE':  'emotional',
      'IMPLIED MEANING':      'implied',
      'PREDICTIVE INFERENCE': 'predictive',
      'PRONOUN REFERENT':     'pronoun',
      "WRITER'S PURPOSE":     'purpose',
      'ARGUMENT SUMMARY':     'argument',
    }
    for (const [tag, badgeId] of Object.entries(SKILL_BADGE_MAP)) {
      const newCount = (progress.skillCorrectCounts?.[tag] ?? 0) + (sessionRecord.skillCounts?.[tag] ?? 0)
      if (newCount >= 5) unlockBadge(badgeId)
    }

    // data_eng badge: 10 maths questions correct total
    const mathsTotal = (progress.skillCorrectCounts?.['maths_total'] ?? 0)
      + (sessionRecord.subject === 'maths' ? sessionRecord.correct : 0)
    if (mathsTotal >= 10) unlockBadge('data_eng')
  }, []) // eslint-disable-line

  // Animate XP counter
  useEffect(() => {
    let frame
    let start = null
    const duration = 1200
    function tick(ts) {
      if (!start) start = ts
      const pct = Math.min((ts - start) / duration, 1)
      setXpDisplay(Math.round(pct * totalXP))
      if (pct < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [totalXP])

  function handleReturn() {
    resetSession()
    navigateTo('dashboard')
  }

  // Collect skill badges earned
  const skills = [...new Set(
    session.questions
      .map(q => q.skillTag)
      .filter(Boolean)
  )]

  return (
    <div className="screen" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 48px',
      gap: 24,
      background: 'radial-gradient(ellipse at top, rgba(255,107,0,0.06) 0%, var(--bg-deep) 60%)',
    }}>
      {/* STINT COMPLETE header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ textAlign: 'center' }}
      >
        <div style={{ fontSize: 48, marginBottom: 4 }}>🏁</div>
        <h1 className="font-display" style={{
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          margin: 0,
          background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Stint Complete
        </h1>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: 20,
        width: '100%',
        maxWidth: 700,
        alignItems: 'start',
      }}>
        {/* Left: stats */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
            Session Results
          </div>

          {[
            { label: 'Questions', value: `${correctCount} / ${totalQ} correct` },
            { label: 'Accuracy', value: `${Math.round(sessionRecord.accuracy * 100)}%` },
            { label: 'Time', value: `${Math.round(sessionRecord.durationSeconds / 60)} min ${sessionRecord.durationSeconds % 60}s` },
            { label: 'Hints Used', value: sessionRecord.hintsUsed === 0 ? '0 — No Hints Bonus! +15 XP' : sessionRecord.hintsUsed },
          ].map(({ label, value }) => (
            <div key={label} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 14px',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}>
              <span className="font-data text-secondary" style={{ fontSize: 13 }}>{label}</span>
              <span className="font-data" style={{ fontSize: 13, color: 'var(--text-primary)' }}>{value}</span>
            </div>
          ))}

          {/* Skill badges */}
          {skills.length > 0 && (
            <div style={{ marginTop: 4 }}>
              <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
                Skills Practised
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {skills.map(s => (
                  <div key={s} className="skill-badge inference" style={{ fontSize: 10 }}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Centre: XP */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
        >
          <div className="font-display" style={{
            fontSize: 64,
            fontWeight: 900,
            color: 'var(--accent-yellow)',
            letterSpacing: '0.02em',
            lineHeight: 1,
            textShadow: '0 0 40px rgba(255,215,0,0.3)',
          }}>
            +{xpDisplay}
          </div>
          <div className="font-data" style={{ fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-orange)' }}>
            XP EARNED
          </div>
          {sessionRecord.bonusXP > 0 && (
            <div className="font-data" style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
              includes +{sessionRecord.bonusXP} XP bonus
            </div>
          )}
        </motion.div>

        {/* Right: rating + action */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
            Performance Rating
          </div>

          <div className={`rating-banner ${rating.className}`} style={{ flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 32 }}>{rating.emoji}</span>
            <span style={{ fontSize: 16 }}>{rating.label}</span>
            <span style={{ fontSize: 11, opacity: 0.7, textTransform: 'none', letterSpacing: 0, fontFamily: 'var(--font-body)', fontWeight: 400 }}>
              {rating.subtitle}
            </span>
          </div>

          {/* XP breakdown */}
          <div style={{
            padding: '10px 14px',
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}>
            <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
              XP Breakdown
            </div>
            <div className="font-data" style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Questions</span>
              <span>+{totalXP - sessionRecord.bonusXP} XP</span>
            </div>
            <div className="font-data" style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Bonuses</span>
              <span style={{ color: 'var(--accent-yellow)' }}>+{sessionRecord.bonusXP} XP</span>
            </div>
          </div>

          <motion.button
            className="btn btn-primary"
            onClick={handleReturn}
            whileTap={{ scale: 0.97 }}
            style={{ width: '100%', fontSize: 14, letterSpacing: '0.08em', marginTop: 4 }}
          >
            Back to Pit Wall →
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom telemetry */}
      <div className="telemetry-line" style={{ width: '60%', maxWidth: 400 }} />
      <div className="font-data text-muted" style={{ fontSize: 12, letterSpacing: '0.06em', fontStyle: 'italic' }}>
        {rating.label === 'Fastest Lap'
          ? 'Perfect performance! The crew is impressed, Engineer.'
          : 'Keep practising — every session builds championship points.'}
      </div>
    </div>
  )
}
