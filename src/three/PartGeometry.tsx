import { RoundedBox } from '@react-three/drei'
import type { PartDef } from '../types'

const SEG = 28

interface Props {
  part: PartDef
  /** shared material props so outlines/ghosts can re-use the shapes */
  children?: never
}

/**
 * The visible shape of each part, built from Three.js primitives.
 * Every shape is centred on its own group origin, so `position` in the data
 * is the one source of truth for where a part belongs.
 */
export function PartGeometry({ part }: Props) {
  const mat = (
    <meshStandardMaterial
      color={part.color}
      roughness={part.roughness ?? 0.4}
      metalness={part.metalness ?? 0.3}
    />
  )

  switch (part.id) {
    case 'canopy':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.25, 0.35, 0.25, SEG]} />
            {mat}
          </mesh>
          {/* thin trim ring at the wide end */}
          <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.335, 0.022, 10, SEG]} />
            <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.5} />
          </mesh>
        </group>
      )

    case 'downrod':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.05, 0.05, 1.0, 18]} />
            {mat}
          </mesh>
          {/* collar at the bottom where the motor bolts on */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.085, 0.09, 18]} />
            <meshStandardMaterial color="#7d8696" roughness={0.35} metalness={0.7} />
          </mesh>
        </group>
      )

    case 'stator':
      return (
        <group>
          {/* copper windings */}
          <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.12, 14, SEG]} />
            {mat}
          </mesh>
          {/* laminated iron core inside the coils */}
          <mesh castShadow>
            <cylinderGeometry args={[0.19, 0.19, 0.26, SEG]} />
            <meshStandardMaterial color="#5c6472" roughness={0.6} metalness={0.5} />
          </mesh>
          {/* winding bands, so it reads as wound wire not a solid donut */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <mesh
              key={i}
              rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}
              position={[Math.cos((i * Math.PI) / 3) * 0.3, 0, Math.sin((i * Math.PI) / 3) * 0.3]}
            >
              <torusGeometry args={[0.125, 0.015, 8, 14]} />
              <meshStandardMaterial color="#8d4f26" roughness={0.5} metalness={0.4} />
            </mesh>
          ))}
        </group>
      )

    case 'rotor':
      return (
        <group>
          {/* open shell, so the stator stays visible inside it */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.3, SEG, 1, true]} />
            <meshStandardMaterial
              color="#aeb6c4"
              roughness={0.32}
              metalness={0.5}
              side={2 /* THREE.DoubleSide */}
            />
          </mesh>
          {/* bottom plate the blades bolt to */}
          <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.45, 0.04, SEG]} />
            <meshStandardMaterial color="#8d96a5" roughness={0.3} metalness={0.6} />
          </mesh>
          {/* top rim, lying flat */}
          <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.5, 0.02, 10, SEG]} />
            <meshStandardMaterial color="#cdd4de" roughness={0.25} metalness={0.7} />
          </mesh>
        </group>
      )

    case 'capacitor':
      return (
        <group>
          <RoundedBox args={[0.18, 0.3, 0.12]} radius={0.035} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial
              color={part.color}
              roughness={part.roughness ?? 0.5}
              metalness={part.metalness ?? 0.1}
            />
          </RoundedBox>
          {/* two leads out of the bottom */}
          {[-0.05, 0.05].map((x) => (
            <mesh key={x} position={[x, -0.19, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.1, 8]} />
              <meshStandardMaterial color="#555b66" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
        </group>
      )

    case 'blades':
      return (
        <group>
          {/* central hub */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.05, SEG]} />
            <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.4} />
          </mesh>
          {[0, 1, 2].map((i) => {
            const a = (i * Math.PI * 2) / 3
            return (
              <group key={i} rotation={[0, a, 0]}>
                {/* the arm from hub to blade */}
                <mesh position={[0.26, 0, 0]} castShadow>
                  <boxGeometry args={[0.34, 0.03, 0.11]} />
                  <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.4} />
                </mesh>
                {/* the blade itself, tilted 10 deg: this tilt is the pitch */}
                <group position={[0.82, -0.01, 0]} rotation={[-0.19, 0, 0]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[0.78, 0.022, 0.26]} />
                    {mat}
                  </mesh>
                </group>
              </group>
            )
          })}
        </group>
      )

    default:
      return (
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          {mat}
        </mesh>
      )
  }
}

/** Rough half-extent of each part, used to size hitboxes and ghost targets. */
export const PART_EXTENT: Record<string, [number, number, number]> = {
  canopy: [0.4, 0.2, 0.4],
  downrod: [0.12, 0.55, 0.12],
  stator: [0.45, 0.2, 0.45],
  rotor: [0.55, 0.2, 0.55],
  capacitor: [0.14, 0.22, 0.12],
  blades: [1.2, 0.1, 1.2],
}
