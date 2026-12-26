import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Rotate3d } from 'lucide-react'
import { PlanetDetailScene } from '../components/three/PlanetDetailScene'
import { PlanetDisc } from '../components/ui/PlanetDisc'
import { Reveal } from '../components/ui/Reveal'
import { SceneCanvas } from '../components/ui/SceneCanvas'
import { buttonVariants } from '../components/ui/Button'
import { planetById, planets } from '../data/planets'
import { hexToRgba } from '../lib/utils'
import NotFound from './NotFound'

export default function PlanetDetail() {
  const { planetId } = useParams()
  const planet = planetById(planetId)

  useEffect(() => {
    if (planet) document.title = `${planet.name} — COSMOS`
    return () => {
      document.title = 'COSMOS — Explore the Unknown'
    }
  }, [planet])

  if (!planet) return <NotFound />

  const index = planets.findIndex((item) => item.id === planet.id)
  const previous = planets[(index - 1 + planets.length) % planets.length]
  const next = planets[(index + 1) % planets.length]

  const stats = [
    { label: 'Diameter', value: planet.diameterLabel },
    { label: 'Mass', value: planet.massLabel },
    { label: 'Surface gravity', value: planet.gravityLabel },
    { label: 'Mean temperature', value: planet.tempLabel },
    { label: 'Orbital period', value: planet.orbitLabel },
    { label: 'Rotation period', value: planet.rotationLabel },
    { label: 'Distance from Sun', value: planet.distanceLabel },
    { label: 'Known moons', value: planet.moonsLabel },
  ]

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[90svh]"
        style={{
          background: `radial-gradient(ellipse at 30% 30%, ${hexToRgba(planet.color, 0.16)}, transparent 62%)`,
        }}
      />

      <div className="container-x relative pb-20 pt-28 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-dim">
          <Link to="/solar-system" className="transition-colors hover:text-starlight">
            Solar System
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-mist">Planet files</span>
          <span aria-hidden="true">/</span>
          <span className="text-starlight">{planet.name}</span>
        </nav>

        <div className="grid gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative h-[54svh] min-h-[380px] overflow-hidden rounded-[1.6rem] border border-starlight/10 bg-midnight/40 lg:h-[74svh]">
              <SceneCanvas
                label={planet.name}
                cameraPosition={[0, 0.15, 6.2]}
                fov={38}
                far={200}
              >
                <PlanetDetailScene planet={planet} />
              </SceneCanvas>

              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mist/70">
                  {planet.designation}
                </span>
                <span className="rounded-full border border-starlight/10 bg-void/40 px-3 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist/70 backdrop-blur">
                  Live render
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-void/85 to-transparent p-5 pt-16">
                <div className="flex items-center gap-2 text-mist/70">
                  <Rotate3d className="size-3.5" />
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em]">
                    Drag to rotate · scroll to zoom
                  </span>
                </div>
                <span className="hidden font-mono text-[0.5rem] uppercase tracking-[0.16em] text-dim sm:block">
                  Illustrative scale
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-dim">
                Surface texture · Solar System Scope (CC BY 4.0)
              </p>
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-dim">
                Data · NASA
              </p>
            </div>
          </div>

          <div>
            <Reveal>
              <div className="flex items-center gap-4">
                <PlanetDisc planet={planet} className="size-12" />
                <div>
                  <p className="eyebrow">{planet.type} · {planet.designation}</p>
                  <p className="mt-1 text-xs text-mist">{planet.tagline}</p>
                </div>
              </div>

              <h1 className="display mt-7 text-[clamp(3.6rem,8vw,7.5rem)] leading-[0.86] text-starlight">
                {planet.name}
              </h1>
              <p className="serif-accent mt-3 text-[clamp(1.6rem,3vw,2.4rem)] text-solar">
                {planet.tagline}.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-mist md:text-[1.05rem]">
                {planet.description}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-starlight/10 bg-starlight/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-void/85 p-4 md:p-5">
                    <dt className="text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                      {stat.label}
                    </dt>
                    <dd className="mt-2 text-[0.9rem] leading-snug text-starlight md:text-base">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-14">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="display text-3xl md:text-4xl">Field notes</h2>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                    Three things worth knowing
                  </span>
                </div>
                <ol className="mt-6 space-y-0">
                  {planet.facts.map((fact, factIndex) => (
                    <li
                      key={fact}
                      className="group grid grid-cols-[2.5rem_1fr] gap-4 border-t border-starlight/10 py-5"
                    >
                      <span className="font-mono text-[0.6rem] tracking-[0.18em] text-solar/80">
                        0{factIndex + 1}
                      </span>
                      <p className="text-pretty text-sm leading-relaxed text-mist transition-colors group-hover:text-starlight md:text-[0.95rem]">
                        {fact}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-starlight/10 pt-8">
                <Link to={`/compare?a=${planet.id}&b=${planet.id === 'earth' ? 'jupiter' : 'earth'}`} className={buttonVariants({ variant: 'outline' })}>
                  Compare this world
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link to="/solar-system" className={buttonVariants({ variant: 'ghost' })}>
                  Back to the simulation
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <nav aria-label="Planet navigation" className="mt-20 grid gap-4 border-t border-starlight/10 pt-8 sm:grid-cols-2">
          <Link
            to={`/planets/${previous.id}`}
            className="group flex items-center gap-5 rounded-2xl border border-starlight/10 p-5 transition-colors hover:border-starlight/25 hover:bg-starlight/[0.03]"
          >
            <ArrowLeft className="size-4 text-mist transition-transform group-hover:-translate-x-1" />
            <PlanetDisc planet={previous} className="size-10" />
            <div className="min-w-0">
              <p className="text-[0.55rem] uppercase tracking-[0.18em] text-dim">Previous world</p>
              <p className="mt-1 truncate text-lg text-starlight">{previous.name}</p>
            </div>
          </Link>
          <Link
            to={`/planets/${next.id}`}
            className="group flex items-center justify-end gap-5 rounded-2xl border border-starlight/10 p-5 text-right transition-colors hover:border-starlight/25 hover:bg-starlight/[0.03]"
          >
            <div className="min-w-0">
              <p className="text-[0.55rem] uppercase tracking-[0.18em] text-dim">Next world</p>
              <p className="mt-1 truncate text-lg text-starlight">{next.name}</p>
            </div>
            <PlanetDisc planet={next} className="size-10" />
            <ArrowRight className="size-4 text-mist transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </div>
    </div>
  )
}
