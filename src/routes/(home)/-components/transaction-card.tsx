import {
  TransactionForm,
  type TransactionFormData,
} from "@/components/transaction-form";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createTransaction } from "@/services/transactions";
import type { Transaction } from "@/types";
import { formatCurrency, toCents } from "@/utils";
import { toast } from "sonner";

export function TransactionCard() {
  async function onCreateTransaction(
    data: TransactionFormData,
    kind: Transaction["kind"],
  ) {
    try {
      await createTransaction(data, kind);

      toast.success(
        `${
          kind === "expense"
            ? `Gasto de ${formatCurrency(toCents(data.amount))} lançado!`
            : `Valor de ${formatCurrency(toCents(data.amount))} guardado!`
        }
        `,
      );
    } catch (error) {
      console.error(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.");
      throw error;
    }
  }

  return (
    <Card>
      <Tabs defaultValue={"expense"}>
        <CardHeader>
          <TabsList>
            <TabsTrigger value={"expense"}>Gasto</TabsTrigger>
            <TabsTrigger value={"saving"}>Guardar</TabsTrigger>
          </TabsList>
        </CardHeader>
        <CardContent>
          <TabsContent value={"expense"}>
            <TransactionForm
              dateInputAriaLabel="Data do gasto"
              amountInputLabel="Quanto gastou?"
              kind="expense"
              onSubmit={(data) => onCreateTransaction(data, "expense")}
              submitLabel="Lançar"
            />
          </TabsContent>
          <TabsContent value={"saving"}>
            <TransactionForm
              dateInputAriaLabel="Data do valor guardado"
              amountInputLabel="Quanto vai guardar?"
              kind="saving"
              onSubmit={(data) => onCreateTransaction(data, "saving")}
              submitLabel="Guardar"
            />
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
