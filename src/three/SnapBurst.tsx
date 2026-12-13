import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { dotTexture } from '../lib/sprite'
import { AdditiveBlending, Group, Points } from 'three'

const N = 36

/** One-shot sparkle burst at the joint when a part snaps home. */
export function SnapBurst({ at, trigger }: { at: [number, number, number]; trigger: number }) {
  const group = useRef<Group>(null!)
  const pts = useRef<Points>(null!)
  const life = useRef(0)

  const { positions, dirs } = useMemo(() => {
    const positions = new Float32Array(N * 3)
    const dirs = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const s = 0.5 + Math.random() * 1.1
      dirs[i * 3] = Math.sin(phi) * Math.cos(theta) * s
      dirs[i * 3 + 1] = Math.cos(phi) * s * 0.8
      dirs[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * s
    }
    return { positions, dirs }
  }, [])

  useEffect(() => {
    if (trigger > 0) life.current = 1
  }, [trigger])

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    if (life.current <= 0) {
      g.visible = false
      return
    }
    g.visible = true
    life.current = Math.max(0, life.current - dt * 1.5)
    const e = 1 - life.current // 0 -> 1
    const attr = pts.current.geometry.getAttribute('position')
    const arr = attr.array as Float32Array
    for (let i = 0; i < N * 3; i++) arr[i] = dirs[i] * e * 0.75
    attr.needsUpdate = true
    const mat = pts.current.material as any
    mat.opacity = life.current
    mat.size = 0.02 + life.current * 0.06
  })

  return (
    <group ref={group} position={at} visible={false}>
      <points ref={pts} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#aef4ff"
          transparent
          opacity={1}
          depthWrite={false}
          blending={AdditiveBlending}
          sizeAttenuation
          map={dotTexture()}
        />
      </points>
    </group>
  )
}
