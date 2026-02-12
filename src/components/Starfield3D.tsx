import { Canvas } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { Suspense } from 'react';

const FloatingHouse = () => (
  <Float speed={1.2} rotationIntensity={0.2} floatIntensity={1.5}>
    <group scale={0.5}>
      {/* Foundation */}
      <mesh position={[0, -0.75, 0]}>
        <boxGeometry args={[2.6, 0.15, 2]} />
        <meshStandardMaterial color="#fce4ec" />
      </mesh>
      {/* House body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.3, 1.6]} />
        <meshStandardMaterial color="#fff5f5" transparent opacity={0.92} />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 1, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.8, 0.9, 4]} />
        <meshStandardMaterial color="#e11d48" />
      </mesh>
      {/* Chimney */}
      <mesh position={[0.7, 1.2, 0.3]}>
        <boxGeometry args={[0.2, 0.5, 0.2]} />
        <meshStandardMaterial color="#be123c" />
      </mesh>
      {/* Door */}
      <mesh position={[0, -0.3, 0.81]}>
        <boxGeometry args={[0.4, 0.6, 0.02]} />
        <meshStandardMaterial color="#be123c" />
      </mesh>
      {/* Door handle */}
      <mesh position={[0.12, -0.3, 0.83]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
      {/* Windows */}
      <mesh position={[-0.55, 0.15, 0.81]}>
        <boxGeometry args={[0.35, 0.35, 0.02]} />
        <meshStandardMaterial color="#fecdd3" emissive="#fda4af" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.55, 0.15, 0.81]}>
        <boxGeometry args={[0.35, 0.35, 0.02]} />
        <meshStandardMaterial color="#fecdd3" emissive="#fda4af" emissiveIntensity={0.6} />
      </mesh>
      {/* Side windows */}
      <mesh position={[-1.11, 0.15, 0]}>
        <boxGeometry args={[0.02, 0.35, 0.35]} />
        <meshStandardMaterial color="#fecdd3" emissive="#fda4af" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[1.11, 0.15, 0]}>
        <boxGeometry args={[0.02, 0.35, 0.35]} />
        <meshStandardMaterial color="#fecdd3" emissive="#fda4af" emissiveIntensity={0.4} />
      </mesh>
      {/* Steps */}
      <mesh position={[0, -0.7, 1]}>
        <boxGeometry args={[0.6, 0.08, 0.3]} />
        <meshStandardMaterial color="#fce4ec" />
      </mesh>
      {/* Heart on roof */}
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#e11d48" emissive="#e11d48" emissiveIntensity={1} />
      </mesh>
      {/* Garden bushes (left) */}
      <mesh position={[-1.2, -0.55, 0.6]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>
      {/* Garden bushes (right) */}
      <mesh position={[1.2, -0.55, 0.6]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>
      {/* Rose dots on bushes */}
      <mesh position={[-1.15, -0.4, 0.75]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#e11d48" emissive="#e11d48" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-1.25, -0.45, 0.7]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#fb7185" emissive="#fb7185" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[1.15, -0.4, 0.75]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#e11d48" emissive="#e11d48" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[1.25, -0.45, 0.7]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#fb7185" emissive="#fb7185" emissiveIntensity={0.5} />
      </mesh>
      {/* Warm interior glow */}
      <pointLight position={[0, -0.2, 1.2]} color="#e11d48" intensity={4} distance={5} />
      <pointLight position={[0, 0.5, 0]} color="#fda4af" intensity={2} distance={3} />
    </group>
  </Float>
);

const Starfield3D = () => (
  <div className="absolute inset-0">
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#fda4af" />
        <pointLight position={[-10, -5, 5]} intensity={0.2} color="#f59e0b" />
        <Stars radius={100} depth={50} count={5000} factor={4} fade speed={0.8} />
        <FloatingHouse />
      </Suspense>
    </Canvas>
  </div>
);

export default Starfield3D;
