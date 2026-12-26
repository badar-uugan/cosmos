import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from '../../lib/hooks'
import { gsap, ScrollTrigger } from '../../lib/scroll'

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const html = document.documentElement
    const previous = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    html.style.scrollBehavior = previous

    if (!ref.current) return
    if (reduced) {
      gsap.set(ref.current, { opacity: 1 })
      return
    }

    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out', clearProps: 'opacity' },
    )
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 160)

    return () => {
      tween.kill()
      window.clearTimeout(timer)
    }
  }, [pathname, reduced])

  return <div ref={ref}>{children}</div>
}
