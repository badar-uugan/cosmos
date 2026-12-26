import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface StarfieldProps {
  count?: number
  innerRadius?: number
  outerRadius?: number
  animate?: boolean
  opacity?: number
  sizeScale?: number
  colorMix?: 'natural' | 'cool'
}

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSizeScale;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.62 + 0.38 * sin(uTime * 1.35 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uSizeScale * uPixelRatio * (150.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    if (distanceToCenter > 0.5) discard;
    float alpha = smoothstep(0.5, 0.02, distanceToCenter);
    gl_FragColor = vec4(vColor, alpha * vTwinkle * uOpacity);
  }
`

export function Starfield({
  count = 3200,
  innerRadius = 38,
  outerRadius = 95,
  animate = true,
  opacity = 1,
  sizeScale = 1,
  colorMix = 'natural',
}: StarfieldProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const dpr = useThree((state) => state.viewport.dpr)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)

    const palette =
      colorMix === 'cool'
        ? ['#dfe9ff', '#aec8ff', '#ffffff', '#8fb4ef']
        : ['#ffffff', '#dfe9ff', '#ffefd2', '#cfe0ff', '#ffe4bc']

    for (let i = 0; i < count; i += 1) {
      const radius =
        innerRadius + Math.pow(Math.random(), 0.7) * (outerRadius - innerRadius)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.65
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      const color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)])
      const intensity = 0.55 + Math.random() * 0.45
      colors[i * 3] = color.r * intensity
      colors[i * 3 + 1] = color.g * intensity
      colors[i * 3 + 2] = color.b * intensity

      sizes[i] = 0.35 + Math.pow(Math.random(), 2.2) * 1.5
      phases[i] = Math.random() * Math.PI * 2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    return geo
  }, [count, innerRadius, outerRadius, colorMix])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: dpr },
          uSizeScale: { value: sizeScale },
          uOpacity: { value: opacity },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((state) => {
    if (!materialRef.current) return
    materialRef.current.uniforms.uPixelRatio.value = dpr
    materialRef.current.uniforms.uOpacity.value = opacity
    if (animate) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <primitive object={material} attach="material" ref={materialRef} />
    </points>
  )
}
