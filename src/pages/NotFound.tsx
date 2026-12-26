import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '../components/ui/Button'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Lost in space — COSMOS'
    return () => {
      document.title = 'COSMOS — Explore the Unknown'
    }
  }, [])

  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(40,58,94,0.45), transparent 60%)',
        }}
      />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute select-none text-[34vw] font-medium leading-none tracking-[-0.08em] text-starlight/[0.035]"
      >
        404
      </p>
      <div className="relative">
        <p className="eyebrow mb-6">404 · Signal lost</p>
        <h1 className="display text-[clamp(3rem,8vw,6.5rem)]">
          Off the <span className="serif-accent text-solar">map</span>
        </h1>
        <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-mist">
          This orbit does not exist. The page may have drifted beyond the heliopause — or it
          never left the launch pad.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className={buttonVariants({ size: 'lg' })}>
            Return home
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            to="/solar-system"
            className={buttonVariants({ size: 'lg', variant: 'outline' })}
          >
            Open the explorer
          </Link>
        </div>
      </div>
    </div>
  )
}
