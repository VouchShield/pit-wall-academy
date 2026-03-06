import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const GRANDS_PRIX = [
  { round: 1, name: 'Australian GP',   city: 'Melbourne' },
  { round: 2, name: 'Bahrain GP',      city: 'Sakhir' },
  { round: 3, name: 'Monaco GP',       city: 'Monte Carlo' },
  { round: 4, name: 'British GP',      city: 'Silverstone' },
  { round: 5, name: 'Japanese GP',     city: 'Suzuka' },
  { round: 6, name: 'Singapore GP',    city: 'Marina Bay' },
  { round: 7, name: 'USGP',            city: 'Austin' },
  { round: 8, name: 'Abu Dhabi GP',    city: 'Yas Marina' },
]

// LEGO car parts per XP milestone (all 12)
const CAR_PARTS = [
  { name: 'Rear Wing',    xp: 100  },
  { name: 'Front Wing',   xp: 250  },
  { name: 'Engine Cover', xp: 400  },
  { name: 'Sidepods',     xp: 600  },
  { name: 'Wheels',       xp: 800  },
  { name: 'Cockpit',      xp: 1000 },
  { name: 'Nose Cone',    xp: 1200 },
  { name: 'Halo',         xp: 1400 },
  { name: 'Bargeboards',  xp: 1600 },
  { name: 'Floor',        xp: 1800 },
  { name: 'Tyres',        xp: 2000 },
  { name: 'Full Build!',  xp: 2200 },
]

export default function SeasonProgress() {
  const { progress } = useApp()
  const currentWeek = progress.currentWeek
  const totalXP = progress.totalXP
  const weeklyScores = progress.weeklyScores ?? {}

  const nextPart = CAR_PARTS.find(p => p.xp > totalXP)
  const xpToNextPart = nextPart ? nextPart.xp - totalXP : 0
  const xpProgress = nextPart
    ? (totalXP - (CAR_PARTS[CAR_PARTS.indexOf(nextPart) - 1]?.xp ?? 0)) /
      (nextPart.xp - (CAR_PARTS[CAR_PARTS.indexOf(nextPart) - 1]?.xp ?? 0))
    : 1

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      padding: '20px 16px',
      height: '100%',
      overflowY: 'auto',
    }}>
      {/* Championship season strip */}
      <div className="card" style={{ padding: '12px 14px' }}>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Championship Season
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {GRANDS_PRIX.map((gp, i) => {
            const isComplete = i + 1 < currentWeek
            const isCurrent = i + 1 === currentWeek
            const isLocked = i + 1 > currentWeek
            return (
              <motion.div
                key={gp.round}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 8,
                  background: isCurrent
                    ? 'rgba(255, 107, 0, 0.12)'
                    : isComplete
                    ? 'rgba(0, 230, 118, 0.06)'
                    : 'transparent',
                  border: isCurrent ? '1px solid var(--border-orange)' : '1px solid transparent',
                  animation: isCurrent ? 'pulse-glow 2s ease-in-out infinite' : 'none',
                }}
              >
                {/* Round indicator */}
                <div style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: isComplete
                    ? 'var(--accent-green)'
                    : isCurrent
                    ? 'var(--accent-orange)'
                    : 'var(--bg-raised)',
                  border: `1px solid ${isLocked ? 'var(--border-subtle)' : 'transparent'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 9,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  color: '#fff',
                  flexShrink: 0,
                }}>
                  {isComplete ? '✓' : gp.round}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="font-data" style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: isCurrent ? 'var(--accent-orange)' : isComplete ? 'var(--text-primary)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {gp.name}
                  </div>
                  <div className="font-data" style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {gp.city}
                  </div>
                </div>

                {isCurrent && (
                  <div className="font-display text-orange" style={{ fontSize: 8, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    NOW
                  </div>
                )}
                {isComplete && weeklyScores[gp.round] && (
                  <span style={{
                    fontSize: 9, fontFamily: 'var(--font-display)', fontWeight: 800,
                    color: 'var(--accent-yellow)', background: 'rgba(255,215,0,0.12)',
                    padding: '2px 5px', borderRadius: 4, flexShrink: 0,
                  }}>
                    {weeklyScores[gp.round].grade}
                  </span>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* LEGO car build progress */}
      <div className="card" style={{ padding: '12px 14px' }}>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          🧱 Garage Build
        </div>
        {nextPart ? (
          <>
            <div className="font-body" style={{ fontSize: 13, color: 'var(--text-primary)', marginBottom: 6 }}>
              Next unlock: <span style={{ color: 'var(--accent-yellow)', fontWeight: 700 }}>{nextPart.name}</span>
            </div>
            <div className="fuel-gauge-track">
              <motion.div
                className="fuel-gauge-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(0, Math.min(1, xpProgress)) * 100}%` }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="font-data text-muted" style={{ fontSize: 11, marginTop: 4 }}>
              {xpToNextPart} XP to go
            </div>
          </>
        ) : (
          <div className="font-body text-green" style={{ fontSize: 13 }}>
            🏆 Full build complete!
          </div>
        )}

        {/* Parts list */}
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {CAR_PARTS.map((part) => {
            const unlocked = totalXP >= part.xp
            return (
              <div key={part.name} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                opacity: unlocked ? 1 : 0.35,
              }}>
                <div style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: unlocked ? 'var(--accent-yellow)' : 'var(--bg-raised)',
                  border: unlocked ? 'none' : '1px solid var(--border-subtle)',
                }} />
                <span className="font-data" style={{ fontSize: 11, color: unlocked ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {part.name}
                </span>
                <span className="font-data text-muted" style={{ fontSize: 10, marginLeft: 'auto' }}>
                  {part.xp} XP
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Championship points */}
      {progress.championshipPoints > 0 && (
        <div className="card" style={{ padding: '10px 14px' }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            🏆 Championship Points
          </div>
          <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent-yellow)' }}>
            {progress.championshipPoints} pts
          </div>
        </div>
      )}

      {/* Last session result */}
      {progress.sessionHistory.length > 0 && (
        <div className="card" style={{ padding: '10px 14px' }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
            Last Stint
          </div>
          {(() => {
            const last = progress.sessionHistory[0]
            const pct = Math.round(last.accuracy * 100)
            return (
              <>
                <div className="font-data" style={{ fontSize: 12, color: 'var(--text-primary)' }}>
                  {last.sessionId.replace('_', ' ').replace('maths', 'Maths').replace('english', 'English')}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span className="font-data" style={{ fontSize: 11, color: pct >= 80 ? 'var(--accent-green)' : pct >= 60 ? 'var(--accent-yellow)' : 'var(--text-muted)' }}>
                    {pct}% correct
                  </span>
                  <span className="font-data" style={{ fontSize: 11, color: 'var(--accent-yellow)' }}>
                    +{last.xpEarned} XP
                  </span>
                </div>
              </>
            )
          })()}
        </div>
      )}
    </div>
  )
}
