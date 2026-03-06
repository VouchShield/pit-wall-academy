import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import CarModel3D from './CarModel3D'

const CAR_PARTS = [
  { id: 'rear_wing',    name: 'Rear Wing',    xp: 100,  colour: '#FF6B00', emoji: '🔧' },
  { id: 'front_wing',  name: 'Front Wing',   xp: 250,  colour: '#FF9500', emoji: '🔧' },
  { id: 'engine_cover',name: 'Engine Cover', xp: 400,  colour: '#E0E0E0', emoji: '⚙️' },
  { id: 'sidepods',    name: 'Sidepods',     xp: 600,  colour: '#1A5276',  emoji: '🛡️' },
  { id: 'wheels',      name: 'Wheels',       xp: 800,  colour: '#2C3E50',  emoji: '🔩' },
  { id: 'cockpit',     name: 'Cockpit',      xp: 1000, colour: '#154360',  emoji: '🪑' },
  { id: 'nose',        name: 'Nose Cone',    xp: 1200, colour: '#FF6B00', emoji: '📡' },
  { id: 'halo',        name: 'Halo',         xp: 1400, colour: '#FFD700', emoji: '⭕' },
  { id: 'bargeboards', name: 'Bargeboards',  xp: 1600, colour: '#00B4D8', emoji: '🌊' },
  { id: 'floor',       name: 'Floor',        xp: 1800, colour: '#C0392B',  emoji: '🏗️' },
  { id: 'tyres',       name: 'Tyres',        xp: 2000, colour: '#E8C547', emoji: '🔄' },
  { id: 'full_build',  name: 'Full Build!',  xp: 2200, colour: null,      emoji: '🏆' },
]


export default function Garage() {
  const { progress, navigateTo } = useApp()
  const xp = progress.totalXP
  const [selectedPart, setSelectedPart] = useState(null)

  const unlockedIds = CAR_PARTS
    .filter(p => xp >= p.xp)
    .map(p => p.id)

  const allUnlocked = CAR_PARTS.every(p => unlockedIds.includes(p.id))

  function handleSelectPart(part) {
    setSelectedPart(prev => prev?.id === part.id ? null : part)
  }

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
        background: 'rgba(255,107,0,0.04)',
      }}>
        <div>
          <div className="font-display text-orange" style={{ fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 800 }}>
            🧱 LEGO Garage
          </div>
          <div className="font-data text-secondary" style={{ fontSize: 11 }}>
            Earn XP to unlock your championship car
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ textAlign: 'right' }}>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 900, color: 'var(--accent-yellow)' }}>
              {xp.toLocaleString()} XP
            </div>
            <div className="font-data text-secondary" style={{ fontSize: 11 }}>
              {unlockedIds.length}/{CAR_PARTS.length} parts unlocked
            </div>
          </div>
          <button className="btn btn-ghost" onClick={() => navigateTo('dashboard')} style={{ fontSize: 12 }}>
            ← Pit Wall
          </button>
        </div>
      </div>

      {/* Main: 2-column */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        overflow: 'hidden',
        minHeight: 0,
      }}>
        {/* Left: 3D car model */}
        <div style={{
          borderRight: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: allUnlocked
            ? 'radial-gradient(ellipse at center, rgba(255,107,0,0.08) 0%, var(--bg-deep) 70%)'
            : 'var(--bg-deep)',
        }}>
          {/* Canvas fills available space */}
          <div style={{ flex: 1, minHeight: 0 }}>
            <CarModel3D
              unlockedIds={unlockedIds}
              highlightId={selectedPart?.id}
              allUnlocked={allUnlocked}
            />
          </div>

          {/* Bottom strip: championship badge + selected part info */}
          <div style={{ padding: '8px 16px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {allUnlocked && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-display"
                style={{
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: '0.1em',
                  color: 'var(--accent-orange)',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  textShadow: 'var(--glow-orange)',
                }}
              >
                🏆 CHAMPIONSHIP READY!
              </motion.div>
            )}

            <AnimatePresence>
              {selectedPart && (
                <motion.div
                  key={selectedPart.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    padding: '10px 14px',
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 20, marginBottom: 2 }}>{selectedPart.emoji}</div>
                  <div className="font-display" style={{ fontSize: 13, fontWeight: 800, color: selectedPart.colour || 'var(--accent-yellow)' }}>
                    {selectedPart.name}
                  </div>
                  <div className="font-data text-secondary" style={{ fontSize: 11, marginTop: 3 }}>
                    {unlockedIds.includes(selectedPart.id) ? '✓ UNLOCKED' : `Unlock at ${selectedPart.xp} XP`}
                  </div>
                  {!unlockedIds.includes(selectedPart.id) && (
                    <div style={{ marginTop: 6, height: 3, background: 'var(--bg-raised)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: `${Math.min(100, (xp / selectedPart.xp) * 100)}%`,
                        background: 'var(--accent-orange)',
                        borderRadius: 2,
                        transition: 'width 0.3s ease',
                      }} />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Parts list */}
        <div style={{ overflow: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="font-data text-secondary" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            Car Parts — tap to highlight on car
          </div>
          {CAR_PARTS.map((part) => {
            const unlocked = unlockedIds.includes(part.id)
            const isSelected = selectedPart?.id === part.id
            const pct = Math.min(100, (xp / part.xp) * 100)

            return (
              <motion.button
                key={part.id}
                onClick={() => handleSelectPart(part)}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 16px',
                  background: isSelected ? 'rgba(255,107,0,0.08)' : 'var(--bg-panel)',
                  border: `1px solid ${isSelected ? 'var(--accent-orange)' : unlocked ? 'rgba(0,230,118,0.25)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  transition: 'all 0.15s ease',
                }}
              >
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: unlocked ? (part.colour || 'var(--accent-yellow)') : 'var(--bg-raised)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                  opacity: unlocked ? 1 : 0.4,
                }}>
                  {unlocked ? part.emoji : '🔒'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="font-display" style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: unlocked ? 'var(--text-primary)' : 'var(--text-muted)',
                      letterSpacing: '0.03em',
                    }}>
                      {part.name}
                    </div>
                    <div className="font-data" style={{
                      fontSize: 12,
                      color: unlocked ? 'var(--accent-green)' : 'var(--text-muted)',
                      fontWeight: 600,
                    }}>
                      {unlocked ? '✓' : `${part.xp} XP`}
                    </div>
                  </div>
                  {!unlocked && (
                    <div style={{
                      marginTop: 5,
                      height: 3,
                      background: 'var(--bg-raised)',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: pct > 70 ? 'var(--accent-green)' : pct > 40 ? 'var(--accent-yellow)' : 'var(--accent-orange)',
                        borderRadius: 2,
                        transition: 'width 0.4s ease',
                      }} />
                    </div>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
