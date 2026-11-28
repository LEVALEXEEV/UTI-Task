import { SceneStore } from "./application/stores/sceneStore";
import { decodeXml } from "./parsing/decodeXml";
import { mapXmlToDomain } from "./parsing/mapXmlToDomain";
import { parseSchemeXml } from "./parsing/parseSchemeXml";
import { xmlSchemeSchema } from "./parsing/xmlSchemas";
import { MineCanvas } from "./rendering/MineCanvas";

const response = await fetch("/samples/MIM_Scheme.xml");
const buffer = await response.arrayBuffer();
const xml = decodeXml(buffer);
const parsed = parseSchemeXml(xml);
const validated = xmlSchemeSchema.parse(parsed);
const { scheme, initialHorizonVisibility } = mapXmlToDomain(validated);

export default function App() {
  const store = new SceneStore(initialHorizonVisibility);
  return (
    <main style={{ width: "100%", height: "100dvh" }}>
      <MineCanvas scheme={scheme} />
    </main>
  );
}