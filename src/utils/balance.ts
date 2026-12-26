import type { Transaction } from "@/types";

export function getMonthBalance(
  income: number,
  transactions: Transaction[],
): number {
  const deductions = transactions.filter(
    (transaction) => transaction.source === "income",
  );

  const totalDeducted = deductions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  return income - totalDeducted;
}

export function getMonthTotal(
  kind: Transaction["kind"],
  transactions: Transaction[],
): number {
  return transactions
    .filter(
      (transaction) =>
        transaction.kind === kind && transaction.source === "income",
    )
    .reduce((sum, expense) => sum + expense.amount, 0);
}
