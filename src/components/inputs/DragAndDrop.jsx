import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DragAndDrop({ question, onAnswer }) {
  const [droppedItem, setDroppedItem] = useState(null)
  const [dragging, setDragging] = useState(null) // { id, startX, startY, currentX, currentY }
  const [submitted, setSubmitted] = useState(false)
  const dropZoneRef = useRef(null)
  const dragOrigins = useRef({}) // id → { x, y } initial positions

  const handlePointerDown = useCallback((e, item) => {
    if (submitted) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging({
      id: item,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
    })
  }, [submitted])

  const handlePointerMove = useCallback((e) => {
    if (!dragging) return
    setDragging(prev => ({
      ...prev,
      currentX: e.clientX,
      currentY: e.clientY,
    }))
  }, [dragging])

  const handlePointerUp = useCallback((e) => {
    if (!dragging) return
    // Check if pointer is over the drop zone
    const zone = dropZoneRef.current
    if (zone) {
      const rect = zone.getBoundingClientRect()
      const { clientX, clientY } = e
      if (
        clientX >= rect.left && clientX <= rect.right &&
        clientY >= rect.top && clientY <= rect.bottom
      ) {
        setDroppedItem(dragging.id)
      }
    }
    setDragging(null)
  }, [dragging])

  function handleSubmit() {
    if (!droppedItem || submitted) return
    setSubmitted(true)
    setTimeout(() => {
      onAnswer(droppedItem)
    }, 300)
  }

  function handleRemove() {
    if (submitted) return
    setDroppedItem(null)
  }

  const items = question.dragItems || []

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Source tiles */}
      <div>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Drag your answer:
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {items.map((item) => {
            const isDropped = droppedItem === item
            const isDragging = dragging?.id === item
            return (
              <motion.div
                key={item}
                className={`drag-tile ${isDragging ? 'dragging' : ''}`}
                style={{
                  opacity: isDropped ? 0.3 : isDragging ? 0.6 : 1,
                  cursor: submitted ? 'default' : 'grab',
                  userSelect: 'none',
                  position: 'relative',
                  touchAction: 'none',
                }}
                onPointerDown={(e) => !isDropped && handlePointerDown(e, item)}
              >
                {item}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Drop zone */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Drop zone:
        </div>
        <div
          ref={dropZoneRef}
          className={`drop-zone ${dragging ? 'active' : ''} ${droppedItem ? 'filled' : ''}`}
          style={{ minWidth: 200, minHeight: 80 }}
          onClick={droppedItem ? handleRemove : undefined}
        >
          {droppedItem ? (
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="drag-tile"
              style={{ border: 'none', background: 'transparent', fontSize: 22, color: 'var(--accent-green)', cursor: 'pointer' }}
            >
              {droppedItem}
            </motion.div>
          ) : (
            <span className="font-data" style={{ color: 'var(--text-muted)', fontSize: 13, letterSpacing: '0.06em' }}>
              {question.dropZoneLabel || 'Drop here'}
            </span>
          )}
        </div>
        {droppedItem && (
          <button
            className="btn btn-ghost"
            onClick={handleRemove}
            style={{ padding: '6px 16px', minHeight: 36, fontSize: 12 }}
          >
            Remove
          </button>
        )}
      </div>

      {/* Dragging ghost */}
      <AnimatePresence>
        {dragging && (
          <motion.div
            className="drag-tile dragging"
            style={{
              position: 'fixed',
              left: dragging.currentX - 40,
              top: dragging.currentY - 24,
              pointerEvents: 'none',
              zIndex: 1000,
              minWidth: 80,
            }}
            initial={{ scale: 1.1 }}
          >
            {dragging.id}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <motion.button
        className="btn btn-primary"
        onClick={handleSubmit}
        disabled={!droppedItem || submitted}
        style={{
          width: '100%',
          opacity: !droppedItem || submitted ? 0.4 : 1,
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
