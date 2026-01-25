import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import { Color } from 'three'

/**
 * Lightweight 3D hero scene
 * - Animated torus knot as placeholder (replace with GLTF later)
 * - Gentle float and rotation for premium feel
 * - OrbitControls disabled zoom for UX consistency
 */
export function HeroScene() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!meshRef.current) return
    meshRef.current.rotation.x = Math.sin(t / 2) * 0.2
    meshRef.current.rotation.y += 0.01
  })

  return (
    <>
      {/* Soft lights for glossy look */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-5, -3, -5]} intensity={0.4} />

      {/* Background color */}
      <color attach="background" args={[new Color('#f8fafc')]} />

      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh ref={meshRef} castShadow>
          <torusKnotGeometry args={[1.2, 0.35, 180, 36]} />
          <meshStandardMaterial color="#007AFF" metalness={0.3} roughness={0.35} />
        </mesh>
      </Float>

      {/* Interaction (no zoom for stable hero composition) */}
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={(Math.PI / 3) * 2} />
    </>
  )
}

export default HeroScene
