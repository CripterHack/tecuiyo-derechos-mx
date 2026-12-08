import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import CasosEstudio from "./CasosEstudio";

afterEach(cleanup);

it("distingue nueve escenarios ficticios de expedientes o resultados reales", () => {
  render(<MemoryRouter><CasosEstudio /></MemoryRouter>);
  expect(screen.getByText(/Los escenarios son ficticios/)).toBeInTheDocument();
  expect(screen.getAllByText("Aspectos que requieren valoración:")).toHaveLength(9);
  expect(screen.queryByText("Resultado Obtenido:")).not.toBeInTheDocument();
  expect(screen.queryByText(/\$180,000|\$85,000|45%/)).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ley Federal del Trabajo oficial" })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf");
});

it("enlaza la estimación parcial sin prometer una liquidación completa ni anidar botones", () => {
  render(<MemoryRouter><CasosEstudio /></MemoryRouter>);
  const calculator = screen.getByRole("link", { name: "Estimar prestaciones proporcionales" });
  expect(calculator).toHaveAttribute("href", "/calculadora");
  expect(screen.queryByText("Calcular Liquidación")).not.toBeInTheDocument();
  for (const link of screen.getAllByRole("link")) expect(link.querySelector("button")).toBeNull();
});
