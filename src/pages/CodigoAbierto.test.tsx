import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import CodigoAbierto from "./CodigoAbierto";

afterEach(cleanup);

it("expone el contenido principal y un enlace sin controles interactivos anidados", () => {
  render(<MemoryRouter><CodigoAbierto /></MemoryRouter>);
  expect(screen.getByRole("main")).toContainElement(screen.getByRole("heading", { level: 1, name: "Código Abierto" }));
  const home = screen.getByRole("link", { name: "Volver al inicio" });
  expect(home).toHaveAttribute("href", "/");
  expect(home.querySelector("button")).toBeNull();
});
