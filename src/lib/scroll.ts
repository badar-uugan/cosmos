import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Mutable scroll signals read inside useFrame without triggering React renders. */
export const heroScroll = { value: 0 }
export const galaxyScroll = { value: 0 }

export { gsap, ScrollTrigger }
