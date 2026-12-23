import { createFileRoute } from "@tanstack/react-router";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db";
import { TotalSpentMonth } from "./-components/total-spent-month";
import { FilterMonthExpenses } from "./-components/filter-month-expenses";
import { MonthExpensesList } from "./-components/month-expenses-list";
import { useState } from "react";
import { getMonth, getTodayDate } from "@/utils";
import type { PaymentFilter } from "@/types/transaction";

export const Route = createFileRoute("/transactions/")({
  component: Transactions,
});

function Transactions() {
  const [filter, setFilter] = useState<PaymentFilter>("all");
  const transactions = useLiveQuery(() =>
    db.transactions.orderBy("date").reverse().toArray(),
  );

  if (!transactions) return null;

  const currentMonthTransactions = transactions.filter(
    (transaction) =>
      transaction.kind === "expense" &&
      !transaction.deletedAt &&
      transaction.date.startsWith(getMonth(getTodayDate())),
  );

  const filteredTransactions =
    filter === "all"
      ? currentMonthTransactions
      : currentMonthTransactions.filter(
          (transaction) => transaction.paymentMethod === filter,
        );

  return (
    <div className="space-y-3">
      <TotalSpentMonth expenses={currentMonthTransactions} />
      <FilterMonthExpenses value={filter} onChange={setFilter} />
      <MonthExpensesList expenses={filteredTransactions} />
    </div>
  );
}
