import { MonthCard } from "./components/month-card";
import { SavingsCard } from "./components/savings-card";
import { TransactionCard } from "./components/transaction-card";

export function Home() {
  return (
    <div className="grid gap-2.5">
      <MonthCard />
      <SavingsCard />
      <TransactionCard />
    </div>
  );
}
