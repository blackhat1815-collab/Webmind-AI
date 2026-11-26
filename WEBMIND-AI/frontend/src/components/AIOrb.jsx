import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Sphere, Stars } from '@react-three/drei'
import { Suspense } from 'react'

function Orb() {
  return <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.7}>
    <Sphere args={[1.12, 64, 64]} scale={1.2}>
      <MeshDistortMaterial color="#7561ff" emissive="#3420a0" emissiveIntensity={1.4}
        roughness={0.16} metalness={0.55} distort={0.32} speed={2.2} />
    </Sphere>
  </Float>
}
export default function AIOrb() {
  return <div className="orb-wrap">
    <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 3]} intensity={30} color="#22d3ee" />
      <pointLight position={[-3, -2, 1]} intensity={24} color="#8b5cf6" />
      <Suspense fallback={null}><Stars radius={40} depth={25} count={900} factor={3} fade /><Orb /></Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  </div>
}
