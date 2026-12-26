import type { ReactNode } from 'react'
import { Gauge, Maximize2, Minimize2, Orbit, Pause, Play, RotateCcw } from 'lucide-react'
import { useSolarStore } from '../../store/useSolarStore'
import { cn } from '../../lib/utils'

interface SolarControlsProps {
  isFullscreen: boolean
  canFullscreen: boolean
  onFullscreen: () => void
}

function DockButton({
  active,
  label,
  onClick,
  children,
  pressed,
}: {
  active?: boolean
  label: string
  onClick: () => void
  children: ReactNode
  pressed?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={cn(
        'flex h-10 items-center gap-2 rounded-full px-3 text-[0.6rem] uppercase tracking-[0.16em] transition-all duration-300',
        active
          ? 'bg-starlight/10 text-starlight'
          : 'text-mist hover:bg-starlight/5 hover:text-starlight',
      )}
    >
      {children}
      <span className="hidden md:inline">{label}</span>
    </button>
  )
}

export function SolarControls({
  isFullscreen,
  canFullscreen,
  onFullscreen,
}: SolarControlsProps) {
  const playing = useSolarStore((state) => state.playing)
  const speed = useSolarStore((state) => state.speed)
  const showOrbits = useSolarStore((state) => state.showOrbits)
  const togglePlaying = useSolarStore((state) => state.togglePlaying)
  const setSpeed = useSolarStore((state) => state.setSpeed)
  const toggleOrbits = useSolarStore((state) => state.toggleOrbits)
  const reset = useSolarStore((state) => state.reset)

  return (
    <div className="glass pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
      <DockButton
        label={playing ? 'Pause' : 'Play'}
        onClick={togglePlaying}
        active={playing}
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </DockButton>

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-starlight/10" />

      <div className="flex items-center gap-2 px-2">
        <Gauge className="size-3.5 text-mist" aria-hidden="true" />
        <label className="sr-only" htmlFor="sim-speed">
          Simulation speed
        </label>
        <input
          id="sim-speed"
          type="range"
          min={0.2}
          max={3}
          step={0.1}
          value={speed}
          onChange={(event) => setSpeed(Number(event.target.value))}
          className="range w-16 md:w-24"
        />
        <span className="w-8 font-mono text-[0.6rem] tabular-nums text-mist">
          {speed.toFixed(1)}×
        </span>
      </div>

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-starlight/10" />

      <DockButton
        label="Orbits"
        onClick={toggleOrbits}
        active={showOrbits}
        pressed={showOrbits}
      >
        <Orbit className="size-4" />
      </DockButton>

      <DockButton label="Reset" onClick={reset}>
        <RotateCcw className="size-4" />
      </DockButton>

      {canFullscreen && (
        <DockButton
          label={isFullscreen ? 'Exit' : 'Fullscreen'}
          onClick={onFullscreen}
        >
          {isFullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </DockButton>
      )}
    </div>
  )
}
