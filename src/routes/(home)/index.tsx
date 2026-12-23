import { createFileRoute } from "@tanstack/react-router";
import { MonthCard } from "./-components/month-card";
import { SavingsCard } from "./-components/savings-card";
import { TransactionCard } from "./-components/transaction-card";

export const Route = createFileRoute("/(home)/")({
  component: Home,
});

function Home() {
  return (
    <div className="grid gap-2.5">
      <MonthCard />
      <SavingsCard />
      <TransactionCard />
    </div>
  );
}
