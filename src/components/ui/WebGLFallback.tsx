import { cn } from '../../lib/utils'

interface WebGLFallbackProps {
  className?: string
  label?: string
  compact?: boolean
}

export function WebGLFallback({ className, label, compact }: WebGLFallbackProps) {
  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-void px-6 text-center',
        className,
      )}
      role="status"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(35,52,86,0.55), transparent 58%), radial-gradient(circle at 78% 18%, rgba(231,201,154,0.08), transparent 40%)',
        }}
      />
      <div className="relative">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 size-24 rounded-full opacity-80"
          style={{
            backgroundImage: 'url(/textures/2k_earth_daymap.jpg)',
            backgroundSize: 'auto 100%',
            boxShadow:
              'inset -18px -12px 36px rgba(0,0,0,0.92), 0 0 70px -8px rgba(110,168,230,0.5)',
          }}
        />
        <p className="eyebrow mb-4">Signal interrupted</p>
        <h2 className="display max-w-md text-3xl text-starlight md:text-4xl">
          This view needs WebGL
        </h2>
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-mist">
          {label ? `The ${label} could not be rendered. ` : ''}
          WebGL is disabled or unsupported in this browser. Every planet&apos;s scientific
          record is still available as text.
        </p>
        {!compact && (
          <a
            href="/planets/earth"
            className="mt-7 inline-flex items-center gap-2 border-b border-starlight/20 pb-1 text-xs uppercase tracking-[0.2em] text-solar transition-colors hover:border-solar"
          >
            Browse planet records
          </a>
        )}
      </div>
    </div>
  )
}
