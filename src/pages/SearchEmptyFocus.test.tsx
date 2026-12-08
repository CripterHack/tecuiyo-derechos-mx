import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import Biblioteca from "./Biblioteca";
import Buscador from "./Buscador";
import Directorio from "./Directorio";
import Formularios from "./Formularios";
import GlosarioLegal from "./GlosarioLegal";

afterEach(cleanup);

it.each([
  { Page: Biblioteca, name: "biblioteca", reset: "Ver todos los artículos" },
  { Page: Buscador, name: "buscador", reset: "Ver todas las situaciones" },
  { Page: Directorio, name: "directorio", reset: "Ver todas las autoridades" },
  { Page: Formularios, name: "formularios", reset: "Ver todos los recursos" },
  { Page: GlosarioLegal, name: "glosario", reset: "Restablecer búsqueda y categoría" },
])("conserva el foco de teclado al restaurar resultados en $name", ({ Page, reset }) => {
  render(<MemoryRouter><Page /></MemoryRouter>);
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "zzzz-no-existe-zzzz" } });
  const button = screen.getByRole("button", { name: reset });
  button.focus();
  expect(button).toHaveFocus();
  fireEvent.click(button);
  expect(search).toHaveValue("");
  expect(search).toHaveFocus();
  expect(screen.queryByRole("button", { name: reset })).not.toBeInTheDocument();
});
