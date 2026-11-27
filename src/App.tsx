import { Canvas } from "@react-three/fiber";
import { observer } from "mobx-react-lite";
import { appStore } from "./stores/appStore";
import { decodeXml } from "./parsing/decodeXml";
import { parseSchemeXml } from "./parsing/parseSchemeXml";
import { xmlSchemeSchema } from "./parsing/xmlSchemas";
import { mapXmlToDomain } from "./parsing/mapXmlToDomain";
import { validateReferences } from "./domain/validateScheme";

const response = await fetch("/samples/MIM_Scheme.xml");
const buffer = await response.arrayBuffer();

// buffer уже получен через response.arrayBuffer()
const xml = decodeXml(buffer);
const parsed = parseSchemeXml(xml);
const validated = xmlSchemeSchema.parse(parsed);

const { scheme, initialHorizonVisibility } =
  mapXmlToDomain(validated);

const issues = validateReferences(scheme);

if (issues.length > 0) {
  console.table(issues);
  throw new Error(`Найдены некорректные ссылки: ${issues.length}.`);
}

console.table({
  nodes: scheme.nodes.size,
  sections: scheme.sections.size,
  excavations: scheme.excavations.size,
  horizons: scheme.horizons.size,
});


const App = observer(() => (
  <Canvas>
    <color attach="background" args={[appStore.backgroundColor]} />
  </Canvas>
));

export default App;
