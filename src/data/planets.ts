/**
 * Scientific data in this file is compiled from NASA's Planetary Fact Sheet
 * (nssdc.gsfc.nasa.gov/planetary/factsheet) and NASA Solar System Exploration.
 * Values are rounded for readability. Visual radii and orbital radii in the 3D
 * scenes are deliberately compressed — see `sceneRadius` / `orbitRadius`.
 */

export type PlanetType = 'Terrestrial' | 'Gas giant' | 'Ice giant'

export interface Planet {
  id: PlanetId
  name: string
  numeral: string
  designation: string
  type: PlanetType
  tagline: string
  description: string
  texture: string
  color: string
  accent: string
  radiusEarth: number
  diameterKm: number
  diameterLabel: string
  massKg: number
  massEarth: number
  massLabel: string
  gravity: number
  gravityLabel: string
  tempC: number
  tempLabel: string
  orbitDays: number
  orbitLabel: string
  rotationHours: number
  rotationLabel: string
  distanceMkm: number
  distanceLabel: string
  au: number
  moons: number
  moonsLabel: string
  facts: string[]
  /** Compressed visual radius (Earth radius = 1) used only in the 3D scenes. */
  sceneRadius: number
  /** Compressed orbital radius in scene units — not a real distance. */
  orbitRadius: number
  /** Relative angular speed used by the simulation. */
  orbitSpeed: number
  initialAngle: number
  axialTilt: number
  atmosphere?: string
  clouds?: string
  night?: string
  ring?: 'saturn' | 'uranus'
}

export type PlanetId =
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'

