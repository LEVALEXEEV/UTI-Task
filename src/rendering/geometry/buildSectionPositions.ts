import type {
  MineScheme,
  SectionId,
} from "../../domain/model";

export function buildSectionPositions(
  scheme: MineScheme,
  sectionIds: readonly SectionId[],
): Float32Array {
  const origin = scheme.nodes.values().next().value;

  if (!origin) {
    return new Float32Array();
  }

  const positions = new Float32Array(sectionIds.length * 6);
  let offset = 0;

  for (const id of sectionIds) {
    const section = scheme.sections.get(id);

    if (!section) {
      throw new Error(`Секция ${id} не найдена.`);
    }

    const start = scheme.nodes.get(section.startNodeId);
    const end = scheme.nodes.get(section.endNodeId);

    if (!start || !end) {
      throw new Error(`У секции ${id} отсутствует узел.`);
    }

    for (const node of [start, end]) {
      positions[offset++] = node.position.x - origin.position.x;
      positions[offset++] = node.position.z - origin.position.z;
      positions[offset++] = -(node.position.y - origin.position.y);
    }
  }

  return positions;
}