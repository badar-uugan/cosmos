import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { PageTransition } from './components/layout/PageTransition'

const Home = lazy(() => import('./pages/Home'))
const SolarSystem = lazy(() => import('./pages/SolarSystem'))
const PlanetDetail = lazy(() => import('./pages/PlanetDetail'))
const Compare = lazy(() => import('./pages/Compare'))
const Galaxy = lazy(() => import('./pages/Galaxy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-void">
      <div className="flex flex-col items-center gap-6">
        <div className="relative size-14" aria-hidden="true">
          <span className="absolute inset-0 rounded-full border border-starlight/10" />
          <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-solar [animation-duration:1.7s]" />
          <span className="absolute inset-[32%] rounded-full bg-solar/80 blur-[1px]" />
        </div>
        <p className="eyebrow" role="status">
          Charting the route
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="noise-overlay min-h-screen bg-void">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-starlight px-4 py-2 text-xs font-medium text-void transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Suspense fallback={<RouteFallback />}>
          <PageTransition>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/solar-system" element={<SolarSystem />} />
              <Route path="/planets/:planetId" element={<PlanetDetail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/galaxy" element={<Galaxy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
