'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Billboard, Text } from '@react-three/drei';
import { TECH_ORBIT } from '@/data/skills';

function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }
  return points;
}

function Sphere() {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(() => fibonacciSphere(TECH_ORBIT.length, 2.5), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    const targetX = state.pointer.y * 0.4;
    const targetY = state.pointer.x * 0.4;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshBasicMaterial color="#7c5cff" wireframe opacity={0.08} transparent />
      </mesh>
      {TECH_ORBIT.map((tech, i) => (
        <Billboard key={tech} position={items[i]}>
          <Text fontSize={0.22} color="#e6e7ee" anchorX="center" anchorY="middle">
            {tech}
          </Text>
        </Billboard>
      ))}
    </group>
  );
}

export function TechSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#22d3ee" />
        <Sphere />
      </Suspense>
    </Canvas>
  );
}
