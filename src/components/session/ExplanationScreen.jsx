import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const SKILL_COLOURS = {
  'EMOTIONAL INFERENCE': 'var(--accent-blue)',
  'IMPLIED MEANING':     'var(--accent-yellow)',
  'PREDICTIVE INFERENCE': 'var(--accent-orange)',
  "WRITER'S PURPOSE":    'var(--accent-green)',
  'PRONOUN REFERENT':    '#C084FC',
  'ARGUMENT SUMMARY':    'var(--accent-blue)',
}

function PitCrew4Step({ explanation, wasCorrect }) {
  const steps = explanation.steps || []
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {steps.map((step, i) => (
        <motion.div
          key={i}
          className="step-card"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="step-number">{i + 1}</div>
          <p className="font-body" style={{
            margin: 0,
            fontSize: 14,
            lineHeight: 1.6,
            color: 'var(--text-primary)',
          }}>
            {step}
          </p>
        </motion.div>
      ))}

      {!wasCorrect && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: '10px 14px',
            background: 'rgba(255, 215, 0, 0.08)',
            border: '1px solid rgba(255, 215, 0, 0.2)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            marginTop: 4,
          }}
        >
          Where did your answer differ from the crew's? Look for the step where the path splits — that's where the key decision was made.
        </motion.div>
      )}
    </div>
  )
}

function SamEvidenceTrail({ explanation, wasCorrect }) {
  const { quote, reasoning, samLine } = explanation
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Quote highlight */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          padding: '12px 16px',
          background: 'rgba(255, 107, 0, 0.1)',
          borderLeft: '3px solid var(--accent-orange)',
          borderRadius: '0 var(--radius-md) var(--radius-md) 0',
        }}
      >
        <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
          🔍 Key Evidence
        </div>
        <p className="font-body" style={{
          margin: 0,
          fontSize: 15,
          color: 'var(--accent-yellow)',
          fontStyle: 'italic',
          lineHeight: 1.5,
        }}>
          "{quote}"
        </p>
      </motion.div>

      {/* Reasoning */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          padding: '12px 16px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
          💭 How We Know
        </div>
        <p className="font-body" style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--text-primary)',
          lineHeight: 1.7,
        }}>
          {reasoning}
        </p>
      </motion.div>

      {/* Sam's line */}
      {samLine && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            padding: '10px 14px',
            background: 'rgba(0, 180, 216, 0.08)',
            border: '1px solid rgba(0, 180, 216, 0.2)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <span style={{ fontSize: 20, flexShrink: 0 }}>🎯</span>
          <p className="font-body" style={{
            margin: 0,
            fontSize: 14,
            color: 'var(--accent-blue)',
            fontStyle: 'italic',
            lineHeight: 1.5,
          }}>
            {samLine}
          </p>
        </motion.div>
      )}
    </div>
  )
}

