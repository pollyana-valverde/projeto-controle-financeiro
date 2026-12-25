import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { PAYMENT_METHOD_LABELS } from "@/constants/payment-method";
import type { Transaction } from "@/types";
import { formatCurrency } from "@/utils";
import { DollarSign, Pen, Trash } from "lucide-react";

interface ExpenseItemProps {
  expense: Transaction;
  onDelete: () => Promise<void>;
  // onUpdate: () => Promise<void>;
}

export function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
  return (
    <div className="not-last:border-b-muted flex snap-x snap-mandatory scrollbar-none items-center gap-2 overflow-x-auto not-last:mb-3 not-last:border-b-[.7px] not-last:pb-3">
      <div className="flex min-w-full shrink-0 snap-end items-center gap-3">
        <div className="bg-muted rounded-full p-3">
          <DollarSign size={20} className="text-foreground" />
        </div>
        <div className="flex flex-1 flex-col">
          <Text>{expense.description}</Text>
          <Text variant={"label"}>
            {PAYMENT_METHOD_LABELS[expense.paymentMethod]}
          </Text>
        </div>
        <Text className="font-bold">{formatCurrency(expense.amount)}</Text>
      </div>
      <div className="flex shrink-0 snap-start gap-1">
        <Button size={"icon"} variant={"secondary"}>
          <Pen />
        </Button>
        <Button
          size={"icon"}
          variant={"destructive"}
          onClick={() => onDelete()}
        >
          <Trash />
        </Button>
      </div>
    </div>
  );
}
