import { observer } from "mobx-react-lite";

import type { AppStore } from "../application/stores/AppStore";
import { MineCanvas } from "../rendering/MineCanvas";
import { SchemeTree } from "./SchemeTree";

interface MineViewerProps {
    store: AppStore;
}

export const MineViewer = observer(function MineViewer({
    store,
}: MineViewerProps) {
    const scheme = store.schemeStore.scheme;

    if (!scheme) {
        return <p>Схема ещё не загружена.</p>;
    }

    return (
        <main style={{ display: "flex", height: "100dvh" }}>
            <div
                style={{
                    width: 300,
                    flexShrink: 0,
                    overflowY: "auto",
                    padding: 16,
                    boxSizing: "border-box",
                }}
            >
                <SchemeTree store={store} />
                <p>
                    Выбрано: {store.selectedEntityName ?? "ничего"}
                </p>
                <button
                    type="button"
                    onClick={store.sceneStore.clearSelection}
                >
                    Снять выбор
                </button>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
                <MineCanvas
                    scheme={scheme}
                    visibleSectionIds={store.visibleSectionIds}
                    selectedSectionIds={store.selectedSectionIds}
                    onSectionClick={store.selectSection}
                    onClearSelection={store.sceneStore.clearSelection}
                />
            </div>
        </main>
    );
});