import { describe, expect, it } from "vitest";
import { sanitizeHtml } from "@/utils/sanitizer";
import { findArticleDetail, OFFICIAL_LFT_URL, WORKING_HOURS_DECREE_URL } from "./articleDetails";

function articleDocument(id: string) {
  const article = findArticleDetail(id);
  expect(article, `Existe el resumen ${id}`).toBeDefined();
  return new DOMParser().parseFromString(sanitizeHtml(`${article!.contenido}${article!.explicacion}`), "text/html");
}

describe("Regresiones editoriales contrastadas con fuentes oficiales el 13 de octubre de 2026", () => {
  it("mantiene el artículo 85 en su tema de salario remunerador y mínimo", () => {
    const article = findArticleDetail("art85")!;
    expect(article.numero).toBe("85");
    expect(article.titulo).toMatch(/remunerador/i);
    expect(articleDocument("art85").body.textContent).toMatch(/mínimo/i);
    expect(article.titulo).not.toMatch(/trabajo igual/i);
  });

  it("incluye la designación de beneficiarios entre los requisitos resumidos del artículo 25", () => {
    expect(articleDocument("art25").body.textContent).toMatch(/beneficiarios/i);
  });

  it.each(["art24", "art25"])("%s conserva derechos sin prometer certeza automática de cualquier afirmación", id => {
    const text = articleDocument(id).body.textContent ?? "";
    expect(text).toMatch(/26/);
    expect(text).toMatch(/derechos/i);
    expect(text).not.toMatch(/se presumen ciertas las afirmaciones/i);
  });

  it("distingue la jornada mixta de la nocturna en el umbral de 3.5 horas", () => {
    const paragraphs = [...articleDocument("art61").querySelectorAll("p")].map(paragraph => paragraph.textContent ?? "");
    const classification = paragraphs.find(text => /3\.5/.test(text)) ?? "";
    expect(classification).toMatch(/mixta.*menos de 3\.5/i);
    expect(classification).toMatch(/3\.5.*o más.*nocturna/i);
    expect(classification).toMatch(/60/);
  });

  it("diferencia el pago ordinario por riesgo del artículo 67 y el doble por horas extraordinarias del 66", () => {
    const article = findArticleDetail("art67")!;
    const text = articleDocument("art67").body.textContent ?? "";
    expect(article.titulo).toMatch(/riesgo|siniestro/i);
    expect(text).toMatch(/65/);
    expect(text).toMatch(/igual|misma/i);
    expect(text).toMatch(/ordinaria|ordinario/i);
    expect(text).not.toMatch(/200%|al doble|\$200/);
  });

  it("publica los umbrales extraordinarios de la transición completa, sin anticipar doce horas en 2026", () => {
    const rows = [...articleDocument("art66").querySelectorAll("tbody tr")]
      .map(row => [...row.querySelectorAll("td")].map(cell => Number(cell.textContent?.trim())));
    expect(rows).toEqual([[2026, 9], [2027, 9], [2028, 10], [2029, 11], [2030, 12]]);
    const text = articleDocument("art66").body.textContent ?? "";
    expect(text).toMatch(/4 horas diarias/i);
    expect(text).toMatch(/4 días/i);
    expect(text).not.toMatch(/máximo diario:\s*3|máximo semanal:\s*3/i);
  });

  it("presenta los límites adicionales del 68 y remite al umbral anual, sin tratar la hora diez como fija para siempre", () => {
    const text = articleDocument("art68").body.textContent ?? "";
    expect(text).toMatch(/4 horas.*semana/i);
    expect(text).toMatch(/12 horas.*día/i);
    expect(text).toMatch(/umbral.*66/i);
    expect(text).not.toMatch(/hora 10 en adelante|horas 10\+ extra/i);
  });

  it("preserva las fuentes y la fecha de revisión del 13 de octubre en estas siete entradas", () => {
    for (const id of ["art24", "art25", "art85", "art61", "art66", "art67", "art68"]) {
      const article = findArticleDetail(id)!;
      expect(article.textKind, id).toBe("educational-summary");
      expect(article.fechaRevision, id).toBe("2026-10-13");
      expect(article.sourceUrl, id).toBe(["art66", "art68"].includes(id) ? WORKING_HOURS_DECREE_URL : OFFICIAL_LFT_URL);
    }
  });
});

