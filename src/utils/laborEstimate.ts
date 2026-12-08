export type SeparationType = "resignation" | "dismissal" | "other";

export interface LaborEstimateInput {
  dailySalary: string;
  startDate: string;
  endDate: string;
  separation: SeparationType | "";
}

export interface LaborEstimate {
  dailySalary: number;
  startDate: string;
  endDate: string;
  separation: SeparationType;
  completedYears: number;
  annualVacationDays: number;
  vacationDaysElapsed: number;
  vacationCycleDays: number;
  vacationCycleStart: string;
  vacationCycleEnd: string;
  aguinaldoDays: number;
  calendarYearDays: number;
  aguinaldoStart: string;
  aguinaldo: number;
  vacationPay: number;
  vacationPremium: number;
  subtotal: number;
  resignationSeniorityThresholdMet: boolean;
}

export type LaborEstimateResult =
  | { ok: true; estimate: LaborEstimate }
  | { ok: false; message: string; field: keyof LaborEstimateInput };

const DAY_IN_MILLISECONDS = 86_400_000;
const MINIMUM_RULES_DATE = "2023-01-01";
// La UI usa números en pesos; este límite conserva resolución de un centavo al convertirlos.
const MAX_DISPLAY_CENTS = 4_503_599_627_370_495n;

function parseCalendarDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 1900 || year > 9998) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
    ? date
    : null;
}

function getAnniversary(start: Date, year: number): Date {
  const month = start.getUTCMonth();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(start.getUTCDate(), lastDay)));
}

function daysBetween(start: Date, end: Date): number {
  return (end.getTime() - start.getTime()) / DAY_IN_MILLISECONDS;
}

function dateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Redondeo de fracciones positivas a centavos, con empates hacia arriba. */
function roundFraction(numerator: bigint, denominator: bigint): bigint {
  return (2n * numerator + denominator) / (2n * denominator);
}

function pesos(cents: bigint): number {
  return Number(cents) / 100;
}

/** Días mínimos de vacaciones para el año laboral que se está acumulando (LFT, art. 76). */
export function getAnnualVacationDays(serviceYear: number): number {
  if (!Number.isInteger(serviceYear) || serviceYear < 1) {
    throw new Error("El año de servicio debe ser un entero positivo.");
  }
  return serviceYear <= 5 ? 10 + serviceYear * 2 : 20 + Math.ceil((serviceYear - 5) / 5) * 2;
}

/**
 * Estima solo aguinaldo del año de salida y vacaciones/prima del ciclo laboral en curso.
 * Usa fechas calendario UTC: aguinaldo inclusivo y vacaciones por días transcurridos.
 * No suma ciclos vacacionales cumplidos, pagos previos, indemnización ni prima de antigüedad.
 */
export function estimateLaborBenefits(input: LaborEstimateInput): LaborEstimateResult {
  const salaryText = input.dailySalary.trim();
  const salaryError = { ok: false, field: "dailySalary", message: "Ingresa un salario diario positivo, con hasta dos decimales y sin separadores de miles." } as const;
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(salaryText)) return salaryError;
  const [whole, fraction = ""] = salaryText.replace(",", ".").split(".");
  // Rechaza números demasiado largos antes de convertir a BigInt, sin perder ceros iniciales válidos.
  const normalizedWhole = whole.replace(/^0+(?=\d)/, "");
  if (normalizedWhole.length > 14) return salaryError;
  const salaryCents = BigInt(normalizedWhole) * 100n + BigInt(fraction.padEnd(2, "0"));
  if (salaryCents <= 0n || salaryCents > MAX_DISPLAY_CENTS) return salaryError;
  const salary = pesos(salaryCents);

  const start = parseCalendarDate(input.startDate);
  const end = parseCalendarDate(input.endDate);
  if (!start || !end) {
    return { ok: false, field: !start ? "startDate" : "endDate", message: "Ingresa fechas válidas de ingreso y salida." };
  }
  if (end < start) {
    return { ok: false, field: "endDate", message: "La fecha de salida no puede ser anterior a la fecha de ingreso." };
  }
  if (input.endDate < MINIMUM_RULES_DATE) {
    return { ok: false, field: "endDate", message: "Esta herramienta usa la tabla de vacaciones aplicable desde 2023. Para separaciones anteriores consulta orientación laboral." };
  }
  if (!["resignation", "dismissal", "other"].includes(input.separation)) {
    return { ok: false, field: "separation", message: "Selecciona una forma de separación laboral." };
  }

  let completedYears = end.getUTCFullYear() - start.getUTCFullYear();
  if (end < getAnniversary(start, end.getUTCFullYear())) completedYears -= 1;
  const cycleStart = getAnniversary(start, start.getUTCFullYear() + completedYears);
  const cycleEnd = getAnniversary(start, start.getUTCFullYear() + completedYears + 1);
  const vacationDaysElapsed = daysBetween(cycleStart, end);
  const vacationCycleDays = daysBetween(cycleStart, cycleEnd);
  const annualVacationDays = getAnnualVacationDays(completedYears + 1);

  const yearStart = new Date(Date.UTC(end.getUTCFullYear(), 0, 1));
  const yearEnd = new Date(Date.UTC(end.getUTCFullYear() + 1, 0, 1));
  const aguinaldoStart = start > yearStart ? start : yearStart;
  const aguinaldoDays = daysBetween(aguinaldoStart, end) + 1;
  const calendarYearDays = daysBetween(yearStart, yearEnd);
  const vacationNumerator = salaryCents * BigInt(annualVacationDays) * BigInt(vacationDaysElapsed);
  const vacationDenominator = BigInt(vacationCycleDays);
  const vacationCents = roundFraction(vacationNumerator, vacationDenominator);
  const premiumCents = roundFraction(vacationNumerator, vacationDenominator * 4n);
  const aguinaldoCents = roundFraction(salaryCents * 15n * BigInt(aguinaldoDays), BigInt(calendarYearDays));
  const subtotalCents = aguinaldoCents + vacationCents + premiumCents;
  if (subtotalCents > MAX_DISPLAY_CENTS) {
    return { ok: false, field: "dailySalary", message: "El monto supera la precisión de esta herramienta. Revisa el salario diario." };
  }
  const aguinaldo = pesos(aguinaldoCents);
  const vacationPay = pesos(vacationCents);
  const vacationPremium = pesos(premiumCents);
  const subtotal = pesos(subtotalCents);

  return { ok: true, estimate: {
    dailySalary: salary, startDate: input.startDate, endDate: input.endDate,
    separation: input.separation as SeparationType, completedYears,
    annualVacationDays, vacationDaysElapsed, vacationCycleDays,
    vacationCycleStart: dateString(cycleStart), vacationCycleEnd: dateString(cycleEnd),
    aguinaldoDays, calendarYearDays, aguinaldoStart: dateString(aguinaldoStart),
    aguinaldo, vacationPay, vacationPremium, subtotal,
    resignationSeniorityThresholdMet: completedYears >= 15,
  }};
}
