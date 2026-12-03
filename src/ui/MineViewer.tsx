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
        <button
          type="button"
          disabled={!store.sceneStore.selectedEntity}
          onClick={store.sceneStore.clearSelection}
        >
          Снять выбор
        </button>
        <div className="mine-tree">
          <SchemeTree store={store} />
        </div>
      </aside>

      <section
        className="mine-scene"
        aria-label="Трёхмерная схема шахты"
      >
        <h1 className="mine-scene-heading" title={store.selectedEntityName ?? undefined} aria-live="polite">
          {store.selectedEntityName ?? "Схема шахты"}
        </h1>
        <MineCanvas
          scheme={scheme}
          sceneStore={store.sceneStore}
          onSectionClick={store.selectSection}
          onClearSelection={store.sceneStore.clearSelection}
        />
      </section>
    </main>
  );
});