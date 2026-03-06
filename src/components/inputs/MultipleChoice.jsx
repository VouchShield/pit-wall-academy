import { useState } from 'react'
import { motion } from 'framer-motion'

const LETTERS = ['A', 'B', 'C', 'D']

export default function MultipleChoice({ question, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  function handleSelect(index) {
    if (submitted) return
    setSelected(index)
  }

  function handleSubmit() {
    if (selected === null || submitted) return
    setSubmitted(true)
    setTimeout(() => {
      onAnswer(question.options[selected])
    }, 300)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      {/* Options grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        flex: 1,
      }}>
        {question.options.map((option, i) => (
          <motion.button
            key={i}
            className={`answer-tile ${selected === i ? 'selected' : ''}`}
            onClick={() => handleSelect(i)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            whileTap={{ scale: 0.97 }}
            style={{ cursor: submitted ? 'default' : 'pointer' }}
          >
            <div className={`answer-letter ${selected === i ? '' : ''}`}>
              {LETTERS[i]}
            </div>
            <span style={{ flex: 1, fontSize: 17 }}>{option}</span>
          </motion.button>
        ))}
      </div>

      {/* Submit button */}
      <motion.button
        className="btn btn-primary"
        onClick={handleSubmit}
        disabled={selected === null || submitted}
        style={{
          width: '100%',
          opacity: selected === null ? 0.4 : 1,
          fontSize: 15,
          letterSpacing: '0.1em',
        }}
        whileTap={{ scale: 0.97 }}
      >
        {submitted ? 'Checking...' : 'Submit Answer'}
      </motion.button>
    </div>
  )
}
