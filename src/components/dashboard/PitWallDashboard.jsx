import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import PlayerStatsPanel from './PlayerStatsPanel'
import SessionSelector from './SessionSelector'
import SeasonProgress from './SeasonProgress'

const GP_SHORT = {
  1: 'Australian', 2: 'Bahrain', 3: 'Monaco',   4: 'British',
  5: 'Japanese',   6: 'Singapore', 7: 'US',      8: 'Abu Dhabi',
}

export default function PitWallDashboard() {
  const { progress, navigateTo } = useApp()
  const gpName = GP_SHORT[progress.currentWeek] ?? 'Australian'
  const TICKER_MESSAGES = [
    '⚡ Welcome to Pit Wall Academy, Engineer.',
    `🏎️ ${gpName} Grand Prix — Round ${progress.currentWeek} is LIVE.`,
    '🔢 Maths Stint 1 available — Fuel & Lap Calculations.',
    '📡 Team Radio 1 available — Emotional Inference.',
    '🧱 Earn XP to unlock LEGO car parts in the Garage.',
    '🔥 Complete 3 sessions in a row for a streak bonus.',
    '⭐ 100% correct answers earn FASTEST LAP rating.',
    '💡 Stuck? Ask the crew for a hint — it only costs 5 XP.',
    '🏆 Chase the championship — 8 rounds, 1 champion.',
  ]
  const ticker = TICKER_MESSAGES.join('   •   ')

  return (
    <div className="screen" style={{
      display: 'grid',
      gridTemplateColumns: '280px 1fr 260px',
      gridTemplateRows: '1fr auto',
    }}>
      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          borderRight: '1px solid var(--border-subtle)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <PlayerStatsPanel />
        </div>
        <div style={{
          padding: '10px 14px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
        }}>
          {[
            { label: '🧱 Garage',   screen: 'garage'   },
            { label: '🏆 Trophies', screen: 'trophy'   },
            { label: '📊 Stats',    screen: 'stats'    },
            { label: '⚙️ Settings', screen: 'settings' },
          ].map(({ label, screen }) => (
            <button
              key={screen}
              className="btn btn-ghost"
              onClick={() => navigateTo(screen)}
              style={{ flex: '1 0 calc(50% - 3px)', fontSize: 11 }}
            >
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Centre panel */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{
          overflow: 'hidden',
        }}
      >
        <SessionSelector />
      </motion.div>

      {/* Right panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          borderLeft: '1px solid var(--border-subtle)',
          overflow: 'hidden',
        }}
      >
        <SeasonProgress />
      </motion.div>

      {/* Bottom ticker strip */}
      <div style={{
        gridColumn: '1 / -1',
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(255, 107, 0, 0.05)',
        padding: '8px 0',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{ flexShrink: 0, padding: '0 12px', borderRight: '1px solid var(--border-orange)' }}>
          <span className="font-display text-orange" style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            TELEMETRY
          </span>
        </div>
        <div className="ticker-wrap" style={{ flex: 1 }}>
          <div className="ticker-content">
            {ticker}
          </div>
        </div>
      </div>
    </div>
  )
}
