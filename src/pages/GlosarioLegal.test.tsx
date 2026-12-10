import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import GlosarioLegal from "./GlosarioLegal";

afterEach(cleanup);
it("distingue umbrales de horas extra y subsidio del IMSS", () => {
  render(<MemoryRouter><GlosarioLegal /></MemoryRouter>);
  expect(screen.getByText(/9 horas en 2026 y 2027, 10 en 2028/)).toBeInTheDocument();
  expect(screen.getByText(/subsidio del IMSS equivale al 100%/)).toBeInTheDocument();
  expect(screen.queryByText(/cubierta íntegramente por el patrón/)).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "LSS" })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LSS.pdf");
});

it("distingue mínimos y ejemplos de importes individuales, y explica el límite del reparto de utilidades", () => {
  render(<MemoryRouter><GlosarioLegal /></MemoryRouter>);
  expect(screen.getByText(/Prestación anual de al menos 15 días/)).toBeInTheDocument();
  expect(screen.getByText(/10% de la renta gravable entre las personas.*no a cada individuo/i)).toBeInTheDocument();
  expect(screen.getByText(/tres meses de salario y el promedio de los últimos tres años de PTU/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "reparto de utilidades 2026 (SAT)" })).toHaveAttribute("href", "https://www.sat.gob.mx/minisitio/RepartodeUtilidades/personas.html");
  expect(screen.queryByText(/mutuo consentimiento no genera indemnización/i)).not.toBeInTheDocument();
});

it("filtra por categoría real, combina búsqueda sin acentos y ofrece restablecer", () => {
  const { container } = render(<MemoryRouter><GlosarioLegal /></MemoryRouter>);
  const category = screen.getByRole("button", { name: "Seguridad Social" });
  fireEvent.click(category);
  expect(category).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("heading", { name: "Incapacidad" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Aguinaldo" })).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("searchbox", { name: "Buscar término legal" }), { target: { value: "  RIESGO DE TRABAJO  " } });
  expect(screen.getByRole("heading", { name: "Riesgo de Trabajo" })).toBeInTheDocument();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "xyz-no-existe" } });
  expect(screen.getByText("No se encontraron términos")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Restablecer búsqueda y categoría" }));
  expect(screen.getByRole("button", { name: "Todas las categorías" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("heading", { name: "Aguinaldo" })).toBeInTheDocument();
  expect(container.querySelector("a button")).toBeNull();
});


it("describe el finiquito como un pago, no como un mero documento", () => {
  render(<MemoryRouter><GlosarioLegal /></MemoryRouter>);
  expect(screen.getByText(/Pago de salarios y prestaciones pendientes al terminar la relación laboral/)).toBeInTheDocument();
});
