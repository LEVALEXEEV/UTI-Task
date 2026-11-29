import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls } from "@react-three/drei";

import type {
  MineScheme,
  SectionId,
} from "../domain/model";

import { MineLines } from "./MineLines";


interface MineCanvasProps {
  scheme: MineScheme;
  visibleSectionIds: readonly SectionId[];
  selectedSectionIds: readonly SectionId[];
  onSectionClick: (sectionId: SectionId) => void;
  onClearSelection: () => void;
}

export function MineCanvas({
  scheme,
  visibleSectionIds,
  selectedSectionIds,
  onSectionClick,
  onClearSelection
}: MineCanvasProps) {
  return (
    <Canvas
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
          visibleSectionIds={visibleSectionIds}
          selectedSectionIds={selectedSectionIds}
          onSectionClick={onSectionClick}
        />
      </Bounds>
    </Canvas>
  );
}