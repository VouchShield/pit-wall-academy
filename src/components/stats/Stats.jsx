import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const GP_NAMES = {
  1: 'Australia', 2: 'Bahrain', 3: 'Monaco',
  4: 'Britain',   5: 'Japan',   6: 'Singapore',
  7: 'USA',       8: 'Abu Dhabi',
}

const SKILL_ROWS = [
  { tag: 'EMOTIONAL INFERENCE',  emoji: '🎭', name: 'Emotional Inference',  threshold: 5 },
  { tag: 'IMPLIED MEANING',      emoji: '💭', name: 'Implied Meaning',       threshold: 5 },
  { tag: 'PREDICTIVE INFERENCE', emoji: '🔮', name: 'Predictive Inference',  threshold: 5 },
  { tag: 'PRONOUN REFERENT',     emoji: '🔗', name: 'Pronoun Referent',      threshold: 5 },
  { tag: "WRITER'S PURPOSE",     emoji: '🗣️', name: "Writer's Purpose",      threshold: 5 },
  { tag: 'ARGUMENT SUMMARY',     emoji: '📝', name: 'Argument Summary',      threshold: 5 },
  { tag: 'maths_total',          emoji: '🔢', name: 'Maths Questions',       threshold: 10 },
]

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
}

function sessionLabel(sessionId) {
  if (sessionId === 'maths_1') return 'Maths Stint 1'
  if (sessionId === 'maths_2') return 'Maths Stint 2'
  if (sessionId === 'english_1') return 'Team Radio 1'
  if (sessionId === 'english_2') return 'Team Radio 2'
  return sessionId
}

