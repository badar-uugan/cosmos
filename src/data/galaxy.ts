export interface GalaxyChapter {
  id: string
  index: string
  eyebrow: string
  title: string
  accent: string
  body: string
  facts: { value: string; label: string }[]
  align: 'left' | 'right'
}

export const galaxyChapters: GalaxyChapter[] = [
  {
    id: 'galaxies',
    index: '01',
    eyebrow: 'Galaxies',
    title: 'Islands of',
    accent: 'stars.',
    body: 'A galaxy is a gravitationally bound city of stars, gas, dust and dark matter. The observable universe is estimated to hold trillions of them, from delicate spirals to vast, quiet ellipticals.',
    facts: [
      { value: '~2 trillion', label: 'Estimated galaxies in the observable universe' },
      { value: '2.5M ly', label: 'Distance to the Andromeda galaxy' },
      { value: '13.8B yr', label: 'Age of the universe' },
    ],
    align: 'left',
  },
  {
    id: 'nebulae',
    index: '02',
    eyebrow: 'Nebulae',
    title: 'Clouds that',
    accent: 'give birth.',
    body: 'Nebulae are the interstellar workshops where stars are assembled. Dense knots of hydrogen collapse under gravity until fusion ignites, while the radiation of newborn stars carves glowing cavities into the surrounding gas.',
    facts: [
      { value: '1,344 ly', label: 'Distance to the Orion Nebula' },
      { value: 'H + He', label: 'Mostly hydrogen and helium' },
      { value: '3 kinds', label: 'Emission, reflection and dark nebulae' },
    ],
    align: 'right',
  },
  {
    id: 'stars',
    index: '03',
    eyebrow: 'Stars',
    title: 'Fusion,',
    accent: 'written in light.',
    body: 'Every element heavier than helium was forged inside a star or in the violence of its death. Stars are the engines that turn primordial gas into the periodic table — and their light is the only reason we can read the universe at all.',
    facts: [
      { value: '4.24 ly', label: 'Distance to Proxima Centauri' },
      { value: '5,778 K', label: 'Surface temperature of the Sun' },
      { value: '~10M yr', label: 'Lifetime of a massive star' },
    ],
    align: 'left',
  },
  {
    id: 'black-holes',
    index: '04',
    eyebrow: 'Black holes',
    title: 'Where gravity',
    accent: 'wins.',
    body: 'When enough mass falls into a small enough space, nothing — not even light — can escape. The boundary is the event horizon. Around it, infalling matter glows fiercely, making the darkest objects in the universe visible.',
    facts: [
      { value: '4.3M M☉', label: 'Mass of Sagittarius A*, our galactic centre' },
      { value: '2019', label: 'First image of a black hole, M87*' },
      { value: '0 light', label: 'Escapes beyond the event horizon' },
    ],
    align: 'right',
  },
]

export const galaxyHero = {
  eyebrow: 'Beyond the solar system',
  title: 'The Milky',
  accent: 'Way.',
  body: 'One hundred thousand light-years of gas, dust and a few hundred billion stars — and our entire solar system is a single grain inside it. Scroll to leave the neighbourhood behind.',
  facts: [
    { value: '100,000 ly', label: 'Across the galactic disc' },
    { value: '~200B', label: 'Estimated stars' },
    { value: '26,000 ly', label: 'To the galactic centre' },
  ],
}
