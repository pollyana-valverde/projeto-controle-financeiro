import { createFileRoute } from "@tanstack/react-router";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db";
import { TotalSpentMonth } from "./-components/total-spent-month";
import { FilterMonthExpenses } from "./-components/filter-month-expenses";
import { MonthExpensesList } from "./-components/month-expenses-list";
import { useState } from "react";
import { getMonth, getTodayDate } from "@/utils";
import type { PaymentFilter } from "@/types/transaction";
import { useMonthTransactions } from "@/hooks/use-month-transactions";

export const Route = createFileRoute("/transactions/")({
  component: Transactions,
});

function Transactions() {
  const [filter, setFilter] = useState<PaymentFilter>("all");
  const currentMonthTransactions = useMonthTransactions(
    getMonth(getTodayDate()),
  )?.filter((transaction) => transaction.kind === "expense");

  if (!currentMonthTransactions) return null;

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
