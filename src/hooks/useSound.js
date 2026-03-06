/**
 * useSound — Web Audio API sound effects for Pit Wall Academy.
 * No audio files required; all sounds are synthesised.
 */

let ctx = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

function playTone(frequency, startTime, duration, type = 'sine', gain = 0.25, ac) {
  const osc = ac.createOscillator()
  const vol = ac.createGain()
  osc.connect(vol)
  vol.connect(ac.destination)
  osc.type = type
  osc.frequency.setValueAtTime(frequency, startTime)
  vol.gain.setValueAtTime(gain, startTime)
  vol.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
  osc.start(startTime)
  osc.stop(startTime + duration)
}

/** Short ascending two-note chime — correct answer */
export function playCorrect() {
  try {
    const ac = getCtx()
    const t = ac.currentTime
    playTone(880, t,        0.12, 'sine',   0.22, ac)
    playTone(1320, t + 0.1, 0.18, 'sine',   0.18, ac)
  } catch (_) { /* audio not available */ }
}

/** Low buzzy thud — wrong answer */
export function playIncorrect() {
  try {
    const ac = getCtx()
    const t = ac.currentTime
    playTone(180, t,        0.08, 'sawtooth', 0.20, ac)
    playTone(130, t + 0.07, 0.18, 'sawtooth', 0.15, ac)
  } catch (_) { /* audio not available */ }
}

/** Ascending 4-note fanfare — session complete */
export function playComplete() {
  try {
    const ac = getCtx()
    const t = ac.currentTime
    const notes = [523, 659, 784, 1047] // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      playTone(freq, t + i * 0.13, 0.22, 'sine', 0.20, ac)
    })
  } catch (_) { /* audio not available */ }
}
