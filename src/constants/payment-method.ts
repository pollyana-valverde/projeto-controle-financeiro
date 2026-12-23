import type { PaymentFilter, PaymentMethod } from "@/types/transaction";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  credit: "Crédito",
  debit: "Débito",
  pix: "Pix",
};

export const PAYMENT_FILTERS: { name: string; value: PaymentFilter }[] = [
  { name: "Todos", value: "all" },
  { name: PAYMENT_METHOD_LABELS.credit, value: "credit" },
  { name: PAYMENT_METHOD_LABELS.debit, value: "debit" },
  { name: PAYMENT_METHOD_LABELS.pix, value: "pix" },
];
