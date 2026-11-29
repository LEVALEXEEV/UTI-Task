import { useMemo } from "react";
import { Color } from "three";

import type {
  MineScheme,
  SectionId,
} from "../domain/model";

import { buildSectionPositions } from "./geometry/buildSectionPositions";

interface MineLinesProps {
  scheme: MineScheme;
  visibleSectionIds: readonly SectionId[];
  selectedSectionIds: readonly SectionId[];
}

export function MineLines({
  scheme,
  visibleSectionIds,
  selectedSectionIds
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


  //Вычисляем цвета выбранных секций, чтобы выделить их
  const colors = useMemo(() => {
    const selectedIds = new Set(selectedSectionIds);

    const normalColor = new Color("#67e8f9").toArray();
    const selectedColor = new Color("#fb923c").toArray();

    const result = new Float32Array(scheme.sections.size * 6);

    let offset = 0;

    for (const sectionId of scheme.sections.keys()) {
      const color = selectedIds.has(sectionId)
        ? selectedColor
        : normalColor;

      result.set(color, offset);
      result.set(color, offset + 3);

      offset += 6;
    }

    return result;
  }, [scheme, selectedSectionIds]);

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

        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>

      <lineBasicMaterial vertexColors />
    </lineSegments>
  );
}