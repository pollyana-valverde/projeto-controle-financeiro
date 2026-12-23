import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import type { Transaction } from "@/types";
import { formatCurrency, formatDateLabel } from "@/utils";
import { ExpenseItem } from "./expense-item";

interface DayGroupProps {
  date: string;
  expenselist: Transaction[];
}

export function DayGroup({ date, expenselist }: DayGroupProps) {
  const totalAmountPerDay = expenselist.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <Text variant={"label"} className="text-foreground">
          {formatDateLabel(date)}
        </Text>
        <Text variant={"label"}>{formatCurrency(totalAmountPerDay)}</Text>
      </div>
      <Card>
        <CardContent>
          {expenselist.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} />
          ))}
        </CardContent>
      </Card>
    </>
  );
}
