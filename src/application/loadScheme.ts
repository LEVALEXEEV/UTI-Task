import { decodeXml } from "../parsing/decodeXml";
import { parseSchemeXml } from "../parsing/parseSchemeXml";
import { xmlSchemeSchema } from "../parsing/xmlSchemas";
import {
  mapXmlToDomain,
  type MappedScheme,
} from "../parsing/mapXmlToDomain";

import { validateReferences } from "../domain/validateScheme";

export async function loadScheme(
  url: string,
  signal?: AbortSignal,
): Promise<MappedScheme> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Не удалось загрузить схему: HTTP ${response.status}.`,
    );
  }

  const buffer = await response.arrayBuffer();
  const xml = decodeXml(buffer);
  const parsed = parseSchemeXml(xml);
  const validated = xmlSchemeSchema.parse(parsed);

  const result = mapXmlToDomain(validated);
  const issues = validateReferences(result.scheme);

  if (issues.length > 0) {
    throw new Error(
      `В схеме найдены некорректные ссылки: ${issues.length}. ` +
      issues[0]!.message,
    );
  }

  return result;
}