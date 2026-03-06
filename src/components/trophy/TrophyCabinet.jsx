import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const ALL_BADGES = [
  // Streak
  { id: 'streak_3',    emoji: '🔥', name: 'On a Roll',       desc: '3 session streak',              section: 'achievement' },
  { id: 'streak_5',    emoji: '⚡', name: 'On Fire',          desc: '5 session streak',              section: 'achievement' },
  { id: 'streak_8',    emoji: '🏆', name: 'Unstoppable',      desc: '8 session streak',              section: 'achievement' },
  // Performance
  { id: 'no_hints',    emoji: '🎯', name: 'No Hints',         desc: 'Full session, no hints used',   section: 'achievement' },
  { id: 'fastest_lap', emoji: '⚡', name: 'Fastest Lap',      desc: '100% correct in one session',   section: 'achievement' },
  { id: 'no_scratch',  emoji: '🧮', name: 'Mental Maths',     desc: 'Maths session, no hints',       section: 'achievement' },
  // Inference skills
  { id: 'emotional',   skillTag: 'EMOTIONAL INFERENCE',  threshold: 5,  emoji: '🎭', name: 'Emotional Reader', desc: '5× Emotional Inference correct', section: 'skill' },
  { id: 'implied',     skillTag: 'IMPLIED MEANING',      threshold: 5,  emoji: '💭', name: 'Mind Reader',      desc: '5× Implied Meaning correct',     section: 'skill' },
  { id: 'predictive',  skillTag: 'PREDICTIVE INFERENCE', threshold: 5,  emoji: '🔮', name: 'Future Thinker',   desc: '5× Predictive Inference correct', section: 'skill' },
  { id: 'pronoun',     skillTag: 'PRONOUN REFERENT',     threshold: 5,  emoji: '🔗', name: 'Grammar Pro',      desc: '5× Pronoun Referent correct',    section: 'skill' },
  { id: 'purpose',     skillTag: "WRITER'S PURPOSE",     threshold: 5,  emoji: '🗣️', name: "Author's Voice",   desc: "5× Writer's Purpose correct",    section: 'skill' },
  { id: 'argument',    skillTag: 'ARGUMENT SUMMARY',     threshold: 5,  emoji: '📝', name: 'Debate Champion',  desc: '5× Argument Summary correct',    section: 'skill' },
  // Maths
  { id: 'data_eng',    skillTag: 'maths_total',          threshold: 10, emoji: '🔢', name: 'Data Engineer',    desc: '10 maths questions correct',     section: 'skill' },
  // Championship rounds
  { id: 'round1',      emoji: '🏁', name: 'Australian Debut', desc: 'Complete Round 1',              section: 'championship' },
  { id: 'round2',      emoji: '🏁', name: 'Bahrain Bound',    desc: 'Complete Round 2',              section: 'championship' },
  { id: 'round3',      emoji: '🏁', name: 'Monaco Night',     desc: 'Complete Round 3',              section: 'championship' },
  { id: 'round4',      emoji: '🏁', name: 'Silverstone Star', desc: 'Complete Round 4',              section: 'championship' },
  { id: 'round5',      emoji: '🏁', name: 'Suzuka Spirit',    desc: 'Complete Round 5',              section: 'championship' },
  { id: 'round6',      emoji: '🏁', name: 'Singapore Nights', desc: 'Complete Round 6',              section: 'championship' },
  { id: 'round7',      emoji: '🏁', name: 'COTA Challenge',   desc: 'Complete Round 7',              section: 'championship' },
  { id: 'champion',    emoji: '👑', name: 'World Champion',   desc: 'Complete all 8 rounds',         section: 'championship' },
]

const GP_NAMES = {
  1: 'Australia', 2: 'Bahrain', 3: 'Monaco',
  4: 'Britain',   5: 'Japan',   6: 'Singapore',
  7: 'USA',       8: 'Abu Dhabi',
}

function BadgeCard({ badge, earned, skillCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        padding: '14px 8px',
        background: earned ? 'var(--bg-panel)' : 'var(--bg-raised)',
        border: `1px solid ${earned ? 'rgba(255,215,0,0.3)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-md)',
        textAlign: 'center',
        opacity: earned ? 1 : 0.5,
        boxShadow: earned ? '0 0 12px rgba(255,215,0,0.1)' : 'none',
        transition: 'all 0.2s ease',
        minWidth: 0,
      }}
    >
      <div style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: earned ? 'rgba(255,215,0,0.12)' : 'var(--bg-raised)',
        border: `2px solid ${earned ? 'rgba(255,215,0,0.4)' : 'var(--border-subtle)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: earned ? 22 : 18,
      }}>
        {earned ? badge.emoji : '?'}
      </div>
      <div className="font-display" style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.04em',
        color: earned ? 'var(--text-primary)' : 'var(--text-muted)',
        lineHeight: 1.2,
      }}>
        {earned ? badge.name : '???'}
      </div>
      {earned && (
        <div className="font-data" style={{ fontSize: 9, color: 'var(--text-secondary)', letterSpacing: '0.04em', lineHeight: 1.3 }}>
          {badge.desc}
        </div>
      )}
      {!earned && badge.skillTag && skillCount !== undefined && (
        <div className="font-data" style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>
          {Math.min(skillCount, badge.threshold)} / {badge.threshold}
        </div>
      )}
    </motion.div>
  )
}

