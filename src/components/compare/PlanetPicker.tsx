import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { planets, type Planet, type PlanetId } from '../../data/planets'
import { cn } from '../../lib/utils'
import { PlanetDisc } from '../ui/PlanetDisc'

interface PlanetPickerProps {
  label: string
  planet: Planet
  disabledId: PlanetId
  onSelect: (id: PlanetId) => void
}

export function PlanetPicker({ label, planet, disabledId, onSelect }: PlanetPickerProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          'group w-full rounded-2xl border p-4 text-left transition-all duration-500 md:p-5',
          open
            ? 'border-starlight/25 bg-starlight/[0.06]'
            : 'border-starlight/10 bg-void/40 hover:border-starlight/20 hover:bg-starlight/[0.03]',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.55rem] uppercase tracking-[0.2em] text-dim">{label}</p>
          <ChevronDown
            className={cn(
              'size-4 text-mist transition-transform duration-300',
              open && 'rotate-180',
            )}
          />
        </div>
        <div className="mt-4 flex items-center gap-4">
          <PlanetDisc planet={planet} className="size-14 md:size-16" />
          <div className="min-w-0">
            <p className="display truncate text-2xl text-starlight md:text-3xl">
              {planet.name}
            </p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-mist/70">
              {planet.type}
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-starlight/10 pt-3">
          <span className="text-[0.65rem] text-mist">{planet.diameterLabel}</span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-dim">
            Change
          </span>
        </div>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={`Choose ${label.toLowerCase()}`}
          className="glass absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 animate-fade-up rounded-2xl p-2"
        >
          <div className="grid grid-cols-2 gap-1">
            {planets.map((option) => {
              const isCurrent = option.id === planet.id
              const isDisabled = option.id === disabledId
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={isCurrent}
                  disabled={isDisabled}
                  onClick={() => {
                    onSelect(option.id)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors',
                    isCurrent
                      ? 'bg-starlight/10 text-starlight'
                      : 'text-mist hover:bg-starlight/5 hover:text-starlight',
                    isDisabled && 'cursor-not-allowed opacity-30 hover:bg-transparent',
                  )}
                >
                  <PlanetDisc planet={option} className="size-7" glow={false} />
                  <span className="min-w-0 flex-1 truncate text-xs">{option.name}</span>
                  {isCurrent && <Check className="size-3 shrink-0 text-solar" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
