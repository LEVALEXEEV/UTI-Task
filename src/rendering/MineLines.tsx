import { useMemo } from "react";

import type {
  MineScheme,
  SectionId,
} from "../domain/model";

import { buildSectionPositions } from "./geometry/buildSectionPositions";

interface MineLinesProps {
  scheme: MineScheme;
  visibleSectionIds: readonly SectionId[];
}

export function MineLines({
  scheme,
  visibleSectionIds,
}: MineLinesProps) {
  const positions = useMemo(
    () => buildSectionPositions(scheme),
    [scheme],
  );

  //Вычисляем индексы видимых секций, чтобы отрисовывать только их
  const indices = useMemo(() => {
    const visibleIds = new Set(visibleSectionIds);
    const result: number[] = [];

    let sectionIndex = 0;

    for (const sectionId of scheme.sections.keys()) {
      if (visibleIds.has(sectionId)) {
        result.push(
          sectionIndex * 2,
          sectionIndex * 2 + 1,
        );
      }

      sectionIndex++;
    }

    return new Uint32Array(result);
  }, [scheme, visibleSectionIds]);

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

        <bufferAttribute
          attach="index"
          args={[indices, 1]}
        />
      </bufferGeometry>

      <lineBasicMaterial color="#67e8f9" />
    </lineSegments>
  );
}