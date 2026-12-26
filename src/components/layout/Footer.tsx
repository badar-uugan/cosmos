import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { planets, sources } from '../../data/planets'

const exploreLinks = [
  { label: 'Solar System', to: '/solar-system' },
  { label: 'Planet Files', to: '/planets/earth' },
  { label: 'Compare Worlds', to: '/compare' },
  { label: 'The Galaxy', to: '/galaxy' },
]

const featuredPlanets = ['earth', 'mars', 'jupiter', 'saturn']

export function Footer() {
  const scrollToTop = () => {
    const html = document.documentElement
    const previous = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    html.style.scrollBehavior = previous
  }

  return (
    <footer className="relative overflow-hidden border-t border-starlight/10 bg-midnight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-solar/30 to-transparent"
      />
      <div className="container-x pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <p className="eyebrow mb-6">COSMOS · Est. 2026</p>
            <p className="display max-w-sm text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.02]">
              A field guide to the <span className="serif-accent text-solar">universe</span> we
              can see.
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
              Built as an independent, interactive science atlas. Every figure is sourced;
              every world is rendered in real time.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-starlight"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Planet files</p>
            <ul className="space-y-3">
              {featuredPlanets.map((id) => {
                const planet = planets.find((item) => item.id === id)
                if (!planet) return null
                return (
                  <li key={id}>
                    <Link
                      to={`/planets/${id}`}
                      className="text-sm text-mist transition-colors hover:text-starlight"
                    >
                      {planet.name}
                    </Link>
                  </li>
                )
              })}
              <li>
                <Link
                  to="/solar-system"
                  className="text-sm text-dim transition-colors hover:text-starlight"
                >
                  All eight worlds →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Sources & credits</p>
            <ul className="space-y-3">
              {sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-2 text-sm leading-snug text-mist transition-colors hover:text-starlight"
                  >
                    <span>{source.label}</span>
                    <ArrowUpRight className="mt-0.5 size-3 shrink-0 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-8 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-dim transition-colors hover:text-solar"
            >
              <ArrowUp className="size-3.5" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-starlight/10 pt-6 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
            © 2026 COSMOS. An independent atlas.
          </p>
          <p className="max-w-md text-[0.65rem] leading-relaxed text-dim">
            Orbital distances and planet sizes in the 3D scenes are compressed for
            legibility. Physical data is rounded and illustrative of current NASA figures.
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2"
      >
        <p className="translate-y-[0.18em] text-center text-[19vw] font-medium leading-[0.72] tracking-[-0.06em] text-starlight/[0.045]">
          COSMOS
        </p>
      </div>
    </footer>
  )
}
