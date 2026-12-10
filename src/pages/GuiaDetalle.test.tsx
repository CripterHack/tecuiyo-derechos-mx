import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { guiasPrincipales } from "@/data/guias";
import GuiaDetalle from "./GuiaDetalle";

function renderGuide(id = "1") {
  return render(
    <MemoryRouter initialEntries={[`/guias/${id}`]}>
      <Routes>
        <Route path="/guias/:id" element={<GuiaDetalle />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Lectura completa de las guías", () => {
  it("distingue la presunción por falta de aviso de una determinación definitiva", () => {
    renderGuide();
    expect(screen.getByText(/la ausencia del aviso no demuestra por sí sola/)).toBeInTheDocument();
    expect(screen.getByText(/el artículo 47 presume que la separación fue injustificada, salvo que se demuestre lo contrario/)).toBeInTheDocument();
    const step = screen.getByRole("article", { name: "Identifica si tu despido fue justificado" });
    expect(within(step).getByText(/La falta de aviso genera presunción de separación injustificada, salvo prueba en contrario/)).toBeInTheDocument();
    expect(within(step).getByText(/Tribunal competente dentro de los cinco días hábiles siguientes/)).toBeInTheDocument();
    expect(screen.queryByText("No se siguió el procedimiento legal correcto")).not.toBeInTheDocument();
  });

  it("distingue la asistencia a conciliación, su plazo legal y sus excepciones", () => {
    renderGuide();
    const step = screen.getByRole("article", { name: "Participa en el proceso de conciliación cuando corresponda" });
    expect(within(step).getByText(/debes acudir personalmente; puedes recibir acompañamiento/)).toBeInTheDocument();
    expect(within(step).getByText(/máximo de 45 días naturales para el procedimiento de conciliación, no para el juicio/)).toBeInTheDocument();
    const trial = screen.getByRole("article", { name: "Sigue el juicio laboral si es necesario" });
    expect(within(trial).getByText(/exento de la conciliación previa conforme al artículo 685 Ter/)).toBeInTheDocument();
    expect(within(trial).getByText("Tiempo orientativo: Variable")).toBeInTheDocument();
    expect(screen.queryByText("Lleva un representante si es necesario")).not.toBeInTheDocument();
  });

  it("hace visible la advertencia urgente sobre el plazo y la conciliación", () => {
    renderGuide();
    expect(screen.getByText(/El artículo 518 establece un plazo general de 2 meses/)).toBeInTheDocument();
    expect(screen.getByText("La solicitud de conciliación suspende el plazo; su reanudación se rige por el artículo 521. Busca asesoría gratuita cuanto antes")).toBeInTheDocument();
  });

  it.each(guiasPrincipales)("muestra consejos, documentos y tiempo de todos los pasos de $titulo", guide => {
    renderGuide(guide.id);
    for (const step of guide.pasoDetallado) {
      const article = screen.getByRole("article", { name: step.titulo });
      expect(within(article).getByText(step.descripcion)).toBeInTheDocument();
      if (step.tiempo) expect(within(article).getByText(`Tiempo orientativo: ${step.tiempo}`)).toBeInTheDocument();
      for (const document of step.documentos ?? []) expect(within(article).getByText(document)).toBeInTheDocument();
      for (const tip of step.tips ?? []) expect(within(article).getByText(tip)).toBeInTheDocument();
    }
  });

  it("distingue los tiempos orientativos de los plazos y los documentos sugeridos de los requisitos", () => {
    renderGuide();
    expect(screen.getByText(/Los tiempos junto a los pasos son orientativos; no son plazos legales/)).toBeInTheDocument();
    expect(screen.getByText(/Los documentos son ejemplos para preparar tu consulta/)).toBeInTheDocument();
    expect(screen.getByText(/Confirma con la autoridad cuáles aplican a tu situación/)).toBeInTheDocument();
    expect(screen.getByText("Tiempo estimado de lectura")).toBeInTheDocument();
  });

  it("permite ir a los pasos visibles sin simular un inicio ni guardar progreso", () => {
    const save = vi.spyOn(Storage.prototype, "setItem");
    renderGuide();
    const link = screen.getByRole("link", { name: "Leer los pasos" });
    const steps = screen.getByRole("region", { name: "Pasos de la guía" });
    expect(link).toHaveAttribute("href", "#steps-real");
    expect(steps).toHaveAttribute("id", "steps-real");
    fireEvent.click(link);
    expect(within(steps).getByText(/El artículo 518 establece un plazo general de 2 meses/)).toBeInTheDocument();
    expect(screen.getByText("No se guarda el progreso de lectura.")).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByText(/se ha iniciado correctamente|Iniciando guía|Progreso guardado/)).not.toBeInTheDocument();
    expect(save).not.toHaveBeenCalled();
  });

  it("presenta la transición anual de jornada y tiempo extraordinario con fuente oficial", () => {
    renderGuide("2");
    for (const text of [
      "2026: 48 ordinarias y 9 extraordinarias.",
      "2027: 46 ordinarias y 9 extraordinarias.",
      "2028: 44 ordinarias y 10 extraordinarias.",
      "2029: 42 ordinarias y 11 extraordinarias.",
      "2030: 40 ordinarias y 12 extraordinarias.",
    ]) expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText(/El artículo 68 limita el exceso a cuatro horas semanales/)).toBeInTheDocument();
    expect(screen.getByText("Verifica el umbral semanal según el año trabajado")).toBeInTheDocument();
    expect(screen.queryByText(/No puedes trabajar más de 3 horas extra/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "decreto publicado en el DOF el 1 de mayo de 2026" })).toHaveAttribute("href", "https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537");
  });

  it("ofrece volver a las guías cuando el enlace no existe", () => {
    renderGuide("no-existe");
    expect(screen.getByRole("heading", { name: "Guía no encontrada" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver a Guías" })).toHaveAttribute("href", "/guias");
    expect(screen.queryByRole("link", { name: "Leer los pasos" })).not.toBeInTheDocument();
  });
});

it.each(guiasPrincipales)("enlaza fuentes oficiales para $titulo y no ofrece artículos sin destino", guide => {
  renderGuide(guide.id);
  expect(screen.getByRole("link", { name: "Consultar LFT oficial (texto completo)" })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf");
  for (const reference of guide.articulosLFT) {
    const name = new RegExp(`^${reference.replace(".", "\\.")}(?: \\(fuente oficial\\))?$`);
    const link = screen.getByRole("link", { name });
    expect(link.getAttribute("href")).toMatch(/^(\/biblioteca\/art[0-9]+(?:-ter)?|https:\/\/www\.diputados\.gob\.mx\/LeyesBiblio\/pdf\/LFT\.pdf)$/);
  }
});

it.each(guiasPrincipales)("muestra fecha, alcance y fuentes de la revisión editorial de $titulo", guide => {
  renderGuide(guide.id);
  const review = within(screen.getByRole("region", { name: "Trazabilidad editorial" }));
  expect(review.getByText(guide.editorialReview.reviewedAt)).toBeInTheDocument();
  expect(review.getByText(guide.editorialReview.scope)).toBeInTheDocument();
  for (const source of guide.editorialReview.sources) {
    expect(review.getByRole("link", { name: source.label })).toHaveAttribute("href", source.url);
  }
  expect(review.getByText(/no acredita una revisión jurídica profesional/i)).toBeInTheDocument();
});

it("no trata el artículo 47 como una lista exhaustiva para el personal de confianza", () => {
  renderGuide();
  expect(screen.getByText(/artículo 185 permite rescindir por un motivo razonable de pérdida de confianza/)).toBeInTheDocument();
  expect(screen.getByText(/funciones efectivas, no por el nombre del puesto/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Art. 185 (fuente oficial)" })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf");
});


it("distingue el pago de finiquito del documento que lo desglosa", () => {
  renderGuide("3");
  expect(screen.getByText(/El finiquito es el pago de salarios y prestaciones pendientes/)).toBeInTheDocument();
  expect(screen.getByText(/El documento de finiquito desglosa los conceptos/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "PROFEDET, renuncia voluntaria" })).toHaveAttribute("href", "https://www.profedet.gob.mx/micrositio/index.php/renuncia-voluntaria");
});
