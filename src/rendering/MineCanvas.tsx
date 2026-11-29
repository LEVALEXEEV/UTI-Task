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
}

export function MineCanvas({ scheme, visibleSectionIds, selectedSectionIds }: MineCanvasProps) {
  return (
    <Canvas camera={{ position: [60, 60, 60], fov: 50 }}>
      <color attach="background" args={["#111827"]} />

      <OrbitControls makeDefault />

      <Bounds fit clip observe margin={1.3}>
        <MineLines scheme={scheme} visibleSectionIds={visibleSectionIds} selectedSectionIds={selectedSectionIds}/>
      </Bounds>
    </Canvas>
  );
}