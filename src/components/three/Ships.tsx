"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function SolarWing({ side }: { side: -1 | 1 }) {
  return (
    <group position={[side * 1.25, 0, 0]}>
      <mesh><boxGeometry args={[2.2, 0.035, 0.85]} /><meshStandardMaterial color="#15110b" metalness={0.95} roughness={0.3} /></mesh>
      {[-0.62, 0, 0.62].map((x) => <mesh key={x} position={[x, 0.03, 0]}><boxGeometry args={[0.025, 0.02, 0.85]} /><meshBasicMaterial color="#dba84b" /></mesh>)}
    </group>
  );
}

export function ExplorerShip({ variant = "orbiter", position, rotation }: { variant?: "orbiter" | "station"; position: [number, number, number]; rotation: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, rotation[1] + pointer.x * 0.12, 2.4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, rotation[0] - pointer.y * 0.08, 2.4, delta);
    group.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.45 + position[0]) * 0.05;
  });
  return (
    <group ref={group} position={position} rotation={rotation} scale={variant === "station" ? 1.05 : 0.82}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.28, 0.42, 2.4, 12]} /><meshStandardMaterial color="#78736a" metalness={0.95} roughness={0.22} /></mesh>
      <mesh position={[0, 0, -1.25]}><sphereGeometry args={[0.3, 20, 20]} /><meshStandardMaterial color="#e5d4ad" emissive="#a26e24" emissiveIntensity={0.3} metalness={0.8} /></mesh>
      <SolarWing side={-1} /><SolarWing side={1} />
      {variant === "station" && <mesh position={[0, 0.65, 0]}><torusGeometry args={[0.58, 0.06, 12, 36]} /><meshStandardMaterial color="#c3903e" metalness={1} /></mesh>}
    </group>
  );
}
