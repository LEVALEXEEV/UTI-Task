import type { MineScheme, SectionId } from "./model";

export interface ReferenceIssue {
  readonly code: "MISSING_NODE" | "MISSING_SECTION";
  readonly entityType: "section" | "excavation" | "horizon";
  readonly entityId: string;
  readonly missingId: string;
  readonly message: string;
}

export function validateReferences(
  scheme: MineScheme,
): ReferenceIssue[] {
  const issues: ReferenceIssue[] = [];

  for (const section of scheme.sections.values()) {
    const endpoints = [
      { label: "начальный", nodeId: section.startNodeId },
      { label: "конечный", nodeId: section.endNodeId },
    ];

    for (const { label, nodeId } of endpoints) {
      if (!scheme.nodes.has(nodeId)) {
        issues.push({
          code: "MISSING_NODE",
          entityType: "section",
          entityId: section.id,
          missingId: nodeId,
          message:
            `Секция ${section.id}: ${label} узел ${nodeId} не найден.`,
        });
      }
    }
  }

  function checkSections(
    entityType: "excavation" | "horizon",
    entityId: string,
    sectionIds: readonly SectionId[],
  ): void {
    for (const sectionId of sectionIds) {
      if (!scheme.sections.has(sectionId)) {
        issues.push({
          code: "MISSING_SECTION",
          entityType,
          entityId,
          missingId: sectionId,
          message:
            `${entityType === "excavation" ? "Выработка" : "Горизонт"} ` +
            `${entityId}: секция ${sectionId} не найдена.`,
        });
      }
    }
  }

  for (const excavation of scheme.excavations.values()) {
    checkSections("excavation", excavation.id, excavation.sectionIds);
  }

  for (const horizon of scheme.horizons.values()) {
    checkSections("horizon", horizon.id, horizon.sectionIds);
  }

  return issues;
}