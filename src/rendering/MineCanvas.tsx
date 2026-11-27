import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls } from "@react-three/drei";

import type { MineScheme } from "../domain/model";
import { MineLines } from "./MineLines";

interface MineCanvasProps {
  scheme: MineScheme;
}

export function MineCanvas({ scheme }: MineCanvasProps) {
  return (
    <Canvas camera={{ position: [60, 60, 60], fov: 50 }}>
      <color attach="background" args={["#111827"]} />

      <OrbitControls makeDefault />

      <Bounds fit clip observe margin={1.3}>
        <MineLines scheme={scheme} />
      </Bounds>
    </Canvas>
  );
}