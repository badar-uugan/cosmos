import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { planetById, planets, type Planet, type PlanetId } from '../../data/planets'
import { useSolarStore } from '../../store/useSolarStore'
import { useIsMobile, useReducedMotion } from '../../lib/hooks'
import { cn } from '../../lib/utils'
import { Starfield } from './Starfield'
import { EarthMesh, PlanetMesh, PlanetRings, SunMesh } from './PlanetMesh'

const SUN_RADIUS = 2.9
const ZERO = new THREE.Vector3(0, 0, 0)

function orbitPosition(planet: Planet, time: number, target: THREE.Vector3) {
  const angle = planet.initialAngle + time * planet.orbitSpeed
  target.set(
    Math.cos(angle) * planet.orbitRadius,
    0,
    Math.sin(angle) * planet.orbitRadius,
  )
  return target
}

function OrbitRing({ planet, active }: { planet: Planet; active: boolean }) {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    const segments = 220
    for (let i = 0; i <= segments; i += 1) {
      const angle = (i / segments) * Math.PI * 2
      points.push(
        new THREE.Vector3(
          Math.cos(angle) * planet.orbitRadius,
          0,
          Math.sin(angle) * planet.orbitRadius,
        ),
      )
    }
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [planet.orbitRadius])

  return (
    <lineLoop geometry={geometry}>
      <lineBasicMaterial
        color={active ? planet.accent : '#8492a8'}
        transparent
        opacity={active ? 0.42 : 0.13}
        depthWrite={false}
      />
    </lineLoop>
  )
}

function AsteroidBelt({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const count = 900
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = 11.8 + Math.random() * 1.5
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.34
      positions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.y += delta * 0.008
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#a2957f"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.65}
        depthWrite={false}
      />
    </points>
  )
}

interface PlanetNodeProps {
  planet: Planet
  simRef: RefObject<{ t: number }>
  selected: boolean
  hovered: boolean
  showOrbit: boolean
  onSelect: (id: PlanetId) => void
  onHover: (id: PlanetId | null) => void
}

