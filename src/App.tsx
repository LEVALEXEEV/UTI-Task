import { useState } from "react";
import { validateReferences } from "./domain/validateScheme";
import { decodeXml } from "./parsing/decodeXml";
import { mapXmlToDomain } from "./parsing/mapXmlToDomain";
import { parseSchemeXml } from "./parsing/parseSchemeXml";
import { xmlSchemeSchema } from "./parsing/xmlSchemas";
import { MineViewer } from "./ui/MineViewer";
import { AppStore } from "./application/stores/AppStore";

const response = await fetch("/samples/MIM_Scheme.xml");
const buffer = await response.arrayBuffer();
const xml = decodeXml(buffer);
const parsed = parseSchemeXml(xml);
const validated = xmlSchemeSchema.parse(parsed);
const { scheme, initialHorizonVisibility } =
  mapXmlToDomain(validated);

const issues = validateReferences(scheme);

if (issues.length > 0) {
  console.table(issues);
  throw new Error(`Некорректные ссылки: ${issues.length}.`);
}

export default function App() {
  const [store] = useState(() => new AppStore());
  store.openScheme(scheme, initialHorizonVisibility);

  return (
    <main style={{ width: "100%", height: "100dvh" }}>
      <MineViewer store={store} />
    </main>
  );
}