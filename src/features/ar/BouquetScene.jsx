import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function Petal({ position, color, phase }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 2 + phase) * 0.15;
      ref.current.rotation.z = Math.sin(t + phase) * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.18, 16, 16]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  );
}

function Bouquet({ seed = 1 }) {
  const petals = useMemo(() => {
    const arr = [];
    const colors = ['#b84a6d', '#f2b8c6', '#f5d491', '#c9e4c5', '#8c2e4b'];
    for (let i = 0; i < 24; i++) {
      const angle = (i * 137.5) * Math.PI / 180;
      const radius = 0.3 + (i % 6) * 0.18;
      arr.push({
        position: [Math.cos(angle) * radius, 0.5 + Math.sin(i * 0.5) * 0.35, Math.sin(angle) * radius],
        color: colors[i % colors.length],
        phase: i * 0.7
      });
    }
    return arr;
  }, [seed]);

  return (
    <group position={[0, -0.3, 0]}>
      {petals.map((p, i) => <Petal key={i} {...p} />)}
    </group>
  );
}

export default function BouquetScene({ seed = 1 }) {
  return (
    <Canvas camera={{ position: [0, 0.6, 2.4], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} />
      <pointLight position={[-2, 2, -2]} color="#f2b8c6" intensity={0.8} />
      <Bouquet seed={seed} />
    </Canvas>
  );
}