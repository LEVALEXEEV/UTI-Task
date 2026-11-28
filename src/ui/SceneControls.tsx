import { observer } from "mobx-react-lite";

import type { MineScheme } from "../domain/model";
import type { AppStore } from "../application/stores/AppStore";

interface SceneControlsProps {
    scheme: MineScheme;
    store: AppStore;
}

export const SceneControls = observer(function SceneControls({
    scheme,
    store,
}: SceneControlsProps) {
    const { sceneStore } = store;
    return (
        <aside>
            <h2>Горизонты</h2>

            {Array.from(scheme.horizons.values()).map(horizon => (
                <div key={horizon.id}>
                    <label>
                        <input
                            type="checkbox"
                            checked={sceneStore.isHorizonVisible(horizon.id)}
                            onChange={() =>
                                sceneStore.toggleHorizonVisibility(horizon.id)
                            }
                        />

                        {horizon.name}
                    </label>

                    <button
                        type="button"
                        onClick={() =>
                            sceneStore.selectEntity({
                                type: "horizon",
                                id: horizon.id,
                            })
                        }
                    >
                        Выбрать
                    </button>
                </div>
            ))}

            <p>
                Выбрано:{" "}
                {store.selectedEntityName ?? "ничего"}
            </p>

            <button type="button" onClick={sceneStore.clearSelection}>
                Снять выбор
            </button>
        </aside>
    );
});