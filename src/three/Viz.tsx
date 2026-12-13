import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  AdditiveBlending,
  BufferAttribute,
  Color,
  Group,
  Points,
  Quaternion,
  Vector3,
} from 'three'
import type { Viz as VizDef, Vec3 } from '../types'
import { machine } from '../lib/machine'
import { dotTexture } from '../lib/sprite'

/**
 * The physics drawn over the object: the part a student cannot see by looking
 * at the real thing. Current in a wire, a field spreading out of a coil, the
 * direction of a force, which way a part turns.
 *
 * Everything here is driven off the machine clock, so slow motion slows the
 * current and the field along with the moving parts.
 */

const CYAN = '#00e5ff'
const AMBER = '#ffb547'

/** dots running along a wire */
function CurrentFlow({ path, color = CYAN, broken }: Extract<VizDef, { kind: 'current' }>) {
  const pts = useRef<Points>(null!)
  const N = 16

  // resample the polyline by arc length, so the dots move at a steady speed
  const { nodes, lengths, total } = useMemo(() => {
    const nodes = path.map((p) => new Vector3(...p))
    const lengths: number[] = []
    let total = 0
    for (let i = 0; i < nodes.length - 1; i++) {
      const d = nodes[i].distanceTo(nodes[i + 1])
      lengths.push(d)
      total += d
    }
    return { nodes, lengths, total }
  }, [path])

  const positions = useMemo(() => new Float32Array(N * 3), [])

  const at = useMemo(() => new Vector3(), [])
  const pointAt = (u: number) => {
    // u is 0..1 along the whole path
    let d = u * total
    for (let i = 0; i < lengths.length; i++) {
      if (d <= lengths[i] || i === lengths.length - 1) {
        const k = lengths[i] > 0 ? Math.min(1, d / lengths[i]) : 0
        return at.copy(nodes[i]).lerp(nodes[i + 1], k)
      }
      d -= lengths[i]
    }
    return at.copy(nodes[0])
  }

  useFrame(() => {
    const obj = pts.current
    if (!obj) return
    const attr = obj.geometry.getAttribute('position') as BufferAttribute
    const arr = attr.array as Float32Array
    // a broken circuit: the dots pile up at the gap instead of crossing it
    const reach = broken ? 0.55 : 1
    for (let i = 0; i < N; i++) {
      const u = ((machine.t * 0.45 + i / N) % 1) * reach
      const p = pointAt(u)
      arr[i * 3] = p.x
      arr[i * 3 + 1] = p.y
      arr[i * 3 + 2] = p.z
    }
    attr.needsUpdate = true
  })

  return (
    <group>
      {/* the wire itself, so the route is readable even between dots */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(nodes.flatMap((n) => [n.x, n.y, n.z])), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.3} depthTest={false} />
      </line>

      <points ref={pts} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color={color}
          transparent
          opacity={0.95}
          depthTest={false}
          depthWrite={false}
          blending={AdditiveBlending}
          sizeAttenuation
          map={dotTexture()}
        />
      </points>

      {broken && <Gap at={pointAt(0.6).clone()} />}
    </group>
  )
}

/** the break in a circuit: a red marker where the current stops */
function Gap({ at }: { at: Vector3 }) {
  const g = useRef<Group>(null!)
  useFrame(() => {
    if (g.current) {
      const k = 1 + Math.sin(machine.t * 7) * 0.18
      g.current.scale.setScalar(k)
    }
  })
  return (
    <group ref={g} position={at}>
      {[0.785, -0.785].map((r) => (
        <mesh key={r} rotation={[0, 0, r]}>
          <boxGeometry args={[0.2, 0.035, 0.035]} />
          <meshBasicMaterial color="#ff6b6b" depthTest={false} transparent opacity={0.95} />
        </mesh>
      ))}
    </group>
  )
}