export default function Stats() {
  const { progress, navigateTo } = useApp()
  const skillCounts = progress.skillCorrectCounts ?? {}
  const weeklyScores = progress.weeklyScores ?? {}
  const sessionHistory = progress.sessionHistory ?? []
  const totalSessions = Object.keys(progress.completedSessions ?? {}).length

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
        <div className="font-display" style={{ fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--accent-blue)' }}>
          📊 Engineer's Report
        </div>
        <button className="btn btn-ghost" onClick={() => navigateTo('dashboard')} style={{ fontSize: 12 }}>
          ← Pit Wall
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 32px', display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* Season Overview */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Season Overview
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { label: 'Total XP',      value: progress.totalXP.toLocaleString(), color: 'var(--accent-yellow)' },
              { label: 'Sessions Done', value: totalSessions,                      color: 'var(--accent-orange)' },
              { label: 'Best Streak',   value: progress.longestStreak,             color: 'var(--accent-green)'  },
              { label: 'Champ Points',  value: progress.championshipPoints,        color: 'var(--accent-blue)'   },
            ].map(({ label, value, color }) => (
              <div key={label} style={{
                padding: '14px 12px',
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
              }}>
                <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color }}>
                  {value}
                </div>
                <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="telemetry-line" />

        {/* Week-by-Week Grades */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Week-by-Week Results
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[1,2,3,4,5,6,7,8].map(w => {
              const score = weeklyScores[w]
              const isCurrent = w === progress.currentWeek
              const isDone = !!score
              return (
                <div key={w} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 14px',
                  background: isDone ? 'var(--bg-panel)' : isCurrent ? 'rgba(255,107,0,0.06)' : 'var(--bg-raised)',
                  border: `1px solid ${isDone ? 'rgba(255,215,0,0.2)' : isCurrent ? 'var(--border-orange)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)',
                  opacity: (!isDone && !isCurrent) ? 0.45 : 1,
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: isDone ? 'var(--accent-green)' : isCurrent ? 'var(--accent-orange)' : 'var(--bg-raised)',
                    border: `1px solid ${(!isDone && !isCurrent) ? 'var(--border-subtle)' : 'transparent'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff',
                  }}>
                    {isDone ? '✓' : w}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="font-data" style={{
                      fontSize: 13, fontWeight: 600,
                      color: isDone ? 'var(--text-primary)' : isCurrent ? 'var(--accent-orange)' : 'var(--text-muted)',
                    }}>
                      Round {w} — {GP_NAMES[w]} GP
                    </div>
                    {score && (
                      <div className="font-data text-secondary" style={{ fontSize: 11, marginTop: 2 }}>
                        {formatDate(score.completedAt)}
                      </div>
                    )}
                    {isCurrent && !isDone && (
                      <div className="font-data" style={{ fontSize: 10, color: 'var(--accent-orange)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        In progress
                      </div>
                    )}
                  </div>
                  {score ? (
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <div style={{
                        padding: '3px 10px', borderRadius: 99,
                        background: score.grade === 'P1' ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.06)',
                        border: `1px solid ${score.grade === 'P1' ? 'rgba(255,215,0,0.4)' : 'var(--border-subtle)'}`,
                        fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 900,
                        color: score.grade === 'P1' ? 'var(--accent-yellow)' : 'var(--text-secondary)',
                        letterSpacing: '0.04em',
                      }}>
                        {score.grade}
                      </div>
                      <div className="font-data" style={{ fontSize: 12, color: 'var(--accent-yellow)' }}>
                        {score.points} pts
                      </div>
                    </div>
                  ) : (
                    <div className="font-data text-muted" style={{ fontSize: 11 }}>—</div>
                  )}
                </div>
              )
            })}
          </div>
        </motion.section>

        <div className="telemetry-line" />

        {/* Skill Breakdown */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Skill Breakdown
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {SKILL_ROWS.map(skill => {
              const count = Math.min(skillCounts[skill.tag] ?? 0, skill.threshold)
              const pct = count / skill.threshold
              const done = count >= skill.threshold
              return (
                <div key={skill.tag} style={{
                  padding: '12px 14px',
                  background: done ? 'var(--bg-panel)' : 'var(--bg-raised)',
                  border: `1px solid ${done ? 'rgba(255,215,0,0.25)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{skill.emoji}</span>
                    <div className="font-data" style={{ fontSize: 11, fontWeight: 600, color: done ? 'var(--text-primary)' : 'var(--text-secondary)', lineHeight: 1.2 }}>
                      {skill.name}
                    </div>
                  </div>
                  <div className="fuel-gauge-track" style={{ height: 4 }}>
                    <motion.div
                      className="fuel-gauge-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      style={{ background: done ? 'var(--accent-yellow)' : 'var(--accent-orange)' }}
                    />
                  </div>
                  <div className="font-data text-muted" style={{ fontSize: 10 }}>
                    {count} / {skill.threshold} correct {done && '✓'}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        <div className="telemetry-line" />

        {/* Recent Sessions */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Recent Stints {sessionHistory.length > 0 && `(${Math.min(sessionHistory.length, 10)} shown)`}
          </div>
          {sessionHistory.length === 0 ? (
            <div className="font-data text-muted" style={{ fontSize: 13, fontStyle: 'italic', textAlign: 'center', padding: '20px 0' }}>
              No sessions completed yet. Hit the track!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {sessionHistory.slice(0, 10).map((s, i) => {
                const pct = Math.round((s.accuracy ?? 0) * 100)
                const isMaths = s.subject === 'maths'
                return (
                  <div key={s.id ?? i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '10px 14px',
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <div style={{ fontSize: 20 }}>{isMaths ? '🔢' : '📡'}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="font-data" style={{
                        fontSize: 13, fontWeight: 600,
                        color: isMaths ? 'var(--accent-orange)' : 'var(--accent-blue)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        Rnd {s.week} — {sessionLabel(s.sessionId)}
                      </div>
                      <div className="font-data text-muted" style={{ fontSize: 10, marginTop: 2 }}>
                        {formatDate(s.completedAt)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
                      <div className="font-data" style={{
                        fontSize: 12,
                        color: pct >= 80 ? 'var(--accent-green)' : pct >= 60 ? 'var(--accent-yellow)' : 'var(--text-muted)',
                        fontWeight: 600,
                      }}>
                        {pct}%
                      </div>
                      <div className="font-data" style={{ fontSize: 11, color: 'var(--accent-yellow)' }}>
                        +{s.xpEarned} XP
                      </div>
                      {s.hintsUsed === 0 && (
                        <div style={{ fontSize: 9, color: 'var(--text-muted)', background: 'var(--bg-raised)', border: '1px solid var(--border-subtle)', padding: '2px 6px', borderRadius: 99 }}>
                          <span className="font-data">NO HINTS</span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.section>

      </div>
    </div>
  )
}
