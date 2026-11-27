import type {
  Excavation,
  Horizon,
  MineNode,
  MineScheme,
  Section,
} from "./model";

const nodes: MineNode[] = [
  {
    id: "n1",
    guid: "00000000-0000-4000-8000-000000000001",
    position: { x: 32700, y: 33900, z: -915 },
  },
  {
    id: "n2",
    guid: "00000000-0000-4000-8000-000000000002",
    position: { x: 32720, y: 33900, z: -915 },
  },
  {
    id: "n3",
    guid: "00000000-0000-4000-8000-000000000003",
    position: { x: 32720, y: 33930, z: -920 },
  },
];

const sections: Section[] = [
  {
    id: "s1",
    guid: "00000000-0000-4000-8000-000000000004",
    startNodeId: "n1",
    endNodeId: "n2",
    thickness: 4,
  },
  {
    id: "s2",
    guid: "00000000-0000-4000-8000-000000000005",
    startNodeId: "n2",
    endNodeId: "n3",
    thickness: 4,
  },
];

const excavations: Excavation[] = [
  {
    id: "e1",
    guid: "00000000-0000-4000-8000-000000000006",
    name: "Тестовая выработка",
    objectId: "9499780467607552",
    sectionIds: ["s1", "s2"],
    excavationType: "Excavation",
  },
];

const horizons: Horizon[] = [
  {
    id: "h1",
    guid: "00000000-0000-4000-8000-000000000007",
    name: "Горизонт −915",
    objectId: "9359042975814656",
    sectionIds: ["s1", "s2"],
    active: true,
    altitude: -915,
    isMine: true,
  },
];

export const sampleScheme: MineScheme = {
  nodes: new Map(nodes.map(node => [node.id, node])),
  sections: new Map(sections.map(section => [section.id, section])),
  excavations: new Map(
    excavations.map(excavation => [excavation.id, excavation]),
  ),
  horizons: new Map(horizons.map(horizon => [horizon.id, horizon])),
  initialVisibility: { horizons: new Map([[horizons[0].id, true]]) }
}; 