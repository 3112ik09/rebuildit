import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, Sparkles } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { Spherical, Vector3 } from 'three'
import { Assembly } from './Assembly'
import { useObject, useStore } from '../store'
import { damp } from '../lib/spring'
import { tiltTarget } from '../lib/motion'

import { DevProbe } from './DevProbe'
import { MachineClock } from './MachineClock'

function Rig() {
  const controls = useRef<OrbitControlsImpl>(null!)
  const { camera } = useThree()
  const object = useObject()
  const mode = useStore((s) => s.mode)
  const completed = useStore((s) => s.completed)
  const dragging = useStore((s) => s.dragging)
  const selectedId = useStore((s) => s.selectedId)
  const running = useStore((s) => s.running)
  const tiltEnabled = useStore((s) => s.tiltEnabled)
  const quizFor = useStore((s) => s.quizFor)

  const tilt = useRef({ x: 0, y: 0 })
  // on a mode change the camera eases back to that mode's angle, then the
  // student is free to orbit again
  const recentreUntil = useRef(0)
  const sph = useMemo(() => new Spherical(), [])
  const tmpTarget = useMemo(() => new Vector3(), [])
  const tmpFocus = useMemo(() => new Vector3(), [])
  const dist = useRef<number>(6)
  const look = useRef(new Vector3())

  useEffect(() => {
    recentreUntil.current = performance.now() + 900
  }, [mode, completed, object.id, running])

  useFrame((_, dt) => {
    const c = controls.current
    if (!c) return

    // Every object brings its own framing for each mode. Playing the object
    // sits halfway between Explore and the finished view: Explore alone puts
    // the object behind the run panel, and the finished view was framed for a
    // full-height card and pushes it too far up. Halfway clears the panel and
    // still fills the screen, and it needs no new per-object numbers.
    const base = object.layout[mode]
    const run = object.layout.done
    const v = completed
      ? run
      : running
        ? {
            dist: (base.dist + run.dist) / 2,
            y: (base.y + run.y) / 2,
            theta: base.theta,
            phi: (base.phi + run.phi) / 2,
          }
        : base
    const view = { ...v, target: tmpTarget.set(0, v.y, 0) }

    // nudge the look-at point toward the selected part, so taps feel like focus
    const focus = selectedId ? object.parts.find((p) => p.id === selectedId) : null
    const wantTarget = focus
      ? tmpFocus
          .set(
            focus.position[0] + object.layout.offset[0],
            focus.position[1] + object.layout.offset[1],
            focus.position[2] + object.layout.offset[2],
          )
          .lerp(view.target, 0.45)
      : view.target

    look.current.x = damp(look.current.x, wantTarget.x, 3, dt)
    look.current.y = damp(look.current.y, wantTarget.y, 3, dt)
    look.current.z = damp(look.current.z, wantTarget.z, 3, dt)
    c.target.copy(look.current)

    // ease the orbit radius toward the mode's framing, but let the student pinch
    const r = camera.position.distanceTo(c.target)
    dist.current = damp(dist.current, view.dist, 2.2, dt)
    if (Math.abs(r - dist.current) > 0.02) {
      camera.position.sub(c.target).multiplyScalar(dist.current / Math.max(r, 0.001)).add(c.target)
    }

    // ease back to the mode's viewing angle just after switching modes
    if (performance.now() < recentreUntil.current && !dragging) {
      sph.setFromVector3(camera.position.clone().sub(c.target))
      sph.theta = damp(sph.theta, view.theta, 3.5, dt)
      sph.phi = damp(sph.phi, view.phi, 3.5, dt)
      camera.position.setFromSpherical(sph).add(c.target)
    }

    // phone tilt gently offsets the camera
    if (tiltEnabled) {
      tilt.current.x = damp(tilt.current.x, tiltTarget.x, 4, dt)
      tilt.current.y = damp(tilt.current.y, tiltTarget.y, 4, dt)
      camera.position.x += tilt.current.y * 0.025
      camera.position.y += tilt.current.x * 0.025
    }

    c.update()
  })

  return (
    <OrbitControls
      ref={controls}
      // dragging a part must never also orbit the camera
      enabled={!dragging && !quizFor}
      enablePan={false}
      enableDamping
      dampingFactor={0.09}
      rotateSpeed={0.75}
      minDistance={3.5}
      maxDistance={13}
      minPolarAngle={0.35}
      maxPolarAngle={2.3}
      // hold still while the object is being played: the student is watching
      // the parts move, not the object turn
      autoRotate={mode === 'explore' && !selectedId && !running}
      autoRotateSpeed={0.6}
      makeDefault
    />
  )
}

/** the surface the scattered parts rest on in Rebuild mode */
function Workbench({ show, y, z }: { show: boolean; y: number; z: number }) {
  const ref = useRef<any>(null!)
  useFrame((_, dt) => {
    if (!ref.current) return
    const m = ref.current.material
    m.opacity = damp(m.opacity, show ? 0.07 : 0, 4, dt)
    ref.current.visible = m.opacity > 0.005
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, z]} visible={false}>
      <circleGeometry args={[1.75, 48]} />
      <meshBasicMaterial color="#7cc4ff" transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

export function LessonCanvas() {
  const object = useObject()
  const mode = useStore((s) => s.mode)
  const deselect = () => {
    const s = useStore.getState()
    if (s.mode === 'rebuild') s.pick(null)
    else s.select(null)
  }

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [1.2, 2.0, 5.2], fov: 50, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      // a tap on empty space clears the selection
      onPointerMissed={deselect}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#0b1026']} />
      <fog attach="fog" args={['#0b1026', 9, 20]} />

      <hemisphereLight args={['#9fc6ff', '#1b2350', 0.55]} />
      <directionalLight
        position={[3.5, 6, 3]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#7cc4ff" />

      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={0.45} />
      </Suspense>

      <MachineClock />
      <Assembly object={object} />
      <Workbench show={mode === 'rebuild'} y={object.layout.trayY + object.layout.offset[1] - 0.42} z={object.layout.trayZ} />

      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.45}
        scale={9}
        blur={2.6}
        far={4}
        resolution={512}
        color="#000814"
      />
      <Sparkles count={46} scale={[9, 7, 9]} size={2.2} speed={0.26} opacity={0.5} color="#9fdcff" />

      <Rig />
      {import.meta.env.DEV && <DevProbe />}
    </Canvas>
  )
}
