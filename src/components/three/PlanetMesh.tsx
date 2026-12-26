import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Planet } from '../../data/planets'
import { useReducedMotion } from '../../lib/hooks'
import {
  createGlowTexture,
  createRingGeometry,
  useColorTexture,
  useLinearTexture,
} from '../../lib/textures'

const earthVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const earthFragmentShader = /* glsl */ `
  uniform sampler2D uDay;
  uniform sampler2D uNight;
  uniform vec3 uSunDir;
  uniform vec3 uAtmosphere;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  void main() {
    vec3 normal = normalize(vNormalW);
    float lambert = dot(normal, normalize(uSunDir));
    float dayMix = smoothstep(-0.14, 0.32, lambert);

    vec3 dayColor = texture2D(uDay, vUv).rgb;
    vec3 nightColor = texture2D(uNight, vUv).rgb;

    vec3 color = dayColor * (0.05 + 1.02 * dayMix);
    color += nightColor * (1.0 - dayMix) * vec3(1.0, 0.86, 0.66) * 1.15;

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 3.0);
    color += uAtmosphere * fresnel * (0.16 + 0.5 * dayMix);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;

  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0 - abs(dot(normalize(vNormalW), viewDir)), 2.4);
    gl_FragColor = vec4(uColor, rim * uIntensity);
  }
`

interface PlanetMeshProps {
  planet: Planet
  radius: number
  segments?: number
  spin?: number
  initialRotation?: number
  animate?: boolean
}

export function PlanetMesh({
  planet,
  radius,
  segments = 64,
  spin = 0.035,
  initialRotation = 0,
  animate = true,
}: PlanetMeshProps) {
  const map = useColorTexture(planet.texture)
  const meshRef = useRef<THREE.Mesh>(null)
  const reduced = useReducedMotion()
  const tilt = THREE.MathUtils.degToRad(planet.axialTilt)

  useFrame((_, delta) => {
    if (!animate || !meshRef.current) return
    meshRef.current.rotation.y += delta * spin * (reduced ? 0.18 : 1)
  })

  return (
    <group rotation-z={tilt}>
      <mesh ref={meshRef} rotation-y={initialRotation}>
        <sphereGeometry args={[radius, segments, Math.round(segments / 2)]} />
        <meshStandardMaterial map={map} roughness={0.96} metalness={0.02} />
      </mesh>
    </group>
  )
}

interface EarthMeshProps {
  radius: number
  sunDirection?: [number, number, number]
  dynamicSun?: boolean
  segments?: number
  spin?: number
  initialRotation?: number
  animate?: boolean
}

export function EarthMesh({
  radius,
  sunDirection = [-1, 0.25, 0.8],
  dynamicSun = false,
  segments = 96,
  spin = 0.025,
  initialRotation = 2.2,
  animate = true,
}: EarthMeshProps) {
  const day = useColorTexture('/textures/2k_earth_daymap.jpg')
  const night = useColorTexture('/textures/2k_earth_nightmap.jpg')
  const clouds = useLinearTexture('/textures/2k_earth_clouds.jpg')
  const reduced = useReducedMotion()
  const earthRef = useRef<THREE.Mesh>(null)
  const cloudsRef = useRef<THREE.Mesh>(null)
  const worldPosition = useMemo(() => new THREE.Vector3(), [])

  const uniforms = useMemo(
    () => ({
      uDay: { value: day },
      uNight: { value: night },
      uSunDir: {
        value: new THREE.Vector3(...sunDirection).normalize(),
      },
      uAtmosphere: { value: new THREE.Color('#6ea8e6') },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [day, night],
  )

  useFrame((_, delta) => {
    if (animate) {
      if (earthRef.current) {
        earthRef.current.rotation.y += delta * spin * (reduced ? 0.15 : 1)
      }
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * spin * 1.45 * (reduced ? 0.15 : 1)
      }
    }
    if (dynamicSun && earthRef.current) {
      earthRef.current.getWorldPosition(worldPosition)
      uniforms.uSunDir.value.copy(worldPosition).multiplyScalar(-1).normalize()
    }
  })

  return (
    <group rotation-z={THREE.MathUtils.degToRad(23.4)}>
      <mesh ref={earthRef} rotation-y={initialRotation}>
        <sphereGeometry args={[radius, segments, segments / 2]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={earthVertexShader}
          fragmentShader={earthFragmentShader}
        />
      </mesh>
      <mesh ref={cloudsRef} rotation-y={initialRotation + 0.4} scale={1.006}>
        <sphereGeometry args={[radius, segments, segments / 2]} />
        <meshStandardMaterial
          color="#ffffff"
          alphaMap={clouds}
          transparent
          opacity={0.82}
          depthWrite={false}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <Atmosphere radius={radius} color="#5f9ee6" intensity={0.85} />
    </group>
  )
}

interface AtmosphereProps {
  radius: number
  color?: string
  intensity?: number
  scale?: number
}

export function Atmosphere({
  radius,
  color = '#7fb2e8',
  intensity = 0.7,
  scale = 1.14,
}: AtmosphereProps) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uIntensity: { value: intensity },
        },
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    [color, intensity],
  )

  return (
    <mesh scale={scale}>
      <sphereGeometry args={[radius, 48, 32]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

interface SunMeshProps {
  radius: number
  segments?: number
}

const coronaFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;

  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0 - abs(dot(normalize(vNormalW), viewDir)), 2.2);
    float pulse = 0.9 + 0.1 * sin(uTime * 1.2);
    gl_FragColor = vec4(uColor, rim * 0.55 * pulse);
  }
