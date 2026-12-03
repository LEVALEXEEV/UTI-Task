import { useState } from "react";
import { observer } from "mobx-react-lite";

import type {
  ExcavationId,
  Horizon,
  MineScheme,
} from "../../domain/model";

import type { SceneStore } from "../../application/stores/SceneStore";
import { ExcavationList } from "./ExcavationList";

interface HorizonBranchProps {
  horizon: Horizon;
  ids: readonly ExcavationId[];
  scheme: MineScheme;
  sceneStore: SceneStore;
}

export const HorizonBranch = observer(function HorizonBranch({
  horizon,
  ids,
  scheme,
  sceneStore,
}: HorizonBranchProps) {
  const [expanded, setExpanded] = useState(false);

  const selected = sceneStore.selectedEntity;

  const isSelected =
    selected?.type === "horizon" &&
    selected.id === horizon.id;

  return (
    <li>
      <details
        onToggle={event =>
          setExpanded(event.currentTarget.open)
        }
      >
        <summary
          className="tree-row"
          data-selected={isSelected}
        >
          <span className="tree-chevron" aria-hidden="true">
            ›
          </span>

          <input
            className="tree-checkbox"
            type="checkbox"
            aria-label={`Показывать горизонт ${horizon.name}`}
            checked={sceneStore.isHorizonVisible(horizon.id)}
            onClick={event => event.stopPropagation()}
            onChange={() =>
              sceneStore.toggleHorizonVisibility(horizon.id)
            }
          />

          <button
            className="tree-name"
            type="button"
            title={horizon.name}
            aria-pressed={isSelected}
            onClick={event => {
              event.preventDefault();
              event.stopPropagation();

              sceneStore.showAndSelectHorizon(horizon.id);
            }}
          >
            {horizon.name}
          </button>

          <span className="tree-count">{ids.length}</span>
        </summary>

        {expanded && (
          <ExcavationList
            ids={ids}
            scheme={scheme}
            sceneStore={sceneStore}
          />
        )}
      </details>
    </li>
  );
});