/** field loops spreading out of a coil or magnet */
function FieldRings({ at, radius = 0.6, color = AMBER, spin }: Extract<VizDef, { kind: 'field' }>) {
  const g = useRef<Group>(null!)
  const rings = [0, 1, 2]

  useFrame(() => {
    const grp = g.current
    if (!grp) return
    // the whole pattern turns for a rotating field, which is the one thing
    // about an induction motor you cannot show with a still diagram
    if (spin) grp.rotation.y = machine.t * 1.6
    grp.children.forEach((child, i) => {
      const phase = (machine.t * 0.55 + i / rings.length) % 1
      const s = 0.35 + phase * 0.9
      child.scale.setScalar(s)
      const m = (child as any).material
      if (m) m.opacity = Math.sin(phase * Math.PI) * 0.75
    })
  })

  return (
    <group ref={g} position={at}>
      {rings.map((i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.022, 8, 48]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0}
            depthTest={false}
            blending={AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}

const UP = new Vector3(0, 1, 0)

/** a force arrow: shaft plus head, pointing where the push goes */
function ForceArrow({
  at,
  dir,
  color = '#5ee6b0',
  scale = 1,
}: {
  at: Vec3
  dir: Vec3
  color?: string
  scale?: number
}) {
  const g = useRef<Group>(null!)
  const quat = useMemo(() => {
    const d = new Vector3(...dir).normalize()
    return new Quaternion().setFromUnitVectors(UP, d)
  }, [dir])

  useFrame(() => {
    // the arrow pumps along its own direction, so it reads as a push
    if (g.current) g.current.position.y = Math.sin(machine.t * 3.2) * 0.05
  })

  const c = useMemo(() => new Color(color), [color])

  return (
    // Deliberately short. A long arrow on a small object runs off the frame or
    // behind the caption card, and an action/reaction pair stops reading as a
    // pair once the two arrows are further apart than the part they act on.
    <group position={at} quaternion={quat} scale={scale}>
      <group ref={g}>
        <mesh position={[0, 0.19, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.38, 12]} />
          <meshBasicMaterial color={c} transparent opacity={0.9} depthTest={false} />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <coneGeometry args={[0.085, 0.18, 16]} />
          <meshBasicMaterial color={c} transparent opacity={0.95} depthTest={false} />
        </mesh>
      </group>
    </group>
  )
}

/** a curved arrow around an axis: which way the part turns */
function SpinArrow({ at, axis, radius = 0.8, color = CYAN }: Extract<VizDef, { kind: 'spin' }>) {
  const g = useRef<Group>(null!)
  const rot: Vec3 =
    axis === 'y' ? [-Math.PI / 2, 0, 0] : axis === 'x' ? [0, Math.PI / 2, 0] : [0, 0, 0]

  useFrame(() => {
    if (g.current) g.current.rotation.z = machine.t * 1.1
  })

  return (
    <group position={at} rotation={rot}>
      <group ref={g}>
        <mesh>
          <torusGeometry args={[radius, 0.028, 8, 64, Math.PI * 1.45]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.85}
            depthTest={false}
            blending={AdditiveBlending}
          />
        </mesh>
        {/* head at the open end of the arc */}
        <mesh
          position={[Math.cos(Math.PI * 1.45) * radius, Math.sin(Math.PI * 1.45) * radius, 0]}
          rotation={[0, 0, Math.PI * 1.45]}
        >
          <coneGeometry args={[0.09, 0.26, 14]} />
          <meshBasicMaterial color={color} transparent opacity={0.95} depthTest={false} />
        </mesh>
      </group>
    </group>
  )
}

export function Viz({ viz }: { viz: VizDef | undefined }) {
  if (!viz) return null
  if (viz.kind === 'current') return <CurrentFlow {...viz} />
  if (viz.kind === 'field') return <FieldRings {...viz} />
  if (viz.kind === 'spin') return <SpinArrow {...viz} />
  return (
    <>
      {viz.arrows.map((a, i) => (
        <ForceArrow key={i} {...a} />
      ))}
    </>
  )
}
