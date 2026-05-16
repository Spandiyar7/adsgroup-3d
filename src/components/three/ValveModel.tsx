"use client";

import { RoundedBox } from "@react-three/drei";

const CHROME = {
  color: "#aeb8c0",
  metalness: 1,
  roughness: 0.16,
  envMapIntensity: 1.5,
};
const CHROME_DARK = {
  color: "#79858f",
  metalness: 1,
  roughness: 0.3,
  envMapIntensity: 1.2,
};
const COPPER = {
  color: "#e8732a",
  metalness: 0.55,
  roughness: 0.42,
  envMapIntensity: 0.9,
};
const HALF_PI = Math.PI / 2;

interface ValveModelProps {
  scale?: number;
  /** Угол рукоятки 0..1 (0 — закрыт, 1 — открыт). */
  open?: number;
}

/** Процедурная модель шарового крана: корпус, патрубки, рычаг. */
export function ValveModel({ scale = 1, open = 0.5 }: ValveModelProps) {
  const handleAngle = -HALF_PI * 0.55 + open * HALF_PI * 0.55;

  return (
    <group scale={scale}>
      {/* центральный корпус */}
      <mesh>
        <sphereGeometry args={[0.32, 36, 28]} />
        <meshPhysicalMaterial {...CHROME} />
      </mesh>
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.26, 0.26, 0.46, 40]} />
        <meshPhysicalMaterial {...CHROME} />
      </mesh>

      {/* патрубки с гайками */}
      {[-1, 1].map((d) => (
        <group key={d}>
          <mesh position={[d * 0.42, 0, 0]} rotation={[0, 0, HALF_PI]}>
            <cylinderGeometry args={[0.17, 0.17, 0.42, 32]} />
            <meshPhysicalMaterial {...CHROME} />
          </mesh>
          <mesh position={[d * 0.4, 0, 0]} rotation={[0, 0, HALF_PI]}>
            <cylinderGeometry args={[0.255, 0.255, 0.22, 6]} />
            <meshPhysicalMaterial {...CHROME_DARK} />
          </mesh>
          <mesh position={[d * 0.62, 0, 0]} rotation={[0, 0, HALF_PI]}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 26]} />
            <meshPhysicalMaterial {...CHROME} />
          </mesh>
        </group>
      ))}

      {/* шток */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.26, 20]} />
        <meshPhysicalMaterial {...CHROME_DARK} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.1, 28]} />
        <meshPhysicalMaterial {...CHROME_DARK} />
      </mesh>

      {/* рычаг */}
      <group position={[0, 0.49, 0]} rotation={[0, handleAngle, 0]}>
        <RoundedBox args={[0.74, 0.07, 0.14]} radius={0.03} smoothness={4} position={[0.26, 0, 0]}>
          <meshPhysicalMaterial {...COPPER} />
        </RoundedBox>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.12, 18]} />
          <meshPhysicalMaterial {...COPPER} />
        </mesh>
      </group>
    </group>
  );
}
