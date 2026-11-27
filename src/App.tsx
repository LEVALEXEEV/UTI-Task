import { Canvas } from "@react-three/fiber";
import { observer } from "mobx-react-lite";
import { appStore } from "./stores/appStore";
import { sampleScheme } from "./domain/sampleScheme";
import { validateReferences } from "./domain/validateScheme";

const issues = validateReferences(sampleScheme);

console.log(issues);

const App = observer(() => (
  <Canvas>
    <color attach="background" args={[appStore.backgroundColor]} />
  </Canvas>
));

export default App;
