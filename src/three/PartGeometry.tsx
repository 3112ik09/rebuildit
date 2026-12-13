import { RoundedBox } from '@react-three/drei'
import { DoubleSide } from 'three'
import type { PartDef } from '../types'

const SEG = 28

interface Props {
  part: PartDef
  /** true once the object has been fully rebuilt and is running */
  live?: boolean
}

/**
 * The visible shape of every part, built from Three.js primitives.
 * Each shape is centred on its own group origin, so the `position` in the
 * data stays the single source of truth for where a part belongs.
 */
export function PartGeometry({ part, live = false }: Props) {
  const mat = (
    <meshStandardMaterial
      color={part.color}
      roughness={part.roughness ?? 0.4}
      metalness={part.metalness ?? 0.3}
    />
  )

  switch (part.shape) {
    // ---------------------------------------------------------------- fan
    case 'fan_canopy':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.25, 0.35, 0.25, SEG]} />
            {mat}
          </mesh>
          <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.335, 0.022, 10, SEG]} />
            <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.5} />
          </mesh>
        </group>
      )

    case 'fan_downrod':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.05, 0.05, 1.0, 18]} />
            {mat}
          </mesh>
          <mesh position={[0, -0.48, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.085, 0.09, 18]} />
            <meshStandardMaterial color="#7d8696" roughness={0.35} metalness={0.7} />
          </mesh>
        </group>
      )

    case 'fan_stator':
      return (
        <group>
          <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.12, 14, SEG]} />
            {mat}
          </mesh>
          <mesh castShadow>
            <cylinderGeometry args={[0.19, 0.19, 0.26, SEG]} />
            <meshStandardMaterial color="#5c6472" roughness={0.6} metalness={0.5} />
          </mesh>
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

    case 'fan_rotor':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.3, SEG, 1, true]} />
            <meshStandardMaterial color="#aeb6c4" roughness={0.32} metalness={0.5} side={DoubleSide} />
          </mesh>
          <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.45, 0.04, SEG]} />
            <meshStandardMaterial color="#8d96a5" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.5, 0.02, 10, SEG]} />
            <meshStandardMaterial color="#cdd4de" roughness={0.25} metalness={0.7} />
          </mesh>
        </group>
      )

    case 'fan_capacitor':
      return (
        <group>
          <RoundedBox args={[0.18, 0.3, 0.12]} radius={0.035} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={part.color} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          {[-0.05, 0.05].map((x) => (
            <mesh key={x} position={[x, -0.19, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.1, 8]} />
              <meshStandardMaterial color="#555b66" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
        </group>
      )

    case 'fan_blades':
      return (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.05, SEG]} />
            <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.4} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
              <mesh position={[0.26, 0, 0]} castShadow>
                <boxGeometry args={[0.34, 0.03, 0.11]} />
                <meshStandardMaterial color="#d7dae3" roughness={0.3} metalness={0.4} />
              </mesh>
              <group position={[0.82, -0.01, 0]} rotation={[-0.19, 0, 0]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.78, 0.022, 0.26]} />
                  {mat}
                </mesh>
              </group>
            </group>
          ))}
        </group>
      )

    // -------------------------------------------------------------- torch
    case 'torch_spring': {
      // a helix drawn as a stack of slightly offset rings
      const turns = 7
      return (
        <group>
          {Array.from({ length: turns }, (_, i) => (
            <mesh
              key={i}
              position={[0, -0.09 + (i / (turns - 1)) * 0.18, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
            >
              <torusGeometry args={[0.12, 0.018, 7, 20]} />
              {mat}
            </mesh>
          ))}
        </group>
      )
    }

    case 'torch_batteries':
      return (
        <group>
          {[-0.27, 0.27].map((y) => (
            <group key={y} position={[0, y, 0]}>
              <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.17, 0.17, 0.48, SEG]} />
                {mat}
              </mesh>
              {/* the dark band and the + nub, so the cells read as cells */}
              <mesh position={[0, 0.19, 0]}>
                <cylinderGeometry args={[0.172, 0.172, 0.07, SEG]} />
                <meshStandardMaterial color="#2c3550" roughness={0.6} metalness={0.2} />
              </mesh>
              <mesh position={[0, 0.265, 0]} castShadow>
                <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
                <meshStandardMaterial color="#cdd4de" metalness={0.85} roughness={0.25} />
              </mesh>
            </group>
          ))}
        </group>
      )

    case 'torch_switch':
      return (
        <group>
          <RoundedBox args={[0.14, 0.22, 0.12]} radius={0.03} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={part.color} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          {/* the thumb slider, pushed to the on position */}
          <mesh position={[0.05, 0.04, 0]} castShadow>
            <boxGeometry args={[0.06, 0.08, 0.1]} />
            <meshStandardMaterial color="#2c3550" roughness={0.5} />
          </mesh>
        </group>
      )

    case 'torch_bulb':
      return (
        <group>
          {/* glass envelope */}
          <mesh position={[0, 0.05, 0]} castShadow>
            <sphereGeometry args={[0.12, 20, 16]} />
            <meshStandardMaterial
              color={part.color}
              roughness={0.08}
              metalness={0}
              transparent
              opacity={live ? 0.95 : 0.42}
              emissive={live ? '#ffe9a8' : '#000000'}
              emissiveIntensity={live ? 4 : 0}
            />
          </mesh>
          {/* the filament: the bit that actually glows */}
          <mesh position={[0, 0.05, 0]}>
            <torusGeometry args={[0.035, 0.009, 6, 12]} />
            <meshStandardMaterial
              color="#ffd36b"
              emissive={live ? '#fff0b8' : '#5a4a1e'}
              emissiveIntensity={live ? 5 : 0.3}
              roughness={0.4}
            />
          </mesh>
          {/* screw base */}
          <mesh position={[0, -0.09, 0]} castShadow>
            <cylinderGeometry args={[0.065, 0.055, 0.12, 16]} />
            <meshStandardMaterial color="#b9a46a" metalness={0.85} roughness={0.35} />
          </mesh>
          {live && <pointLight position={[0, 0.1, 0]} intensity={4} distance={4} color="#ffeec2" />}
        </group>
      )

    case 'torch_reflector':
      return (
        <group>
          {/* a shallow cup, wide end up: the bulb sits at its focus */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.3, 0.1, 0.28, SEG, 1, true]} />
            <meshStandardMaterial
              color={part.color}
              roughness={part.roughness ?? 0.18}
              metalness={part.metalness ?? 0.72}
              side={DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.015, 8, SEG]} />
            <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>
      )

    // --------------------------------------------------------------- bell
    case 'bell_electromagnet':
      return (
        <group>
          {/* U-shaped soft iron core */}
          <mesh position={[0, -0.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.52, 0.1, 0.16]} />
            <meshStandardMaterial color="#5c6472" roughness={0.6} metalness={0.55} />
          </mesh>
          {[-0.2, 0.2].map((x) => (
            <group key={x} position={[x, 0.04, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.055, 0.055, 0.34, 16]} />
                <meshStandardMaterial color="#5c6472" roughness={0.6} metalness={0.55} />
              </mesh>
              {/* the winding, drawn as stacked rings */}
              {Array.from({ length: 6 }, (_, i) => (
                <mesh key={i} position={[0, -0.12 + i * 0.048, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <torusGeometry args={[0.085, 0.024, 8, 18]} />
                  {mat}
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )

    case 'bell_armature':
      return (
        <group>
          {/* springy arm */}
          <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.07, 0.8, 0.03]} />
            <meshStandardMaterial color="#c3cad6" roughness={0.35} metalness={0.6} />
          </mesh>
          {/* the iron block the magnet grabs, low down facing the coils */}
          <mesh position={[0, -0.3, -0.05]} castShadow receiveShadow>
            <boxGeometry args={[0.34, 0.14, 0.07]} />
            {mat}
          </mesh>
          {/* pivot at the top */}
          <mesh position={[0, 0.44, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.12, 14]} />
            <meshStandardMaterial color="#8d96a5" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      )

    case 'bell_hammer':
      return (
        <group>
          <mesh position={[0, 0.07, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.14, 10]} />
            <meshStandardMaterial color="#8d96a5" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.085, 18, 14]} />
            {mat}
          </mesh>
        </group>
      )

    case 'bell_contact':
      return (
        <group rotation={[0, 0, -Math.PI / 2]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.028, 0.028, 0.2, 12]} />
            {mat}
          </mesh>
          {/* the slotted head you turn to adjust the gap */}
          <mesh position={[0, -0.12, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.045, 14]} />
            <meshStandardMaterial color="#3f8f72" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      )

    case 'bell_gong':
      return (
        <group>
          {/* a dome, open downward */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.42, 30, 18, 0, Math.PI * 2, 0, Math.PI / 2.1]} />
            <meshStandardMaterial
              color={part.color}
              roughness={0.22}
              metalness={0.9}
              side={DoubleSide}
            />
          </mesh>
          {/* the stud it hangs from */}
          <mesh position={[0, 0.44, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.14, 14]} />
            <meshStandardMaterial color="#8d96a5" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      )

    // -------------------------------------------------------------- motor
    case 'motor_magnets':
      return (
        <group>
          {[
            // poles above and below the coil, so the coil stays in view from
            // the front. Field is vertical, so the force on the coil is
            // front-to-back and the torque is about the shaft.
            { start: Math.PI / 2 - Math.PI / 4, color: '#d95c5c' }, // N, above
            { start: -Math.PI / 2 - Math.PI / 4, color: '#4a90d9' }, // S, below
          ].map(({ start, color }) => (
            // a cylinder shell about Y, turned so its axis lies along X: the
            // arc then curves around the coil instead of lying flat
            <group key={color}>
              {/* the curved pole face */}
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
                <cylinderGeometry args={[0.46, 0.46, 0.62, 28, 1, true, start, Math.PI / 2]} />
                <meshStandardMaterial
                  color={color}
                  roughness={0.45}
                  metalness={0.35}
                  side={DoubleSide}
                />
              </mesh>
              {/* the body of the magnet behind it, so it has some mass */}
              <mesh
                position={[0, Math.sin(start + Math.PI / 4) * 0.52, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.62, 0.17, 0.52]} />
                <meshStandardMaterial color={color} roughness={0.55} metalness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      )

    case 'motor_coil':
      return (
        <group>
          {/* the shaft the loop turns on */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.035, 0.035, 1.2, 14]} />
            <meshStandardMaterial color="#8d96a5" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* rectangular loop: two long sides carry current opposite ways */}
          {[-0.3, 0.3].map((y) => (
            <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.62, 0.045, 0.045]} />
              {mat}
            </mesh>
          ))}
          {[-0.31, 0.31].map((x) => (
            <mesh key={x} position={[x, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.045, 0.645, 0.045]} />
              {mat}
            </mesh>
          ))}
        </group>
      )

    case 'motor_commutator':
      return (
        <group>
          {/* two half rings with a gap between them */}
          {[0, Math.PI].map((start) => (
            <mesh
              key={start}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
              receiveShadow
            >
              <cylinderGeometry
                args={[0.15, 0.15, 0.22, 20, 1, false, start + 0.14, Math.PI - 0.28]}
              />
              {mat}
            </mesh>
          ))}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 0.26, 12]} />
            <meshStandardMaterial color="#2c3550" roughness={0.7} />
          </mesh>
        </group>
      )

    case 'motor_brushes':
      return (
        <group>
          {[-1, 1].map((s) => (
            <group key={s} position={[0, s * 0.2, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.11, 0.14, 0.11]} />
                {mat}
              </mesh>
              {/* the spring that keeps it pressed on */}
              {[0, 1, 2].map((i) => (
                <mesh key={i} position={[0, s * (0.1 + i * 0.035), 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.045, 0.009, 6, 12]} />
                  <meshStandardMaterial color="#9aa4b2" metalness={0.8} roughness={0.3} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )

    case 'motor_battery':
      return (
        <group rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.62, SEG]} />
            {mat}
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.172, 0.172, 0.08, SEG]} />
            <meshStandardMaterial color="#2c3550" roughness={0.6} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.06, 16]} />
            <meshStandardMaterial color="#cdd4de" metalness={0.85} roughness={0.25} />
          </mesh>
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
