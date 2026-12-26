import type { CSSProperties } from 'react'
import type { Planet } from '../../data/planets'
import { cn, hexToRgba } from '../../lib/utils'

interface PlanetDiscProps {
  planet: Pick<Planet, 'name' | 'texture' | 'color'>
  className?: string
  glow?: boolean
  style?: CSSProperties
}

/**
 * A lightweight CSS rendering of a planet using the same NASA-derived texture
 * as the 3D scene. Used in lists and navigation where a canvas would be wasteful.
 */
export function PlanetDisc({ planet, className, glow = true, style }: PlanetDiscProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('relative aspect-square shrink-0 overflow-hidden rounded-full', className)}
      style={{
        backgroundImage: `url(${planet.texture})`,
        backgroundSize: '200% 100%',
        backgroundPosition: 'center',
        filter: 'saturate(1.1) brightness(1.08)',
        boxShadow: glow
          ? `inset -18px -14px 34px rgba(0,0,0,0.92), inset 10px 8px 24px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.07), 0 0 45px -6px ${hexToRgba(planet.color, 0.5)}`
          : 'inset -18px -14px 34px rgba(0,0,0,0.92), inset 0 0 0 1px rgba(255,255,255,0.06)',
        ...style,
      }}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.26), transparent 46%)',
        }}
      />
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 70% 76%, rgba(0,0,0,0.1) 18%, rgba(0,0,0,0.78) 96%)',
        }}
      />
    </div>
  )
}
