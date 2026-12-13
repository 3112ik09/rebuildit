import { useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useEffect } from 'react'

/**
 * Development only. Exposes world -> screen projection so the automated
 * mobile-layout test can tap exactly where a 3D part or slot is drawn.
 * Tree-shaken out of the production bundle by the import.meta.env.DEV guard
 * at the call site.
 */
export function DevProbe() {
  const { camera, size } = useThree()
  useEffect(() => {
    ;(window as any).__project = (x: number, y: number, z: number) => {
      const v = new Vector3(x, y, z).project(camera)
      return { x: ((v.x + 1) / 2) * size.width, y: ((1 - v.y) / 2) * size.height }
    }
  }, [camera, size])
  return null
}
