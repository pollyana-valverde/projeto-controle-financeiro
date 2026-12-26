const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const amountFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// 123456 -> "R$ 1.234,56"
// Atenção: o espaço depois de "R$" é um espaço não quebrável (\u00A0)
export function formatCurrency(amountInCents: number): string {
  return brlFormatter.format(amountInCents / 100);
}

export type CurrencyParts = {
  sign: string; // "-" ou ""
  symbol: string; // "R$"
  integer: string; // "1.234"
  decimal: string; // ","
  fraction: string; // "56"
};

// 123456 -> { sign: "", symbol: "R$", integer: "1.234", decimal: ",", fraction: "56" }
// Use para estilizar cada pedaço (ex.: centavos esmaecidos)
export function getCurrencyParts(amountInCents: number): CurrencyParts {
  const parts: CurrencyParts = {
    sign: "",
    symbol: "",
    integer: "",
    decimal: "",
    fraction: "",
  };

  for (const part of brlFormatter.formatToParts(amountInCents / 100)) {
    switch (part.type) {
      case "minusSign":
        parts.sign = "-";
        break;
      case "currency":
        parts.symbol = part.value;
        break;
      case "integer":
      case "group":
        parts.integer += part.value;
        break;
      case "decimal":
        parts.decimal = part.value;
        break;
      case "fraction":
        parts.fraction = part.value;
        break;
    }
  }

  return parts;
}

// Texto digitado -> centavos
// "1.234,56" -> 123456 | "12,5" -> 1250 | "12.50" -> 1250 | "1.234" -> 123400
// Texto inválido -> NaN (o zod barra com o refine > 0)
export function toCents(value: string): number {
  const cleaned = value.replace(/[R$\s\u00A0]/g, "");

  let normalized: string;
  if (cleaned.includes(",")) {
    // padrão BR: ponto é milhar, vírgula é decimal
    normalized = cleaned.replace(/\./g, "").replace(",", ".");
  } else if (/^\d+\.\d{1,2}$/.test(cleaned)) {
    // um único ponto com 1 ou 2 dígitos depois: decimal ("12.50")
    normalized = cleaned;
  } else {
    // senão, pontos são milhar ("1.234")
    normalized = cleaned.replace(/\./g, "");
  }

  if (!/^\d+(\.\d+)?$/.test(normalized)) return Number.NaN;

  return Math.round(Number(normalized) * 100);
}

// 1400 -> "14,00" (inverso do toCents)
export function centsToInput(amountInCents: number): string {
  return amountFormatter.format(amountInCents / 100);
}
