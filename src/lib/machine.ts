/**
 * The clock for the object's own motion: spinning rotors, buzzing armatures,
 * flickering filaments.
 *
 * It is separate from the frame clock on purpose. Slow motion has to stretch
 * the machine's movement without also slowing the camera, the springs or the
 * UI, and every moving part has to stay in step with every other one and with
 * the caption. One scaled clock that they all read gives us that for free.
 */
export const machine = {
  /** seconds of machine time elapsed, already scaled by `speed` */
  t: 0,
  /** 1 = real time, 0.25 = quarter speed */
  speed: 1,
  /** is the object actually working right now? */
  live: false,
}

export const SPEEDS = [1, 0.5, 0.25] as const
export type Speed = (typeof SPEEDS)[number]

export function resetMachine() {
  machine.t = 0
}

/** advance the clock. Called once per frame, before anything reads it. */
export function stepMachine(dt: number, live: boolean, speed: number) {
  machine.live = live
  machine.speed = speed
  if (live) machine.t += dt * speed
}

/** jump the cycle to a given beat, so a tap can skip straight to it */
export function seek(at: number) {
  machine.t = at + 0.0001
}

/** which step of the cycle we are in, looping */
export function stepIndexAt(t: number, duration: number, ats: number[]): number {
  if (ats.length === 0) return 0
  const phase = duration > 0 ? t % duration : t
  let i = 0
  for (let j = 0; j < ats.length; j++) if (phase >= ats[j]) i = j
  return i
}
