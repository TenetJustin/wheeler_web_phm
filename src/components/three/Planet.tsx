"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { UniverseMode } from "@/config/theme";

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uMix;
  varying vec2 vUv;
  varying vec3 vNormal;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
  void main() {
    vec2 p = vUv * vec2(7.0, 12.0);
    float n = noise(p + vec2(uTime*.025, sin(p.y+uTime*.06)));
    n += .5 * noise(p*2.3 - uTime*.02);
    vec3 greenDark = vec3(.015,.12,.035);
    vec3 greenLight = vec3(.42,1.0,.20);
    vec3 redDark = vec3(.16,.002,.001);
    vec3 redLight = vec3(1.0,.08,.025);
    vec3 base = mix(mix(greenDark, greenLight, smoothstep(.35,1.25,n)), mix(redDark, redLight, smoothstep(.3,1.15,n)), uMix);
    float rim = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 2.7);
    gl_FragColor = vec4(base + rim * mix(vec3(.3,1,.25),vec3(1,.08,.02),uMix), 1.0);
  }
`;

export function Planet({ mode, position = [4.5, 3.2, -3], scale = 3.8 }: { mode: UniverseMode; position?: [number, number, number]; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMix: { value: 0 } }), []);

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.035;
    if (material.current) {
      material.current.uniforms.uTime.value += delta;
      material.current.uniforms.uMix.value = THREE.MathUtils.damp(material.current.uniforms.uMix.value, mode === "petrov" ? 1 : 0, 2.6, delta);
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial ref={material} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
      </mesh>
      <mesh scale={1.045}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color={mode === "petrov" ? "#ff2416" : "#8cff6b"} transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}