function PlanetNode({
  planet,
  simRef,
  selected,
  hovered,
  showOrbit,
  onSelect,
  onHover,
}: PlanetNodeProps) {
  const groupRef = useRef<THREE.Group>(null)
  const position = useMemo(() => new THREE.Vector3(), [])
  const scale = selected ? 1.04 : hovered ? 1.07 : 1

  useFrame(() => {
    if (!groupRef.current) return
    orbitPosition(planet, simRef.current?.t ?? 0, position)
    groupRef.current.position.copy(position)
  })

  return (
    <>
      {showOrbit && <OrbitRing planet={planet} active={selected || hovered} />}
      <group ref={groupRef}>
        <group scale={scale}>
          {planet.id === 'earth' ? (
            <EarthMesh radius={planet.sceneRadius} dynamicSun segments={72} />
          ) : (
            <PlanetMesh planet={planet} radius={planet.sceneRadius} />
          )}
          <PlanetRings planet={planet} radius={planet.sceneRadius} />
        </group>

        <Html
          center
          position={[0, planet.sceneRadius + 0.34, 0]}
          zIndexRange={[30, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <button
            type="button"
            onClick={() => onSelect(planet.id)}
            onPointerEnter={() => onHover(planet.id)}
            onPointerLeave={() => onHover(null)}
            className={cn(
              'pointer-events-auto -translate-y-1 whitespace-nowrap rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-[0.22em] transition-colors duration-300 md:text-[10px]',
              'drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]',
              selected || hovered
                ? 'text-starlight'
                : 'text-mist/65 hover:text-starlight',
            )}
          >
            {planet.name}
          </button>
        </Html>

        <mesh
          onClick={(event) => {
            event.stopPropagation()
            onSelect(planet.id)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            onHover(planet.id)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            onHover(null)
            document.body.style.cursor = 'auto'
          }}
        >
          <sphereGeometry args={[Math.max(planet.sceneRadius * 1.55, 0.5), 20, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
    </>
  )
}

interface CameraRigProps {
  simRef: RefObject<{ t: number }>
  selected: PlanetId | null
  resetToken: number
}

function CameraRig({ simRef, selected, resetToken }: CameraRigProps) {
  const camera = useThree((state) => state.camera)
  const controls = useThree((state) => state.controls) as unknown as
    | { target: THREE.Vector3; update: () => void }
    | null
  const isMobile = useIsMobile()
  const selectedPlanet = selected ? planetById(selected) : undefined

  const size = useThree((state) => state.size)
  const defaultPosition = useMemo(() => {
    if (isMobile) return new THREE.Vector3(0, 17, 44)
    const aspect = size.width / Math.max(size.height, 1)
    const pullback = aspect < 1.3 ? 1.16 : aspect < 1.5 ? 1.08 : 1
    return new THREE.Vector3(0, 18 * pullback, 48 * pullback)
  }, [isMobile, size.width, size.height])
  const offset = useRef(new THREE.Vector3())
  const previous = useRef(new THREE.Vector3())
  const flying = useRef(true)
  const mode = useRef<'default' | 'follow'>('default')
  const temp = useMemo(() => new THREE.Vector3(), [])
  const desired = useMemo(() => new THREE.Vector3(), [])
  const deltaVector = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    if (!controls) return
    if (selectedPlanet) {
      orbitPosition(selectedPlanet, simRef.current?.t ?? 0, temp)
      const direction = camera.position.clone().sub(temp)
      if (direction.lengthSq() < 0.01) direction.set(0.5, 0.5, 1)
      direction.normalize()
      direction.y = Math.max(direction.y, 0.28)
      direction.normalize()
      const distance = Math.max(selectedPlanet.sceneRadius * 7.2, 2.5)
      offset.current.copy(direction).multiplyScalar(distance)
      previous.current.copy(temp)
      mode.current = 'follow'
      flying.current = true
    } else {
      mode.current = 'default'
      flying.current = true
    }
  }, [selectedPlanet, controls, camera, simRef, temp])

  useEffect(() => {
    if (resetToken === 0) return
    mode.current = 'default'
    flying.current = true
  }, [resetToken])

  useFrame((_, delta) => {
    if (!controls) return
    const time = simRef.current?.t ?? 0

    if (mode.current === 'follow' && selectedPlanet) {
      orbitPosition(selectedPlanet, time, temp)
      desired.copy(temp).add(offset.current)

      if (flying.current) {
        const damping = 1 - Math.exp(-delta * 2.6)
        camera.position.lerp(desired, damping)
        controls.target.lerp(temp, damping)
        if (camera.position.distanceTo(desired) < 0.08) flying.current = false
      } else {
        deltaVector.copy(temp).sub(previous.current)
        camera.position.add(deltaVector)
        controls.target.copy(temp)
      }
      previous.current.copy(temp)
    } else if (mode.current === 'default') {
      const damping = 1 - Math.exp(-delta * 1.9)
      camera.position.lerp(defaultPosition, damping)
      controls.target.lerp(ZERO, damping)
      if (camera.position.distanceTo(defaultPosition) < 0.1) flying.current = false
    }

    controls.update()
  })

  return null
}

export function SolarSystemScene() {
  const playing = useSolarStore((state) => state.playing)
  const speed = useSolarStore((state) => state.speed)
  const showOrbits = useSolarStore((state) => state.showOrbits)
  const selected = useSolarStore((state) => state.selected)
  const resetToken = useSolarStore((state) => state.resetToken)
  const select = useSolarStore((state) => state.select)
  const isMobile = useIsMobile()
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState<PlanetId | null>(null)
  const simRef = useRef({ t: 0 })

  useFrame((_, delta) => {
    if (playing) {
      simRef.current.t += Math.min(delta, 0.05) * speed
    }
  })

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  return (
    <>
      <Starfield
        count={isMobile ? 2200 : 4200}
        innerRadius={58}
        outerRadius={150}
        animate={!reduced}
        sizeScale={1.15}
      />
      <ambientLight intensity={0.16} />
      <pointLight position={[0, 0, 0]} color="#ffe4bb" intensity={2.6} decay={0} />
      <directionalLight position={[-30, 18, 22]} color="#7fa4d8" intensity={0.5} />

      <SunMesh radius={SUN_RADIUS} />
      <AsteroidBelt animate={playing && !reduced} />

      {planets.map((planet) => (
        <PlanetNode
          key={planet.id}
          planet={planet}
          simRef={simRef}
          selected={selected === planet.id}
          hovered={hovered === planet.id}
          showOrbit={showOrbits}
          onSelect={select}
          onHover={setHovered}
        />
      ))}

      <CameraRig simRef={simRef} selected={selected} resetToken={resetToken} />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
        zoomSpeed={0.8}
        minDistance={1.4}
        maxDistance={130}
        autoRotate={!selected && !reduced}
        autoRotateSpeed={0.12}
      />

      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.15}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.18} darkness={0.72} />
        </EffectComposer>
      )}
    </>
  )
}
