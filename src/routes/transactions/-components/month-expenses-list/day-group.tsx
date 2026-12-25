import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import type { Transaction } from "@/types";
import { formatCurrency, formatDateLabel } from "@/utils";
import { ExpenseItem } from "./expense-item";
import { deleteTransaction, restoreTransaction } from "@/services/transactions";
import { toast } from "sonner";

interface DayGroupProps {
  date: string;
  expenselist: Transaction[];
}

export function DayGroup({ date, expenselist }: DayGroupProps) {
  const totalAmountPerDay = expenselist.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  async function onRestoreTransaction(
    id: Transaction["id"],
    amount: Transaction["amount"],
  ) {
    try {
      await restoreTransaction(id);

      toast.success(`Gasto de ${formatCurrency(amount)} restaurado!`);
    } catch (error) {
      console.log(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.");
    }
  }

  async function onDeleteTransaction(
    id: Transaction["id"],
    amount: Transaction["amount"],
  ) {
    try {
      await deleteTransaction(id);

      toast.success(`Gasto de ${formatCurrency(amount)} apagado!`, {
        action: {
          label: "Desfazer",
          onClick: () => onRestoreTransaction(id, amount),
        },
      });
    } catch (error) {
      console.log(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.");
    }
  }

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
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onDelete={() => onDeleteTransaction(expense.id, expense.amount)}
            />
          ))}
        </CardContent>
      </Card>
    </>
  );
}
