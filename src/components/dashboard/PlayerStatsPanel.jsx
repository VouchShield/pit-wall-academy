import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const GRANDS_PRIX = {
  1: 'Australian GP', 2: 'Bahrain GP',   3: 'Monaco GP',
  4: 'British GP',    5: 'Japanese GP',  6: 'Singapore GP',
  7: 'USGP',          8: 'Abu Dhabi GP',
}

export default function PlayerStatsPanel() {
  const { progress, currentLevel, levelProgress, xpToNextLevel } = useApp()

  const pilotName = progress.pilotName || 'Engineer'
  const helmetEmoji = progress.pilotHelmet || '🏎️'

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: '20px 16px',
      height: '100%',
    }}>
      {/* Pilot card */}
      <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 52,
            height: 52,
            background: 'var(--bg-raised)',
            borderRadius: '50%',
            border: '2px solid var(--border-orange)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            flexShrink: 0,
          }}>
            {helmetEmoji}
          </div>
          <div>
            <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.04em' }}>
              {pilotName.toUpperCase()}
            </div>
            <div className="font-data" style={{ fontSize: 12, color: 'var(--accent-orange)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {currentLevel.badge} {currentLevel.name}
            </div>
          </div>
        </div>

        {/* XP display */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className="font-display" style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent-yellow)' }}>
            {progress.totalXP.toLocaleString()}
          </span>
          <span className="font-data text-muted" style={{ fontSize: 12, letterSpacing: '0.08em' }}>XP</span>
        </div>

        {/* Level progress bar */}
        <div>
          <div className="fuel-gauge-track">
            <motion.div
              className="fuel-gauge-fill"
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress * 100}%` }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            <span className="font-data" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{currentLevel.name}</span>
            <span className="font-data" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {xpToNextLevel > 0 ? `${xpToNextLevel} XP to next` : 'MAX LEVEL'}
            </span>
          </div>
        </div>
      </div>

      {/* Streak */}
      <div className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 28 }}>🔥</span>
        <div>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-orange)' }}>
            {progress.streak}
          </div>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Session Streak
          </div>
        </div>
        {progress.streak >= 3 && (
          <div className="skill-badge strategy" style={{ marginLeft: 'auto' }}>
            {progress.streak >= 8 ? '🏆 Hot' : progress.streak >= 5 ? '⚡ On Fire' : '🔥 Streak'}
          </div>
        )}
      </div>

      {/* Week progress dots */}
      <div className="card" style={{ padding: '12px 16px' }}>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Week {progress.currentWeek} Sessions
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['maths_1', 'maths_2', 'english_1', 'english_2'].map((sid) => {
            const done = !!progress.completedSessions[`${progress.currentWeek}_${sid}`]
            const isMaths = sid.startsWith('maths')
            return (
              <div key={sid} style={{
                width: 28,
                height: 28,
                borderRadius: 6,
                background: done
                  ? (isMaths ? 'var(--accent-orange)' : 'var(--accent-blue)')
                  : 'var(--bg-raised)',
                border: `1px solid ${done ? 'transparent' : 'var(--border-subtle)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                title: sid,
              }}>
                {done ? '✓' : ''}
              </div>
            )
          })}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent-orange)' }} />
            <span className="font-data text-muted" style={{ fontSize: 10 }}>Maths</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent-blue)' }} />
            <span className="font-data text-muted" style={{ fontSize: 10 }}>English</span>
          </div>
        </div>
      </div>

      {/* Bottom: Championship points */}
      <div style={{ marginTop: 'auto' }}>
        <div className="telemetry-line" style={{ marginBottom: 12 }} />
        <div className="font-data" style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', textAlign: 'center' }}>
          {GRANDS_PRIX[progress.currentWeek] ?? 'Australian GP'} — Round {progress.currentWeek}
        </div>
      </div>
    </div>
  )
}
