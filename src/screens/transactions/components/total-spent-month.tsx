import { Text } from "@/components/ui/text";
import { db } from "@/db";
import { useLiveQuery } from "dexie-react-hooks";

export function TotalSpentMonth() {
  const getExpensesCount = useLiveQuery(() =>
    db.transactions
      .filter((transaction) => transaction.kind === "expense")
      .count(),
  );

  if (!getExpensesCount) return null;

  return (
    <div className="flex flex-col gap-0.5">
      <Text variant={"label"}>Gastos de dezembro</Text>
      <div className="flex items-baseline justify-between">
        <Text variant={"display"}>
          R$ 1.857
          <Text variant={"cents"}>,44</Text>
        </Text>
        <Text variant={"label"}>
          {getExpensesCount === 0
            ? `${getExpensesCount} lançamento`
            : `${getExpensesCount} lançamentos`}
        </Text>
      </div>
    </div>
  );
}
