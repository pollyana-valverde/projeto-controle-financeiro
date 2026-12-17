import type { Transaction } from "./types/transaction";
import { formatCurrency } from "./utils/format-currency";
import { getMonth } from "./utils/get-month";
import { getTodayDate } from "./utils/get-today-date";

export default function App() {
  const transaction: Transaction = {
    id: "",
    amount: 0,
    createdAt: 0,
    date: "",
    description: "",
    paymentMethod: "credit",
    recurring: true,
    updatedAt: 0,
    source: "savings",
    kind: "expense",
  };

  return (
    <div className="m-2 space-y-2">
      <h1 className="text-2xl">App de controle financeiro</h1>
      <h1 className="text-xl">Testes das funções utilitárias</h1>
      <p>Formatação de moeda em centavos: {formatCurrency(1250)}</p>
      <p>Pegar o mês: {getMonth("2026-01-01")}</p>
      <p>Pegar o dia de hoje: {getTodayDate()}</p>
      <p>{JSON.stringify(transaction)}</p>
    </div>
  );
}
