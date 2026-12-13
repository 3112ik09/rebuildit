import type { Lang, ObjectDef, PartDef, Vec3 } from '../types'
import { EXTENT, trayScaleFor } from './extents'

/** A part with its Rebuild-mode tray placement worked out. */
export interface LaidOutPart extends PartDef {
  trayPosition: Vec3
  trayScale: number
}

export interface LaidOutObject extends Omit<ObjectDef, 'parts'> {
  parts: LaidOutPart[]
}

/**
 * Spreads an object's parts evenly across the tray and shrinks each one so
 * they all read at the same size. Doing this here means a new object is pure
 * data: no hand-placed tray coordinates, no per-part scale tuning.
 */
export function layout(obj: ObjectDef): LaidOutObject {
  const ordered = [...obj.parts].sort((a, b) => a.order - b.order)
  const n = ordered.length
  const { trayHalfWidth: hw, trayY, trayZ } = obj.layout
  return {
    ...obj,
    parts: ordered.map((p, i) => ({
      ...p,
      trayScale: trayScaleFor(p.shape),
      trayPosition: [n === 1 ? 0 : -hw + (2 * hw * i) / (n - 1), trayY, trayZ] as Vec3,
    })),
  }
}

/**
 * Default catch radius, measured across the view, not through it: big parts
 * are easier to land than small ones. The floor is deliberately generous —
 * a fingertip covers far more of a phone screen than a small part does, so a
 * radius tuned to the part's own size asks for an accuracy nobody has.
 */
export function snapRadiusOf(p: PartDef): number {
  if (p.snapRadius) return p.snapRadius
  const e = EXTENT[p.shape]
  return Math.min(0.85, Math.max(0.6, Math.max(e[0], e[1]) * 0.9))
}

export const conceptList = (o: LaidOutObject, lang: Lang) => o.concepts[lang]
