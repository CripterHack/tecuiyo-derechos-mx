import { z } from "zod";

const calendarDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}, "La fecha debe ser un día real en formato YYYY-MM-DD.");


// Compartido por el navegador, la investigación RSS y la validación de CI.
export const NewsItemSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(5),
  date: calendarDate,
  summary: z.string().trim().min(10),
  link: z.string().url().refine((value) => {
    try {
      const url = new URL(value);
      return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "La noticia debe enlazar a HTTP/HTTPS sin credenciales en la URL."),
  source: z.string().trim().min(2),
});

// Solo las fichas publicadas requieren contraste editorial y una fuente oficial directa.
// Esta validación estructural no demuestra que el resumen sea correcto por sí sola.
export const PublishedNewsItemSchema = NewsItemSchema.extend({
  reviewedAt: calendarDate,
  status: z.enum(["anuncio", "orientacion", "norma-con-transicion", "norma"]),
}).refine((item) => {
  try {
    const url = new URL(item.link);
    return url.protocol === "https:" && !url.username && !url.password && (url.hostname === "gob.mx" || url.hostname.endsWith(".gob.mx"));
  } catch {
    return false;
  }
}, { path: ["link"], message: "La publicación requiere un enlace directo HTTPS a una fuente oficial mexicana." })
  .refine(item => item.reviewedAt >= item.date, { path: ["reviewedAt"], message: "La revisión no puede preceder a la publicación." });
