const TIME_ZONE = "America/Sao_Paulo";
const DAY_MS = 86_400_000;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const labelFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "short",
});

const monthFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TIME_ZONE,
  month: "long",
});

// "2026-12-17" -> "2026-12"
export function getMonth(date: string): string {
  if (!DATE_REGEX.test(date)) {
    throw new Error("Data inválida");
  }

  return date.slice(0, 7);
}

// Data de hoje (ou da data passada) em "AAAA-MM-DD", no fuso de São Paulo
export function getTodayDate(date: Date = new Date()): string {
  return dateFormatter.format(date);
}

// "2026-12-17" -> "Hoje, 17 dez" / "Ontem, 16 dez" / "15 dez"
export function formatDateLabel(value: string): string {
  if (!DATE_REGEX.test(value)) return "Escolher data";

  const [year, month, day] = value.split("-").map(Number);
  // meio-dia evita que qualquer ajuste de fuso mude o dia
  const date = new Date(year, month - 1, day, 12);

  const label = labelFormatter
    .format(date)
    .replace(" de ", " ")
    .replace(".", "");

  if (value === getTodayDate()) return `Hoje, ${label}`;
  if (value === getTodayDate(new Date(Date.now() - DAY_MS))) {
    return `Ontem, ${label}`;
  }
  return label;
}

// Nome do mês atual (ou da data passada): "dezembro"
export function getMonthName(date: Date = new Date()): string {
  return monthFormatter.format(date);
}
