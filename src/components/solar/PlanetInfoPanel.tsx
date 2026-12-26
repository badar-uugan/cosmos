import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { planetById } from '../../data/planets'
import { useSolarStore } from '../../store/useSolarStore'
import { buttonVariants } from '../ui/Button'
import { hexToRgba } from '../../lib/utils'

export function PlanetInfoPanel() {
  const selected = useSolarStore((state) => state.selected)
  const select = useSolarStore((state) => state.select)
  const planet = selected ? planetById(selected) : undefined

  if (!planet) return null

  return (
    <aside
      key={planet.id}
      aria-label={`${planet.name} overview`}
      className="glass pointer-events-auto animate-fade-up max-h-[58svh] w-[min(92vw,23rem)] overflow-y-auto rounded-2xl p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] md:max-h-[70svh] md:p-6"
      style={{
        borderColor: hexToRgba(planet.accent, 0.18),
        boxShadow: `0 30px 80px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05)`,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-[0.55rem]">{planet.designation} · {planet.type}</p>
          <h2 className="display mt-2 text-3xl text-starlight">{planet.name}</h2>
        </div>
        <button
          type="button"
          onClick={() => select(null)}
          aria-label="Close planet panel"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-starlight/10 text-mist transition-colors hover:border-starlight/30 hover:text-starlight"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <p className="mt-4 text-[0.8rem] leading-relaxed text-mist">
        {planet.description}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-starlight/10 pt-5">
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Diameter</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.diameterLabel}</dd>
        </div>
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Gravity</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.gravityLabel}</dd>
        </div>
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Orbit</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.orbitLabel}</dd>
        </div>
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Day length</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.rotationLabel}</dd>
        </div>
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Distance</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.distanceLabel}</dd>
        </div>
        <div>
          <dt className="text-[0.55rem] uppercase tracking-[0.16em] text-dim">Moons</dt>
          <dd className="mt-1 text-xs text-starlight">{planet.moonsLabel}</dd>
        </div>
      </dl>

      <Link
        to={`/planets/${planet.id}`}
        className={`${buttonVariants({ size: 'sm' })} mt-6 w-full`}
      >
        Open planet file
        <ArrowUpRight className="size-3.5" />
      </Link>
    </aside>
  )
}
