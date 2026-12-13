import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, DoubleSide, type Mesh } from 'three'
import { beamTexture } from '../lib/sprite'
import { machine } from '../lib/machine'

/**
 * The torch beam: a soft cone of light climbing out of the reflector,
 * with a slow flicker so it does not look like a solid plastic cone.
 */
export function Beam({ active, from }: { active: boolean; from: [number, number, number] }) {
  const cone = useRef<Mesh>(null!)
  const glow = useRef<Mesh>(null!)
  const k = useRef(0)

  useFrame((_, dt) => {
    k.current += ((active ? 1 : 0) - k.current) * Math.min(1, dt * 1.4)
    // flicker off the machine clock, so in slow motion you can see the
    // filament settle rather than a strobe unrelated to what is happening
    const ms = machine.t * 1000
    const flicker = 0.92 + Math.sin(ms / 150) * 0.04 + Math.sin(ms / 61) * 0.04
    if (cone.current) {
      const m = cone.current.material as any
      m.opacity = k.current * 0.5 * flicker
      cone.current.visible = k.current > 0.01
      cone.current.scale.setScalar(0.6 + k.current * 0.4)
    }
    if (glow.current) {
      const m = glow.current.material as any
      m.opacity = k.current * 0.42 * flicker
      glow.current.visible = k.current > 0.01
    }
  })

  return (
    <group position={from}>
      {/* the beam itself, widening as it goes up */}
      {/* coneGeometry points its apex up, so it is flipped: the apex belongs
          at the lamp and the wide end out in front of it */}
      <mesh ref={cone} position={[0, 0.85, 0]} rotation={[Math.PI, 0, 0]} visible={false}>
        <coneGeometry args={[0.5, 1.7, 32, 1, true]} />
        <meshBasicMaterial
          color="#ffd890"
          map={beamTexture()}
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
          side={DoubleSide}
        />
      </mesh>
      {/* hot spot right at the lamp */}
      <mesh ref={glow} visible={false}>
        <sphereGeometry args={[0.17, 16, 12]} />
        <meshBasicMaterial
          color="#fff6dc"
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
