import { useEffect, useRef, useState } from 'react'

/** Shared target the 3D camera reads, so sensor events never trigger React renders. */
export const tiltTarget = { x: 0, y: 0 }

type OrientationCtor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

export function orientationSupported() {
  return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window
}

/** iOS 13+ needs an explicit tap before it will deliver sensor events. */
export async function requestMotionPermission(): Promise<boolean> {
  if (!orientationSupported()) return false
  const C = window.DeviceOrientationEvent as OrientationCtor
  if (typeof C.requestPermission !== 'function') return true
  try {
    return (await C.requestPermission()) === 'granted'
  } catch {
    return false
  }
}

/** Feeds `tiltTarget` from phone tilt while `enabled`. */
export function useTilt(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !orientationSupported()) {
      tiltTarget.x = 0
      tiltTarget.y = 0
      return
    }
    const onOrient = (e: DeviceOrientationEvent) => {
      // beta: front-back tilt (-180..180), gamma: left-right (-90..90)
      const beta = e.beta ?? 0
      const gamma = e.gamma ?? 0
      // treat "holding the phone at 45 deg" as neutral, clamp to a gentle range
      tiltTarget.y = clamp((gamma / 45) * 0.9, -0.9, 0.9)
      tiltTarget.x = clamp(((beta - 45) / 45) * 0.5, -0.5, 0.5)
    }
    window.addEventListener('deviceorientation', onOrient)
    return () => window.removeEventListener('deviceorientation', onOrient)
  }, [enabled])
}

/** Calls `onShake` when the phone is shaken hard, at most once a second. */
export function useShake(enabled: boolean, onShake: () => void) {
  const cb = useRef(onShake)
  cb.current = onShake
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) return
    let last = 0
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity
      if (!a) return
      const mag = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0)
      // gravity alone is ~9.8, so a real shake clears 18 comfortably
      if (mag > 22 && Date.now() - last > 1000) {
        last = Date.now()
        cb.current()
      }
    }
    window.addEventListener('devicemotion', onMotion)
    return () => window.removeEventListener('devicemotion', onMotion)
  }, [enabled])
}

export function useReducedMotion() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setV(m.matches)
    const h = () => setV(m.matches)
    m.addEventListener('change', h)
    return () => m.removeEventListener('change', h)
  }, [])
  return v
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
