import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { GUIDE_REVIEWS, SITUATION_REVIEWS } from "@/data/editorialReviews";
import { EditorialSources } from "./EditorialSources";

afterEach(cleanup);

it.each([GUIDE_REVIEWS["1"], SITUATION_REVIEWS["1"]])("distingue el contraste puntual de la revisión base", (review) => {
  render(<EditorialSources review={review} />);
  expect(screen.getByText("2026-12-06")).toHaveAttribute("datetime", "2026-12-06");
  expect(screen.getByText("2026-12-08")).toHaveAttribute("datetime", "2026-12-08");
  expect(screen.getByRole("link", { name: /art\. 9:/i })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf#page=4");
  expect(screen.getByRole("link", { name: /art\. 185:/i })).toHaveAttribute("href", "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf#page=59");
  expect(screen.getByText(/no acredita una revisión jurídica profesional/)).toBeInTheDocument();
});
