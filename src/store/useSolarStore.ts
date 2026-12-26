import { create } from 'zustand'
import type { PlanetId } from '../data/planets'

interface SolarState {
  playing: boolean
  speed: number
  showOrbits: boolean
  selected: PlanetId | null
  resetToken: number
  togglePlaying: () => void
  setSpeed: (speed: number) => void
  toggleOrbits: () => void
  select: (id: PlanetId | null) => void
  reset: () => void
}

export const useSolarStore = create<SolarState>((set) => ({
  playing: true,
  speed: 1,
  showOrbits: true,
  selected: null,
  resetToken: 0,
  togglePlaying: () => set((state) => ({ playing: !state.playing })),
  setSpeed: (speed) => set({ speed }),
  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
  select: (selected) => set({ selected }),
  reset: () =>
    set((state) => ({ selected: null, resetToken: state.resetToken + 1 })),
}))