`

export function SunMesh({ radius, segments = 96 }: SunMeshProps) {
  const map = useColorTexture('/textures/2k_sun.jpg')
  const glow = useMemo(() => createGlowTexture(), [])
  const coreGlow = useMemo(
    () =>
      createGlowTexture(
        'rgba(255, 252, 240, 1)',
        'rgba(255, 226, 168, 0.55)',
      ),
    [],
  )
  const coronaRef = useRef<THREE.ShaderMaterial>(null)
  const sunRef = useRef<THREE.Mesh>(null)
  const reduced = useReducedMotion()

  const coronaUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#ffb25e') },
      uTime: { value: 0 },
    }),
    [],
  )

  useFrame((state, delta) => {
    if (sunRef.current && !reduced) {
      sunRef.current.rotation.y += delta * 0.018
    }
    if (!coronaRef.current) return
    coronaRef.current.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime
  })

  return (
    <group>
      <mesh ref={sunRef}>
        <sphereGeometry args={[radius, segments, segments / 2]} />
        <meshBasicMaterial map={map} color="#fff2d6" toneMapped={false} />
      </mesh>
      <mesh scale={1.16}>
        <sphereGeometry args={[radius, 64, 32]} />
        <shaderMaterial
          ref={coronaRef}
          uniforms={coronaUniforms}
          vertexShader={atmosphereVertexShader}
          fragmentShader={coronaFragmentShader}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>
      <sprite scale={[radius * 2.9, radius * 2.9, 1]} renderOrder={2}>
        <spriteMaterial
          map={coreGlow}
          transparent
          opacity={0.62}
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
          color="#fff8ea"
        />
      </sprite>
      <sprite scale={[radius * 6.4, radius * 6.4, 1]} renderOrder={1}>
        <spriteMaterial
          map={glow}
          transparent
          opacity={0.45}
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
          color="#ffc27a"
        />
      </sprite>
    </group>
  )
}

interface PlanetRingsProps {
  planet: Planet
  radius: number
}

export function PlanetRings({ planet, radius }: PlanetRingsProps) {
  const ringTexture = useColorTexture('/textures/2k_saturn_ring_alpha.png')

  const saturnGeometry = useMemo(
    () => createRingGeometry(radius * 1.32, radius * 2.35, 220),
    [radius],
  )
  const uranusGeometry = useMemo(
    () => createRingGeometry(radius * 1.55, radius * 1.82, 140),
    [radius],
  )

  if (planet.ring === 'saturn') {
    return (
      <group rotation-z={THREE.MathUtils.degToRad(planet.axialTilt)}>
        <mesh geometry={saturnGeometry} rotation={[-Math.PI / 2, 0, 0]}>
          <meshBasicMaterial
            map={ringTexture}
            side={THREE.DoubleSide}
            transparent
            depthWrite={false}
            opacity={0.96}
          />
        </mesh>
      </group>
    )
  }

  if (planet.ring === 'uranus') {
    return (
      <group rotation-z={THREE.MathUtils.degToRad(planet.axialTilt)}>
        <mesh geometry={uranusGeometry} rotation={[-Math.PI / 2, 0, 0]}>
          <meshBasicMaterial
            color="#c9e6e9"
            side={THREE.DoubleSide}
            transparent
            depthWrite={false}
            opacity={0.22}
          />
        </mesh>
      </group>
    )
  }

  return null
}
