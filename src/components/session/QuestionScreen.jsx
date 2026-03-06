import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import MultipleChoice from '../inputs/MultipleChoice'
import NumberKeypad from '../inputs/NumberKeypad'
import DragAndDrop from '../inputs/DragAndDrop'
import TextTapSelect from '../inputs/TextTapSelect'

const STEP_ICONS = ['📋', '🔧', '⚙️', '📻']
const STEP_LABELS = ['Read', 'Choose', 'Solve', 'Check']

function HintBanner({ hint, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      style={{
        padding: '10px 14px',
        background: 'rgba(255, 215, 0, 0.1)',
        border: '1px solid rgba(255, 215, 0, 0.3)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        marginBottom: 8,
      }}
    >
      <span>💡</span>
      <span className="font-body" style={{ fontSize: 14, color: 'var(--accent-yellow)', flex: 1, lineHeight: 1.5 }}>
        {hint}
      </span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16, padding: 0, lineHeight: 1 }}>✕</button>
    </motion.div>
  )
}

export default function QuestionScreen() {
  const { session, currentQuestion, submitAnswer, navigateTo } = useApp()
  const [hintVisible, setHintVisible] = useState(false)
  const [hintUsed, setHintUsed] = useState(false)

  if (!currentQuestion) {
    navigateTo('dashboard')
    return null
  }

  const { questions, currentQuestionIndex, sessionXP, subject } = session
  const totalQ = questions.length
  const qNum = currentQuestionIndex + 1
  const progress = qNum / totalQ

  function handleAnswer(userAnswer) {
    submitAnswer(userAnswer, hintUsed)
    setHintVisible(false)
    setHintUsed(false)
    if (userAnswer === currentQuestion.correctAnswer) {
      navigateTo('result_correct')
    } else {
      navigateTo('result_incorrect')
    }
  }

  function handleHint() {
    if (hintUsed) return
    setHintUsed(true)
    setHintVisible(true)
  }

  const inputType = currentQuestion.inputType
  const isMaths = subject === 'maths'

  return (
    <div className="screen" style={{
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 20px',
        borderBottom: '1px solid var(--border-subtle)',
        gap: 16,
        flexShrink: 0,
      }}>
        {/* Session name */}
        <span className="font-display" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-orange)', flexShrink: 0 }}>
          {session.sessionTitle}
        </span>

        {/* Progress bar (fuel gauge style) */}
        <div style={{ flex: 1, position: 'relative' }}>
          <div className="fuel-gauge-track" style={{ height: 6 }}>
            <motion.div
              className="fuel-gauge-fill"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Question counter */}
        <span className="font-display" style={{ fontSize: 13, color: 'var(--text-secondary)', letterSpacing: '0.04em', flexShrink: 0 }}>
          Q{qNum} / {totalQ}
        </span>

        {/* XP this session */}
        <span className="font-data text-yellow" style={{ fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
          +{sessionXP} XP
        </span>
      </div>

      {/* Main content area */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: inputType === 'number_input' ? '1fr 1fr' : '1fr 1fr',
        gap: 0,
        overflow: 'hidden',
        minHeight: 0,
      }}>
        {/* Question card — left side */}
        <div style={{
          padding: '20px 20px 20px 24px',
          borderRight: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflow: 'hidden',
        }}>
          {/* Hint banner */}
          {hintVisible && currentQuestion.pitWallHint && (
            <HintBanner hint={currentQuestion.pitWallHint} onClose={() => setHintVisible(false)} />
          )}

          {/* Question number badge + text */}
          <motion.div
            key={currentQuestion.id}
            className="card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{ padding: '18px 20px', flex: 1, position: 'relative', overflow: 'auto' }}
          >
            <div style={{
              position: 'absolute',
              top: 14,
              left: 14,
              width: 32,
              height: 32,
              background: 'var(--accent-orange)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: 13,
              fontWeight: 800,
              color: '#fff',
            }}>
              {qNum}
            </div>

            <p className="font-body" style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: 'var(--text-primary)',
              margin: '8px 0 0 44px',
              whiteSpace: 'pre-line',
            }}>
              {currentQuestion.stem}
            </p>
          </motion.div>

          {/* Maths: Pit Crew Thinking strip */}
          {isMaths && (
            <div style={{
              display: 'flex',
              gap: 6,
              padding: '8px 12px',
              background: 'rgba(255,107,0,0.06)',
              border: '1px solid rgba(255,107,0,0.15)',
              borderRadius: 'var(--radius-md)',
            }}>
              {STEP_ICONS.map((icon, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 14 }}>{icon}</span>
                  <span className="font-data" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {STEP_LABELS[i]}
                  </span>
                  {i < 3 && <span style={{ color: 'var(--border-subtle)', margin: '0 2px' }}>›</span>}
                </div>
              ))}
            </div>
          )}

          {/* Hint link */}
          {!hintUsed && currentQuestion.pitWallHint && (
            <button
              onClick={handleHint}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                fontSize: 12,
                fontFamily: 'var(--font-data)',
                letterSpacing: '0.06em',
                textAlign: 'left',
                padding: 0,
                textDecoration: 'underline',
                textUnderlineOffset: 3,
              }}
            >
              💡 Ask the crew for a clue (uses hint)
            </button>
          )}
          {hintUsed && (
            <span className="font-data text-muted" style={{ fontSize: 11 }}>
              Hint used — correct answers earn 8 XP
            </span>
          )}
        </div>

        {/* Answer input — right side */}
        <motion.div
          key={currentQuestion.id + '-input'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{
            padding: '20px 24px 20px 20px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            Your Answer:
          </div>

          <div style={{ flex: 1, minHeight: 0 }}>
            {inputType === 'multiple_choice' && (
              <MultipleChoice question={currentQuestion} onAnswer={handleAnswer} />
            )}
            {inputType === 'number_input' && (
              <NumberKeypad question={currentQuestion} onAnswer={handleAnswer} />
            )}
            {inputType === 'drag_and_drop' && (
              <DragAndDrop question={currentQuestion} onAnswer={handleAnswer} />
            )}
            {inputType === 'text_tap_select' && (
              <TextTapSelect question={currentQuestion} onAnswer={handleAnswer} />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
