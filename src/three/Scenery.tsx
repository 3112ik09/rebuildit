import { DoubleSide } from 'three'

/**
 * The fixed context each object sits in: the ceiling hook, the torch casing,
 * the bell's backboard, the motor's bench. Never a part, never interactive,
 * it just stops the parts floating in a void and shows where they belong.
 */
export function Scenery({ objectId }: { objectId: string }) {
  switch (objectId) {
    case 'ceiling_fan':
      return (
        <mesh position={[0, 1.84, 0]}>
          <torusGeometry args={[0.09, 0.022, 8, 16]} />
          <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
        </mesh>
      )

    case 'torch':
      return (
        <group>
          {/* translucent barrel, so you can see the parts going in */}
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 1.5, 28, 1, true]} />
            <meshStandardMaterial
              color="#8fa7c4"
              roughness={0.25}
              metalness={0.3}
              transparent
              opacity={0.16}
              side={DoubleSide}
            />
          </mesh>
          {/* flared head */}
          <mesh position={[0, 0.66, 0]}>
            <cylinderGeometry args={[0.34, 0.24, 0.42, 28, 1, true]} />
            <meshStandardMaterial
              color="#8fa7c4"
              roughness={0.25}
              metalness={0.3}
              transparent
              opacity={0.16}
              side={DoubleSide}
            />
          </mesh>
          {/* base cap */}
          <mesh position={[0, -1.02, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.22, 0.1, 28]} />
            <meshStandardMaterial color="#39445e" roughness={0.5} metalness={0.4} />
          </mesh>
        </group>
      )

    case 'electric_bell':
      return (
        <group>
          {/* wooden backboard everything is screwed to */}
          <mesh position={[0, 0.52, -0.14]} receiveShadow>
            <boxGeometry args={[1.18, 2.1, 0.07]} />
            <meshStandardMaterial color="#8a6952" roughness={0.8} metalness={0.05} />
          </mesh>
          {/* the push button and its wires, down in the corner */}
          <mesh position={[-0.4, -0.3, -0.02]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.07, 18]} />
            <meshStandardMaterial color="#d95c5c" roughness={0.5} />
          </mesh>
        </group>
      )

    case 'dc_motor':
      return (
        <group>
          {/* two bearing posts holding the shaft */}
          {[-0.72, 0.72].map((x) => (
            <mesh key={x} position={[x, -0.6, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.1, 1.16, 0.18]} />
              <meshStandardMaterial color="#39445e" roughness={0.6} metalness={0.3} />
            </mesh>
          ))}
          <mesh position={[0, -1.22, 0]} receiveShadow>
            <boxGeometry args={[1.9, 0.08, 0.95]} />
            <meshStandardMaterial color="#2c3550" roughness={0.7} metalness={0.2} />
          </mesh>
        </group>
      )

    default:
      return null
  }
}
