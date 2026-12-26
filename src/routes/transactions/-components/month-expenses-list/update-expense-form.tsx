import {
  TransactionForm,
  type TransactionFormData,
} from "@/components/transaction-form";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Text } from "@/components/ui/text";
import { updateTransaction } from "@/services/transactions";
import type { Transaction } from "@/types";
import { formatCurrency, toCents } from "@/utils";
import { centsToInput } from "@/utils/currency";
import { Pen, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface UpdateExpenseFormProps {
  expense: Transaction;
}

export function UpdateExpenseForm({ expense }: UpdateExpenseFormProps) {
  const [open, setOpen] = useState(false);

  async function onUpdateTransaction(data: TransactionFormData) {
    try {
      await updateTransaction(expense.id, data, "expense");

      toast.success(
        `Gasto de ${formatCurrency(toCents(data.amount))} atualizado!`,
      );

      setOpen(false);
    } catch (error) {
      console.log(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.");
    }
  }

  function toTransactionFormData(
    transaction: Transaction,
  ): TransactionFormData {
    return {
      amount: centsToInput(transaction.amount),
      description: transaction.description,
      paymentMethod: transaction.paymentMethod,
      source: transaction.source,
      date: transaction.date,
      recurring: transaction.recurring,
    };
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button size={"icon"} variant={"secondary"}>
            <Pen />
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between px-0 pt-7 pb-4">
          <DrawerTitle>
            <Text variant={"heading"}>Editar lançamento</Text>
          </DrawerTitle>
          <DrawerClose>
            <Button className={"bg-muted"} size={"icon"}>
              <X />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <TransactionForm
          initialValues={toTransactionFormData(expense)}
          dateInputAriaLabel="Data do gasto"
          amountInputLabel="Quanto gastou?"
          kind="expense"
          onSubmit={onUpdateTransaction}
          submitLabel="Atualizar"
        />
      </DrawerContent>
    </Drawer>
  );
}
