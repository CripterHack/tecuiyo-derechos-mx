import { describe, expect, it } from "vitest";
import { matchesSearch, normalizeSearch } from "./searchText";
describe("búsqueda española normalizada", () => {
  it("ignora tildes, mayúsculas y espacios", () => {
    expect(normalizeSearch("  CONTRATACIÓN    LABORAL ")).toBe("contratacion laboral");
    expect(matchesSearch("indemnizacion", ["Indemnización"])).toBe(true);
    expect(matchesSearch("mexico", ["Ciudad de México"])).toBe(true);
    expect(matchesSearch("", ["vacaciones"])).toBe(true);
    expect(matchesSearch("aguinaldo", ["vacaciones"])).toBe(false);
  });
});
