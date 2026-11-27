import { useMemo } from "react";
import type { MineScheme } from "../domain/model";
import { buildSectionPositions } from "./geometry/buildSectionPositions";

interface MineLinesProps {
  scheme: MineScheme;
}

export function MineLines({ scheme }: MineLinesProps) {
  const positions = useMemo(
    () => buildSectionPositions(scheme),
    [scheme],
  );

  if (positions.length === 0) {
    return null;
  }

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <lineBasicMaterial color="#67e8f9" />
    </lineSegments>
  );
}