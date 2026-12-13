import { CanvasTexture } from 'three'

let cached: CanvasTexture | null = null

/**
 * A soft round dot, drawn once into a canvas and shared by every particle
 * system. Without it `pointsMaterial` draws hard squares, which read as
 * pixel artefacts rather than moving air.
 */
export function dotTexture(): CanvasTexture {
  if (cached) return cached
  const size = 64
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.45, 'rgba(255,255,255,0.65)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  cached = new CanvasTexture(c)
  return cached
}
