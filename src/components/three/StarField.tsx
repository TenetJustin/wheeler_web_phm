"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function seeded(index: number, salt: number) {
  const x = Math.sin(index * 9283.31 + salt * 77.17) * 43758.5453;
  return x - Math.floor(x);
}

export function StarField({ count = 1600, color = "#e6bd69", drift = 0.004 }: { count?: number; color?: string; drift?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (seeded(i, 1) - 0.5) * 34;
      data[i * 3 + 1] = (seeded(i, 2) - 0.5) * 20;
      data[i * 3 + 2] = (seeded(i, 3) - 0.5) * 28;
    }
    return data;
  }, [count]);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * drift;
    points.current.position.z += delta * 0.015;
    if (points.current.position.z > 2) points.current.position.z = 0;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.026} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}
