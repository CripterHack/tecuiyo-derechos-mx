import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import ArticuloDetalle from "./ArticuloDetalle";
import Biblioteca from "./Biblioteca";
import { findArticleDetail } from "@/data/articleDetails";

const OFFICIAL_LFT_URL = "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf";

function renderPage(path = "/biblioteca") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/biblioteca/:id" element={<ArticuloDetalle />} />
      </Routes>
    </MemoryRouter>,
  );
}

function articleLinks() {
  return screen.getAllByRole("link")
    .map(link => link.getAttribute("href") ?? "")
    .filter(href => href.startsWith("/biblioteca/art"));
}

afterEach(cleanup);

describe("Enlaces de la biblioteca legal", () => {
  it("resuelve los enlaces internos anunciados por el catálogo y sus artículos relacionados", () => {
    renderPage();
    const pendingRoutes = articleLinks();
    const visitedRoutes = new Set<string>();
    expect(pendingRoutes.length).toBeGreaterThan(0);
    const firstArticleLink = screen.getAllByRole("link")
      .find(link => link.getAttribute("href") === pendingRoutes[0])!;
    fireEvent.click(firstArticleLink);
    expect(screen.getByRole("heading", { name: /^Artículo \d+(?: Ter)? -/ })).toBeInTheDocument();

    while (pendingRoutes.length > 0) {
      const path = pendingRoutes.shift()!;
      if (visitedRoutes.has(path)) continue;
      visitedRoutes.add(path);
      cleanup();
      renderPage(path);

      expect(screen.queryByRole("heading", { name: /Artículo no encontrado|Resumen no disponible/ }), path).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /^Artículo \d+(?: Ter)? -/ }), path).toBeInTheDocument();
      pendingRoutes.push(...articleLinks());
    }
  });

  it("envía un artículo relacionado sin resumen local al texto oficial", () => {
    renderPage("/biblioteca/art48");
    const sourceLink = screen.getByRole("link", { name: "Consultar art. 870 en LFT oficial" });
    expect(sourceLink).toHaveAttribute("href", OFFICIAL_LFT_URL);
    expect(sourceLink).toHaveAttribute("target", "_blank");
    expect(sourceLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText(/No hay resumen local de algunos artículos relacionados/)).toBeInTheDocument();
    expect(articleLinks()).not.toContain("/biblioteca/art870");
  });

  it("explica el alcance y ofrece la fuente oficial para un enlace antiguo sin resumen", () => {
    renderPage("/biblioteca/art870");
    expect(screen.getByRole("heading", { name: "Resumen no disponible" })).toBeInTheDocument();
    expect(screen.getByText(/no tiene un resumen local/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Consultar LFT oficial" })).toHaveAttribute("href", OFFICIAL_LFT_URL);
    expect(screen.queryByText("El artículo solicitado no existe.")).not.toBeInTheDocument();
  });
});

it("mantiene el título de cada tarjeta coherente con el detalle y conserva las 37 rutas del catálogo", () => {
  renderPage();
  const links = screen.getAllByRole("link", { name: "Leer resumen" });
  expect(links).toHaveLength(37);
  expect(new Set(links.map(link => link.getAttribute("href"))).size).toBe(37);
  for (const link of links) {
    const id = link.getAttribute("href")!.split("/").at(-1);
    const article = findArticleDetail(id)!;
    const card = link.closest(".legal-card")!;
    expect(card.textContent).toContain(article.titulo);
    expect(card.textContent).toContain(`Art. ${article.numero}`);
  }
});

it("conserva el filtro por palabras clave y abre la fuente de un resumen revisado", () => {
  renderPage();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "subordinación" } });
  const links = screen.getAllByRole("link", { name: "Leer resumen" });
  expect(links).toHaveLength(1);
  expect(links[0]).toHaveAttribute("href", "/biblioteca/art20");
  fireEvent.click(links[0]);
  expect(screen.getByText("2026-11-27")).toBeInTheDocument();
  expect(screen.getByText(/Paráfrasis educativa/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Fuente oficial consultada para este resumen" })).toHaveAttribute("href", OFFICIAL_LFT_URL);
});

it.each(["art33", "art49", "art78", "art89", "art685-ter"])("publica el resumen %s con fuente oficial", id => {
  renderPage(`/biblioteca/${id}`);
  expect(screen.getByRole("heading", { name: /^Artículo \d+(?: Ter)? -/ })).toBeInTheDocument();
  expect(screen.getByText("2026-12-06")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Fuente oficial consultada para este resumen" })).toHaveAttribute("href", OFFICIAL_LFT_URL);
});

it("encuentra artículos sin tildes y anuncia la cantidad de resultados", () => {
  renderPage();
  fireEvent.change(screen.getByRole("searchbox", { name: "Buscar resúmenes de la LFT" }), { target: { value: "  subordinacion  " } });
  expect(screen.getByRole("status")).toHaveTextContent("1 resumen encontrado");
  expect(screen.getByRole("link", { name: "Leer resumen" })).toHaveAttribute("href", "/biblioteca/art20");
});

it("distingue los periodos de los salarios mínimos y enlaza ambas resoluciones del DOF", () => {
  renderPage();
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Documentos Complementarios" }), {
    button: 0,
    ctrlKey: false,
  });
  expect(screen.getByText(/aplicables del 1 de enero al 31 de diciembre de 2026/)).toBeInTheDocument();
  expect(screen.getByText(/aplicables a partir del 1 de enero de 2027/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver online: Salarios mínimos de 2026 (DOF)" }))
    .toHaveAttribute("href", "https://dof.gob.mx/nota_detalle.php?codigo=5775534&fecha=09%2F12%2F2025");
  expect(screen.getByRole("link", { name: "Ver online: Salarios mínimos de 2027 (DOF)" }))
    .toHaveAttribute("href", "https://dof.gob.mx/nota_detalle.php?codigo=5808309&fecha=21%2F12%2F2026");
});