export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    numeral: 'I',
    designation: 'Sol I',
    type: 'Terrestrial',
    tagline: 'The swiftest world',
    description:
      'A cratered, airless world of extremes, Mercury races around the Sun in just 88 days. With almost no atmosphere to hold heat, its surface swings from scorching day to cryogenic night.',
    texture: '/textures/2k_mercury.jpg',
    color: '#9c9187',
    accent: '#c9b8a4',
    radiusEarth: 0.383,
    diameterKm: 4879,
    diameterLabel: '4,879 km',
    massKg: 3.3011e23,
    massEarth: 0.055,
    massLabel: '3.30 × 10²³ kg',
    gravity: 3.7,
    gravityLabel: '3.7 m/s²',
    tempC: 167,
    tempLabel: '167 °C average',
    orbitDays: 88,
    orbitLabel: '88 days',
    rotationHours: 1407.6,
    rotationLabel: '58.6 days',
    distanceMkm: 57.9,
    distanceLabel: '57.9 million km',
    au: 0.39,
    moons: 0,
    moonsLabel: 'None',
    facts: [
      'A single solar day on Mercury lasts 176 Earth days — twice as long as its year.',
      'Water ice survives in permanently shadowed craters at the poles, despite daytime heat of 430 °C.',
      'Mercury is shrinking. As its iron core cools, the crust contracts and forms enormous cliffs called scarps.',
    ],
    sceneRadius: 0.2,
    orbitRadius: 5.2,
    orbitSpeed: 0.52,
    initialAngle: 0.6,
    axialTilt: 0.03,
  },
  {
    id: 'venus',
    name: 'Venus',
    numeral: 'II',
    designation: 'Sol II',
    type: 'Terrestrial',
    tagline: "Earth's hidden twin",
    description:
      'Nearly Earth-sized but utterly hostile, Venus is wrapped in a crushing carbon-dioxide atmosphere and clouds of sulfuric acid. A runaway greenhouse effect makes it the hottest planet in the solar system.',
    texture: '/textures/2k_venus_atmosphere.jpg',
    color: '#d9b982',
    accent: '#ecd6a6',
    radiusEarth: 0.949,
    diameterKm: 12104,
    diameterLabel: '12,104 km',
    massKg: 4.8675e24,
    massEarth: 0.815,
    massLabel: '4.87 × 10²⁴ kg',
    gravity: 8.87,
    gravityLabel: '8.87 m/s²',
    tempC: 464,
    tempLabel: '464 °C average',
    orbitDays: 224.7,
    orbitLabel: '224.7 days',
    rotationHours: -5832.5,
    rotationLabel: '243 days · retrograde',
    distanceMkm: 108.2,
    distanceLabel: '108.2 million km',
    au: 0.72,
    moons: 0,
    moonsLabel: 'None',
    facts: [
      'Venus spins backwards. On its surface, the Sun rises in the west and sets in the east.',
      'Surface pressure is 92 times Earth’s — roughly the pressure 900 metres beneath the ocean.',
      'Its clouds are so opaque that the surface was only mapped by radar, beginning with NASA’s Magellan mission.',
    ],
    sceneRadius: 0.42,
    orbitRadius: 6.9,
    orbitSpeed: 0.38,
    initialAngle: 2.1,
    axialTilt: 177.4,
    atmosphere: '#e8cf9a',
  },
  {
    id: 'earth',
    name: 'Earth',
    numeral: 'III',
    designation: 'Sol III',
    type: 'Terrestrial',
    tagline: 'The pale blue dot',
    description:
      'The only world known to host life, Earth is a water world with a protective magnetic field, a breathable atmosphere and a stabilising Moon. From space, its oceans and clouds read as a single blue organism.',
    texture: '/textures/2k_earth_daymap.jpg',
    clouds: '/textures/2k_earth_clouds.jpg',
    night: '/textures/2k_earth_nightmap.jpg',
    color: '#5b8fce',
    accent: '#8fc2ef',
    radiusEarth: 1,
    diameterKm: 12742,
    diameterLabel: '12,742 km',
    massKg: 5.9722e24,
    massEarth: 1,
    massLabel: '5.97 × 10²⁴ kg',
    gravity: 9.807,
    gravityLabel: '9.81 m/s²',
    tempC: 15,
    tempLabel: '15 °C average',
    orbitDays: 365.25,
    orbitLabel: '365.25 days',
    rotationHours: 23.934,
    rotationLabel: '23 h 56 m',
    distanceMkm: 149.6,
    distanceLabel: '149.6 million km',
    au: 1,
    moons: 1,
    moonsLabel: '1 · the Moon',
    facts: [
      'Earth is the only known world with liquid water stable on its surface.',
      'Its magnetic field deflects the solar wind, shaping the magnetosphere that protects the atmosphere.',
      'The Moon stabilises Earth’s axial tilt, keeping the seasons remarkably steady over long timescales.',
    ],
    sceneRadius: 0.45,
    orbitRadius: 8.8,
    orbitSpeed: 0.3,
    initialAngle: 4,
    axialTilt: 23.4,
    atmosphere: '#6ea8e6',
  },
  {
    id: 'mars',
    name: 'Mars',
    numeral: 'IV',
    designation: 'Sol IV',
    type: 'Terrestrial',
    tagline: 'The red frontier',
    description:
      'A cold desert planet with the tallest volcano and deepest canyon in the solar system. Ancient riverbeds and polar ice suggest Mars was once warmer and wetter — a prime target in the search for past life.',
    texture: '/textures/2k_mars.jpg',
    color: '#b5623f',
    accent: '#e09a72',
    radiusEarth: 0.532,
    diameterKm: 6779,
    diameterLabel: '6,779 km',
    massKg: 6.4171e23,
    massEarth: 0.107,
    massLabel: '6.42 × 10²³ kg',
    gravity: 3.71,
    gravityLabel: '3.71 m/s²',
    tempC: -65,
    tempLabel: '−65 °C average',
    orbitDays: 687,
    orbitLabel: '687 days',
    rotationHours: 24.62,
    rotationLabel: '24 h 37 m',
    distanceMkm: 227.9,
    distanceLabel: '227.9 million km',
    au: 1.52,
    moons: 2,
    moonsLabel: '2 · Phobos & Deimos',
    facts: [
      'Olympus Mons rises about 22 km above the surrounding plains — roughly two and a half times the height of Everest.',
      'Valles Marineris stretches over 4,000 km, long enough to span the continental United States.',
      'Mars has seasons like Earth because its axial tilt is 25.2°, only slightly greater than our own.',
    ],
    sceneRadius: 0.28,
    orbitRadius: 10.6,
    orbitSpeed: 0.24,
    initialAngle: 5.3,
    axialTilt: 25.2,
    atmosphere: '#c97f52',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    numeral: 'V',
    designation: 'Sol V',
    type: 'Gas giant',
    tagline: 'King of planets',
    description:
      'A failed star and a planetary shield, Jupiter contains more than twice the mass of all the other planets combined. Its banded clouds, colossal storms and family of moons make it a solar system in miniature.',
    texture: '/textures/2k_jupiter.jpg',
    color: '#c9a97c',
    accent: '#e8d3ae',
    radiusEarth: 11.21,
    diameterKm: 139820,
    diameterLabel: '139,820 km',
    massKg: 1.8982e27,
    massEarth: 317.8,
    massLabel: '1.90 × 10²⁷ kg',
    gravity: 24.79,
    gravityLabel: '24.79 m/s²',
    tempC: -110,
    tempLabel: '−110 °C cloud tops',
    orbitDays: 4332.6,
    orbitLabel: '11.86 years',
    rotationHours: 9.925,
    rotationLabel: '9 h 56 m',
    distanceMkm: 778.5,
    distanceLabel: '778.5 million km',
    au: 5.2,
    moons: 95,
    moonsLabel: '95 confirmed',
    facts: [
      'The Great Red Spot is a storm wider than Earth that has been observed for centuries.',
      'Jupiter’s magnetic field is roughly 20,000 times stronger than Earth’s.',
      'Its moon Ganymede is larger than the planet Mercury and has its own magnetic field.',
    ],
    sceneRadius: 1.45,
    orbitRadius: 14.4,
    orbitSpeed: 0.12,
    initialAngle: 1.4,
    axialTilt: 3.1,
    atmosphere: '#d8c1a0',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    numeral: 'VI',
    designation: 'Sol VI',
    type: 'Gas giant',
    tagline: 'The ringed jewel',
    description:
      'The most photogenic planet, Saturn is a ball of hydrogen and helium encircled by a vast, delicate system of icy rings. Its moon Titan has lakes of liquid methane and a thick nitrogen atmosphere.',
    texture: '/textures/2k_saturn.jpg',
    color: '#d4bd8c',
    accent: '#f0dfb8',
    radiusEarth: 9.45,
    diameterKm: 116460,
    diameterLabel: '116,460 km',
    massKg: 5.6834e26,
    massEarth: 95.2,
    massLabel: '5.68 × 10²⁶ kg',
    gravity: 10.44,
    gravityLabel: '10.44 m/s²',
    tempC: -140,
    tempLabel: '−140 °C cloud tops',
    orbitDays: 10759,
    orbitLabel: '29.46 years',
    rotationHours: 10.7,
    rotationLabel: '10 h 42 m',
    distanceMkm: 1434,
    distanceLabel: '1.43 billion km',
    au: 9.58,
    moons: 274,
    moonsLabel: '274 confirmed',
    facts: [
      'Saturn’s rings are almost entirely water ice, ranging from dust grains to house-sized blocks.',
      'Its average density is lower than water — given a large enough ocean, Saturn would float.',
      'A persistent hexagonal jet stream circles Saturn’s north pole, wider than Earth.',
    ],
    sceneRadius: 1.25,
    orbitRadius: 18.0,
    orbitSpeed: 0.09,
    initialAngle: 3.3,
    axialTilt: 26.7,
    atmosphere: '#e0cda6',
    ring: 'saturn',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    numeral: 'VII',
    designation: 'Sol VII',
    type: 'Ice giant',
    tagline: 'The tilted ice giant',
    description:
      'Knocked onto its side by an ancient collision, Uranus rolls around the Sun with its poles pointing toward it. Beneath a featureless blue-green haze lies a deep ocean of water, ammonia and methane.',
    texture: '/textures/2k_uranus.jpg',
    color: '#93c6cd',
    accent: '#bfe7ea',
    radiusEarth: 4.01,
    diameterKm: 50724,
    diameterLabel: '50,724 km',
    massKg: 8.681e25,
    massEarth: 14.5,
    massLabel: '8.68 × 10²⁵ kg',
    gravity: 8.69,
    gravityLabel: '8.69 m/s²',
    tempC: -195,
    tempLabel: '−195 °C cloud tops',
    orbitDays: 30687,
    orbitLabel: '84.01 years',
    rotationHours: -17.24,
    rotationLabel: '17 h 14 m · retrograde',
    distanceMkm: 2871,
    distanceLabel: '2.87 billion km',
    au: 19.2,
    moons: 28,
    moonsLabel: '28 confirmed',
    facts: [
      'Uranus is tipped 98° on its side, so each pole spends 42 years in sunlight and 42 in darkness.',
      'It was the first planet discovered with a telescope, by William Herschel in 1781.',
      'Methane in its upper atmosphere absorbs red light, giving the planet its blue-green colour.',
    ],
    sceneRadius: 0.7,
    orbitRadius: 21.2,
    orbitSpeed: 0.065,
    initialAngle: 5.9,
    axialTilt: 97.8,
    atmosphere: '#a9e0e6',
    ring: 'uranus',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    numeral: 'VIII',
    designation: 'Sol VIII',
    type: 'Ice giant',
    tagline: 'The windswept frontier',
    description:
      'The most distant planet is a deep blue world of supersonic winds and rapidly shifting storms. Neptune was found through mathematics before anyone pointed a telescope at it, and it still radiates more heat than it receives.',
    texture: '/textures/2k_neptune.jpg',
    color: '#4f6fc4',
    accent: '#8aa6ee',
    radiusEarth: 3.88,
    diameterKm: 49244,
    diameterLabel: '49,244 km',
    massKg: 1.02413e26,
    massEarth: 17.1,
    massLabel: '1.02 × 10²⁶ kg',
    gravity: 11.15,
    gravityLabel: '11.15 m/s²',
    tempC: -200,
    tempLabel: '−200 °C cloud tops',
    orbitDays: 60190,
    orbitLabel: '164.8 years',
    rotationHours: 16.11,
    rotationLabel: '16 h 6 m',
    distanceMkm: 4495,
    distanceLabel: '4.50 billion km',
    au: 30.05,
    moons: 16,
    moonsLabel: '16 confirmed',
    facts: [
      'Neptune was predicted mathematically and then found in 1846, within a degree of its predicted position.',
      'Winds reach about 2,100 km/h — the fastest measured anywhere in the solar system.',
      'Neptune emits roughly 2.6 times more energy than it receives from the Sun, driving its turbulent weather.',
    ],
    sceneRadius: 0.68,
    orbitRadius: 24.0,
    orbitSpeed: 0.05,
    initialAngle: 0.2,
    axialTilt: 28.3,
    atmosphere: '#6d8fe0',
  },
]

export const planetById = (id: string | undefined) =>
  planets.find((planet) => planet.id === id)

export const sun = {
  name: 'Sun',
  designation: 'Sol',
  texture: '/textures/2k_sun.jpg',
  radiusKm: 696340,
  diameterLabel: '1,391,400 km',
  massLabel: '1.989 × 10³⁰ kg',
  gravityLabel: '274 m/s²',
  tempLabel: '5,500 °C surface',
  rotationLabel: '25.4 days at equator',
  type: 'G2V main-sequence star',
  description:
    'The Sun holds 99.86% of the solar system’s mass. In its core, hydrogen fuses into helium, releasing the light and heat that make every world beyond it possible.',
  moonsLabel: '8 planets · 5 dwarf planets',
}

export const totalKnownMoons = planets.reduce((sum, planet) => sum + planet.moons, 0)

export const sources = [
  {
    label: 'NASA Planetary Fact Sheet',
    href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
  },
  {
    label: 'NASA Solar System Exploration',
    href: 'https://science.nasa.gov/solar-system/',
  },
  {
    label: 'Planet textures — Solar System Scope (CC BY 4.0)',
    href: 'https://www.solarsystemscope.com/textures/',
  },
]
