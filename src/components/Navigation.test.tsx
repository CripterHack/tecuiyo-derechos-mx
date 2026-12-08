import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { Navigation } from "./Navigation";

afterEach(cleanup);

function renderNavigation(path = "/") {
  return render(<MemoryRouter initialEntries={[path]}><Navigation /></MemoryRouter>);
}
it("usa botones disclosure normales, enlaces y devuelve el foco con Escape", () => {
  renderNavigation("/biblioteca");
  const trigger = screen.getByRole("button", { name: "Recursos" });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  const panel = document.getElementById(trigger.getAttribute("aria-controls")!)!;
  expect(panel).not.toBeVisible();
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(panel).toBeVisible();
  const link = within(panel).getByRole("link", { name: /Biblioteca Legal/ });
  expect(link).toHaveAttribute("aria-current", "page");
  expect(screen.queryByRole("menuitem")).not.toBeInTheDocument();
  link.focus();
  fireEvent.keyDown(link, { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(panel).not.toBeVisible();
});
it("permite cerrar primero los enlaces móviles y después la navegación con Escape", () => {
  renderNavigation();
  const menu = screen.getByRole("button", { name: "Abrir menú" });
  fireEvent.click(menu);
  const panel = screen.getByRole("group", { name: "Navegación móvil" });
  const trigger = within(panel).getByRole("button", { name: "Herramientas" });
  fireEvent.click(trigger);
  const link = within(panel).getByRole("link", { name: /Calculadora/ });
  link.focus();
  fireEvent.keyDown(link, { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(trigger, { key: "Escape" });
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");
  expect(panel).not.toBeVisible();
});
