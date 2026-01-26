import { useRef, memo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Color, PointLight, Mesh, MeshStandardMaterial } from 'three'
import type { MeshProps } from '@react-three/fiber'
import { isIOS, isiPhone } from '../../utils/ios'

/**
 * Оптимизированная 3D hero сцена
 * - Упрощённое освещение на iOS (1-2 источников вместо 3)
 * - Кэширование значений для мобильных
 * - Low-poly геометрия для мобильных
 * - Интерактивность отключена на iPhone для экономии ресурсов
 */
function HeroSceneComponent() {
  const meshRef = useRef<Mesh>(null)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  const { pointer } = useThree()
  
  // Reduce interactive features on iOS
  const enableInteractiveLight = !isiPhone()
  const isIOSDevice = isIOS()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t / 3) * 0.15
      meshRef.current.rotation.y += 0.005
      meshRef.current.position.y = Math.sin(t / 2) * 0.3
    }

    // Interactive lights following pointer only on high-end devices
    if (enableInteractiveLight && light1Ref.current && light2Ref.current) {
      light1Ref.current.position.x = pointer.x * 5
      light1Ref.current.position.y = pointer.y * 5
      light2Ref.current.position.x = -pointer.x * 3
      light2Ref.current.position.y = -pointer.y * 3
    }
  })

  const ambientIntensity = isIOSDevice ? 0.4 : 0.5
  const directionalIntensity = isIOSDevice ? 0.2 : 0.4
  const geometryDetail = isiPhone() ? 3 : 4 // Lower poly on iPhone
  const decSecondarySpheres = !isiPhone() // Disable secondary spheres on iPhone

  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={ambientIntensity} color="#ffffff" />
      
      {/* Main point light */}
      <pointLight 
        ref={light1Ref}
        position={[5, 5, 5]} 
        intensity={isIOSDevice ? 0.6 : 0.8} 
        color="#3b82f6"
        distance={100}
      />
      
      {/* Secondary point light - only on capable devices */}
      {!isiPhone() && (
        <pointLight 
          ref={light2Ref}
          position={[-5, -3, -5]} 
          intensity={0.6} 
          color="#8b5cf6"
          distance={100}
        />
      )}

      {/* Directional light for depth */}
      <directionalLight position={[0, 10, 5]} intensity={directionalIntensity} color="#ffffff" />

      {/* Background */}
      <color attach="background" args={[new Color('#f0f9ff')]} />

      <Float 
        speed={isIOSDevice ? 0.5 : 0.8} 
        rotationIntensity={isIOSDevice ? 0.2 : 0.3} 
        floatIntensity={isIOSDevice ? 0.2 : 0.4}
        floatingRange={[-0.1, 0.1]}
      >
        <mesh ref={meshRef} castShadow receiveShadow>
          <icosahedronGeometry args={[1.5, geometryDetail] as [number, number]} />
          <meshStandardMaterial 
            color="#3b82f6"
            metalness={0.6}
            roughness={0.3}
            emissive="#1e40af"
            emissiveIntensity={0.1}
          />
        </mesh>
      </Float>

      {/* Decorative secondary sphere - disabled on iPhone */}
      {decSecondarySpheres && (
        <mesh position={[2, 1.5, -2] as [number, number, number]} scale={0.6}>
          <icosahedronGeometry args={[1, 3] as [number, number]} />
          <meshStandardMaterial 
            color="#8b5cf6"
            metalness={0.5}
            roughness={0.4}
            emissive="#6d28d9"
            emissiveIntensity={0.05}
          />
        </mesh>
      )}
    </>
  )
}

export const HeroScene = memo(HeroSceneComponent)
export default HeroScene
