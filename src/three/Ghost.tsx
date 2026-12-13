import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Group, Mesh, MeshBasicMaterial } from 'three'
import type { PartDef } from '../types'
import { PartGeometry } from './PartGeometry'
import { EXTENT } from '../data/extents'
import { useStore } from '../store'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'

/**
 * A translucent, pulsing silhouette of where the next part belongs.
 * Built by rendering the real part geometry and swapping every material for a
 * shared ghost material, so the slot always matches the part exactly.
 */
export function Ghost({ part, onTapGhost }: { part: PartDef; onTapGhost: () => void }) {
  const group = useRef<Group>(null!)
  const pickedId = useStore((s) => s.pickedId)

  const ghostMat = useMemo(
    () =>
      new MeshBasicMaterial({
        color: '#00e5ff',
        transparent: true,
        opacity: 0.18,
        wireframe: true,
        depthWrite: false,
      }),
    [],
  )
  const fillMat = useMemo(
    () =>
      new MeshBasicMaterial({
        color: '#00e5ff',
        transparent: true,
        opacity: 0.06,
        depthWrite: false,
      }),
    [],
  )

  useEffect(() => {
    group.current?.traverse((o) => {
      if (o instanceof Mesh) {
        o.material = ghostMat
        o.castShadow = false
        o.receiveShadow = false
      }
    })
    return () => {
      ghostMat.dispose()
      fillMat.dispose()
    }
  }, [part.id, ghostMat, fillMat])

  useFrame(() => {
    const t = performance.now() / 1000
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4)
    ghostMat.opacity = 0.12 + pulse * (pickedId ? 0.3 : 0.16)
    fillMat.opacity = 0.03 + pulse * (pickedId ? 0.09 : 0.04)
    if (group.current) group.current.scale.setScalar(1 + pulse * 0.015)
  })

  const ext = EXTENT[part.shape]

  const tap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    click()
    hapticTap()
    onTapGhost()
  }

  return (
    <group position={part.position}>
      <group ref={group}>
        <PartGeometry part={part} />
      </group>
      {/* soft glow blob marking the slot, visible even for thin parts */}
      <mesh raycast={() => null}>
        <sphereGeometry args={[Math.max(...ext) * 0.55, 16, 12]} />
        <primitive object={fillMat} attach="material" />
      </mesh>
      {/* generous tap target for the tap-part-then-tap-slot path */}
      <mesh visible={false} onClick={tap} scale={[ext[0] * 1.7, Math.max(ext[1], 0.3) * 2.2, ext[2] * 1.7]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
    </group>
  )
}
