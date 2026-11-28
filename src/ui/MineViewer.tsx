import { observer } from "mobx-react-lite";

import type { AppStore } from "../application/stores/AppStore";
import { MineCanvas } from "../rendering/MineCanvas";
import { SceneControls } from "./SceneControls";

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
        <SceneControls
          scheme={scheme}
          store={store}
        />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <MineCanvas scheme={scheme} visibleSectionIds={store.visibleSectionIds} />
      </div>
    </main>
  );
});