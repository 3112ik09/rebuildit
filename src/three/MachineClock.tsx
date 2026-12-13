import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useObject, useStore } from '../store'
import { machine, stepIndexAt, stepMachine } from '../lib/machine'

/**
 * Drives the machine clock and publishes which beat of the cycle is on screen.
 *
 * Mounted first in the canvas so the clock is already advanced by the time the
 * parts read it in the same frame. It only writes to the store when the beat
 * actually changes, so playback costs no re-renders between beats.
 */
export function MachineClock() {
  const object = useObject()
  const running = useStore((s) => s.running)
  const completed = useStore((s) => s.completed)
  const speed = useStore((s) => s.speed)

  const ats = useMemo(() => object.cycle.steps.map((s) => s.at), [object])
  const last = useRef(-1)

  useFrame((_, dt) => {
    // the finale after a rebuild always plays at full speed
    const live = running || completed
    stepMachine(dt, live, completed ? 1 : speed)

    if (!running) {
      last.current = -1
      return
    }
    const i = stepIndexAt(machine.t, object.cycle.duration, ats)
    if (i !== last.current) {
      last.current = i
      useStore.getState().setBeat(i, object.cycle.steps[i]?.part ?? null)
    }
  })

  return null
}
