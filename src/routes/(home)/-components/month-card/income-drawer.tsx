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
import { saveMonthConfig } from "@/services/month-config";
import { formatCurrency, getMonth, getTodayDate, toCents } from "@/utils";
import { getMonthName } from "@/utils/date";
import { Pen, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { IncomeForm, type IncomeFormData } from "./income-form";
import { centsToInput } from "@/utils/currency";

interface IncomeDrawerProps {
  income?: number;
}

export function IncomeDrawer({ income }: IncomeDrawerProps) {
  const [open, setOpen] = useState(false);

  async function onSaveIncome(data: IncomeFormData) {
    try {
      await saveMonthConfig({
        income: toCents(data.income),
        month: getMonth(getTodayDate()),
      });

      toast.success(
        `Entrada de ${formatCurrency(toCents(data.income))} salva!`,
      );

      setOpen(false);
    } catch (error) {
      console.log(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.");
    }
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Text className="flex items-center gap-1" variant={"caption"}>
            Entrada
            <Pen size={10} className="text-muted-foreground" />
          </Text>
        }
      />
      <DrawerContent>
        <DrawerHeader className="gap-1 px-0 pt-7 pb-4">
          <div className="flex items-center justify-between">
            <DrawerTitle>
              <Text variant={"heading"}>Entrada de {getMonthName()}</Text>
            </DrawerTitle>
            <DrawerClose>
              <Button className={"bg-muted"} size={"icon"}>
                <X />
              </Button>
            </DrawerClose>
          </div>
          <Text variant={"label"} className="text-start">
            Salário e outras entradas de {getMonthName()}. É a base da sobra do
            mês.
          </Text>
        </DrawerHeader>
        <IncomeForm
          initialIncome={
            income === undefined ? undefined : centsToInput(income)
          }
          onSubmit={onSaveIncome}
        />
      </DrawerContent>
    </Drawer>
  );
}
