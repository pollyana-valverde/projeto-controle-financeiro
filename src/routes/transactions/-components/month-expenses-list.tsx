import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Text } from "@/components/ui/text";
import { PAYMENT_METHOD_LABELS } from "@/constants/payment-method";
import type { Transaction } from "@/types";
import { formatCurrency, formatDateLabel } from "@/utils";
import { Link } from "@tanstack/react-router";
import { CreditCardReader, DollarSign, Pen, Trash } from "lucide-react";

interface MonthExpensesListProps {
  expenses: Transaction[];
}

export function MonthExpensesList({ expenses }: MonthExpensesListProps) {
  const transactionsPerDay = expenses.reduce<Record<string, Transaction[]>>(
    (acc, transaction) => {
      const groupKey: string = transaction.date;

      (acc[groupKey] ??= []).push(transaction);

      return acc;
    },
    {},
  );

  if (expenses.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant={"icon"}>
            <CreditCardReader />
          </EmptyMedia>
          <EmptyTitle>
            <Text variant={"heading"}>Nenhum gasto por aqui.</Text>
          </EmptyTitle>
          <EmptyDescription>
            <Text className="text-muted-foreground">
              Nenhum gasto lançado, volte para o início para lançar um gasto.
            </Text>
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            render={
              <Link to="/">
                <Text variant={"button"}> Lançar gasto</Text>
              </Link>
            }
          />
        </EmptyContent>
      </Empty>
    );
  }

  return (
    <div className="mt-3 space-y-2">
      {Object.entries(transactionsPerDay).map(([date, expenselist]) => {
        const totalAmountPerDay = expenselist.reduce(
          (sum, expense) => sum + expense.amount,
          0,
        );

        return (
          <div key={date} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Text variant={"label"} className="text-foreground">
                {formatDateLabel(date)}
              </Text>
              <Text variant={"label"}>{formatCurrency(totalAmountPerDay)}</Text>
            </div>
            <Card>
              <CardContent>
                {expenselist.map((expense) => (
                  <div
                    key={expense.id}
                    className="not-last:border-b-muted flex snap-x snap-mandatory scrollbar-none items-center gap-2 overflow-x-auto not-last:mb-3 not-last:border-b-[.7px] not-last:pb-3"
                  >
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
                      <Text className="font-bold">
                        {formatCurrency(expense.amount)}
                      </Text>
                    </div>
                    <div className="flex shrink-0 snap-start gap-1">
                      <Button size={"icon"} variant={"secondary"}>
                        <Pen />
                      </Button>
                      <Button size={"icon"} variant={"destructive"}>
                        <Trash />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
