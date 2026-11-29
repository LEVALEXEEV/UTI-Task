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
                checked={sceneStore.isExcavationVisible(excavation.id)}
                onChange={() =>
                    sceneStore.toggleExcavationVisibility(excavation.id)
                }
            />
            <button
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                    sceneStore.selectEntity({
                        type: "excavation",
                        id: excavation.id,
                    })
                }
            >
                {isSelected && "+ "}
                {excavation.name}
            </button>
        </div>
    );
});