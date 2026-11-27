import type { MineScheme } from "../../domain/model";

export function buildSectionPositions(
  scheme: MineScheme,
): Float32Array {
  const origin = scheme.nodes.values().next().value;

  if (!origin) {
    return new Float32Array();
  }

  const positions = new Float32Array(scheme.sections.size * 6);

  let offset = 0;

  for (const section of scheme.sections.values()) {
    const start = scheme.nodes.get(section.startNodeId);
    const end = scheme.nodes.get(section.endNodeId);

    if (!start || !end) {
      throw new Error(
        `Нельзя построить секцию ${section.id}: узел не найден.`,
      );
    }

    for (const node of [start, end]) {
      positions[offset++] = node.position.x - origin.position.x;
      positions[offset++] = node.position.z - origin.position.z;
      positions[offset++] = -(node.position.y - origin.position.y);
    }
  }

  return positions;
}