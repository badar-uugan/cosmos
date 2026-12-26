import { Component, Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { cn } from '../../lib/utils'
import { useIsMobile, useReducedMotion } from '../../lib/hooks'
import { getDpr, supportsWebGL } from '../../lib/webgl'
import { WebGLFallback } from './WebGLFallback'

function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

function SceneLoader({
  visible,
  label,
  progress,
}: {
  visible: boolean
  label: string
  progress: number
}) {
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        'absolute inset-0 z-20 flex items-center justify-center bg-void transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(25,38,62,0.5), transparent 55%)',
        }}
      />
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative size-16" aria-hidden="true">
          <span className="absolute inset-0 rounded-full border border-starlight/10" />
          <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-solar [animation-duration:1.8s]" />
          <span className="absolute inset-[31%] rounded-full bg-solar/80 blur-[1px]" />
          <span className="absolute -right-1 top-1/2 size-1 rounded-full bg-starlight" />
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="eyebrow" role="status" aria-live="polite">
            Preparing {label}
          </p>
          <div className="h-px w-44 overflow-hidden bg-starlight/10">
            <span
              className="block h-full bg-solar transition-[width] duration-500 ease-out"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
          <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim">
            {Math.round(progress).toString().padStart(2, '0')}%
          </span>
        </div>
      </div>
    </div>
  )
}

interface SceneErrorBoundaryProps {
  children: ReactNode
  fallback: ReactNode
  onError?: () => void
}

class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error('COSMOS scene error:', error)
    this.props.onError?.()
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

interface SceneCanvasProps {
  children: ReactNode
  label?: string
  className?: string
  cameraPosition?: [number, number, number]
  fov?: number
  near?: number
  far?: number
  dpr?: [number, number]
  fallback?: ReactNode
  overlay?: ReactNode
  onCreated?: () => void
}

export function SceneCanvas({
  children,
  label = 'the scene',
  className,
  cameraPosition = [0, 0, 8],
  fov = 42,
  near = 0.1,
  far = 500,
  dpr,
  fallback,
  overlay,
  onCreated,
}: SceneCanvasProps) {
  const supported = useMemo(() => supportsWebGL(), [])
  const isMobile = useIsMobile()
  const reduced = useReducedMotion()
  const { progress } = useProgress()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [handleReady] = useState(() => () => setReady(true))

  if (!supported || failed) {
    return (
      <div className={cn('relative h-full w-full', className)}>
        {fallback ?? <WebGLFallback label={label} />}
      </div>
    )
  }

  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      <SceneErrorBoundary
        onError={() => setFailed(true)}
        fallback={fallback ?? <WebGLFallback label={label} />}
      >
        <Canvas
          camera={{ position: cameraPosition, fov, near, far }}
          dpr={dpr ?? getDpr(isMobile)}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false,
          }}
          onCreated={({ gl }) => {
            gl.toneMappingExposure = reduced ? 1 : 1.08
            onCreated?.()
          }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <Suspense fallback={null}>
            {children}
            <ReadySignal onReady={handleReady} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
      {overlay}
      <SceneLoader visible={!ready} label={label} progress={progress} />
    </div>
  )
}
