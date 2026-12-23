export type PaymentMethod = "credit" | "debit" | "pix";
export type PaymentFilter = "all" | PaymentMethod;
export type TransactionSource = "income" | "savings";

type TransactionKind =
  | { kind: "expense"; source: TransactionSource }
  | { kind: "saving"; source: "income" };

type TransactionBase = {
  id: string;
  amount: number;
  description: string;
  paymentMethod: PaymentMethod;
  date: string;
  recurring: boolean;
  createdAt: number;
  updatedAt: number;
  deletedAt?: number;
};

export type Transaction = TransactionBase & TransactionKind;
