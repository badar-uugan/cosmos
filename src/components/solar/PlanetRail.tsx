import { planets } from '../../data/planets'
import { useSolarStore } from '../../store/useSolarStore'
import { cn } from '../../lib/utils'

export function PlanetRail() {
  const selected = useSolarStore((state) => state.selected)
  const select = useSolarStore((state) => state.select)

  return (
    <div
      className="pointer-events-auto flex flex-col gap-0.5"
      role="group"
      aria-label="Select a planet"
    >
      {planets.map((planet) => {
        const active = selected === planet.id
        return (
          <button
            key={planet.id}
            type="button"
            onClick={() => select(active ? null : planet.id)}
            aria-pressed={active}
            className={cn(
              'group flex items-center gap-3 rounded-full py-1.5 pl-2 pr-3 text-left transition-all duration-300',
              active
                ? 'bg-starlight/8 text-starlight'
                : 'text-mist/70 hover:bg-starlight/[0.04] hover:text-starlight',
            )}
          >
            <span className="w-4 font-mono text-[0.55rem] tracking-[0.12em] text-dim">
              {planet.numeral}
            </span>
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: planet.color,
                boxShadow: active ? `0 0 10px ${planet.color}` : 'none',
                opacity: active ? 1 : 0.55,
              }}
            />
            <span className="text-[0.7rem] tracking-wide">{planet.name}</span>
          </button>
        )
      })}
    </div>
  )
}

export function PlanetRailMobile() {
  const selected = useSolarStore((state) => state.selected)
  const select = useSolarStore((state) => state.select)

  return (
    <div
      className="pointer-events-auto flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="group"
      aria-label="Select a planet"
    >
      {planets.map((planet) => {
        const active = selected === planet.id
        return (
          <button
            key={planet.id}
            type="button"
            onClick={() => select(active ? null : planet.id)}
            aria-pressed={active}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-[0.6rem] uppercase tracking-[0.14em] transition-colors',
              active
                ? 'border-starlight/25 bg-starlight/10 text-starlight'
                : 'border-starlight/10 bg-void/50 text-mist',
            )}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full"
              style={{ backgroundColor: planet.color }}
            />
            {planet.name}
          </button>
        )
      })}
    </div>
  )
}
