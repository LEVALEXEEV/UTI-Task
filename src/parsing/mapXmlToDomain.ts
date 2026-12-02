import type {
  Excavation,
  Horizon,
  HorizonId,
  MineNode,
  MineScheme,
  Section,
} from "../domain/model";

import type { XmlScheme } from "./xmlSchemas";

export interface MappedScheme {
  readonly scheme: MineScheme;
  readonly initialHorizonVisibility: ReadonlyMap<HorizonId, boolean>;
}

function indexById<T extends { readonly id: string }>(
  entities: readonly T[],
  entityName: string,
): ReadonlyMap<string, T> {
  const result = new Map<string, T>();

  for (const entity of entities) {
    if (result.has(entity.id)) {
      throw new Error(
        `${entityName}: повторяющийся ID "${entity.id}".`,
      );
    }

    result.set(entity.id, entity);
  }

  return result;
}

export function mapXmlToDomain(source: XmlScheme): MappedScheme {
  const graph = source.Graph;

  const nodes = graph.Nodes.Node.map(
    (node): MineNode => ({
      id: node.Id,
      guid: node.Guid,
      position: {
        x: node.X,
        y: node.Y,
        z: node.Z,
      },
    }),
  );

  const sections = graph.Sections.Section.map(
    (section): Section => ({
      id: section.Id,
      guid: section.Guid,
      startNodeId: section.StartNodeId,
      endNodeId: section.EndNodeId,
      thickness: section.Thickness,
    }),
  );

  const excavations = graph.Excavations.Excavation.map(
    (excavation): Excavation => ({
      id: excavation.Id,
      guid: excavation.Guid,
      name: excavation.Name,
      objectId: excavation.ObjectId,
      sectionIds: excavation.Sections,
      excavationType: excavation.ExcavationType,
    }),
  );

  const horizons = graph.Horizons.Horizon.map(
    (horizon): Horizon => ({
      id: horizon.Id,
      guid: horizon.Guid,
      name: horizon.Name,
      objectId: horizon.ObjectId,
      sectionIds: horizon.Sections,
      altitude: horizon.Altitude,
      isMine: horizon.IsMine,

      ...(horizon.Active !== undefined
        ? { active: horizon.Active }
        : {}),
    }),
  );

  const initialHorizonVisibility = new Map<HorizonId, boolean>();

  for (const horizon of graph.Horizons.Horizon) {
    initialHorizonVisibility.set(
      horizon.Id,
      horizon.Visible === true,
    );
  }

  return {
    scheme: {
      nodes: indexById(nodes, "Node"),
      sections: indexById(sections, "Section"),
      excavations: indexById(excavations, "Excavation"),
      horizons: indexById(horizons, "Horizon"),
    },
    initialHorizonVisibility,
  };
}