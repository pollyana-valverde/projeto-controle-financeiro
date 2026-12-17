export interface Transaction {
  id?: string;
  amount: number;
  description?: string;
  paymentMethod: "credit" | "debit" | "pix";
  kinf: "expense" | "saving";
  source: "income" | "savings";
  date: string;
  recurring: boolean;
  createdAt: Date;
}
