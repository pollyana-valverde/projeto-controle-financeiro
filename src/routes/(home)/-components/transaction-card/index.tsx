import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExpenseForm } from "./expense-form";

export function TransactionCard() {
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
            <ExpenseForm />
          </TabsContent>
          <TabsContent value={"saving"}>guardar</TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
