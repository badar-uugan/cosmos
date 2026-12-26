import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SceneCanvas } from '../components/ui/SceneCanvas'
import { SolarSystemScene } from '../components/three/SolarSystemScene'
import { SolarControls } from '../components/solar/SolarControls'
import { PlanetRail, PlanetRailMobile } from '../components/solar/PlanetRail'
import { PlanetInfoPanel } from '../components/solar/PlanetInfoPanel'
import { useSolarStore } from '../store/useSolarStore'

export default function SolarSystem() {
  const containerRef = useRef<HTMLDivElement>(null)
  const selected = useSolarStore((state) => state.selected)
  const select = useSolarStore((state) => state.select)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [canFullscreen, setCanFullscreen] = useState(false)

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled))
    const onChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current)
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      select(null)
    }
  }, [select])

  const toggleFullscreen = async () => {
    const element = containerRef.current
    if (!element) return
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await element.requestFullscreen()
      }
    } catch (error) {
      console.warn('Fullscreen is unavailable:', error)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-void"
    >
      <SceneCanvas
        label="the solar system"
        cameraPosition={[0, 18, 48]}
        fov={42}
        far={600}
      >
        <SolarSystemScene />
      </SceneCanvas>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-void/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-void/90 to-transparent"
      />

      <div className="container-x pointer-events-none absolute inset-x-0 top-[5.6rem] z-20">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="size-1 rounded-full bg-solar" />
              The simulation · Sol
            </p>
            <h1 className="display mt-3 text-[clamp(2.4rem,4.6vw,4.2rem)]">
              Solar <span className="serif-accent text-solar">System</span>
            </h1>
            <p className="mt-3 hidden max-w-xs text-xs leading-relaxed text-mist sm:block">
              Drag to orbit, scroll to zoom, and select a world to fly toward it.
            </p>
          </div>

          <div className="hidden text-right md:block">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-dim">
              Scale note
            </p>
            <p className="mt-2 max-w-[13rem] text-[0.62rem] leading-relaxed text-mist/70">
              Orbital distances and body sizes are compressed for legibility. Periods are
              relative, not to real time.
            </p>
            <Link
              to="/compare"
              className="pointer-events-auto mt-3 inline-flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.18em] text-solar transition-colors hover:text-solar-bright"
            >
              Compare scale
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 xl:block">
        <p className="eyebrow mb-3 pl-2 text-[0.5rem]">Bodies</p>
        <PlanetRail />
      </div>

      <div
        className={`absolute inset-x-0 bottom-[6.2rem] z-20 transition-opacity duration-300 xl:hidden ${
          selected ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <PlanetRailMobile />
      </div>

      <div className="absolute inset-x-0 bottom-5 z-30 flex justify-center px-4">
        <SolarControls
          isFullscreen={isFullscreen}
          canFullscreen={canFullscreen}
          onFullscreen={toggleFullscreen}
        />
      </div>

      <div
        className={`absolute bottom-24 right-4 z-30 md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2 ${
          selected ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <PlanetInfoPanel />
      </div>

      <div className="pointer-events-none absolute bottom-8 left-6 z-20 hidden items-center gap-3 lg:flex">
        <span className="h-px w-8 bg-starlight/20" />
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
          Select a body · click its label or sphere
        </p>
      </div>
    </div>
  )
}
