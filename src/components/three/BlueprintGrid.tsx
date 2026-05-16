"use client";

import { Grid } from "@react-three/drei";

interface BlueprintGridProps {
  y?: number;
}

/** Чертёжная 3D-сетка под сборкой — техническая «подложка» сцены. */
export function BlueprintGrid({ y = -2.1 }: BlueprintGridProps) {
  return (
    <Grid
      position={[0, y, 0]}
      args={[44, 44]}
      cellSize={0.55}
      cellThickness={0.7}
      cellColor="#1b2a38"
      sectionSize={2.75}
      sectionThickness={1.1}
      sectionColor="#2b6f86"
      fadeDistance={26}
      fadeStrength={1.5}
      infiniteGrid
    />
  );
}
