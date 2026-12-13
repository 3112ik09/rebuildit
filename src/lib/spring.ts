import { Vector3 } from 'three'

/**
 * Critically-ish damped spring integrators, stepped by hand inside useFrame.
 *
 * Written in-house on purpose: @react-spring/three has not caught up with
 * React 19 + R3F v9, and a 40-line integrator gives us overshoot control,
 * per-part stagger and a frame-rate-independent step with zero dependencies.
 */
export interface Spring3Opts {
  /** higher = snappier */
  stiffness?: number
  /** 1 = no overshoot, < 1 = bouncy */
  damping?: number
}

export class Spring3 {
  current = new Vector3()
  target = new Vector3()
  private vel = new Vector3()
  private k: number
  private d: number

  constructor(start: [number, number, number], opts: Spring3Opts = {}) {
    this.current.set(...start)
    this.target.set(...start)
    this.k = opts.stiffness ?? 120
    this.d = opts.damping ?? 0.82
  }

  set(stiffness: number, damping: number) {
    this.k = stiffness
    this.d = damping
  }

  /** jump with no animation */
  snapTo(v: Vector3 | [number, number, number]) {
    if (Array.isArray(v)) this.current.set(...v)
    else this.current.copy(v)
    this.target.copy(this.current)
    this.vel.set(0, 0, 0)
  }

  step(dt: number) {
    // sub-step so a dropped frame cannot make the spring explode
    const steps = Math.min(4, Math.max(1, Math.ceil(dt / 0.016)))
    const h = Math.min(dt, 0.064) / steps
    const c = 2 * Math.sqrt(this.k) * this.d
    for (let i = 0; i < steps; i++) {
      // a = -k*(x - target) - c*v
      const ax = -this.k * (this.current.x - this.target.x) - c * this.vel.x
      const ay = -this.k * (this.current.y - this.target.y) - c * this.vel.y
      const az = -this.k * (this.current.z - this.target.z) - c * this.vel.z
      this.vel.x += ax * h
      this.vel.y += ay * h
      this.vel.z += az * h
      this.current.x += this.vel.x * h
      this.current.y += this.vel.y * h
      this.current.z += this.vel.z * h
    }
    return this.current
  }

  get settled() {
    return this.vel.lengthSq() < 1e-5 && this.current.distanceToSquared(this.target) < 1e-5
  }
}

/** Same idea for a single number (scale pops, opacity, spin-up). */
export class Spring1 {
  current: number
  target: number
  private vel = 0
  private k: number
  private d: number

  constructor(start: number, opts: Spring3Opts = {}) {
    this.current = start
    this.target = start
    this.k = opts.stiffness ?? 180
    this.d = opts.damping ?? 0.7
  }

  step(dt: number) {
    const steps = Math.min(4, Math.max(1, Math.ceil(dt / 0.016)))
    const h = Math.min(dt, 0.064) / steps
    const c = 2 * Math.sqrt(this.k) * this.d
    for (let i = 0; i < steps; i++) {
      const a = -this.k * (this.current - this.target) - c * this.vel
      this.vel += a * h
      this.current += this.vel * h
    }
    return this.current
  }
}

/** frame-rate independent exponential approach, for camera moves */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt))
}
