"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Cube({ position, size, speed }: { position: [number, number, number], size: number, speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.01 * speed;
    meshRef.current.rotation.y += 0.01 * speed;
    meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.005;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshPhysicalMaterial 
        color="#222" 
        metalness={1} 
        roughness={0.1} 
        reflectivity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function FloatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y = 2 + Math.sin(state.clock.elapsedTime) * 0.5;
  });

  return (
    <mesh ref={meshRef} position={[4, 5, -5]}>
      <sphereGeometry args={[0.7, 32, 32]} />
      <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={10} />
      <pointLight color="#ff6600" intensity={50} distance={20} decay={2} />
    </mesh>
  );
}

export default function HeroBackground() {
  const cubes = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8 - 4
      ] as [number, number, number],
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.1
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas camera={{ position: [0, 0, 8] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {cubes.map((cube, i) => (
          <Cube key={i} {...cube} />
        ))}
        <FloatingSphere />
      </Canvas>
    </div>
  );
}
