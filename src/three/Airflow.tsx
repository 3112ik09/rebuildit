import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { dotTexture } from '../lib/sprite'
import { machine } from '../lib/machine'
import { AdditiveBlending, Points, BufferAttribute } from 'three'

const COUNT = 260
const TOP = 0.1
const BOTTOM = -1.9
const RADIUS = 1.5

/**
 * The air the rebuilt fan is pushing: particles spiralling downward and
 * outward from under the blades. Cheap enough for a mid-range phone,
 * one draw call and no per-frame allocation.
 */
export function Airflow({ active }: { active: boolean }) {
  const pts = useRef<Points>(null!)
  const opacity = useRef(0)

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const seeds = new Float32Array(COUNT * 3) // radius, angle, speed
    for (let i = 0; i < COUNT; i++) {
      const r = 0.35 + Math.random() * 0.75
      const a = Math.random() * Math.PI * 2
      seeds[i * 3] = r
      seeds[i * 3 + 1] = a
      seeds[i * 3 + 2] = 0.7 + Math.random() * 1.3
      positions[i * 3] = Math.cos(a) * r
      positions[i * 3 + 1] = TOP - Math.random() * (TOP - BOTTOM)
      positions[i * 3 + 2] = Math.sin(a) * r
    }
    return { positions, seeds }
  }, [])

  useFrame((_, dt) => {
    opacity.current += ((active ? 1 : 0) - opacity.current) * Math.min(1, dt * 1.6)
    const obj = pts.current
    if (!obj) return
    const mat = obj.material as any
    mat.opacity = opacity.current * 0.6
    obj.visible = opacity.current > 0.01
    if (!obj.visible) return

    // the air slows down with the blades, so slow motion stays believable
    const mdt = dt * (machine.live ? machine.speed : 1)
    const attr = obj.geometry.getAttribute('position') as BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      const speed = seeds[i3 + 2]
      let y = arr[i3 + 1] - speed * mdt * 1.5
      // spiral: angle advances and the stream spreads as it falls
      let a = seeds[i3 + 1] + mdt * 2.2 * speed
      seeds[i3 + 1] = a
      const fall = (TOP - y) / (TOP - BOTTOM)
      const r = seeds[i3] * (1 + fall * 1.1)
      if (y < BOTTOM) {
        y = TOP
      }
      arr[i3] = Math.cos(a) * Math.min(r, RADIUS)
      arr[i3 + 1] = y
      arr[i3 + 2] = Math.sin(a) * Math.min(r, RADIUS)
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pts} position={[0, 0, 0]} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#9fdcff"
        transparent
        opacity={0}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
        map={dotTexture()}
      />
    </points>
  )
}
