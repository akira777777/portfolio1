import React, { Suspense, useMemo, useCallback } from 'react'
import { Canvas, RootState } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import { isIOS, isiPhone } from '../../utils/ios'

type Canvas3DProps = {
  readonly children: React.ReactNode
  readonly className?: string
}

/**
 * Mobile-optimized R3F Canvas wrapper
 * - Caps DPR on mobile/iOS to reduce GPU load
 * - Uses "demand" frameloop with optimized refresh rate
 * - Suspense fallback keeps UI responsive
 * - Adaptive performance based on device capabilities
 */
export function Canvas3D({ children, className }: Readonly<Canvas3DProps>) {
  const dpr = useMemo(() => {
    const base = Math.min(window.devicePixelRatio || 1, 2)
    // iPhone SE/11/12/13: keep 1x, iPhone 14+: allow 1.5x max
    if (isiPhone()) return Math.min(base, 1.3)
    return isIOS() ? Math.min(base, 1.5) : base
  }, [])

  const handleCreated = useCallback((state: RootState) => {
    // Optimize renderer
    state.gl.setPixelRatio(dpr)
    state.gl.setClearColor(0xf0f9ff, 1)
    state.gl.toneMappingExposure = 1.2
    // Disable antialiasing on low-end iOS
    if (isiPhone() && state.gl.capabilities.maxSamples <= 4) {
      (state.gl as any).antialias = false
    }
  }, [dpr])

  return (
    <div className={className}>
      <Canvas
        dpr={dpr}
        gl={{ 
          antialias: !isiPhone(),
          powerPreference: 'high-performance',
          alpha: true,
          stencil: false,
          depth: true,
          precision: 'mediump'
        }}
        camera={{ position: [0, 0, 6], fov: 50 }}
        frameloop="demand"
        onCreated={handleCreated}
        fallback={<div className="w-full h-full bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20" />}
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
