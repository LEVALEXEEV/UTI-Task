import { makeAutoObservable } from "mobx";

import type {
  ExcavationId,
  HorizonId,
} from "../../domain/model";

export type SelectedEntity =
  | { readonly type: "horizon"; readonly id: HorizonId }
  | { readonly type: "excavation"; readonly id: ExcavationId };

export class SceneStore {
  selectedEntity: SelectedEntity | null = null;

  hiddenHorizonIds = new Set<HorizonId>();
  hiddenExcavationIds = new Set<ExcavationId>();

  constructor(
    initialHorizonVisibility: ReadonlyMap<HorizonId, boolean> =
      new Map<HorizonId, boolean>(),
  ) {
    for (const [id, visible] of initialHorizonVisibility) {
      if (!visible) {
        this.hiddenHorizonIds.add(id);
      }
    }

    makeAutoObservable(this, {}, { autoBind: true });
  }

  selectEntity(entity: SelectedEntity): void {
    this.selectedEntity = entity;
  }

  clearSelection(): void {
    this.selectedEntity = null;
  }

  toggleHorizonVisibility(id: HorizonId): void {
    if (this.hiddenHorizonIds.has(id)) {
      this.hiddenHorizonIds.delete(id);
    } else {
      this.hiddenHorizonIds.add(id);
    }
  }

  toggleExcavationVisibility(id: ExcavationId): void {
    if (this.hiddenExcavationIds.has(id)) {
      this.hiddenExcavationIds.delete(id);
    } else {
      this.hiddenExcavationIds.add(id);
    }
  }

  isHorizonVisible(id: HorizonId): boolean {
    return !this.hiddenHorizonIds.has(id);
  }

  isExcavationVisible(id: ExcavationId): boolean {
    return !this.hiddenExcavationIds.has(id);
  }

  reset(
    initialHorizonVisibility: ReadonlyMap<HorizonId, boolean>,
  ): void {
    this.selectedEntity = null;

    this.hiddenHorizonIds.clear();
    this.hiddenExcavationIds.clear();

    for (const [id, visible] of initialHorizonVisibility) {
      if (!visible) {
        this.hiddenHorizonIds.add(id);
      }
    }
  }
}