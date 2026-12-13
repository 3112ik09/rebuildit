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

let beamTex: CanvasTexture | null = null

/**
 * A vertical gradient for the torch beam: bright and warm at the lamp,
 * fading to nothing further out. A flat-coloured cone reads as a plastic
 * lampshade; the fade is what makes it read as light.
 */
export function beamTexture(): CanvasTexture {
  if (beamTex) return beamTex
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createLinearGradient(0, 0, 0, 128)
  // v = 0 is the wide far end of the flipped cone, v = 1 is the lamp
  grad.addColorStop(0, 'rgba(255,196,96,0)')
  grad.addColorStop(0.45, 'rgba(255,214,130,0.35)')
  grad.addColorStop(0.85, 'rgba(255,238,196,0.95)')
  grad.addColorStop(1, 'rgba(255,248,226,1)')
  g.fillStyle = grad
  g.fillRect(0, 0, 4, 128)
  beamTex = new CanvasTexture(c)
  return beamTex
}
