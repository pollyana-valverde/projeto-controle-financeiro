import type { Transaction } from "@/types";
import { EmptyExpenses } from "./empty-expenses";
import { DayGroup } from "./day-group";

interface MonthExpensesListProps {
  expenses: Transaction[];
}

export function MonthExpensesList({ expenses }: MonthExpensesListProps) {
  const transactionsPerDay = expenses.reduce<Record<string, Transaction[]>>(
    (acc, transaction) => {
      const groupKey: string = transaction.date;

      (acc[groupKey] ??= []).push(transaction);

      return acc;
    },
    {},
  );

  if (expenses.length === 0) {
    return <EmptyExpenses />;
  }

  return (
    <div className="mt-3 space-y-2">
      {Object.entries(transactionsPerDay).map(([date, expenselist]) => {
        return (
          <div key={date} className="space-y-2">
            <DayGroup date={date} expenselist={expenselist} />
          </div>
        );
      })}
    </div>
  );
}
