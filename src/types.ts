export type Vec3 = [number, number, number]
export type Lang = 'en' | 'hi'

export interface Quiz {
  q: Record<Lang, string>
  options: Record<Lang, string[]>
  answer: number
}

export interface PartDef {
  id: string
  order: number
  name: Record<Lang, string>
  color: string
  roughness?: number
  metalness?: number
  /** assembled (final) position */
  position: Vec3
  /** offset added to `position` in Tear Apart mode (absolute, not normalised) */
  explodeOffset: Vec3
  /** where the part waits in Rebuild mode */
  trayPosition: Vec3
  /** parts shrink while they sit in the tray, so six of them fit side by side */
  trayScale: number
  /** the radius used for the snap test and the ghost size hint */
  snapRadius: number
  /** does this part spin when the fan powers on? */
  spins?: boolean
  what: Record<Lang, string>
  why: Record<Lang, string>
  physics: Record<Lang, string>
  ifMissing: Record<Lang, string>
  quiz: Quiz
}

export interface ObjectDef {
  id: string
  name: Record<Lang, string>
  concepts: Record<Lang, string[]>
  parts: PartDef[]
}