export default function ExplanationScreen() {
  const { session, continueFromExplanation, navigateTo, isLastQuestion } = useApp()
  const lastAnswer = session.lastAnswer
  const question = lastAnswer?.question
  const wasCorrect = lastAnswer?.isCorrect ?? false

  if (!question) {
    navigateTo('dashboard')
    return null
  }

  const explanation = question.explanation
  const subject = session.subject
  const skillTag = question.skillTag
  const skillEmoji = question.skillEmoji

  function handleContinue() {
    continueFromExplanation()
    if (isLastQuestion) {
      navigateTo('session_results')
    } else {
      navigateTo('question')
    }
  }

  return (
    <div className="screen" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        padding: '12px 24px',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        background: 'rgba(255, 107, 0, 0.04)',
        flexShrink: 0,
      }}>
        <div>
          <div className="font-display text-orange" style={{ fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Pit Wall Debrief
          </div>
          <div className="font-data text-secondary" style={{ fontSize: 11 }}>
            {wasCorrect ? 'Your thinking matched the crew\'s!' : 'Here\'s how the crew solved it:'}
          </div>
        </div>
        {skillTag && (
          <div className="skill-badge inference" style={{ marginLeft: 'auto' }}>
            {skillEmoji} {skillTag}
          </div>
        )}
        <div style={{
          padding: '4px 12px',
          borderRadius: 99,
          background: wasCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,61,87,0.1)',
          border: `1px solid ${wasCorrect ? 'rgba(0,230,118,0.3)' : 'rgba(255,61,87,0.25)'}`,
          fontFamily: 'var(--font-display)',
          fontSize: 11,
          fontWeight: 700,
          color: wasCorrect ? 'var(--accent-green)' : 'var(--text-secondary)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          flexShrink: 0,
        }}>
          {wasCorrect ? '✓ Correct' : '✕ Incorrect'}
        </div>
      </div>

      {/* Main content: 2-column */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 0,
        overflow: 'hidden',
        minHeight: 0,
      }}>
        {/* Left: the solution */}
        <div style={{
          padding: '20px 20px 20px 24px',
          borderRight: '1px solid var(--border-subtle)',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {subject === 'maths' ? '⚙️ Pit Crew Method' : '📡 Evidence Trail'}
          </div>

          {/* Question recap */}
          <div style={{
            padding: '10px 14px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            opacity: 0.7,
          }}>
            <p className="font-body" style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Q: {question.stem.split('\n')[0].slice(0, 120)}{question.stem.length > 120 ? '...' : ''}
            </p>
          </div>

          {/* Solution */}
          {explanation?.type === 'pit_crew_4step' && (
            <PitCrew4Step explanation={explanation} wasCorrect={wasCorrect} />
          )}
          {explanation?.type === 'sam_evidence_trail' && (
            <SamEvidenceTrail explanation={explanation} wasCorrect={wasCorrect} />
          )}

          {wasCorrect && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                padding: '8px 14px',
                background: 'rgba(0,230,118,0.06)',
                border: '1px solid rgba(0,230,118,0.2)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                color: 'var(--accent-green)',
                fontStyle: 'italic',
              }}
            >
              +5 XP Curiosity Bonus — you reviewed the explanation!
            </motion.div>
          )}
        </div>

        {/* Right: Sam's panel */}
        <div style={{
          padding: '20px 24px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflow: 'auto',
        }}>
          {/* Sam character */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-orange), var(--accent-yellow))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              flexShrink: 0,
              border: '2px solid rgba(255,107,0,0.4)',
            }}>
              📡
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.04em' }}>Sam the Strategist</div>
              <div className="font-data text-secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Pit Wall Analyst</div>
            </div>
          </div>

          <div className="telemetry-line" />

          {/* Correct answer box */}
          <div style={{
            padding: '12px 16px',
            background: 'rgba(0,230,118,0.08)',
            border: '1px solid rgba(0,230,118,0.25)',
            borderRadius: 'var(--radius-md)',
          }}>
            <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
              ✓ Correct Answer
            </div>
            <div className="font-data" style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent-green)' }}>
              {lastAnswer?.correctAnswer}
            </div>
          </div>

          {!wasCorrect && (
            <div style={{
              padding: '12px 16px',
              background: 'rgba(255,61,87,0.06)',
              border: '1px solid rgba(255,61,87,0.2)',
              borderRadius: 'var(--radius-md)',
            }}>
              <div className="font-data text-secondary" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
                Your Answer
              </div>
              <div className="font-data" style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-secondary)' }}>
                {lastAnswer?.userAnswer}
              </div>
            </div>
          )}

          {/* Hint for improvement */}
          <div style={{
            padding: '12px 14px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            fontStyle: 'italic',
            flex: 1,
          }}>
            {wasCorrect
              ? '📌 Bookmark this strategy — you may see it again in a later session.'
              : '📌 Review this type of question before your next session. You\'re building the skill!'}
          </div>

          {/* Continue button */}
          <motion.button
            className="btn btn-primary"
            onClick={handleContinue}
            whileTap={{ scale: 0.97 }}
            style={{ width: '100%', fontSize: 15, letterSpacing: '0.08em', marginTop: 'auto' }}
          >
            {isLastQuestion ? 'View Session Results →' : 'Next Question →'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}
