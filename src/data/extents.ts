import type { ShapeId, Vec3 } from '../types'

/**
 * Rough half-extents of every shape, in world units (1 unit ~= 10 cm).
 * Used to size tap targets, ghost glows, and to work out how far each part
 * must shrink to sit in the tray at the same on-screen size as its neighbours.
 */
export const EXTENT: Record<ShapeId, Vec3> = {
  fan_canopy: [0.4, 0.2, 0.4],
  fan_downrod: [0.12, 0.55, 0.12],
  fan_stator: [0.45, 0.2, 0.45],
  fan_rotor: [0.55, 0.2, 0.55],
  fan_capacitor: [0.14, 0.22, 0.12],
  fan_blades: [1.2, 0.1, 1.2],

  torch_spring: [0.15, 0.15, 0.15],
  torch_batteries: [0.58, 0.19, 0.19],
  torch_switch: [0.14, 0.1, 0.12],
  torch_bulb: [0.13, 0.17, 0.13],
  torch_reflector: [0.3, 0.32, 0.32],

  bell_electromagnet: [0.36, 0.24, 0.2],
  bell_armature: [0.1, 0.44, 0.09],
  bell_hammer: [0.12, 0.12, 0.12],
  bell_contact: [0.12, 0.08, 0.08],
  bell_gong: [0.46, 0.46, 0.14],

  motor_magnets: [0.34, 0.6, 0.48],
  motor_coil: [0.32, 0.32, 0.44],
  motor_commutator: [0.15, 0.18, 0.18],
  motor_brushes: [0.17, 0.26, 0.28],
  motor_battery: [0.38, 0.19, 0.19],
}

/** every tray part is drawn at roughly this size, whatever its real scale */
const TRAY_SLOT = 0.44

export function trayScaleFor(shape: ShapeId): number {
  const e = EXTENT[shape]
  return TRAY_SLOT / (2 * Math.max(e[0], e[1]))
}
