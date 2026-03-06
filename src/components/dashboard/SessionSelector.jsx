import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { getWeek, getSessionsForWeek } from '../../data/questions'

function sessionLabel(sessionId) {
  if (sessionId === 'maths_1') return 'Maths Stint 1'
  if (sessionId === 'maths_2') return 'Maths Stint 2'
  if (sessionId === 'english_1') return 'Team Radio 1'
  if (sessionId === 'english_2') return 'Team Radio 2'
  return sessionId
}

export default function SessionSelector() {
  const { progress, navigateTo, startSession } = useApp()
  const week = progress.currentWeek
  const weekData = getWeek(week)
  const sessions = getSessionsForWeek(week)
  const gpName = weekData?.grandPrix ?? `Round ${week} Grand Prix`

  function handleLaunch(session) {
    if (!session.questions?.length) return
    startSession(week, session.sessionId, session.subject, session.title, session.questions)
    navigateTo('briefing')
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      padding: '24px 20px',
      gap: 20,
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div className="font-data text-secondary" style={{ fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>
          Round {week} — {gpName}
        </div>
        <h2 className="font-display" style={{
          fontSize: 28,
          fontWeight: 800,
          margin: 0,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          Select Your Stint
        </h2>
        <div className="telemetry-line" style={{ marginTop: 10 }} />
      </div>

      {/* Session cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        width: '100%',
        maxWidth: 560,
      }}>
        {sessions.map((session, i) => {
          const done = !!progress.completedSessions[`${week}_${session.sessionId}`]
          const isMaths = session.subject === 'maths'
          const emoji = isMaths ? '🔢' : '📡'
          const label = sessionLabel(session.sessionId)

          return (
            <motion.button
              key={session.sessionId}
              className="card"
              onClick={() => handleLaunch(session)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: '18px 16px',
                border: done
                  ? `2px solid ${isMaths ? 'rgba(255,107,0,0.5)' : 'rgba(0,180,216,0.5)'}`
                  : '2px solid var(--border-subtle)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                background: done
                  ? (isMaths ? 'rgba(255,107,0,0.08)' : 'rgba(0,180,216,0.08)')
                  : 'var(--grad-card)',
                position: 'relative',
                overflow: 'hidden',
                minHeight: 100,
              }}
              whileTap={{ scale: 0.97 }}
            >
              {done && (
                <div style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  width: 24,
                  height: 24,
                  background: 'var(--accent-green)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 800,
                }}>
                  ✓
                </div>
              )}
              <div style={{ fontSize: 24 }}>{emoji}</div>
              <div className="font-display" style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: isMaths ? 'var(--accent-orange)' : 'var(--accent-blue)',
              }}>
                {label}
              </div>
              <div className="font-body" style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.3,
              }}>
                {session.title}
              </div>
              <div className="font-data" style={{
                fontSize: 11,
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: 'auto',
              }}>
                {done ? '✓ Complete' : '8 Questions • ~15 min'}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Pit wall hint */}
      <div style={{
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: 13,
        fontFamily: 'var(--font-data)',
        letterSpacing: '0.04em',
        fontStyle: 'italic',
      }}>
        Complete sessions to earn XP and unlock LEGO car parts
      </div>
    </div>
  )
}
