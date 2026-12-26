import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { planets, type Planet } from '../../data/planets'
import { useReducedMotion } from '../../lib/hooks'
import { Starfield } from './Starfield'
import { EarthMesh, PlanetMesh, PlanetRings } from './PlanetMesh'

interface CompareSceneProps {
  planetA: Planet
  planetB: Planet
}

const MAX_RADIUS = 1.28
const PAIR_OFFSET = 1.2
const RING_SPAN = 2.35
const ALL_TEXTURES = [
  ...planets.map((planet) => planet.texture),
  '/textures/2k_earth_clouds.jpg',
  '/textures/2k_earth_nightmap.jpg',
]

function CompareBody({
  planet,
  side,
  normalizedRadius,
  reduced,
}: {
  planet: Planet
  side: -1 | 1
  normalizedRadius: number
  reduced: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)
  const scaleVector = useMemo(() => new THREE.Vector3(), [])
  const targetScale = normalizedRadius
  const targetX = side * PAIR_OFFSET

  useFrame((_, delta) => {
    if (!groupRef.current || !spinRef.current) return
    const damping = 1 - Math.exp(-delta * 5)
    groupRef.current.scale.lerp(
      scaleVector.set(targetScale, targetScale, targetScale),
      damping,
    )
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * damping
    spinRef.current.rotation.y += delta * (reduced ? 0.02 : 0.09)
  })

  return (
    <group ref={groupRef} position={[targetX, 0, 0]} scale={targetScale}>
      <group ref={spinRef}>
        {planet.id === 'earth' ? (
          <EarthMesh
            radius={1}
            initialRotation={2.2}
            sunDirection={[-0.8, 0.3, 0.6]}
            segments={72}
            animate={false}
          />
        ) : (
          <>
            <PlanetMesh planet={planet} radius={1} animate={false} />
            <PlanetRings planet={planet} radius={1} />
          </>
        )}
      </group>
      <Html
        center
        position={[0, -(MAX_RADIUS + 0.2) / normalizedRadius, 0]}
        zIndexRange={[20, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div className="flex flex-col items-center gap-1 whitespace-nowrap text-center">
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-mist/60">
            {planet.designation}
          </span>
          <span className="text-sm font-medium tracking-tight text-starlight">
            {planet.name}
          </span>
        </div>
      </Html>
    </group>
  )
}

export function CompareScene({ planetA, planetB }: CompareSceneProps) {
  const reduced = useReducedMotion()
  // Warm the cache so swapping planets morphs the spheres instead of suspending.
  useTexture(ALL_TEXTURES)
  const extentA = planetA.radiusEarth * (planetA.ring ? RING_SPAN : 1)
  const extentB = planetB.radiusEarth * (planetB.ring ? RING_SPAN : 1)
  const maxExtent = Math.max(extentA, extentB)
  const scaleA = (planetA.radiusEarth / maxExtent) * MAX_RADIUS
  const scaleB = (planetB.radiusEarth / maxExtent) * MAX_RADIUS
  const glow = useMemo(() => new THREE.Color('#6f8fbe'), [])

  return (
    <>
      <Starfield count={1800} innerRadius={20} outerRadius={64} animate={!reduced} sizeScale={0.85} />
      <ambientLight intensity={0.24} />
      <directionalLight position={[-6, 3, 6]} color="#fff4e2" intensity={3.4} />
      <directionalLight position={[4, -2, -5]} color={glow} intensity={0.8} />

      <CompareBody
        planet={planetA}
        side={-1}
        normalizedRadius={scaleA}
        reduced={reduced}
      />
      <CompareBody
        planet={planetB}
        side={1}
        normalizedRadius={scaleB}
        reduced={reduced}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={5}
        maxDistance={12}
        minPolarAngle={Math.PI / 2 - 0.6}
        maxPolarAngle={Math.PI / 2 + 0.6}
        rotateSpeed={0.4}
        autoRotate={false}
      />
    </>
  )
}
