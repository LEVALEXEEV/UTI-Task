import { observer } from "mobx-react-lite";
import { useState } from "react";
import type { SceneStore } from "../../application/stores/SceneStore";
import type { Horizon, ExcavationId, MineScheme } from "../../domain/model";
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
        <details
            onToggle={
                event => setExpanded(event.currentTarget.open)
            }
        >
            <summary>
                <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={event => {
                        event.preventDefault();
                        event.stopPropagation();

                        sceneStore.showAndSelectHorizon(horizon.id);
                    }}
                >
                    {isSelected ? "+ " : ""}
                    {horizon.name}
                </button>

                <input
                    type="checkbox"
                    aria-label={`Показывать горизонт ${horizon.name}`}
                    checked={sceneStore.isHorizonVisible(horizon.id)}
                    onChange={() =>
                        sceneStore.toggleHorizonVisibility(horizon.id)
                    }
                />
            </summary>
            {expanded &&
                <ExcavationList
                    ids={ids}
                    scheme={scheme}
                    sceneStore={sceneStore}
                />
            }
        </details>
    );
});