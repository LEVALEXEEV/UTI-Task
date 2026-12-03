import type { SceneStore } from "../../application/stores/SceneStore";
import type { ExcavationId, MineScheme } from "../../domain/model";
import { ExcavationRow } from "./ExcavationRow";

interface ExcavationListProps {
    ids: readonly ExcavationId[];
    scheme: MineScheme;
    sceneStore: SceneStore;
}

export const ExcavationList = function ExcavationList({
    ids,
    scheme,
    sceneStore,
}: ExcavationListProps) {
    return (
       <ul className="tree-list tree-excavation-list">
            {
                ids.map(id => {
                    const excavation = scheme.excavations.get(id);

                    return excavation ? (
                        <ExcavationRow
                            key={id}
                            excavation={excavation}
                            sceneStore={sceneStore}
                        />
                    ) : null;
                })
            }
        </ul>
    );
}