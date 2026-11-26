import { Canvas } from "@react-three/fiber";
import { observer } from "mobx-react-lite";
import { appStore } from "./stores/appStore";

const App = observer(() => (
  <Canvas>
    <color attach="background" args={[appStore.backgroundColor]} />
  </Canvas>
));

export default App;
