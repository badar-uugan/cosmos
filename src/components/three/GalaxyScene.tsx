import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../lib/hooks'
import { galaxyScroll } from '../../lib/scroll'
import { clamp, smoothstep } from '../../lib/utils'
import { createGlowTexture, useColorTexture } from '../../lib/textures'

const galaxyVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.1 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (82.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const galaxyFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    if (distanceToCenter > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, distanceToCenter);
    gl_FragColor = vec4(vColor, alpha * vTwinkle);
  }
`

function GalaxyField({ count, reduced }: { count: number; reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const dpr = useThree((state) => state.viewport.dpr)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)

    const core = new THREE.Color('#ffdfae')
    const warm = new THREE.Color('#fff0d4')
    const armCool = new THREE.Color('#9fb9ff')
    const armPale = new THREE.Color('#d7e2ff')
    const rose = new THREE.Color('#ffb7c9')
    const color = new THREE.Color()

    const arms = 4
    for (let i = 0; i < count; i += 1) {
      const radius = Math.pow(Math.random(), 0.62) * 17 + 0.35
      const arm = Math.floor(Math.random() * arms)
      const branchAngle = (arm / arms) * Math.PI * 2
      const spin = radius * 0.4
      const spread = 0.14 + radius * 0.026
      const scatter =
        (Math.random() + Math.random() + Math.random() - 1.5) * spread * 2.4
      const angle = branchAngle + spin + scatter / Math.max(radius, 1)

      const jitterX = (Math.random() - 0.5) * spread * 1.4
      const jitterZ = (Math.random() - 0.5) * spread * 1.4

      positions[i * 3] = Math.cos(angle) * radius + jitterX
      positions[i * 3 + 1] =
        (Math.random() + Math.random() + Math.random() - 1.5) *
        (0.55 + radius * 0.035) *
        (1 - radius / 26)
      positions[i * 3 + 2] = Math.sin(angle) * radius + jitterZ

      const coreMix = clamp(1 - radius / 6)
      if (Math.random() < 0.06) {
        color.copy(rose)
      } else if (radius < 4.5) {
        color.copy(core).lerp(warm, Math.random())
      } else {
        color.copy(armCool).lerp(armPale, Math.random())
        color.lerp(core, coreMix * 0.7)
      }

      const brightness = 0.45 + Math.random() * 0.55 + coreMix * 0.22
      colors[i * 3] = color.r * brightness
      colors[i * 3 + 1] = color.g * brightness
      colors[i * 3 + 2] = color.b * brightness

      sizes[i] = (0.32 + Math.pow(Math.random(), 2.4) * 1.35) * (1 + coreMix * 0.5)
      phases[i] = Math.random() * Math.PI * 2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    return geo
  }, [count])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: dpr },
        },
        vertexShader: galaxyVertexShader,
        fragmentShader: galaxyFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((state, delta) => {
    if (!materialRef.current || !pointsRef.current) return
    materialRef.current.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime
    materialRef.current.uniforms.uPixelRatio.value = dpr
    if (!reduced) pointsRef.current.rotation.y += delta * 0.012
  })

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <primitive object={material} attach="material" ref={materialRef} />
    </points>
  )
}

const diskVertexShader = /* glsl */ `
  varying vec3 vLocalPosition;

  void main() {
    vLocalPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const diskFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;

  varying vec3 vLocalPosition;

  void main() {
    float radius = length(vLocalPosition.xy);
    float angle = atan(vLocalPosition.y, vLocalPosition.x);
    float swirl = sin(angle * 3.0 + radius * 2.2 - uTime * 1.4) * 0.5 + 0.5;
    float bands = sin(radius * 17.0 - uTime * 2.2 + swirl * 2.4) * 0.5 + 0.5;
    float radial =
      smoothstep(0.95, 1.18, radius) * (1.0 - smoothstep(3.1, 3.6, radius));
    float alpha = radial * (0.25 + 0.75 * bands) * uOpacity * 0.7;

    vec3 hot = vec3(1.0, 0.9, 0.7);
    vec3 cool = vec3(1.0, 0.32, 0.06);
    vec3 color = mix(cool, hot, clamp(bands * 0.65 + 0.2, 0.0, 1.0));

    gl_FragColor = vec4(color * (0.5 + 0.5 * bands), alpha);
  }
`

function BlackHole({ reduced }: { reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const diskRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const glow = useMemo(() => createGlowTexture(), [])
  const diskMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
        },
        vertexShader: diskVertexShader,
        fragmentShader: diskFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [],
  )

  useFrame((state, delta) => {
    const progress = smoothstep(0.32, 0.95, galaxyScroll.value)
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime
      materialRef.current.uniforms.uOpacity.value = progress
    }
    if (groupRef.current) {
      const target = 0.5 + progress * 1.05
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, target, 0.05),
      )
    }
    if (diskRef.current && !reduced) {
      diskRef.current.rotation.z += delta * 0.28
    }
  })

  return (
    <group ref={groupRef} rotation={[1.2, 0, 0.32]} scale={0.5}>
      <mesh>
        <sphereGeometry args={[0.95, 48, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      <mesh ref={diskRef} rotation={[0, 0, 0]}>
        <ringGeometry args={[1.02, 3.6, 160, 12]} />
        <primitive object={diskMaterial} attach="material" ref={materialRef} />
      </mesh>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.99, 0.016, 8, 160]} />
        <meshBasicMaterial color="#ffe0b0" toneMapped={false} />
      </mesh>
      <sprite scale={[8, 8, 1]}>
        <spriteMaterial
          map={glow}
          color="#ff9c4a"
          transparent
          opacity={0.24}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
    </group>
  )
}

function Haze() {
  const texture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    if (!context) return null
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    )
    gradient.addColorStop(0, 'rgba(255,255,255,0.42)')
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.12)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  const clouds = [
    { position: [5, 0.4, 3] as [number, number, number], scale: 12, color: '#5d6bff', opacity: 0.16 },
    { position: [-6, -0.5, -4] as [number, number, number], scale: 15, color: '#b56cff', opacity: 0.13 },
    { position: [-2, 0.8, 6] as [number, number, number], scale: 9, color: '#3f9bff', opacity: 0.1 },
    { position: [8, -0.8, -6] as [number, number, number], scale: 13, color: '#ff6f9e', opacity: 0.08 },
  ]

  if (!texture) return null

  return (
    <>
      {clouds.map((cloud, index) => (
        <sprite
          key={index}
          position={cloud.position}
          scale={[cloud.scale, cloud.scale, 1]}
        >
          <spriteMaterial
            map={texture}
            color={cloud.color}
            transparent
            opacity={cloud.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </>
  )
}

export function GalaxyScene() {
  const reduced = useReducedMotion()
  const isMobile = useThree((state) => state.size.width < 768)
  const camera = useThree((state) => state.camera)
  const milkyWay = useColorTexture('/textures/milkyway.jpg')
  const desired = useMemo(() => new THREE.Vector3(), [])
  const lookAt = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const backgroundRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const progress = clamp(galaxyScroll.value)
    const time = reduced ? 0 : state.clock.elapsedTime
    const angle = progress * 1.85 + time * 0.035
    const radius = 27 - 22.4 * smoothstep(0, 1, progress)

    desired.set(
      Math.sin(angle) * radius,
      7.5 - 5.1 * progress + Math.sin(time * 0.4) * 0.15,
      Math.cos(angle) * radius,
    )

    const damping = 1 - Math.exp(-delta * 2.4)
    camera.position.lerp(desired, damping)
    const drift = 1 - smoothstep(0, 0.55, progress)
    lookAt.set(-4.8 * drift, 2.3 * drift, 0)
    camera.lookAt(lookAt)

    if (backgroundRef.current && !reduced) {
      backgroundRef.current.rotation.y += delta * 0.002
    }
  })

  return (
    <>
      <mesh ref={backgroundRef} renderOrder={-2} scale={95}>
        <sphereGeometry args={[1, 64, 32]} />
        <meshBasicMaterial
          map={milkyWay}
          side={THREE.BackSide}
          color="#8b93a6"
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <ambientLight intensity={0.3} />
      <Haze />
      <GalaxyField count={isMobile ? 22000 : 52000} reduced={reduced} />
      <BlackHole reduced={reduced} />
    </>
  )
}
