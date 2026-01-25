import React, { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import { isIOS } from '../../utils/ios'

type Canvas3DProps = {
  children: React.ReactNode
  className?: string
}

/**
 * Mobile-optimized R3F Canvas wrapper
 * - Caps DPR on mobile/iOS to reduce GPU load
 * - Uses "demand" frameloop to save battery when idle
 * - Suspense fallback keeps UI responsive
 */
export function Canvas3D({ children, className }: Canvas3DProps) {
  const dpr = useMemo(() => {
    const base = Math.min(window.devicePixelRatio || 1, 2)
    // iOS devices can overheat with high DPR in WebGL
    return isIOS() ? Math.min(base, 1.5) : base
  }, [])

  return (
    <div className={className}>
      <Canvas
        dpr={dpr}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 6], fov: 50 }}
        frameloop="demand"
     >
        {/* Reduce DPR adaptively under load */}
        <AdaptiveDpr pixelated />

        <Suspense fallback={null}>
          {children}
          {/* Preload all lazy assets */}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default Canvas3D
