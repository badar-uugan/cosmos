import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { GalaxyScene } from '../components/three/GalaxyScene'
import { SceneCanvas } from '../components/ui/SceneCanvas'
import { Reveal } from '../components/ui/Reveal'
import { buttonVariants } from '../components/ui/Button'
import { galaxyChapters, galaxyHero } from '../data/galaxy'
import { useReducedMotion } from '../lib/hooks'
import { galaxyScroll, gsap, ScrollTrigger } from '../lib/scroll'
import { cn } from '../lib/utils'

const chapters = [
  { id: 'galaxy-hero', label: 'Milky Way' },
  ...galaxyChapters.map((chapter) => ({ id: chapter.id, label: chapter.eyebrow })),
]

export default function Galaxy() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    document.title = 'The Milky Way — COSMOS'
    return () => {
      document.title = 'COSMOS — Explore the Unknown'
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        galaxyScroll.value = self.progress
      },
    })

    const panels = Array.from(
      container.querySelectorAll<HTMLElement>('[data-chapter-panel]'),
    )
    if (reduced) {
      gsap.set(panels, { opacity: 1, y: 0 })
    }
    const tweens = reduced
      ? []
      : panels.map((panel) =>
          gsap.fromTo(
            panel,
            { opacity: 0, y: 46 },
            {
              opacity: 1,
              y: 0,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 78%',
                once: true,
              },
            },
          ),
        )

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>('[data-galaxy-chapter]'),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = sections.indexOf(entry.target as HTMLElement)
          if (index >= 0) setActive(index)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250)

    return () => {
      trigger.kill()
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill()
        tween.kill()
      })
      observer.disconnect()
      window.clearTimeout(refresh)
      galaxyScroll.value = 0
    }
  }, [reduced])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div ref={containerRef} className="relative">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-void">
        <SceneCanvas
          label="the Milky Way"
          cameraPosition={[0, 8, 30]}
          fov={50}
          far={400}
        >
          <GalaxyScene />
        </SceneCanvas>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void/95 via-void/45 to-transparent md:from-void/90 md:via-void/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void/80 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 top-24 z-10">
          <div className="container-x flex items-center justify-between">
            <p className="eyebrow flex items-center gap-3">
              <span className="size-1 rounded-full bg-solar" />
              Galaxy exploration · Milky Way
            </p>
            <p className="hidden font-mono text-[0.55rem] uppercase tracking-[0.2em] text-dim sm:block">
              Procedural render
            </p>
          </div>
        </div>

        <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
          <nav aria-label="Galaxy chapters" className="flex flex-col items-end gap-4">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goTo(chapter.id)}
                aria-current={active === index ? 'true' : undefined}
                className="group flex items-center gap-3"
              >
                <span
                  className={cn(
                    'text-[0.55rem] uppercase tracking-[0.18em] transition-all duration-300',
                    active === index
                      ? 'text-starlight'
                      : 'text-dim opacity-0 group-hover:opacity-100',
                  )}
                >
                  {chapter.label}
                </span>
                <span
                  className={cn(
                    'h-px transition-all duration-500',
                    active === index
                      ? 'w-8 bg-solar'
                      : 'w-4 bg-starlight/30 group-hover:w-6',
                  )}
                />
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="relative -mt-[100svh]">
        <section
          id="galaxy-hero"
          data-galaxy-chapter
          className="flex min-h-[100svh] items-center pb-24 pt-28"
        >
          <div className="container-x">
            <div className="max-w-2xl">
              <Reveal>
                <p className="eyebrow mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-solar/60" />
                  {galaxyHero.eyebrow}
                </p>
                <h1 className="display text-[clamp(3.4rem,8.4vw,8rem)]">
                  {galaxyHero.title}
                  <br />
                  <span className="serif-accent text-solar">{galaxyHero.accent}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-md text-pretty text-sm leading-relaxed text-mist md:text-base">
                  {galaxyHero.body}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-t border-starlight/10 pt-6">
                  {galaxyHero.facts.map((fact) => (
                    <div key={fact.label}>
                      <dd className="display text-2xl text-starlight md:text-3xl">
                        {fact.value}
                      </dd>
                      <dt className="mt-1 max-w-[9rem] text-[0.55rem] uppercase leading-relaxed tracking-[0.16em] text-dim">
                        {fact.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 flex items-center gap-4">
                  <span className="scroll-cue" aria-hidden="true" />
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-dim">
                    Scroll to leave the solar system
                  </span>
                  <ArrowDown className="size-3 text-dim" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {galaxyChapters.map((chapter) => (
          <section
            key={chapter.id}
            id={chapter.id}
            data-galaxy-chapter
            className="flex min-h-[100svh] items-center py-24"
          >
            <div className="container-x">
              <div
                className={cn(
                  'flex',
                  chapter.align === 'right' ? 'justify-end' : 'justify-start',
                )}
              >
                <div
                  data-chapter-panel
                  className="glass w-full max-w-[29rem] rounded-[1.5rem] p-6 md:p-8"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="eyebrow text-[0.55rem]">{chapter.eyebrow}</p>
                    <span className="font-mono text-[0.55rem] tracking-[0.2em] text-dim">
                      {chapter.index} / 04
                    </span>
                  </div>
                  <h2 className="display mt-5 text-[clamp(2.2rem,3.6vw,3.3rem)]">
                    {chapter.title}
                    <br />
                    <span className="serif-accent text-solar">{chapter.accent}</span>
                  </h2>
                  <p className="mt-5 text-pretty text-sm leading-relaxed text-mist">
                    {chapter.body}
                  </p>
                  <dl className="mt-6 space-y-0">
                    {chapter.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-baseline justify-between gap-5 border-t border-starlight/10 py-3"
                      >
                        <dt className="text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-dim">
                          {fact.label}
                        </dt>
                        <dd className="whitespace-nowrap font-mono text-[0.68rem] text-starlight">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {chapter.id === 'black-holes' && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      <Link
                        to="/solar-system"
                        className={buttonVariants({ variant: 'primary', size: 'sm' })}
                      >
                        Return to the solar system
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                      <Link
                        to="/compare"
                        className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                      >
                        Compare worlds
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
