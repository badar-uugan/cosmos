import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

/** Loads an sRGB color texture with sensible anisotropy for planet surfaces. */
export function useColorTexture(url: string) {
  const texture = useTexture(url)
  return useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    texture.wrapS = THREE.RepeatWrapping
    texture.needsUpdate = true
    return texture
  }, [texture])
}

/** Loads a linear (data) texture such as a cloud alpha map. */
export function useLinearTexture(url: string) {
  const texture = useTexture(url)
  return useMemo(() => {
    texture.colorSpace = THREE.NoColorSpace
    texture.anisotropy = 4
    texture.wrapS = THREE.RepeatWrapping
    texture.needsUpdate = true
    return texture
  }, [texture])
}

/** Soft radial gradient used for sun glows and nebula haze. */
export function createGlowTexture(
  inner = 'rgba(255, 231, 190, 0.95)',
  middle = 'rgba(255, 168, 88, 0.35)',
) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  )
  gradient.addColorStop(0, inner)
  gradient.addColorStop(0.22, middle)
  gradient.addColorStop(0.55, 'rgba(255, 140, 60, 0.08)')
  gradient.addColorStop(1, 'rgba(255, 120, 40, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

/** Ring geometry whose UV.x runs radially from inner to outer edge. */
export function createRingGeometry(inner: number, outer: number, segments = 180) {
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array((segments + 1) * 2 * 3)
  const uvs = new Float32Array((segments + 1) * 2 * 2)
  const indices: number[] = []

  for (let i = 0; i <= segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    for (let j = 0; j < 2; j += 1) {
      const radius = j === 0 ? inner : outer
      const index = (i * 2 + j) * 3
      positions[index] = cos * radius
      positions[index + 1] = sin * radius
      positions[index + 2] = 0
      const uvIndex = (i * 2 + j) * 2
      uvs[uvIndex] = j
      uvs[uvIndex + 1] = i / segments
    }
  }

  for (let i = 0; i < segments; i += 1) {
    const a = i * 2
    const b = i * 2 + 1
    const c = (i + 1) * 2
    const d = (i + 1) * 2 + 1
    indices.push(a, b, c, b, d, c)
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
