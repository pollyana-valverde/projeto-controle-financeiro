import { Text } from "@/components/ui/text";
import type { Transaction } from "@/types";
import { formatCurrency } from "@/utils";
import { getMonthName } from "@/utils/date";

interface TotalSpentMonthProps {
  expenses: Transaction[];
}
export function TotalSpentMonth({ expenses }: TotalSpentMonthProps) {
  const totalMonthAmount = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  const [bigCoin, cents] = formatCurrency(totalMonthAmount).split(",");

  return (
    <div className="flex flex-col gap-0.5">
      <Text variant={"label"}>Gastos de {getMonthName()}</Text>
      <div className="flex items-baseline justify-between">
        <Text variant={"display"}>
          {bigCoin}
          <Text variant={"cents"}>,{cents}</Text>
        </Text>
        <Text variant={"label"}>
          {expenses.length === 1
            ? `${expenses.length} lançamento`
            : `${expenses.length} lançamentos`}
        </Text>
      </div>
    </div>
  );
}