export default function TrophyCabinet() {
  const { progress, navigateTo } = useApp()
  const earned = progress.earnedBadges ?? []
  const weeklyScores = progress.weeklyScores ?? {}
  const skillCounts = progress.skillCorrectCounts ?? {}

  const skillBadges = ALL_BADGES.filter(b => b.section === 'skill')
  const achievementBadges = ALL_BADGES.filter(b => b.section === 'achievement')
  const championshipBadges = ALL_BADGES.filter(b => b.section === 'championship')

  const totalEarned = ALL_BADGES.filter(b => earned.includes(b.id)).length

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
        background: 'rgba(255,215,0,0.03)',
      }}>
        <div>
          <div className="font-display" style={{ fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--accent-yellow)' }}>
            🏆 Trophy Cabinet
          </div>
          <div className="font-data text-secondary" style={{ fontSize: 11 }}>
            {totalEarned}/{ALL_BADGES.length} badges earned
          </div>
        </div>
        <button className="btn btn-ghost" onClick={() => navigateTo('dashboard')} style={{ fontSize: 12 }}>
          ← Pit Wall
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* Skill Badges */}
        <section>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            📚 Skill Badges — English & Maths
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {skillBadges.map(badge => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                earned={earned.includes(badge.id)}
                skillCount={badge.skillTag ? skillCounts[badge.skillTag] ?? 0 : undefined}
              />
            ))}
          </div>
        </section>

        <div className="telemetry-line" />

        {/* Achievement Badges */}
        <section>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            🎯 Achievement Badges — Performance
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {achievementBadges.map(badge => (
              <BadgeCard key={badge.id} badge={badge} earned={earned.includes(badge.id)} />
            ))}
          </div>
        </section>

        <div className="telemetry-line" />

        {/* Championship Rounds */}
        <section>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            🏁 Championship Trophies — 8 Grand Prix Rounds
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1,2,3,4,5,6,7,8].map(week => {
              const score = weeklyScores[week]
              const badge = week < 8 ? ALL_BADGES.find(b => b.id === `round${week}`) : ALL_BADGES.find(b => b.id === 'champion')
              const badgeEarned = badge && earned.includes(badge.id)

              return (
                <div key={week} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 16px',
                  background: score ? 'var(--bg-panel)' : 'var(--bg-raised)',
                  border: `1px solid ${score ? 'rgba(255,215,0,0.25)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)',
                  opacity: score ? 1 : 0.5,
                }}>
                  <div style={{ fontSize: 20 }}>{score ? (badge?.emoji ?? '🏁') : '🔒'}</div>
                  <div style={{ flex: 1 }}>
                    <div className="font-display" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.04em' }}>
                      Round {week} — {GP_NAMES[week]} GP
                    </div>
                    <div className="font-data text-secondary" style={{ fontSize: 11, marginTop: 2 }}>
                      {score ? `${score.grade} — ${score.points} Championship Points` : 'Not yet completed'}
                    </div>
                  </div>
                  {score && (
                    <div style={{
                      padding: '4px 10px',
                      borderRadius: 99,
                      background: score.grade === 'P1' ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${score.grade === 'P1' ? 'rgba(255,215,0,0.4)' : 'var(--border-subtle)'}`,
                      fontFamily: 'var(--font-display)',
                      fontSize: 13,
                      fontWeight: 900,
                      color: score.grade === 'P1' ? 'var(--accent-yellow)' : 'var(--text-secondary)',
                      letterSpacing: '0.04em',
                    }}>
                      {score.grade}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Championship Points Total */}
          {progress.championshipPoints > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: 16,
                padding: '14px 20px',
                background: 'rgba(255,215,0,0.06)',
                border: '1px solid rgba(255,215,0,0.25)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div className="font-data text-secondary" style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Total Championship Points
              </div>
              <div className="font-display" style={{ fontSize: 28, fontWeight: 900, color: 'var(--accent-yellow)' }}>
                {progress.championshipPoints}
              </div>
            </motion.div>
          )}
        </section>
      </div>
    </div>
  )
}
