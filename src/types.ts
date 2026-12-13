export type Vec3 = [number, number, number]
export type Lang = 'en' | 'hi'

/** Which procedural shape builder draws a part. See three/PartGeometry.tsx */
export type ShapeId =
  | 'fan_canopy'
  | 'fan_downrod'
  | 'fan_stator'
  | 'fan_rotor'
  | 'fan_capacitor'
  | 'fan_blades'
  | 'torch_spring'
  | 'torch_batteries'
  | 'torch_switch'
  | 'torch_bulb'
  | 'torch_reflector'
  | 'bell_electromagnet'
  | 'bell_armature'
  | 'bell_hammer'
  | 'bell_contact'
  | 'bell_gong'
  | 'motor_magnets'
  | 'motor_coil'
  | 'motor_commutator'
  | 'motor_brushes'
  | 'motor_battery'

export interface Quiz {
  q: Record<Lang, string>
  options: Record<Lang, string[]>
  answer: number
}

export interface PartDef {
  id: string
  /** 1-based rebuild order */
  order: number
  shape: ShapeId
  name: Record<Lang, string>
  color: string
  roughness?: number
  metalness?: number
  /** assembled (final) position */
  position: Vec3
  rotation?: Vec3
  /** offset added to `position` in Tear Apart mode (absolute, not normalised) */
  explodeOffset: Vec3
  /** how close a drop has to land. Big loose parts get a bigger catch radius */
  snapRadius?: number

  // --- what the part does once the object is working ---
  /** spins about this local axis once the object is running */
  spinAxis?: 'x' | 'y' | 'z'
  /** lights up (torch bulb) */
  glows?: boolean
  /** buzzes back and forth (bell armature and hammer) */
  vibrates?: boolean

  what: Record<Lang, string>
  why: Record<Lang, string>
  physics: Record<Lang, string>
  ifMissing: Record<Lang, string>
  quiz: Quiz
}

/** Camera framing for one mode. `y` is the world-space look-at height. */
export interface View {
  dist: number
  y: number
  theta: number
  phi: number
}

export interface ObjectLayout {
  /** where the whole assembly sits in the world */
  offset: Vec3
  /** the row of unplaced parts in Rebuild mode */
  trayY: number
  trayZ: number
  trayHalfWidth: number
  explore: View
  tear: View
  rebuild: View
  done: View
}

/**
 * The diagram drawn over the object for one beat: the thing you cannot see by
 * looking at the real object. Current in a wire, a magnetic field, the
 * direction of a force, which way something turns.
 */
export type Viz =
  /** dots travelling along a wire, showing where current flows */
  | { kind: 'current'; path: Vec3[]; color?: string; broken?: boolean }
  /** field loops spreading out from a coil or magnet */
  | { kind: 'field'; at: Vec3; radius?: number; color?: string; spin?: boolean }
  /** one or more force arrows */
  | {
      kind: 'force'
      arrows: { at: Vec3; dir: Vec3; color?: string; scale?: number }[]
    }
  /** a curved arrow around an axis, showing which way a part turns */
  | { kind: 'spin'; at: Vec3; axis: 'x' | 'y' | 'z'; radius?: number; color?: string }

/** one beat of the object's working cycle, for Explore's "see it working" */
export interface CycleStep {
  /** the part this beat is about: it gets highlighted while the beat runs */
  part?: string
  /** what to draw over the object while this beat is on screen */
  viz?: Viz
  text: Record<Lang, string>
}

export interface Cycle {
  steps: CycleStep[]
}

export interface ObjectDef {
  id: string
  name: Record<Lang, string>
  /** one-line hook on the home screen */
  blurb: Record<Lang, string>
  icon: string
  concepts: Record<Lang, string[]>
  /** the celebration line, e.g. "Fan rebuilt!" */
  finale: Record<Lang, string>
  /** the extra flourish when the object comes to life */
  effect: 'airflow' | 'beam' | 'ring' | 'sparks'
  /** narrated walk-through of the object actually working */
  cycle: Cycle
  layout: ObjectLayout
  parts: PartDef[]
}
