// const IntlFormatter = new Intl.DateTimeFormat("pt-BR", {
//   timeZone: "America/Sao_Paulo",
//   month: "2-digit",
// });

export function getMonth(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Data inválida");
  }

  // const monthNumber = IntlFormatter.format(date);

  return date.slice(0, 7);
}
