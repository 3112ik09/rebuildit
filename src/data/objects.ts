import { CEILING_FAN } from './fan'
import { TORCH } from './torch'
import { ELECTRIC_BELL } from './bell'
import { DC_MOTOR } from './motor'
import { layout, type LaidOutObject } from './registry'

/** Every object the student can take apart, in the order shown on the home screen. */
export const OBJECTS: LaidOutObject[] = [CEILING_FAN, TORCH, ELECTRIC_BELL, DC_MOTOR].map(layout)

export const DEFAULT_OBJECT_ID = OBJECTS[0].id

export function objectById(id: string): LaidOutObject {
  return OBJECTS.find((o) => o.id === id) ?? OBJECTS[0]
}
