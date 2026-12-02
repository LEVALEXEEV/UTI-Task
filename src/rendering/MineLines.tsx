import { useLayoutEffect, useMemo } from "react";
import { reaction } from "mobx";
import { useThree } from "@react-three/fiber";

import type {
  MineScheme,
  SectionId,
} from "../domain/model";

import type { SceneStore } from "../application/stores/SceneStore";

import { SectionColorController } from "./SectionColorController";
import { SectionLines } from "./SectionLines";

interface MineLinesProps {
  scheme: MineScheme;
  sceneStore: SceneStore;
  onSectionClick: (id: SectionId) => void;
}

export function MineLines({
  scheme,
  sceneStore,
  onSectionClick,
}: MineLinesProps) {
  const invalidate = useThree(state => state.invalidate);

  const colorController = useMemo(
    () => new SectionColorController(scheme, invalidate),
    [scheme, invalidate],
  );

  const unassignedIds = useMemo(() => {
    const assigned = new Set<SectionId>();

    for (const horizon of scheme.horizons.values()) {
      for (const id of horizon.sectionIds) {
        assigned.add(id);
      }
    }

    return Array.from(scheme.sections.keys()).filter(
      id => !assigned.has(id),
    );
  }, [scheme]);

  useLayoutEffect(
    () =>
      reaction(
        () => sceneStore.selectedEntity,
        selected => {
          let ids: readonly SectionId[] = [];

          if (selected?.type === "horizon") {
            ids = scheme.horizons.get(selected.id)?.sectionIds ?? [];
          } else if (selected?.type === "excavation") {
            ids =
              scheme.excavations.get(selected.id)?.sectionIds ?? [];
          }

          colorController.applySelection(ids);
        },
        { fireImmediately: true },
      ),
    [scheme, sceneStore, colorController],
  );

  useLayoutEffect(() => {
    const disposers = Array.from(
      scheme.excavations.keys(),
      id =>
        reaction(
          () => sceneStore.isExcavationVisible(id),
          visible => {
            colorController.setExcavationVisible(id, visible);
          },
          { fireImmediately: true },
        ),
    );

    return () => {
      for (const dispose of disposers) {
        dispose();
      }
    };
  }, [scheme, sceneStore, colorController]);

  return (
    <>
      {Array.from(scheme.horizons.values()).map(horizon => (
        <SectionLines
          key={horizon.id}
          scheme={scheme}
          sectionIds={horizon.sectionIds}
          horizonId={horizon.id}
          sceneStore={sceneStore}
          colorController={colorController}
          onSectionClick={onSectionClick}
        />
      ))}

      <SectionLines
        scheme={scheme}
        sectionIds={unassignedIds}
        sceneStore={sceneStore}
        colorController={colorController}
        onSectionClick={onSectionClick}
      />
    </>
  );
}