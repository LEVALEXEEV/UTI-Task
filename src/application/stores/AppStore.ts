import { makeAutoObservable } from "mobx";

import type {
    HorizonId,
    MineScheme,
} from "../../domain/model";

import { SchemeStore } from "./SchemeStore";
import { SceneStore } from "./SceneStore";

export class AppStore {
    readonly schemeStore = new SchemeStore();
    readonly sceneStore = new SceneStore();

    constructor() {
        makeAutoObservable(
            this,
            {
                schemeStore: false,
                sceneStore: false,
            },
            { autoBind: true },
        );
    }

    openScheme(
        scheme: MineScheme,
        initialHorizonVisibility: ReadonlyMap<HorizonId, boolean>,
    ): void {
        this.schemeStore.setScheme(scheme);
        this.sceneStore.reset(initialHorizonVisibility);
    }

    get selectedEntityName(): string | null {
        const scheme = this.schemeStore.scheme;
        const selected = this.sceneStore.selectedEntity;

        if (!scheme || !selected) {
            return null;
        }

        switch (selected.type) {
            case "horizon":
                return scheme.horizons.get(selected.id)?.name ?? null;

            case "excavation":
                return scheme.excavations.get(selected.id)?.name ?? null;
        }
    }
}