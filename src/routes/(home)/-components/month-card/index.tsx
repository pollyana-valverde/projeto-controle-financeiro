import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { StatItem } from "./stat-item";
import { useMonthConfig } from "@/hooks/use-month-config";
import { formatCurrency, getMonth, getTodayDate } from "@/utils";
import { getMonthBalance, getMonthTotal } from "@/utils/balance";
import { getMonthName } from "@/utils/date";
import { useMonthTransactions } from "@/hooks/use-month-transactions";
import { cn } from "cn";
import { IncomeDrawer } from "./income-drawer";

export function MonthCard() {
  const month = getMonth(getTodayDate());
  const monthConfig = useMonthConfig(month);
  const transactions = useMonthTransactions(month);

  if (!transactions || monthConfig === undefined) return null;

  const monthBalance = getMonthBalance(monthConfig?.income ?? 0, transactions);

  const [bigCoin, cents] = formatCurrency(monthBalance).split(",");

  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <Text variant={"label"}>Sobra em {getMonthName()}</Text>
        <Text
          variant={"display"}
          className={cn(monthBalance < 0 && "text-negative")}
        >
          {bigCoin}
          <Text
            variant={"cents"}
            className={cn(monthBalance < 0 && "text-negative")}
          >
            ,{cents}
          </Text>
        </Text>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Separator />
        <div className="grid w-full grid-cols-3 gap-2">
          <div className="flex flex-col gap-0.5">
            <IncomeDrawer income={monthConfig?.income} />

            <Text className="font-black">
              {formatCurrency(monthConfig?.income ?? 0)}
            </Text>
          </div>
          <StatItem
            label="Gastos"
            value={formatCurrency(getMonthTotal("expense", transactions))}
          />
          <StatItem
            label="Guardado"
            value={formatCurrency(getMonthTotal("saving", transactions))}
          />
        </div>
      </CardFooter>
    </Card>
  );
}
