import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { getSession } from '../../data/questions'

export default function PreSessionBriefing() {
  const { session, beginQuestions, navigateTo } = useApp()

  const { subject, sessionTitle, week, sessionId, questions } = session
  const isMaths = subject === 'maths'

  // Get briefing text from the session JSON (fallback if not present)
  const sessionData = getSession(week, sessionId)
  const briefing = sessionData?.briefing ?? (
    isMaths
      ? "Your driver is pushing hard. The strategy team needs your calculations to make the right call. Focus, Engineer — every number counts."
      : "Incoming transmission from the field. Read carefully — not everything is stated directly. Your job is to decode what the text is really saying."
  )

  // Which LEGO part is at stake — read from the session JSON
  const legoPart = sessionData?.legoPartAtStake ?? 'Car Part'

  function handleStart() {
    beginQuestions()
    navigateTo('question')
  }

  function handleBack() {
    navigateTo('dashboard')
  }

  return (
    <div className="screen" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 60px',
      gap: 28,
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ textAlign: 'center' }}
      >
        <div className="font-data text-secondary" style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
          Round {week} — {isMaths ? 'Maths Stint' : 'Team Radio'}
        </div>
        <h1 className="font-display" style={{
          fontSize: 36,
          fontWeight: 800,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          margin: 0,
          color: isMaths ? 'var(--accent-orange)' : 'var(--accent-blue)',
        }}>
          {sessionTitle}
        </h1>
      </motion.div>

      {/* Briefing card */}
      <motion.div
        className="card card-orange"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        style={{ padding: '24px 32px', maxWidth: 620, width: '100%', textAlign: 'center' }}
      >
        <div className="font-data text-orange" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>
          📡 Mission Briefing
        </div>
        <p className="font-body" style={{
          fontSize: 18,
          lineHeight: 1.7,
          color: 'var(--text-primary)',
          fontStyle: 'italic',
          margin: 0,
        }}>
          "{briefing}"
        </p>
      </motion.div>

      {/* Session stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          display: 'flex',
          gap: 24,
          width: '100%',
          maxWidth: 560,
          justifyContent: 'center',
        }}
      >
        {[
          { label: 'Questions', value: questions.length },
          { label: 'Est. Time', value: '~15 min' },
          { label: 'Max XP', value: `${questions.length * 15 + 65}` },
        ].map(({ label, value }) => (
          <div key={label} style={{
            flex: 1,
            padding: '14px 12px',
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-yellow)' }}>
              {value}
            </div>
            <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>
              {label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* LEGO part at stake */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '12px 20px',
          background: 'rgba(255, 215, 0, 0.08)',
          border: '1px solid rgba(255, 215, 0, 0.25)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <span style={{ fontSize: 28 }}>🧱</span>
        <div>
          <div className="font-data text-yellow" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            LEGO Part at Stake
          </div>
          <div className="font-body" style={{ fontSize: 16, color: 'var(--text-primary)', fontWeight: 600 }}>
            {legoPart} <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>(earn XP to unlock)</span>
          </div>
        </div>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 400, alignItems: 'center' }}
      >
        <button
          className="btn btn-primary"
          onClick={handleStart}
          style={{ width: '100%', fontSize: 17, letterSpacing: '0.1em', minHeight: 72 }}
        >
          🟢 Start Stint
        </button>
        <button
          className="btn btn-ghost"
          onClick={handleBack}
          style={{ fontSize: 13 }}
        >
          ← Back to Pit Wall
        </button>
      </motion.div>
    </div>
  )
}
