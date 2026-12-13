import { useFrame } from '@react-three/fiber'
import { useStore } from '../store'
import { stepMachine } from '../lib/machine'

/**
 * Drives the machine clock: the object keeps working while the student reads.
 *
 * It deliberately does not decide which beat is on screen. The captions are
 * stepped by hand, because a caption that moves on by itself either rushes a
 * slow reader or makes a fast one wait, and it cut the read-aloud voice off
 * mid-sentence.
 */
export function MachineClock() {
  const running = useStore((s) => s.running)
  const completed = useStore((s) => s.completed)
  const speed = useStore((s) => s.speed)

  useFrame((_, dt) => {
    // the finale after a rebuild always plays at full speed
    stepMachine(dt, running || completed, completed ? 1 : speed)
  })

  return null
}
