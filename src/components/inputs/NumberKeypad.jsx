import { useState } from 'react'
import { motion } from 'framer-motion'

const KEYS = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['.', '0', '⌫'],
]

export default function NumberKeypad({ question, onAnswer }) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleKey(key) {
    if (submitted) return
    if (key === '⌫') {
      setValue(v => v.slice(0, -1))
      return
    }
    // Prevent double decimal
    if (key === '.' && value.includes('.')) return
    // Prevent leading zeros (except "0.")
    if (key !== '.' && value === '0') {
      setValue(key)
      return
    }
    if (value.length >= 10) return
    setValue(v => v + key)
  }

  function handleSubmit() {
    if (!value || submitted) return
    setSubmitted(true)
    setTimeout(() => {
      onAnswer(value)
    }, 300)
  }

  const displayValue = value || '0'
  const unitLabel = question.unit ? ` ${question.unit}` : ''

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      height: '100%',
      maxWidth: 340,
      margin: '0 auto',
      width: '100%',
    }}>
      {/* Display */}
      <div className={`keypad-display ${!value ? 'empty' : ''}`} style={{ justifyContent: 'flex-end', gap: 8 }}>
        <span style={{ flex: 1, textAlign: 'right' }}>{displayValue}</span>
        {unitLabel && (
          <span className="font-data" style={{ color: 'var(--text-muted)', fontSize: 18 }}>
            {unitLabel}
          </span>
        )}
      </div>

      {/* Keypad grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {KEYS.map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 8, flex: 1 }}>
            {row.map((key) => (
              <motion.button
                key={key}
                className={`keypad-key ${key === '⌫' ? 'action' : ''}`}
                onClick={() => handleKey(key)}
                style={{ flex: 1 }}
                whileTap={{ scale: 0.91 }}
              >
                {key}
              </motion.button>
            ))}
          </div>
        ))}

        {/* Submit row */}
        <div style={{ display: 'flex', gap: 8 }}>
          <motion.button
            className="keypad-key action"
            onClick={() => setValue('')}
            style={{ flex: 1, fontSize: 13 }}
            whileTap={{ scale: 0.91 }}
          >
            CLEAR
          </motion.button>
          <motion.button
            className="keypad-key submit-key"
            onClick={handleSubmit}
            disabled={!value || submitted}
            style={{
              flex: 2,
              opacity: !value || submitted ? 0.4 : 1,
              fontSize: 13,
              letterSpacing: '0.08em',
            }}
            whileTap={{ scale: 0.97 }}
          >
            {submitted ? 'Checking...' : 'Submit Answer'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}
