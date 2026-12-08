/** Búsqueda de texto literal en español: ignora mayúsculas, tildes y espacios redundantes. */
export function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es-MX").trim().replace(/\s+/g, " ");
}
export function matchesSearch(query: string, fields: string[]): boolean {
  const normalized = normalizeSearch(query);
  return fields.some(field => normalizeSearch(field).includes(normalized));
}
