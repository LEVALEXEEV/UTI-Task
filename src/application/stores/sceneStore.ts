import { makeAutoObservable, observable } from "mobx";

import type {
  ExcavationId,
  HorizonId,
} from "../../domain/model";

export type SelectedEntity =
  | { readonly type: "horizon"; readonly id: HorizonId }
  | { readonly type: "excavation"; readonly id: ExcavationId };

export class SceneStore {
  selectedEntity: SelectedEntity | null = null;

  horizonVisibility = observable.map<HorizonId, boolean>();

  excavationVisibility = observable.map<ExcavationId, boolean>();

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  selectEntity(entity: SelectedEntity): void {
    this.selectedEntity = entity;
  }

  clearSelection(): void {
    this.selectedEntity = null;
  }

  isHorizonVisible(id: HorizonId): boolean {
    return this.horizonVisibility.get(id) === true;
  }

  toggleHorizonVisibility(id: HorizonId): void {
    this.horizonVisibility.set(
      id,
      !this.isHorizonVisible(id),
    );
  }

  showAndSelectHorizon(id: HorizonId): void {
    this.horizonVisibility.set(id, true);

    this.selectedEntity = {
      type: "horizon",
      id,
    };
  }

  showAndSelectExcavation(id: ExcavationId): void {
    this.excavationVisibility.set(id, true);

    this.selectedEntity = {
      type: "excavation",
      id,
    };
  }

  isExcavationVisible(id: ExcavationId): boolean {
    return this.excavationVisibility.get(id) ?? true;
  }

  toggleExcavationVisibility(id: ExcavationId): void {
    this.excavationVisibility.set(
      id,
      !this.isExcavationVisible(id),
    );
  }

  reset(
    initialVisibility: ReadonlyMap<HorizonId, boolean>,
  ): void {
    this.selectedEntity = null;
    this.horizonVisibility.clear();
    this.excavationVisibility.clear();

    for (const [id, visible] of initialVisibility) {
      this.horizonVisibility.set(id, visible === true);
    }
  }
}