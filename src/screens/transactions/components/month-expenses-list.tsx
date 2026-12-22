import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import type { Transaction } from "@/types";
import { formatCurrency } from "@/utils";
import { DollarSign } from "lucide-react";

interface MonthExpensesListProps {
  expenses: Transaction[];
}

export function MonthExpensesList({ expenses }: MonthExpensesListProps) {
  return (
    <div className="mt-2.5 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Text variant={"label"} className="text-foreground">
          Hoje - qui, 17 dez
        </Text>
        <Text variant={"label"}>R$ 54,40</Text>
      </div>
      <Card>
        <CardContent>
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="not-last:border-t-muted flex items-center gap-3 not-last:mb-3 not-last:border-b-[.5px] not-last:pb-3"
            >
              <div className="bg-muted rounded-full p-3">
                <DollarSign size={20} className="text-foreground" />
              </div>
              <div className="flex flex-1 flex-col">
                <Text>{expense.description}</Text>
                <Text variant={"label"}>{expense.paymentMethod}</Text>
              </div>
              <Text className="font-bold">
                {formatCurrency(expense.amount)}
              </Text>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
