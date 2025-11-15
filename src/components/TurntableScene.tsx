import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

function Turntable() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += hovered ? 0.02 : 0.008;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Ambient glow */}
      <pointLight position={[0, 2, 0]} intensity={1.5} color="#ffffff" />
      <pointLight position={[2, 0, 2]} intensity={0.5} color="#666666" />
      
      {/* Base with better materials */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.5, 2.5, 0.3, 32]} />
        <meshStandardMaterial 
          color="#000000" 
          metalness={0.9} 
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>

      {/* Vinyl disk with glow effect */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.1}>
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[2, 2, 0.08, 64]} />
          <meshStandardMaterial 
            color="#0a0a0a" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#111111"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Center label with animation */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.3} 
          roughness={0.4}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Tonearm with smooth animation */}
      <group position={[1.7, 0.4, 1.3]} rotation={[0, -0.3, 0.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.08, 0.08, 1.6]} />
          <meshStandardMaterial 
            color="#1a1a1a" 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        <mesh position={[0, 0, 0.8]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial 
            color="#333333" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#ffffff"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Decorative rings */}
      {[0.5, 1, 1.5].map((radius, i) => (
        <mesh key={i} position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius, radius + 0.015, 64]} />
          <meshStandardMaterial 
            color="#ffffff" 
            transparent 
            opacity={0.1}
            emissive="#ffffff"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function TurntableScene() {
  return (
    <div className="w-full h-[75vh] md:h-[85vh] relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background/80" />
      
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={['#000000']} />
        
        {/* Enhanced lighting */}
        <ambientLight intensity={0.4} />
        <spotLight
          position={[12, 12, 12]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          castShadow
        />
        <spotLight
          position={[-12, -12, -12]}
          angle={0.3}
          penumbra={1}
          intensity={0.8}
          castShadow
        />
        
        <PerspectiveCamera makeDefault position={[0, 4, 7]} fov={45} />
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          autoRotate={false}
          enableDamping
          dampingFactor={0.05}
        />
        
        <Turntable />
        <Environment preset="city" />
        
        {/* Ground reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial 
            color="#000000" 
            metalness={0.9} 
            roughness={0.1}
            envMapIntensity={0.5}
          />
        </mesh>
      </Canvas>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  );
}
