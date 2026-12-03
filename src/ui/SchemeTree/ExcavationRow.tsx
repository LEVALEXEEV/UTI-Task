import { observer } from "mobx-react-lite";

import type { Excavation } from "../../domain/model";
import type { SceneStore } from "../../application/stores/SceneStore";

interface ExcavationRowProps {
    excavation: Excavation;
    sceneStore: SceneStore;
}

export const ExcavationRow = observer(function ExcavationRow({
    excavation,
    sceneStore,
}: ExcavationRowProps) {
    const selected = sceneStore.selectedEntity;

    const isSelected =
        selected?.type === "excavation" &&
        selected.id === excavation.id;

    return (
        <li className="tree-row" data-selected={isSelected}>
            <input
                className="tree-checkbox"
                type="checkbox"
                aria-label={`Показывать выработку ${excavation.name}`}
                checked={sceneStore.isExcavationVisible(excavation.id)}
                onChange={() =>
                    sceneStore.toggleExcavationVisibility(excavation.id)
                }
            />

            <button
                className="tree-name"
                type="button"
                title={excavation.name}
                aria-pressed={isSelected}
                onClick={event => {
                    event.preventDefault();
                    event.stopPropagation();
                    sceneStore.showAndSelectExcavation(excavation.id);
                }}
            >
                {excavation.name}
            </button>
        </li>
    );
});