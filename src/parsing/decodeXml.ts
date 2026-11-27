export function decodeXml(buffer: ArrayBuffer): string {
  const decoder = new TextDecoder("windows-1251", {
    fatal: true,
  });

  return decoder.decode(buffer);
}