import { useState } from 'react'
import { motion } from 'framer-motion'

export default function TextTapSelect({ question, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const segments = question.selectableSegments || []
  const passage = question.passage || question.stem

  function handleSelect(segment) {
    if (submitted) return
    setSelected(segment === selected ? null : segment)
  }

  function handleSubmit() {
    if (!selected || submitted) return
    setSubmitted(true)
    setTimeout(() => {
      onAnswer(selected)
    }, 300)
  }

  // Build passage with highlighted segments
  function renderPassage() {
    if (!passage) return null

    let remaining = passage
    const parts = []
    let i = 0

    // Simple approach: split passage, wrap matching segments
    // Find all segment positions and sort by index
    const positions = []
    for (const seg of segments) {
      const idx = remaining.indexOf(seg)
      if (idx !== -1) positions.push({ seg, idx })
    }
    positions.sort((a, b) => a.idx - b.idx)

    let cursor = 0
    for (const { seg, idx } of positions) {
      if (idx > cursor) {
        parts.push(<span key={`text-${cursor}`}>{passage.slice(cursor, idx)}</span>)
      }
      const isSelected = selected === seg
      parts.push(
        <span
          key={`seg-${idx}`}
          className={`tap-segment ${isSelected ? 'selected' : ''}`}
          onClick={() => handleSelect(seg)}
          style={{ cursor: submitted ? 'default' : 'pointer' }}
        >
          {seg}
        </span>
      )
      cursor = idx + seg.length
    }
    if (cursor < passage.length) {
      parts.push(<span key={`text-end`}>{passage.slice(cursor)}</span>)
    }

    return parts.length > 0 ? parts : passage
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      {/* Passage display */}
      <div style={{
        flex: 1,
        background: 'var(--bg-input)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        overflowY: 'auto',
      }}>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Tap the correct phrase:
        </div>
        <p className="font-body" style={{
          fontSize: 18,
          lineHeight: 1.8,
          color: 'var(--text-primary)',
          margin: 0,
        }}>
          {renderPassage()}
        </p>
      </div>

      {/* Selection indicator */}
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '10px 14px',
            background: 'rgba(255, 107, 0, 0.1)',
            border: '1px solid var(--border-orange)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: 'var(--accent-yellow)',
          }}
        >
          Selected: "{selected}"
        </motion.div>
      )}

      {/* Submit */}
      <motion.button
        className="btn btn-primary"
        onClick={handleSubmit}
        disabled={!selected || submitted}
        style={{
          width: '100%',
          opacity: !selected || submitted ? 0.4 : 1,
          fontSize: 15,
          letterSpacing: '0.1em',
        }}
        whileTap={{ scale: 0.97 }}
      >
        {submitted ? 'Checking...' : 'Confirm Selection'}
      </motion.button>
    </div>
  )
}
