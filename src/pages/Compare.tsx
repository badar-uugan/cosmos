import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeftRight, Info } from 'lucide-react'
import { CompareScene } from '../components/three/CompareScene'
import { PlanetPicker } from '../components/compare/PlanetPicker'
import { SceneCanvas } from '../components/ui/SceneCanvas'
import { AnimatedNumber } from '../components/ui/AnimatedNumber'
import { Reveal } from '../components/ui/Reveal'
import { planetById, planets, type PlanetId } from '../data/planets'
import { useIsMobile } from '../lib/hooks'
import {
  formatInt,
  formatNumber,
  hexToRgba,
  yearsFromDays,
} from '../lib/utils'

const fallbackFor = (id: PlanetId): PlanetId =>
  id === 'earth' ? 'jupiter' : 'earth'

interface Row {
  key: string
  label: string
  a: number
  b: number
  format: (value: number) => string
  bar?: boolean
  highlight?: boolean
  noteA?: string
  noteB?: string
}

export default function Compare() {
  const [params, setParams] = useSearchParams()
  const isMobile = useIsMobile()

  const requestedA = planetById(params.get('a') ?? '')
  const requestedB = planetById(params.get('b') ?? '')
  const planetA = requestedA ?? planetById('earth')!
  let planetB = requestedB ?? planetById('jupiter')!
  if (planetB.id === planetA.id) {
    planetB = planetById(fallbackFor(planetA.id))!
  }

  useEffect(() => {
    document.title = `${planetA.name} vs ${planetB.name} — COSMOS`
    return () => {
      document.title = 'COSMOS — Explore the Unknown'
    }
  }, [planetA.name, planetB.name])

  const update = (key: 'a' | 'b', id: PlanetId) => {
    const next = new URLSearchParams(params)
    next.set(key, id)
    setParams(next, { replace: true })
  }

  const swap = () => {
    setParams({ a: planetB.id, b: planetA.id }, { replace: true })
  }

  const rows: Row[] = [
    {
      key: 'diameter',
      label: 'Diameter',
      a: planetA.diameterKm,
      b: planetB.diameterKm,
      format: (value) => `${formatInt(value)} km`,
    },
    {
      key: 'mass',
      label: 'Mass',
      a: planetA.massEarth,
      b: planetB.massEarth,
      format: (value) =>
        value >= 10 ? `${formatNumber(value, 1)} × Earth` : `${formatNumber(value, 3)} × Earth`,
    },
    {
      key: 'gravity',
      label: 'Surface gravity',
      a: planetA.gravity,
      b: planetB.gravity,
      format: (value) => `${formatNumber(value, 2)} m/s²`,
    },
    {
      key: 'temperature',
      label: 'Mean temperature',
      a: planetA.tempC,
      b: planetB.tempC,
      format: (value) => `${formatNumber(value, 0)} °C`,
      bar: false,
      highlight: false,
    },
    {
      key: 'orbit',
      label: 'Orbital period',
      a: planetA.orbitDays,
      b: planetB.orbitDays,
      format: (value) => yearsFromDays(value),
    },
    {
      key: 'rotation',
      label: 'Rotation period',
      a: Math.abs(planetA.rotationHours),
      b: Math.abs(planetB.rotationHours),
      format: (value) => `${formatNumber(value, value < 48 ? 2 : 0)} h`,
      noteA: planetA.rotationHours < 0 ? 'retrograde' : undefined,
      noteB: planetB.rotationHours < 0 ? 'retrograde' : undefined,
    },
    {
      key: 'distance',
      label: 'Distance from Sun',
      a: planetA.distanceMkm,
      b: planetB.distanceMkm,
      format: (value) => `${formatNumber(value, 0)} M km`,
    },
    {
      key: 'moons',
      label: 'Known moons',
      a: planetA.moons,
      b: planetB.moons,
      format: (value) => (value === 0 ? 'None' : formatInt(value)),
    },
  ]

  const wider = planetA.diameterKm >= planetB.diameterKm ? planetA : planetB
  const narrower = wider.id === planetA.id ? planetB : planetA
  const heavier = planetA.massEarth >= planetB.massEarth ? planetA : planetB
  const lighter = heavier.id === planetA.id ? planetB : planetA
  const widthRatio = wider.diameterKm / narrower.diameterKm
  const massRatio = heavier.massEarth / lighter.massEarth

  return (
    <div className="relative pb-24 pt-28 md:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70svh]"
        style={{
          background: `radial-gradient(ellipse at 22% 20%, ${hexToRgba(planetA.color, 0.16)}, transparent 55%), radial-gradient(ellipse at 78% 24%, ${hexToRgba(planetB.color, 0.16)}, transparent 55%)`,
        }}
      />

      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-solar/60" />
            The scale of things
          </p>
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="display text-[clamp(2.8rem,6.4vw,5.8rem)]">
              Compare <span className="serif-accent text-solar">worlds</span>
            </h1>
            <p className="max-w-sm text-pretty text-sm leading-relaxed text-mist">
              Two planets, one frame. Relative sizes are physically accurate; the pair is
              rescaled to fit the view. All other figures are measured values.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-5">
          <PlanetPicker
            label="World A"
            planet={planetA}
            disabledId={planetB.id}
            onSelect={(id) => update('a', id)}
          />

          <button
            type="button"
            onClick={swap}
            aria-label="Swap the two planets"
            className="mx-auto flex size-10 items-center justify-center rounded-full border border-starlight/15 bg-void/60 text-mist backdrop-blur transition-all duration-500 hover:rotate-180 hover:border-solar/50 hover:text-solar"
          >
            <ArrowLeftRight className="size-4 rotate-90 md:rotate-0" />
          </button>

          <PlanetPicker
            label="World B"
            planet={planetB}
            disabledId={planetA.id}
            onSelect={(id) => update('b', id)}
          />
        </div>

        <div className="relative mt-6 h-[46svh] min-h-[340px] overflow-hidden rounded-[1.6rem] border border-starlight/10 bg-midnight/30 md:h-[58svh]">
          <SceneCanvas
            label="the comparison"
            cameraPosition={[0, 0, isMobile ? 7.8 : 5.8]}
            fov={40}
            far={200}
          >
            <CompareScene planetA={planetA} planetB={planetB} />
          </SceneCanvas>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5">
            <span className="rounded-full border border-starlight/10 bg-void/50 px-3 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist backdrop-blur">
              Relative size · to scale
            </span>
            <span className="rounded-full border border-starlight/10 bg-void/50 px-3 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist backdrop-blur">
              Scaled to fit
            </span>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-void/70 to-transparent p-4 pt-14">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-mist/70">
              Drag to rotate · scroll to zoom
            </p>
          </div>
        </div>

        <Reveal>
          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-mist">
            <Info className="mt-0.5 size-3.5 shrink-0 text-solar/80" />
            {wider.name} is {formatNumber(widthRatio, 2)}× wider than {narrower.name}.
            {' '}{heavier.name} is {formatNumber(massRatio, 1)}× more massive than{' '}
            {lighter.name}. Both spheres are drawn from the same camera distance.
          </p>
        </Reveal>

        <section className="mt-16 md:mt-20">
          <div className="flex items-end justify-between gap-6 border-b border-starlight/15 pb-4">
            <h2 className="display text-3xl md:text-4xl">By the numbers</h2>
            <p className="hidden text-[0.55rem] uppercase tracking-[0.18em] text-dim sm:block">
              Larger value highlighted
            </p>
          </div>

          <div key={`${planetA.id}-${planetB.id}`} className="animate-fade-up">
            {rows.map((row) => {
              const max = Math.max(row.a, row.b)
              const ratioA = max > 0 ? row.a / max : 0
              const ratioB = max > 0 ? row.b / max : 0
              const highlight = row.highlight !== false
              const aWins = row.a >= row.b
              const showBar = row.bar !== false && max > 0

              return (
                <div
                  key={row.key}
                  className="grid grid-cols-[1fr_6.5rem_1fr] items-start gap-3 border-b border-starlight/8 py-5 md:grid-cols-[1fr_10rem_1fr] md:gap-8"
                >
                  <div className="text-right">
                    <AnimatedNumber
                      value={row.a}
                      format={row.format}
                      className={`text-[0.8rem] tabular-nums md:text-base ${
                        !highlight || aWins ? 'text-starlight' : 'text-mist'
                      }`}
                    />
                    {row.noteA && (
                      <p className="mt-0.5 text-[0.5rem] uppercase tracking-[0.16em] text-dim">
                        {row.noteA}
                      </p>
                    )}
                    {showBar && (
                      <div className="mt-2 flex justify-end">
                        <span
                          className="h-[2px] rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            width: `${ratioA * 100}%`,
                            backgroundColor: planetA.color,
                            opacity: highlight && aWins ? 0.9 : 0.4,
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="pt-0.5 text-center">
                    <p className="text-[0.5rem] uppercase leading-relaxed tracking-[0.16em] text-dim md:text-[0.55rem]">
                      {row.label}
                    </p>
                  </div>

                  <div>
                    <AnimatedNumber
                      value={row.b}
                      format={row.format}
                      className={`text-[0.8rem] tabular-nums md:text-base ${
                        !highlight || !aWins ? 'text-starlight' : 'text-mist'
                      }`}
                    />
                    {row.noteB && (
                      <p className="mt-0.5 text-[0.5rem] uppercase tracking-[0.16em] text-dim">
                        {row.noteB}
                      </p>
                    )}
                    {showBar && (
                      <div className="mt-2">
                        <span
                          className="block h-[2px] rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            width: `${ratioB * 100}%`,
                            backgroundColor: planetB.color,
                            opacity: highlight && !aWins ? 0.9 : 0.4,
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-6 max-w-2xl text-[0.65rem] leading-relaxed text-dim">
            Temperature values are planetary averages or cloud-top temperatures. Masses are
            expressed relative to Earth. Data rounded from NASA&apos;s Planetary Fact Sheet;
            moon counts reflect confirmed discoveries at the time of writing.
          </p>
        </section>

        <div className="mt-16 flex flex-wrap gap-2">
          {planets
            .filter((planet) => planet.id !== planetA.id && planet.id !== planetB.id)
            .map((planet) => (
              <button
                key={planet.id}
                type="button"
                onClick={() => update('b', planet.id)}
                className="rounded-full border border-starlight/10 px-4 py-2 text-[0.6rem] uppercase tracking-[0.16em] text-mist transition-colors hover:border-starlight/30 hover:text-starlight"
              >
                {planetA.name} vs {planet.name}
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}
