import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture, useColorTexture } from '../../lib/textures'
import { useReducedMotion } from '../../lib/hooks'
import { heroScroll } from '../../lib/scroll'
import { lerp } from '../../lib/utils'
import { Starfield } from './Starfield'
import { EarthMesh } from './PlanetMesh'

function Moon({ radius, distance }: { radius: number; distance: number }) {
  const map = useColorTexture('/textures/2k_moon.jpg')
  const orbitRef = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.11 * (reduced ? 0.15 : 1)
    }
  })

  return (
    <group rotation={[0.32, 0, 0.18]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[distance - 0.004, distance + 0.004, 180]} />
        <meshBasicMaterial
          color="#9fb2ce"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <group ref={orbitRef}>
        <mesh position={[distance, 0, 0]}>
          <sphereGeometry args={[radius, 32, 24]} />
          <meshStandardMaterial map={map} roughness={1} metalness={0} />
        </mesh>
      </group>
    </group>
  )
}

export function EarthHero() {
  const groupRef = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()
  const size = useThree((state) => state.size)
  const camera = useThree((state) => state.camera)
  const isMobile = size.width < 768
  const radius = isMobile ? 1.62 : 2.3
  const baseX = isMobile ? 0 : 2.2
  const baseY = isMobile ? -1.5 : -0.02
  const glow = useMemo(() => createGlowTexture(), [])

  useFrame((state) => {
    const progress = heroScroll.value
    const pointerX = reduced ? 0 : state.pointer.x
    const pointerY = reduced ? 0 : state.pointer.y

    if (groupRef.current) {
      const targetX = baseX + progress * (isMobile ? 0 : 0.65) + pointerX * 0.16
      const targetY = baseY + progress * 0.45 + pointerY * 0.12
      groupRef.current.position.x = lerp(groupRef.current.position.x, targetX, 0.06)
      groupRef.current.position.y = lerp(groupRef.current.position.y, targetY, 0.06)
      groupRef.current.position.z = lerp(
        groupRef.current.position.z,
        -progress * 0.9,
        0.05,
      )
    }

    camera.position.x = lerp(camera.position.x, pointerX * 0.3, 0.035)
    camera.position.y = lerp(
      camera.position.y,
      0.15 + progress * 1.15 + pointerY * 0.12,
      0.035,
    )
    camera.position.z = lerp(
      camera.position.z,
      (isMobile ? 7.7 : 8.9) - progress * 1.5,
      0.035,
    )
    camera.lookAt(0, isMobile ? -0.5 : -0.1, 0)
  })

  return (
    <>
      <Starfield
        count={isMobile ? 1900 : 3400}
        innerRadius={34}
        outerRadius={92}
        animate={!reduced}
        sizeScale={0.95}
      />
      <ambientLight intensity={0.18} />
      <directionalLight position={[-7, 3.5, 6]} color="#fff2dc" intensity={3.1} />
      <directionalLight position={[5, -2, -5]} color="#37659f" intensity={0.75} />

      <sprite position={[-9, 4.5, -9]} scale={[19, 19, 1]}>
        <spriteMaterial
          map={glow}
          color="#ffcf9a"
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      <group ref={groupRef} position={[baseX, baseY, 0]} rotation-y={-0.35}>
        <EarthMesh radius={radius} initialRotation={2.4} segments={96} />
        <Moon radius={isMobile ? 0.1 : 0.14} distance={radius * 1.85 + 0.5} />
      </group>
    </>
  )
}
