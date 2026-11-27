export type NodeId = string;
export type SectionId = string;
export type ExcavationId = string;
export type HorizonId = string;

export interface Point3D {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface MineNode {
  readonly id: NodeId;
  readonly guid: string;
  readonly position: Point3D;
}

export interface Section {
  readonly id: SectionId;
  readonly guid: string;

  readonly startNodeId: NodeId;
  readonly endNodeId: NodeId;

  readonly thickness: number;
}

export interface Excavation {
  readonly id: ExcavationId;
  readonly guid: string;
  readonly name: string;

  readonly sectionIds: readonly SectionId[];
  readonly objectId: string;
  readonly excavationType: string;
}

export interface Horizon {
  readonly id: HorizonId;
  readonly guid: string;
  readonly name: string;

  readonly sectionIds: readonly SectionId[];
  readonly objectId: string;

  readonly active: boolean;
  readonly altitude: number;
  readonly isMine: boolean;
}

export interface MineScheme {
  readonly nodes: ReadonlyMap<NodeId, MineNode>;
  readonly sections: ReadonlyMap<SectionId, Section>;
  readonly excavations: ReadonlyMap<ExcavationId, Excavation>;
  readonly horizons: ReadonlyMap<HorizonId, Horizon>;

  readonly initialVisibility: {
    readonly horizons: ReadonlyMap<HorizonId, boolean>;
  };
} 