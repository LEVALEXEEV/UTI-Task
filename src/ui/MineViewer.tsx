import { observer } from "mobx-react-lite";

import type { AppStore } from "../application/stores/AppStore";
import { MineCanvas } from "../rendering/MineCanvas";
import { SchemeTree } from "./SchemeTree/SchemeTree";

import "./MineViewer.css";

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
    <main className="mine-viewer">
      <aside className="mine-sidebar">
        <div className="mine-selection" aria-live="polite">
          <p>
            Выбрано: {store.selectedEntityName ?? "ничего"}
          </p>

          <button
            type="button"
            disabled={!store.sceneStore.selectedEntity}
            onClick={store.sceneStore.clearSelection}
          >
            Снять выбор
          </button>
        </div>

        <div className="mine-tree">
          <SchemeTree store={store} />
        </div>
      </aside>

      <section
        className="mine-scene"
        aria-label="Трёхмерная схема шахты"
      >
        <MineCanvas
          scheme={scheme}
          visibleSectionIds={store.visibleSectionIds}
          selectedSectionIds={store.selectedSectionIds}
          onSectionClick={store.selectSection}
          onClearSelection={store.sceneStore.clearSelection}
        />
      </section>
    </main>
  );
});