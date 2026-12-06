import { cleanup, render, screen } from "@testing-library/react";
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
