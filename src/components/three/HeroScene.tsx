'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function FloatingObject({
  position,
  color,
  scale = 1,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.18 * speed;
    ref.current.rotation.y = state.clock.elapsedTime * 0.22 * speed;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.18}
          metalness={0.7}
          distort={0.45}
          speed={1.4}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

function MouseCamera() {
  useFrame((state) => {
    const x = (state.pointer.x * Math.PI) / 24;
    const y = (state.pointer.y * Math.PI) / 32;
    state.camera.position.x += (x - state.camera.position.x) * 0.05;
    state.camera.position.y += (-y - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 6, 4]} intensity={2.2} color="#7c5cff" />
        <pointLight position={[-6, -3, 2]} intensity={1.6} color="#22d3ee" />
        <pointLight position={[0, -4, 6]} intensity={1.2} color="#f472b6" />

        <FloatingObject position={[-2.4, 0.6, 0]} color="#7c5cff" scale={1.05} speed={0.9} />
        <FloatingObject position={[2.6, -0.8, -1.2]} color="#22d3ee" scale={0.85} speed={1.2} />
        <FloatingObject position={[0.2, 1.6, -2]} color="#f472b6" scale={0.6} speed={1.4} />

        <Sparkles count={120} scale={[10, 6, 6]} size={1.6} speed={0.35} color="#a78bfa" opacity={0.6} />

        <Environment preset="night" />
        <MouseCamera />
      </Suspense>
    </Canvas>
  );
}
