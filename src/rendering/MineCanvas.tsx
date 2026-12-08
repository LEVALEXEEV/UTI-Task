import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls } from "@react-three/drei";

import type {
  MineScheme,
  SectionId,
} from "../domain/model";

import { MineLines } from "./MineLines";
import type { SceneStore } from "../application/stores/SceneStore";


interface MineCanvasProps {
  scheme: MineScheme;
  sceneStore: SceneStore;
  onSectionClick: (sectionId: SectionId) => void;
  onClearSelection: () => void;
}

export function MineCanvas({
  scheme,
  sceneStore,
  onSectionClick,
  onClearSelection
}: MineCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [60, 60, 60], fov: 50 }}
      onPointerMissed={event => {
        if (event.button === 0) {
          onClearSelection();
        }
      }}
      onCreated={({ raycaster }) => {
        raycaster.params.Line.threshold = 8;
      }}
    >
      <color attach="background" args={["#111827"]} />

      <OrbitControls makeDefault />

      <Bounds fit clip observe margin={1.3}>
        <MineLines
          scheme={scheme}
          sceneStore={sceneStore}
          onSectionClick={onSectionClick}
        />
      </Bounds>
    </Canvas>
  );
}