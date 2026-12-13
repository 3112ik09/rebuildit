import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { AdditiveBlending, Group, Plane, Raycaster, Vector2, Vector3 } from 'three'
import { useStore } from '../store'
import { PartGeometry } from './PartGeometry'
import { EXTENT } from '../data/extents'
import { snapRadiusOf } from '../data/registry'
import type { LaidOutPart } from '../data/registry'
import { Spring1, Spring3 } from '../lib/spring'
import { hapticTap } from '../lib/haptics'
import { click } from '../lib/sound'
import { dotTexture } from '../lib/sprite'
import { machine } from '../lib/machine'
import { objectById } from '../data/objects'


interface Props {
  part: LaidOutPart
  index: number
  /** fires when the student drops the part near its slot */
  onDrop: (id: string, near: boolean) => void
}

export function Part({ part, index, onDrop }: Props) {
  const group = useRef<Group>(null!)
  const { camera, gl } = useThree()

  const mode = useStore((s) => s.mode)
  const exploded = useStore((s) => s.exploded)
  const placed = useStore((s) => s.placed)
  const selectedId = useStore((s) => s.selectedId)
  const pickedId = useStore((s) => s.pickedId)
  const rejected = useStore((s) => s.rejected)
  const completed = useStore((s) => s.completed)
  const quizFor = useStore((s) => s.quizFor)
  const running = useStore((s) => s.running)
  const activeId = useStore((s) => s.activeId)

  const isPlaced = placed.includes(part.id)
  // the object is working: either being played in Explore, or just rebuilt
  const live = running || completed
  // the part the narration is talking about right now
  const isNarrated = running && activeId === part.id
  const isSelected = selectedId === part.id
  const isPicked = pickedId === part.id
  // in Rebuild, an unplaced part lives in the tray and is interactive
  const inTray = mode === 'rebuild' && !isPlaced

  const pos = useMemo(() => new Spring3(part.position, { stiffness: 110, damping: 0.74 }), [part.id])
  const scale = useMemo(() => new Spring1(1, { stiffness: 260, damping: 0.55 }), [part.id])
  const lift = useRef(0)
  const shake = useRef(0)
  const spin = useRef(0)
  const spinRate = useRef(0)

  // ---- gesture state (refs only: a drag must never re-render per frame) ----
  const drag = useRef<{
    pointerId: number
    startX: number
    startY: number
    moved: boolean
    canDrag: boolean
    plane: Plane | null
    offset: Vector3
  } | null>(null)
  const ray = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])
  const hitPt = useMemo(() => new Vector3(), [])
  const planeNormal = useMemo(() => new Vector3(), [])

  /** where this part should rest right now, given the mode */
  const restTarget = useMemo(() => {
    const assembled = new Vector3(...part.position)
    if (mode === 'rebuild' && !isPlaced) return new Vector3(...part.trayPosition)
    if (mode === 'tear' && exploded) {
      return assembled.add(new Vector3(...part.explodeOffset))
    }
    return assembled
  }, [mode, exploded, isPlaced, part])

  // keep the current rest position reachable from the pointer-up handler
  const restRef = useRef(restTarget)
  restRef.current = restTarget

  // stagger the explode so the parts fly out in sequence, not as one blob
  useEffect(() => {
    const delay = mode === 'tear' && exploded ? index * 60 : 0
    const id = window.setTimeout(() => {
      if (!drag.current?.moved) pos.target.copy(restTarget)
    }, delay)
    return () => window.clearTimeout(id)
  }, [restTarget, mode, exploded, index, pos])

  // a tray part is shown small; it grows to full size as it is placed
  const restScale = inTray ? part.trayScale : 1
  useEffect(() => {
    scale.target = restScale
  }, [restScale, scale])

  // pop the part when it lands
  const wasPlaced = useRef(isPlaced)
  useEffect(() => {
    if (isPlaced && !wasPlaced.current) {
      scale.current = 1.3
      scale.target = 1
    }
    wasPlaced.current = isPlaced
  }, [isPlaced, scale])

  // shake when the student tries the wrong part
  useEffect(() => {
    if (rejected?.id === part.id) shake.current = 1
  }, [rejected, part.id])

  // ---- pointer handling ----
  // One handler for both gestures: a press that travels more than a few pixels
  // is a drag, anything shorter is a tap. Without this a tap would be read as
  // a zero-length drag that lands nowhere and cancels itself.
  const MOVE_SLOP = 8

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (quizFor) return
    e.stopPropagation()
    const canDrag = inTray
    let plane: Plane | null = null
    let offset = new Vector3()
    if (canDrag) {
      camera.getWorldDirection(planeNormal)
      plane = new Plane().setFromNormalAndCoplanarPoint(planeNormal.clone().negate(), pos.current.clone())
      offset = pos.current.clone().sub(e.point)
    }
    drag.current = {
      pointerId: e.pointerId,
      startX: e.nativeEvent.clientX,
      startY: e.nativeEvent.clientY,
      moved: false,
      canDrag,
      plane,
      offset,
    }
  }

  useEffect(() => {
    const el = gl.domElement

    const onMove = (ev: PointerEvent) => {
      const d = drag.current
      if (!d || ev.pointerId !== d.pointerId) return
      if (!d.moved && Math.hypot(ev.clientX - d.startX, ev.clientY - d.startY) < MOVE_SLOP) return
      if (!d.canDrag) {
        // a swipe that started on a part in Explore is an orbit, not a tap
        d.moved = true
        return
      }
      if (!d.moved) {
        d.moved = true
        useStore.getState().setDragging(part.id)
        useStore.getState().pick(part.id)
        pos.set(420, 0.95) // stiff and barely bouncy: the part tracks the finger
        hapticTap()
        try {
          el.setPointerCapture(ev.pointerId)
        } catch {
          /* ignore */
        }
      }
      ev.preventDefault()
      const r = el.getBoundingClientRect()
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      const hit = ray.ray.intersectPlane(d.plane!, hitPt)
      if (hit) pos.target.copy(hit).add(d.offset)
      lift.current = 1
    }

    const onUp = (ev: PointerEvent) => {
      const d = drag.current
      if (!d || ev.pointerId !== d.pointerId) return
      drag.current = null

      if (d.canDrag && d.moved) {
        lift.current = 0
        pos.set(110, 0.74)
        useStore.getState().setDragging(null)
        try {
          el.releasePointerCapture(ev.pointerId)
        } catch {
          /* ignore */
        }
        // test where the finger let go, not where the part has sprung to: on a
        // fast flick the spring is still catching up and would miss the slot.
        // Measure only how far apart the part and its slot LOOK: the drag plane
        // is pinned at the tray's depth, so the gap along the view axis cannot
        // be closed by dragging and must not count against the drop.
        camera.getWorldDirection(planeNormal)
        const gap = new Vector3(...part.position).sub(pos.target)
        gap.addScaledVector(planeNormal, -gap.dot(planeNormal))
        const near = gap.length() < snapRadiusOf(part)
        // spring back to the tray; if the drop is accepted, `restTarget` flips
        // to the assembled position and the effect above overrides this
        pos.target.copy(restRef.current)
        onDrop(part.id, near)
        return
      }

      if (d.moved) return // the finger travelled: that was an orbit
      tap()
    }

    const onCancel = (ev: PointerEvent) => {
      const d = drag.current
      if (!d || ev.pointerId !== d.pointerId) return
      drag.current = null
      lift.current = 0
      pos.set(110, 0.74)
      pos.target.copy(restRef.current)
      useStore.getState().setDragging(null)
    }

    el.addEventListener('pointermove', onMove, { passive: false })
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onCancel)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onCancel)
    }
  })

  const tap = () => {
    click()
    hapticTap()
    const s = useStore.getState()
    if (s.quizFor) return
    // while the object is being played, tapping a part is a request to see what
    // that part does, so jump the cycle to its beat instead of opening a card
    if (s.running) {
      const steps = objectById(s.objectId).cycle.steps
      const i = steps.findIndex((st) => st.part === part.id)
      if (i >= 0) {
        s.goBeat(i)
        return
      }
    }
    if (s.mode === 'rebuild') {
      if (s.placed.includes(part.id)) return
      // tap to pick the part up, tap again to put it down
      s.pick(s.pickedId === part.id ? null : part.id)
    } else {
      s.select(s.selectedId === part.id ? null : part.id)
    }
  }

  // ---- per-frame ----
  useFrame((_, dt) => {
    const g = group.current
    if (!g) return

    pos.step(dt)
    scale.step(dt)
    g.position.copy(pos.current)

    // lift the dragged part toward the camera a touch, so it reads as "held"
    if (lift.current > 0) g.position.addScaledVector(planeNormal, -0.18)

    // the object comes to life: whatever this part does, it starts here.
    // `mdt` is machine time, so slow motion stretches the movement without
    // also slowing the camera or the springs
    const mdt = dt * (live ? machine.speed : 1)
    const axis = part.spinAxis
    spinRate.current += ((live && axis ? 8.5 : 0) - spinRate.current) * Math.min(1, dt * 0.9)
    spin.current += spinRate.current * mdt

    const [rx, ry, rz] = part.rotation ?? [0, 0, 0]
    g.rotation.set(rx, ry, rz)
    if (axis) g.rotation[axis] += spin.current

    // parts that buzz rather than spin, such as the bell armature and hammer.
    // Read off the machine clock, so at quarter speed you can actually watch
    // the hammer travel to the gong and back
    if (live && part.vibrates) {
      const buzz = Math.sin(machine.t * 2 * Math.PI * 14)
      g.position.y += buzz * 0.022
      g.position.z -= buzz * 0.012
    }

    // exploded parts drift a little, so the scene never looks frozen
    if (mode === 'tear' && exploded) {
      g.rotation.y += Math.sin(performance.now() / 1400 + index) * 0.08
      g.position.y += Math.sin(performance.now() / 900 + index * 1.7) * 0.012
    }

    // selected part bobs gently
    if ((isSelected || isPicked) && !isNarrated && !drag.current?.moved) {
      g.position.y += Math.sin(performance.now() / 320) * 0.035
    }

    // wrong-part shake
    if (shake.current > 0) {
      shake.current = Math.max(0, shake.current - dt * 3.2)
      g.position.x += Math.sin(performance.now() / 22) * 0.1 * shake.current
    }

    // the narrated part breathes, so the eye finds it even when the halo sits
    // behind a part that fills it
    const pulse = isNarrated ? 1 + Math.sin(performance.now() / 420) * 0.035 : 1
    const s = scale.current * (isPicked ? 1.15 : 1) * pulse
    g.scale.setScalar(s)
  })

  const ext = EXTENT[part.shape]

  /**
   * Size of the glow behind the narrated part. Clamped rather than purely
   * proportional: the bell armature is long and thin, so scaling the glow off
   * the part smeared it across the whole bell, while the motor commutator is
   * small enough that a proportional glow disappeared behind it.
   */
  const glowSize = Math.min(1.5, Math.max(0.85, Math.max(...ext) * 2.4))

  /**
   * Tap target, in world units, as a half-extent.
   * In the tray it is a fixed finger-sized box: sizing it from the part's own
   * shape made neighbouring targets overlap, so a tap could pick up the part
   * next door. Out of the tray it follows the shape, with a floor so small
   * parts stay tappable.
   */
  const hitWorld: [number, number, number] = inTray
    ? [0.17, 0.23, 0.17]
    : [
        Math.max(ext[0] * 0.78, 0.22),
        Math.max(ext[1] * 1.05, 0.26),
        Math.max(ext[2] * 0.78, 0.22),
      ]
  // the hitbox lives inside the part's group, which the tray has already scaled
  const k = inTray ? part.trayScale : 1
  const hitScale: [number, number, number] = [
    (hitWorld[0] * 2) / k,
    (hitWorld[1] * 2) / k,
    (hitWorld[2] * 2) / k,
  ]

  const highlight = isSelected || isPicked
  const dim = mode === 'tear' && exploded && selectedId !== null && !isSelected

  return (
    <group ref={group} name={part.id}>
      <group visible={!dim ? true : true} scale={dim ? 0.95 : 1}>
        <PartGeometry part={part} live={live} />
        {highlight && (
          // a soft cyan halo marks the live part. `raycast` is disabled so the
          // halo can never swallow a tap meant for the part or a ghost behind it
          <mesh raycast={() => null} scale={[1.15, 0.85, 1.15]}>
            <sphereGeometry args={[Math.max(...ext) * 0.95, 20, 14]} />
            <meshBasicMaterial
              color="#00e5ff"
              transparent
              opacity={0.16}
              depthWrite={false}
              blending={AdditiveBlending}
              side={1 /* THREE.BackSide: glows behind the part, never over it */}
            />
          </mesh>
        )}
      </group>

      {/* The part the narration is talking about. A billboarded sprite with a
          radial falloff, not a solid sphere: a flat-shaded shell behind the
          part reads as a muddy disc rather than a glow. */}
      {isNarrated && (
        <sprite raycast={() => null} scale={[glowSize, glowSize, 1]}>
          <spriteMaterial
            map={dotTexture()}
            color="#ffb547"
            transparent
            opacity={0.5}
            depthWrite={false}
            depthTest={false}
            blending={AdditiveBlending}
          />
        </sprite>
      )}

      {/* invisible oversized hitbox: phone-sized fingers need it */}
      <mesh
        visible={false}
        onPointerDown={onPointerDown}
        scale={hitScale}
      >
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
    </group>
  )
}
