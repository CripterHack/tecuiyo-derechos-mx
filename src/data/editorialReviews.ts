import { OFFICIAL_LFT_URL, WORKING_HOURS_DECREE_URL } from "./articleDetails";

interface EditorialReviewEntry {
  reviewedAt: string;
  scope: string;
  sources: { label: string; url: string }[];
}

export interface EditorialReview extends EditorialReviewEntry {
  updates?: EditorialReviewEntry[];
}

const TRUST_DISMISSAL_REVIEW: EditorialReviewEntry = {
  reviewedAt: "2026-12-08",
  scope: "Regla especial para personal de confianza, categoría según las funciones efectivas y conservación de las vías de defensa (#109).",
  sources: [
    { label: "LFT, art. 9: personal de confianza", url: `${OFFICIAL_LFT_URL}#page=4` },
    { label: "LFT, art. 185: pérdida de confianza", url: `${OFFICIAL_LFT_URL}#page=59` },
  ],
};

// Fecha y alcance del contraste editorial con las fuentes indicadas, no un dictamen jurídico.
export const GUIDE_REVIEWS = {
  "1": {
    reviewedAt: "2026-12-06",
    scope: "Opciones de despido, excepciones de reinstalación, indemnizaciones y referencia a prescripción; no se determinan vías ni plazos individuales.",
    sources: [{ label: "LFT, arts. 47–50, 89, 518 y 521", url: OFFICIAL_LFT_URL }],
    updates: [TRUST_DISMISSAL_REVIEW],
  },
  "2": {
    reviewedAt: "2026-12-06",
    scope: "Jornada diaria/semanal, transición anual y remuneración del tiempo extraordinario.",
    sources: [{ label: "LFT, arts. 59–61, 66 y 68", url: OFFICIAL_LFT_URL }, { label: "Decreto de jornada, transitorios, 1 de mayo de 2026", url: WORKING_HOURS_DECREE_URL }],
  },
  "3": {
    reviewedAt: "2026-12-06",
    scope: "Prestaciones y requisitos de convenios, prima de antigüedad y sus bases (06-12-2026); definición de finiquito como pago contrastada con PROFEDET el 10-12-2026; sin cálculo individual.",
    sources: [{ label: "LFT, arts. 33, 76, 79, 80, 87, 162, 485 y 486", url: OFFICIAL_LFT_URL }, { label: "PROFEDET, renuncia voluntaria", url: "https://www.profedet.gob.mx/micrositio/index.php/renuncia-voluntaria" }],
  },
  "4": {
    reviewedAt: "2026-12-06",
    scope: "Obligaciones del empleador, rescisión y excepciones de conciliación; orientación general, no una ruta universal.",
    sources: [{ label: "LFT, arts. 2, 3 Bis, 51, 132 y 685 Ter", url: OFFICIAL_LFT_URL }],
  },
  "5": {
    reviewedAt: "2026-12-06",
    scope: "Existencia de derechos sin escrito, duración y reglas probatorias; no se garantiza un resultado.",
    sources: [{ label: "LFT, arts. 20, 21, 24–26, 35 y 784", url: OFFICIAL_LFT_URL }],
  },
  "6": {
    reviewedAt: "2026-12-06",
    scope: "Vacaciones, antigüedad, prima mínima, disfrute y plazo de concesión.",
    sources: [{ label: "LFT, arts. 76, 78–81", url: OFFICIAL_LFT_URL }],
  },
} satisfies Record<string, EditorialReview>;

export const SITUATION_REVIEWS = {
  "1": {
    reviewedAt: "2026-12-06",
    scope: "Causas y aviso de despido, reinstalación, indemnizaciones y referencias de prescripción.",
    sources: [{ label: "LFT, arts. 47–50, 518 y 521", url: OFFICIAL_LFT_URL }],
    updates: [TRUST_DISMISSAL_REVIEW],
  },
  "2": {
    reviewedAt: "2026-12-06",
    scope: "Umbral anual de tiempo extraordinario, recargos y límites.",
    sources: [{ label: "LFT, arts. 66 y 68", url: OFFICIAL_LFT_URL }, { label: "Decreto de jornada, 1 de mayo de 2026", url: WORKING_HOURS_DECREE_URL }],
  },
  "3": {
    reviewedAt: "2026-12-06",
    scope: "Mínimo anual de aguinaldo, oportunidad de pago y proporcionalidad.",
    sources: [{ label: "LFT, art. 87", url: OFFICIAL_LFT_URL }, { label: "PROFEDET, aguinaldo 2026", url: "https://www.gob.mx/profedet/documentos/preguntas-frecuentes-aguinaldo-2026" }],
  },
  "4": {
    reviewedAt: "2026-12-06",
    scope: "Mínimos de vacaciones y prima, disfrute, plazo de concesión y pago proporcional.",
    sources: [{ label: "LFT, arts. 76 y 78–81", url: OFFICIAL_LFT_URL }],
  },
  "5": {
    reviewedAt: "2026-12-06",
    scope: "Obligaciones y vías de orientación frente a violencia, acoso u hostigamiento; excepciones de conciliación.",
    sources: [{ label: "LFT, arts. 2, 3 Bis, 51, 132 y 685 Ter", url: OFFICIAL_LFT_URL }],
  },
  "6": {
    reviewedAt: "2026-12-06",
    scope: "Prestaciones devengadas, convenios y prima de antigüedad.",
    sources: [{ label: "LFT, arts. 33, 76, 79, 80, 87, 162, 485 y 486", url: OFFICIAL_LFT_URL }],
  },
  "7": {
    reviewedAt: "2026-12-06",
    scope: "Requisitos del escrito, relación laboral, duración y distribución de carga probatoria.",
    sources: [{ label: "LFT, arts. 20, 21, 24–26, 35 y 784", url: OFFICIAL_LFT_URL }],
  },
  "8": {
    reviewedAt: "2026-12-06",
    scope: "Reducción de salario como posible causa de rescisión, plazo legal y remisión indemnizatoria; no determina procedencia.",
    sources: [{ label: "LFT, arts. 50–52", url: OFFICIAL_LFT_URL }],
  },
  "9": {
    reviewedAt: "2026-12-06",
    scope: "Prima dominical y distinción del trabajo en descanso semanal.",
    sources: [{ label: "LFT, arts. 69, 71 y 73", url: OFFICIAL_LFT_URL }, { label: "Decreto de jornada, 1 de mayo de 2026", url: WORKING_HOURS_DECREE_URL }],
  },
  "10": {
    reviewedAt: "2026-12-06",
    scope: "Protección por embarazo y maternidad, excepciones de conciliación; no declara discriminación automática.",
    sources: [{ label: "LFT, arts. 133, 170 y 685 Ter", url: OFFICIAL_LFT_URL }],
  },
  "11": {
    reviewedAt: "2026-12-06",
    scope: "Suspensión laboral por enfermedad general, requisitos y distinción de subsidios por riesgo de trabajo.",
    sources: [{ label: "LFT, arts. 42 y 43", url: OFFICIAL_LFT_URL }, { label: "LSS, arts. 58 y 96–98", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LSS.pdf" }],
  },
  "12": {
    reviewedAt: "2026-12-06",
    scope: "Subcontratación de personal, requisitos de servicios especializados e igualdad salarial/responsabilidad.",
    sources: [{ label: "LFT, arts. 12–15 y 86", url: OFFICIAL_LFT_URL }, { label: "Padrón REPSE (STPS)", url: "https://repse.stps.gob.mx/" }],
  },
} satisfies Record<string, EditorialReview>;
