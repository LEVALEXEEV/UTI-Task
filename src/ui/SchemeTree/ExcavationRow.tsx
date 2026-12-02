import { observer } from "mobx-react-lite";
import type { SceneStore } from "../../application/stores/SceneStore";
import type { Excavation } from "../../domain/model";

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
        <div>
            <input
                type="checkbox"
                aria-label={`Показывать выработку ${excavation.name}`}
                checked={sceneStore.isExcavationVisible(excavation.id)}
                onChange={() =>
                    sceneStore.toggleExcavationVisibility(excavation.id)
                }
            />
            <button
                type="button"
                aria-pressed={isSelected}
                 onClick={event => {
                        event.preventDefault();
                        event.stopPropagation();

                        sceneStore.showAndSelectExcavation(excavation.id);
                    }}
            >
                {isSelected && "+ "}
                {excavation.name}
            </button>
        </div>
    );
});