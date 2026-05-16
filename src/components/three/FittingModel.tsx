"use client";

const BRASS = {
  color: "#c9a878",
  metalness: 1,
  roughness: 0.33,
  clearcoat: 0.35,
  clearcoatRoughness: 0.5,
  envMapIntensity: 1.3,
};
const BRASS_DARK = {
  color: "#a8854f",
  metalness: 1,
  roughness: 0.44,
  envMapIntensity: 1.15,
};
const HALF_PI = Math.PI / 2;

/** Шестигранная гайка фитинга. */
function HexNut({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0, 0, HALF_PI]}>
      <cylinderGeometry args={[0.3, 0.3, 0.26, 6]} />
      <meshPhysicalMaterial {...BRASS_DARK} />
    </mesh>
  );
}

/** Машинная проточка-кольцо вокруг оси X. */
function GrooveRing({ x }: { x: number }) {
  return (
    <mesh position={[x, 0, 0]} rotation={[0, HALF_PI, 0]}>
      <torusGeometry args={[0.207, 0.013, 10, 44]} />
      <meshPhysicalMaterial {...BRASS_DARK} />
    </mesh>
  );
}

/** Один соединительный конец фитинга (вдоль оси X). */
function ConnectorEnd({ dir }: { dir: 1 | -1 }) {
  return (
    <group>
      <mesh position={[dir * 0.27, 0, 0]} rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.247, 0.247, 0.12, 36]} />
        <meshPhysicalMaterial {...BRASS} />
      </mesh>
      <HexNut position={[dir * 0.47, 0, 0]} />
      <mesh position={[dir * 0.65, 0, 0]} rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.15, 0.15, 0.18, 30]} />
        <meshPhysicalMaterial {...BRASS} />
      </mesh>
    </group>
  );
}

interface FittingModelProps {
  variant?: "coupling" | "tee";
  scale?: number;
}

/** Процедурная модель латунного фитинга: тело, гайки, проточки, штуцеры. */
export function FittingModel({ variant = "coupling", scale = 1 }: FittingModelProps) {
  return (
    <group scale={scale}>
      {/* центральное тело */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.2, 0.2, 0.66, 40]} />
        <meshPhysicalMaterial {...BRASS} />
      </mesh>
      <GrooveRing x={-0.13} />
      <GrooveRing x={0} />
      <GrooveRing x={0.13} />

      <ConnectorEnd dir={-1} />
      <ConnectorEnd dir={1} />

      {/* перпендикулярный отвод для тройника */}
      {variant === "tee" && (
        <group rotation={[0, 0, 0]}>
          <mesh position={[0, 0.27, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.34, 36]} />
            <meshPhysicalMaterial {...BRASS} />
          </mesh>
          <mesh position={[0, 0.41, 0]}>
            <cylinderGeometry args={[0.235, 0.235, 0.12, 36]} />
            <meshPhysicalMaterial {...BRASS} />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.24, 6]} />
            <meshPhysicalMaterial {...BRASS_DARK} />
          </mesh>
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.16, 28]} />
            <meshPhysicalMaterial {...BRASS} />
          </mesh>
        </group>
      )}
    </group>
  );
}
