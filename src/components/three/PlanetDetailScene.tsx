import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { Planet } from '../../data/planets'
import { useReducedMotion } from '../../lib/hooks'
import { createGlowTexture } from '../../lib/textures'
import { Starfield } from './Starfield'
import { Atmosphere, EarthMesh, PlanetMesh, PlanetRings } from './PlanetMesh'

interface PlanetDetailSceneProps {
  planet: Planet
}

export function PlanetDetailScene({ planet }: PlanetDetailSceneProps) {
  const groupRef = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()
  const size = useThree((state) => state.size)
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const isMobile = size.width < 768
  const radius = isMobile ? 1.55 : 1.85
  const glow = useMemo(() => createGlowTexture(), [])

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const ringSpan = planet.ring ? 2.35 : 1
    const ringLift = planet.ring ? Math.sin(0.3) * ringSpan : 0
    const verticalExtent = radius * (1 + ringLift)
    const horizontalExtent = radius * ringSpan
    const distance = Math.max(
      (verticalExtent * 1.18) / tanHalf,
      (horizontalExtent * 1.18) / (tanHalf * aspect),
    )
    camera.position.set(0, 0.18, distance)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, planet.ring, radius, size.width, size.height])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.elapsedTime
    groupRef.current.position.y = Math.sin(time * 0.35) * 0.045
  })

  return (
    <>
      <Starfield
        count={isMobile ? 1600 : 2800}
        innerRadius={22}
        outerRadius={70}
        animate={!reduced}
        sizeScale={0.9}
      />
      <ambientLight intensity={0.22} />
      <directionalLight position={[-6, 3.5, 6]} color="#fff2dc" intensity={3.2} />
      <directionalLight position={[5, -1, -6]} color="#4f7bb5" intensity={0.85} />
      <sprite position={[-5, 2.5, -7]} scale={[11, 11, 1]}>
        <spriteMaterial
          map={glow}
          color={planet.color}
          transparent
          opacity={0.1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      <group ref={groupRef} rotation-x={planet.ring ? -0.3 : -0.07}>
        {planet.id === 'earth' ? (
          <EarthMesh
            radius={radius}
            initialRotation={2.4}
            sunDirection={[-0.85, 0.3, 0.6]}
            segments={96}
          />
        ) : (
          <>
            <PlanetMesh
              planet={planet}
              radius={radius}
              initialRotation={0.6}
              spin={0.045}
            />
            {planet.atmosphere && (
              <Atmosphere
                radius={radius}
                color={planet.atmosphere}
                intensity={planet.type === 'Terrestrial' ? 0.35 : 0.55}
              />
            )}
          </>
        )}
        <PlanetRings planet={planet} radius={radius} />
      </group>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={radius * 1.55}
        maxDistance={radius * (planet.ring ? 12 : 4.6)}
        rotateSpeed={0.45}
        zoomSpeed={0.6}
        autoRotate={!reduced}
        autoRotateSpeed={0.22}
      />
    </>
  )
}
