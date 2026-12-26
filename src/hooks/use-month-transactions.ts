import { db } from "@/db";
import { useLiveQuery } from "dexie-react-hooks";

export function useMonthTransactions(month: string) {
  return useLiveQuery(
    () =>
      db.transactions
        .where("date")
        .startsWith(month)
        .reverse()
        .filter((transaction) => !transaction.deletedAt)
        .toArray(),
    [month],
  );
}
