import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { planets } from '../../data/planets'
import { cn } from '../../lib/utils'
import { PlanetDisc } from '../ui/PlanetDisc'

const links = [
  { to: '/solar-system', label: 'Solar System', index: '01' },
  { to: '/planets/earth', label: 'Planet Files', index: '02' },
  { to: '/compare', label: 'Compare', index: '03' },
  { to: '/galaxy', label: 'Galaxy', index: '04' },
]

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg
        viewBox="0 0 32 32"
        className="size-7 text-solar transition-transform duration-700 group-hover:rotate-45"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="5.4" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <ellipse
          cx="16"
          cy="16"
          rx="13"
          ry="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.55"
          transform="rotate(-28 16 16)"
        />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" />
        <circle cx="26.5" cy="10.4" r="1" fill="currentColor" opacity="0.9" />
      </svg>
      <span className="text-[0.78rem] font-medium uppercase tracking-[0.46em] text-starlight">
        Cosmos
      </span>
    </span>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled || open
            ? 'border-b border-starlight/[0.07] bg-void/70 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-void/70 to-transparent',
        )}
      >
        <div className="container-x flex h-[4.75rem] items-center justify-between">
          <Link to="/" aria-label="COSMOS home" className="group relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 whitespace-nowrap lg:flex xl:gap-9">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'group relative whitespace-nowrap py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300',
                    isActive ? 'text-starlight' : 'text-mist/70 hover:text-starlight',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-solar transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-60',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/solar-system"
              className="group hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-starlight/15 px-4 text-[0.62rem] uppercase tracking-[0.16em] text-starlight transition-all duration-500 hover:border-starlight/35 hover:bg-starlight/[0.05] sm:flex"
            >
              Launch explorer
              <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex size-10 items-center justify-center rounded-full border border-starlight/12 text-starlight transition-colors hover:bg-starlight/5 lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-void/95 pt-24 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div className="container-x flex flex-1 flex-col overflow-y-auto pb-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'group flex items-baseline justify-between border-b border-starlight/8 py-5 transition-colors',
                    isActive ? 'text-starlight' : 'text-mist',
                  )
                }
                style={{
                  transitionDelay: open ? `${index * 45 + 80}ms` : '0ms',
                }}
              >
                <span className="display text-[2.35rem]">{link.label}</span>
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim">
                  {link.index}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-10">
            <p className="eyebrow mb-4">Eight worlds</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {planets.map((planet) => (
                <Link
                  key={planet.id}
                  to={`/planets/${planet.id}`}
                  className="flex items-center gap-3 rounded-full py-1.5 text-sm text-mist transition-colors hover:text-starlight"
                >
                  <PlanetDisc planet={planet} className="size-7" glow={false} />
                  {planet.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-10">
            <Link
              to="/solar-system"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-starlight text-xs uppercase tracking-[0.18em] text-void"
            >
              Launch the explorer
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
