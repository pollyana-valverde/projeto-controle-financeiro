import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db";
import { TotalSpentMonth } from "./components/total-spent-month";
import { FilterMonthExpenses } from "./components/filter-month-expenses";
import { MonthExpensesList } from "./components/month-expenses-list";
import { useState } from "react";

export function Transactions() {
  const [filter, setFilter] = useState<"all" | "credit" | "debit" | "pix">(
    "all",
  );
  const transactions = useLiveQuery(() =>
    db.transactions.orderBy("date").reverse().toArray(),
  );

  if (!transactions) return null;

  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter(
          (transaction) => transaction.paymentMethod === filter,
        );

  return (
    <div className="space-y-3">
      <TotalSpentMonth />
      <FilterMonthExpenses value={filter} onChange={setFilter} />
      <MonthExpensesList expenses={filteredTransactions} />
    </div>
  );
}
