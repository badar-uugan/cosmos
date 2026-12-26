import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '../components/ui/Button'
import { PlanetDisc } from '../components/ui/PlanetDisc'
import { Reveal } from '../components/ui/Reveal'
import { SceneCanvas } from '../components/ui/SceneCanvas'
import { EarthHero } from '../components/three/EarthHero'
import { planets, totalKnownMoons } from '../data/planets'
import { useReducedMotion } from '../lib/hooks'
import { gsap, heroScroll, ScrollTrigger } from '../lib/scroll'
import { cn } from '../lib/utils'

function UtcClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span className="tabular-nums">
      {now.toISOString().slice(11, 19)} UTC
    </span>
  )
}

const stats = [
  { value: '08', label: 'Planets in orbit' },
  { value: '01', label: 'Star holding it all' },
  { value: String(totalKnownMoons), label: 'Known moons' },
  { value: '∞', label: 'Things still unseen' },
]

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const hero = heroRef.current
    const copy = copyRef.current
    if (!hero) return

    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        heroScroll.value = self.progress
      },
    })

    let tween: ReturnType<typeof gsap.to> | undefined
    if (!reduced && copy) {
      tween = gsap.to(copy, {
        opacity: 0,
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '65% top',
          scrub: true,
        },
      })
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200)

    return () => {
      trigger.kill()
      tween?.scrollTrigger?.kill()
      tween?.kill()
      window.clearTimeout(refresh)
      heroScroll.value = 0
    }
  }, [reduced])

  const jupiter = planets.find((planet) => planet.id === 'jupiter')!
  const earth = planets.find((planet) => planet.id === 'earth')!

  return (
    <div>
      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[660px] w-full overflow-hidden"
      >
        <div className="absolute inset-0">
          <SceneCanvas
            label="Earth"
            cameraPosition={[0, 0.15, 8.9]}
            fov={36}
            far={300}
          >
            <EarthHero />
          </SceneCanvas>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void/70 md:bg-gradient-to-r md:from-void md:via-void/45 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent"
        />

        <div className="container-x relative z-10 flex h-full flex-col justify-between pb-8 pt-28 md:justify-center md:pb-20 md:pt-24">
          <div ref={copyRef} className="pointer-events-none max-w-[44rem]">
            <div className="animate-fade-up flex items-center gap-3">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-solar opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-solar" />
              </span>
              <span className="eyebrow">An interactive atlas of the solar system</span>
            </div>

            <h1
              className="display mt-7 text-[clamp(3.6rem,8.8vw,8.5rem)] text-starlight"
              style={{ animation: 'fade-up 1.1s cubic-bezier(0.22,1,0.36,1) 0.08s both' }}
            >
              Explore the
              <br />
              <span className="serif-accent pr-2 text-solar-bright">Unknown</span>
            </h1>

            <p
              className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-mist md:text-base"
              style={{ animation: 'fade-up 1.1s cubic-bezier(0.22,1,0.36,1) 0.22s both' }}
            >
              Eight worlds, one star, and a galaxy of stories. Move through real NASA data,
              rendered as a living, breathing system.
            </p>

            <div
              className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
              style={{ animation: 'fade-up 1.1s cubic-bezier(0.22,1,0.36,1) 0.34s both' }}
            >
              <Link to="/solar-system" className={buttonVariants({ size: 'lg' })}>
                Explore universe
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </Link>
              <a
                href="#featured"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                Featured planets
                <ArrowDown className="size-4" />
              </a>
            </div>
          </div>

          <div className="hidden items-end justify-between md:flex">
            <div className="flex items-center gap-4">
              <span className="scroll-cue" aria-hidden="true" />
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-dim">
                Scroll to drift
              </span>
            </div>
            <div className="flex items-center gap-8 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
              <span className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-solar" />
                Earth · Sol III
              </span>
              <span>
                <UtcClock />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-starlight/8 py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-solar/60" />
                01 — The atlas
              </p>
            </Reveal>

            <div>
              <Reveal>
                <h2 className="display max-w-3xl text-[clamp(2.4rem,5.2vw,5rem)] text-balance">
                  A quiet atlas of{' '}
                  <span className="serif-accent text-solar">everything</span> above us.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-mist md:text-lg">
                  COSMOS is a place to look up. Spin a planet, weigh a world against another,
                  or drift out past the heliopause. The numbers come from NASA. The sense of
                  scale is yours to discover.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-starlight/10 pt-8 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="display text-4xl text-starlight md:text-5xl">
                        {stat.value}
                      </dd>
                      <p className="mt-2 text-[0.65rem] uppercase tracking-[0.16em] text-dim">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="scroll-mt-20 border-t border-starlight/8 py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-solar/60" />
                02 — Featured worlds
              </p>
              <h2 className="display text-[clamp(2.5rem,5.4vw,4.9rem)]">
                Eight worlds,
                <br />
                <span className="serif-accent text-mist">one star.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="md:pb-2">
              <p className="max-w-xs text-sm leading-relaxed text-mist">
                Four rocky worlds, two gas giants and two ice giants — every one of them
                rendered from real surface maps.
              </p>
              <Link
                to="/solar-system"
                className="mt-5 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.2em] text-solar transition-colors hover:text-solar-bright"
              >
                Open the explorer
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>

          <div>
            {planets.map((planet) => (
              <Link
                key={planet.id}
                to={`/planets/${planet.id}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-starlight/10 py-5 transition-colors duration-500 hover:bg-starlight/[0.025] md:grid-cols-[3rem_5.5rem_1fr_17rem_auto] md:gap-8 md:py-7"
              >
                <span className="hidden font-mono text-[0.6rem] tracking-[0.2em] text-dim md:block">
                  {planet.numeral}
                </span>
                <PlanetDisc
                  planet={planet}
                  className="size-11 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 md:size-14"
                />
                <div className="min-w-0">
                  <h3 className="display text-[1.75rem] leading-none transition-colors duration-500 group-hover:text-solar-bright md:text-[2.8rem]">
                    {planet.name}
                  </h3>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.18em] text-dim md:hidden">
                    {planet.type} · {planet.distanceLabel}
                  </p>
                </div>
                <p className="hidden max-w-[17rem] text-sm leading-relaxed text-mist md:block">
                  <span className="text-starlight">{planet.tagline}.</span>{' '}
                  {planet.type} · {planet.distanceLabel}
                </p>
                <span className="flex items-center gap-3 text-dim">
                  <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] lg:block">
                    View file
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-full border border-starlight/10 transition-all duration-500 group-hover:border-solar/40 group-hover:bg-solar group-hover:text-void">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </Link>
            ))}
            <div className="border-t border-starlight/10" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-starlight/8 py-24 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 75% 50%, rgba(60,78,120,0.28), transparent 55%)',
          }}
        />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-solar/60" />
                03 — The scale of things
              </p>
              <h2 className="display max-w-lg text-[clamp(2.4rem,4.6vw,4.4rem)]">
                Jupiter could swallow{' '}
                <span className="serif-accent text-solar">1,321 Earths.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-pretty leading-relaxed text-mist">
                Numbers on a page flatten the solar system. Put two worlds side by side, at
                true relative scale, and the gap between a rocky planet and a gas giant
                becomes something you can feel.
              </p>
              <Link to="/compare" className={cn(buttonVariants({ variant: 'outline' }), 'mt-8')}>
                Compare any two worlds
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative mx-auto aspect-square w-full max-w-[27rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-starlight/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[9%] rounded-full border border-starlight/[0.06]"
              />
              <PlanetDisc
                planet={jupiter}
                className="absolute right-[4%] top-1/2 size-[78%] -translate-y-1/2"
              />
              <PlanetDisc
                planet={earth}
                className="absolute bottom-[12%] left-[3%] size-[9%]"
              />
              <div className="absolute bottom-[9%] left-[14%] flex items-center gap-2">
                <span className="h-px w-6 bg-starlight/30" />
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mist">
                  Earth
                </span>
              </div>
              <div className="absolute right-[6%] top-[8%] flex items-center gap-2">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mist">
                  Jupiter
                </span>
                <span className="h-px w-6 bg-starlight/30" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative flex min-h-[82svh] items-end overflow-hidden border-t border-starlight/8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-85"
          style={{
            backgroundImage: "url('/textures/milkyway.jpg')",
            filter: 'brightness(2.3) contrast(1.08) saturate(1.15)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-void/65"
        />
        <div className="container-x relative z-10 pb-16 pt-40 md:pb-24">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-solar/60" />
              04 — Beyond the solar system
            </p>
            <h2 className="display max-w-3xl text-[clamp(2.6rem,6vw,5.6rem)] text-balance">
              The galaxy is a place,
              <br />
              <span className="serif-accent text-solar">not a backdrop.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <p className="max-w-md text-pretty leading-relaxed text-mist">
                Our Sun is one of roughly 200 billion stars in the Milky Way, itself one
                galaxy among hundreds of billions. Step outside the planetary neighbourhood
                and keep going.
              </p>
              <Link to="/galaxy" className={buttonVariants({ size: 'lg', variant: 'glass' })}>
                Enter the galaxy
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-starlight/8 py-28 md:py-40">
        <div className="container-x flex flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow mb-8">There is no edge, only a horizon</p>
            <h2 className="display max-w-4xl text-[clamp(2.7rem,7vw,6.4rem)] text-balance">
              Choose a world.
              <br />
              <span className="serif-accent text-solar">Start anywhere.</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link to="/solar-system" className={buttonVariants({ size: 'lg' })}>
                Explore universe
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/planets/earth"
                className={buttonVariants({ size: 'lg', variant: 'ghost' })}
              >
                Read Earth&apos;s file
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
