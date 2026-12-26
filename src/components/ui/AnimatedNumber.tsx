import { useEffect, useRef } from 'react'
import { formatNumber } from '../../lib/utils'
import { gsap } from '../../lib/scroll'

interface AnimatedNumberProps {
  value: number
  decimals?: number
  duration?: number
  className?: string
  suffix?: string
  format?: (value: number) => string
}

export function AnimatedNumber({
  value,
  decimals = 0,
  duration = 1.1,
  className,
  suffix,
  format,
}: AnimatedNumberProps) {
  const render = (input: number) =>
    format ? format(input) : `${formatNumber(input, decimals)}${suffix ?? ''}`
  const ref = useRef<HTMLSpanElement>(null)
  const previous = useRef(value)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = previous.current
    previous.current = value

    if (reduced) {
      node.textContent = render(value)
      return
    }

    const proxy = { current: from }
    const tween = gsap.to(proxy, {
      current: value,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        node.textContent = render(proxy.current)
      },
    })
    return () => {
      tween.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals, duration, suffix])

  return (
    <span ref={ref} className={className}>
      {render(value)}
    </span>
  )
}
