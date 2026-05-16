"use client";

import { useMemo } from "react";
import { Instance, Instances, RoundedBox } from "@react-three/drei";

const STEEL = {
  color: "#c4cdd4",
  metalness: 1,
  roughness: 0.19,
  envMapIntensity: 1.4,
};
const STEEL_DARK = {
  color: "#8b97a1",
  metalness: 1,
  roughness: 0.3,
  envMapIntensity: 1.2,
};
const HALF_PI = Math.PI / 2;
const ACCENTS = ["#e2554b", "#3f7fd6"];

/** Один отвод коллектора (стойка вниз + воротник + регулировочный узел). */
function Outlet({ x, accent }: { x: number; accent?: string }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, -0.52, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.62, 28]} />
        <meshPhysicalMaterial {...STEEL} />
      </mesh>
      <mesh position={[0, -0.27, 0]}>
        <torusGeometry args={[0.135, 0.03, 12, 36]} />
        <meshPhysicalMaterial {...STEEL_DARK} />
      </mesh>
      {accent && (
        <mesh position={[0, -0.64, 0]}>
          <torusGeometry args={[0.12, 0.028, 12, 36]} />
          <meshStandardMaterial color={accent} metalness={0.3} roughness={0.5} />
        </mesh>
      )}
      <mesh position={[0, -0.86, 0]}>
        <cylinderGeometry args={[0.155, 0.13, 0.16, 6]} />
        <meshPhysicalMaterial {...STEEL_DARK} />
      </mesh>
    </group>
  );
}

interface ManifoldModelProps {
  outlets?: number;
  scale?: number;
}

/** Процедурная модель коллектора из нержавеющей стали. */
export function ManifoldModel({ outlets = 4, scale = 1 }: ManifoldModelProps) {
  const step = 0.66;
  const trunkLength = outlets * step + 0.7;

  const outletX = useMemo(
    () =>
      Array.from(
        { length: outlets },
        (_, i) => (i - (outlets - 1) / 2) * step,
      ),
    [outlets],
  );

  const boltPositions = useMemo(() => {
    const xs = [-trunkLength / 2 + 0.4, trunkLength / 2 - 0.4];
    const ys = [0.26, -0.26];
    const list: [number, number, number][] = [];
    xs.forEach((x) => ys.forEach((y) => list.push([x, y, -0.42])));
    return list;
  }, [trunkLength]);

  return (
    <group scale={scale}>
      {/* магистраль коллектора */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.27, 0.27, trunkLength, 44]} />
        <meshPhysicalMaterial {...STEEL} />
      </mesh>

      {/* торцевые заглушки */}
      {[-1, 1].map((d) => (
        <group key={d} position={[(d * trunkLength) / 2, 0, 0]}>
          <mesh rotation={[0, 0, HALF_PI]}>
            <cylinderGeometry args={[0.32, 0.32, 0.16, 44]} />
            <meshPhysicalMaterial {...STEEL_DARK} />
          </mesh>
          <mesh position={[d * 0.12, 0, 0]}>
            <sphereGeometry args={[0.27, 24, 20]} />
            <meshPhysicalMaterial {...STEEL} />
          </mesh>
        </group>
      ))}

      {/* отводы */}
      {outletX.map((x, i) => (
        <Outlet key={x} x={x} accent={i % 3 === 1 ? ACCENTS[i % 2] : undefined} />
      ))}

      {/* монтажные кронштейны */}
      {[-1, 1].map((d) => (
        <RoundedBox
          key={d}
          args={[0.8, 0.7, 0.1]}
          radius={0.04}
          smoothness={4}
          position={[(d * trunkLength) / 2 - d * 0.4, 0, -0.4]}
        >
          <meshPhysicalMaterial {...STEEL_DARK} />
        </RoundedBox>
      ))}

      {/* инстансированные болты крепления */}
      <Instances range={boltPositions.length}>
        <cylinderGeometry args={[0.045, 0.045, 0.08, 6]} />
        <meshPhysicalMaterial {...STEEL_DARK} />
        {boltPositions.map((p, i) => (
          <Instance key={i} position={p} rotation={[HALF_PI, 0, 0]} />
        ))}
      </Instances>
    </group>
  );
}
