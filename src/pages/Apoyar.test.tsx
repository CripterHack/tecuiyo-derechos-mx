import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import Apoyar from "./Apoyar";

afterEach(cleanup);

it("mantiene la ayuda voluntaria, externa y sin confirmación local de pago", () => {
  render(<MemoryRouter initialEntries={["/apoyar?success=true"]}><Apoyar /></MemoryRouter>);
  expect(screen.getByText(/Las aportaciones son opcionales/)).toBeInTheDocument();
  expect(screen.getByText(/patrocinio mensual o puntual que estén disponibles/)).toBeInTheDocument();
  expect(screen.getByText(/Tecuiyo no solicita datos bancarios ni confirma transacciones/)).toBeInTheDocument();
  for (const [name, href] of [
    ["Abrir PayPal", "https://www.paypal.com/paypalme/cripterhack"],
    ["Abrir GitHub Sponsors", "https://github.com/sponsors/CripterHack"],
  ]) {
    const link = screen.getByRole("link", { name });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  expect(screen.getByRole("link", { name: "Contribuir al proyecto" })).toHaveAttribute("href", "/codigo-abierto");
  expect(screen.getByRole("link", { name: "Preparar un correo" })).toHaveAttribute("href", expect.stringContaining("mailto:dev@izignamx.com"));
  expect(screen.queryByText(/pago confirmado|donación recibida/i)).not.toBeInTheDocument();
});
