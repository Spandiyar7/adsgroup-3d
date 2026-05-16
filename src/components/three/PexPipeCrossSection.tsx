"use client";

const HALF_PI = Math.PI / 2;

const PEX = {
  color: "#e7edf1",
  metalness: 0.05,
  roughness: 0.4,
  clearcoat: 1,
  clearcoatRoughness: 0.25,
  envMapIntensity: 1.1,
};
const PEX_INNER = {
  color: "#cdd8e0",
  metalness: 0.05,
  roughness: 0.45,
};

/** Слой среза: плоское кольцо на торце трубы. */
function LayerRing({
  inner,
  outer,
  color,
  emissive,
}: {
  inner: number;
  outer: number;
  color: string;
  emissive?: boolean;
}) {
  return (
    <mesh rotation={[0, HALF_PI, 0]} position={[1.05, 0, 0]}>
      <ringGeometry args={[inner, outer, 64]} />
      <meshStandardMaterial
        color={color}
        metalness={0.1}
        roughness={0.5}
        emissive={emissive ? color : "#000000"}
        emissiveIntensity={emissive ? 1.4 : 0}
        side={2}
      />
    </mesh>
  );
}

interface PexPipeCrossSectionProps {
  scale?: number;
}

/**
 * Срез трубы PEX-a: слои материала, кислородный барьер EVOH и поток.
 * Стадия 5 глобальной сцены — технология.
 */
export function PexPipeCrossSection({ scale = 1 }: PexPipeCrossSectionProps) {
  return (
    <group scale={scale} rotation={[0, 0, 0]}>
      {/* внешняя стенка PEX-a */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.62, 0.62, 2.1, 64, 1, true]} />
        <meshPhysicalMaterial {...PEX} side={2} />
      </mesh>
      {/* кислородный барьер EVOH */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.48, 0.48, 2.12, 64, 1, true]} />
        <meshStandardMaterial color="#f97316" metalness={0.2} roughness={0.6} side={2} />
      </mesh>
      {/* внутренняя стенка */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.44, 0.44, 2.14, 64, 1, true]} />
        <meshPhysicalMaterial {...PEX_INNER} side={2} />
      </mesh>
      {/* поток внутри трубы */}
      <mesh rotation={[0, 0, HALF_PI]}>
        <cylinderGeometry args={[0.33, 0.33, 2.16, 48, 1, false]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.5}
          roughness={0.3}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* торцевой срез — видимые слои */}
      <LayerRing inner={0.48} outer={0.62} color="#e7edf1" />
      <LayerRing inner={0.44} outer={0.48} color="#f97316" />
      <LayerRing inner={0.33} outer={0.44} color="#cdd8e0" />
      <mesh rotation={[0, HALF_PI, 0]} position={[1.06, 0, 0]}>
        <circleGeometry args={[0.33, 48]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.8}
        />
      </mesh>
    </group>
  );
}
