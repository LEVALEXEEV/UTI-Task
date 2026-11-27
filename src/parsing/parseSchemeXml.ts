import { XMLParser } from "fast-xml-parser";

const entityTags = new Set([
  "Node",
  "Section",
  "Excavation",
  "Horizon",
]);

const parser = new XMLParser({
  ignoreAttributes: true,

  parseTagValue: false,

  trimValues: true,
  ignoreDeclaration: true,

  isArray: tagName => entityTags.has(tagName),
});

export function parseSchemeXml(xml: string): unknown {
   const document = new DOMParser().parseFromString(
    xml,
    "application/xml",
  );

  const error = document.querySelector("parsererror");

  if (error) {
    throw new Error(
      `Некорректный XML: ${error.textContent?.trim()}`,
    );
  }

  return parser.parse(xml);
}