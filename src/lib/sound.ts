/** Tiny Web Audio helpers. No audio files: everything is synthesized. */

let ctx: AudioContext | null = null

function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const C = window.AudioContext ?? (window as any).webkitAudioContext
    if (!C) return null
    ctx = new C()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** Must be called from a user gesture once, so mobile browsers unlock audio. */
export function unlockAudio() {
  const c = ac()
  if (!c) return
  const o = c.createOscillator()
  const g = c.createGain()
  g.gain.value = 0.0001
  o.connect(g).connect(c.destination)
  o.start()
  o.stop(c.currentTime + 0.01)
}

function tone(from: number, to: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + delay
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(from, t0)
  o.frequency.exponentialRampToValueAtTime(Math.max(1, to), t0 + dur)
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(vol, t0 + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(c.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.02)
}

/** satisfying pluck when a part snaps home */
export function snap() {
  tone(880, 1320, 0.16, 'sine', 0.3)
  tone(1760, 2640, 0.1, 'triangle', 0.09, 0.03)
}

/** wrong part */
export function bonk() {
  tone(180, 90, 0.22, 'square', 0.14)
}

export function click() {
  tone(600, 760, 0.05, 'sine', 0.12)
}

export function ding() {
  tone(1046, 1568, 0.3, 'sine', 0.22)
  tone(1568, 2093, 0.4, 'sine', 0.12, 0.09)
}

/** filtered noise sweep: the fan powering up */
export function whoosh(dur = 2.2) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime
  const len = Math.floor(c.sampleRate * dur)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1

  const src = c.createBufferSource()
  src.buffer = buf
  const filt = c.createBiquadFilter()
  filt.type = 'bandpass'
  filt.Q.value = 1.1
  filt.frequency.setValueAtTime(150, t0)
  filt.frequency.linearRampToValueAtTime(900, t0 + dur * 0.6)
  filt.frequency.linearRampToValueAtTime(600, t0 + dur)
  const g = c.createGain()
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(0.16, t0 + dur * 0.5)
  g.gain.linearRampToValueAtTime(0.1, t0 + dur)
  src.connect(filt).connect(g).connect(c.destination)
  src.start(t0)
  src.stop(t0 + dur)
}

/** the electric bell: a fast train of struck-metal strikes */
export function bell(strikes = 9) {
  const c = ac()
  if (!c) return
  for (let i = 0; i < strikes; i++) {
    const at = i * 0.085
    // a struck dome rings at several inharmonic frequencies at once
    tone(2100, 2060, 0.26, 'sine', 0.085, at)
    tone(3180, 3120, 0.2, 'sine', 0.05, at)
    tone(1470, 1450, 0.16, 'triangle', 0.035, at)
  }
}

/** the DC motor spinning up: a low tone sliding upward, plus brush buzz */
export function motorHum(dur = 2.4) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = "sawtooth"
  o.frequency.setValueAtTime(42, t0)
  o.frequency.exponentialRampToValueAtTime(190, t0 + dur * 0.7)
  o.frequency.exponentialRampToValueAtTime(165, t0 + dur)
  const lp = c.createBiquadFilter()
  lp.type = "lowpass"
  lp.frequency.setValueAtTime(400, t0)
  lp.frequency.linearRampToValueAtTime(1400, t0 + dur)
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(0.12, t0 + 0.3)
  g.gain.linearRampToValueAtTime(0.08, t0 + dur)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.4)
  o.connect(lp).connect(g).connect(c.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.5)
}