describe("Revisión editorial del 27 de noviembre de 2026", () => {
  it.each(["art20", "art21", "art82", "art90", "art58", "art87", "art47"])("%s identifica paráfrasis, fuente y fecha", id => {
    const article = findArticleDetail(id)!;
    expect(article.textKind).toBe("educational-summary");
    expect(article.sourceUrl).toBe(OFFICIAL_LFT_URL);
    expect(article.fechaRevision).toBe("2026-11-27");
  });

  it("distingue la presunción de relación laboral de una garantía de resultado", () => {
    const text = articleDocument("art21").body.textContent ?? "";
    expect(text).toMatch(/prueba en contrario/i);
    expect(text).not.toMatch(/protección automática|no necesitas demostrar|derechos garantizados/i);
  });

  it("no excluye el descanso cuando no se permite salir del lugar de trabajo", () => {
    const text = articleDocument("art58").body.textContent ?? "";
    expect(text).toMatch(/común acuerdo/i);
    expect(text).toMatch(/64/);
    expect(text).toMatch(/no puede salir/i);
    expect(text).not.toMatch(/no incluye/i);
  });

  it("distingue la integración salarial del concepto de salario", () => {
    expect(articleDocument("art82").body.textContent).toMatch(/artículo 84/i);
  });

  it("explica la protección contra la inflación y los mínimos generales y profesionales", () => {
    const text = articleDocument("art90").body.textContent ?? "";
    expect(text).toMatch(/inflación/i);
    expect(text).toMatch(/profesional/i);
  });

  it("indica el mínimo del aguinaldo, antes del 20 y proporcional aunque haya terminado la relación", () => {
    const text = articleDocument("art87").body.textContent ?? "";
    expect(text).toMatch(/15 días/i);
    expect(text).toMatch(/antes del 20 de diciembre/i);
    expect(text).toMatch(/aunque.*terminado/i);
    expect(text).not.toMatch(/fecha límite:\s*20 de diciembre/i);
  });

  it("evita presentar causales incompletas y avisa del efecto no absoluto de la falta de notificación", () => {
    const text = articleDocument("art47").body.textContent ?? "";
    expect(text).toMatch(/cinco días hábiles/i);
    expect(text).toMatch(/prueba en contrario/i);
    expect(text).toMatch(/no es una lista exhaustiva|lista completa/i);
  });
});


describe("Resúmenes prioritarios de diciembre", () => {
  it.each([12, 13, 14, 15, 26, 59, 60, 70, 71, 83, 84, 86, 162, 485, 486])("atribuye el artículo %s y su fecha de revisión", numero => {
    const article = findArticleDetail(`art${numero}`)!;
    expect(article.numero).toBe(String(numero));
    expect(article.sourceUrl).toBe(numero === 59 ? WORKING_HOURS_DECREE_URL : OFFICIAL_LFT_URL);
    expect(article.fechaRevision).toBe("2026-12-06");
    expect(article.textKind).toBe("educational-summary");
  });
  it.each([76, 79, 80, 81])("conserva la revisión anterior y explicita la fuente del artículo %s", numero => {
    const article = findArticleDetail(`art${numero}`)!;
    expect(article.fechaRevision).toBe("2026-10-13");
    expect(article.sourceUrl).toBe(OFFICIAL_LFT_URL);
    expect(article.textKind).toBe("educational-summary");
  });
});

describe("Revisión ampliada de indemnizaciones del 6 de diciembre", () => {
  it.each([48, 50])("atribuye el artículo %s", numero => {
    const article = findArticleDetail(`art${numero}`)!;
    expect(article.fechaRevision).toBe("2026-12-06");
    expect(article.sourceUrl).toBe(OFFICIAL_LFT_URL);
    expect(article.textKind).toBe("educational-summary");
  });
  it("distingue salarios vencidos de los intereses del artículo 48", () => {
    const text = articleDocument("art48").body.textContent ?? "";
    expect(text).toMatch(/12 meses/);
    expect(text).toMatch(/2% sobre el importe de 15 meses/);
    expect(text).toMatch(/excepciones del artículo 49/);
  });
  it("no universaliza el artículo 50 y distingue integración y prima", () => {
    const text = articleDocument("art50").body.textContent ?? "";
    expect(text).toMatch(/20 días por año no se suman automáticamente/);
    expect(text).toMatch(/plataformas digitales/);
    expect(text).toMatch(/30 días efectivamente trabajados/);
    expect(text).toMatch(/prima de antigüedad tiene reglas distintas/);
  });
});

describe("Nuevos resúmenes contrastados el 6 de diciembre", () => {
  it.each([["art33", "33"], ["art49", "49"], ["art78", "78"], ["art89", "89"], ["art685-ter", "685 Ter"]])("identifica %s con número, alcance, fecha y fuente", (id, numero) => {
    const article = findArticleDetail(id)!;
    expect(article.numero).toBe(numero);
    expect(article.fechaRevision).toBe("2026-12-06");
    expect(article.sourceUrl).toBe(OFFICIAL_LFT_URL);
    expect(article.textKind).toBe("educational-summary");
  });
  it("distingue reglas y sus excepciones", () => {
    expect(articleDocument("art33").body.textContent).toMatch(/nulidad sólo de las cláusulas/);
    expect(articleDocument("art49").body.textContent).toMatch(/plataformas digitales.*derechos colectivos/);
    expect(articleDocument("art78").body.textContent).toMatch(/doce días continuos/);
    expect(articleDocument("art89").body.textContent).toMatch(/treinta días efectivamente trabajados/);
    expect(articleDocument("art685-ter").body.textContent).toMatch(/no garantiza el éxito/);
  });
});
