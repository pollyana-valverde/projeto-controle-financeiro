import type { TransactionFormData } from "@/components/transaction-form";
import { db } from "@/db";
import type { Transaction } from "@/types";
import { toCents } from "@/utils";

export async function createTransaction(
  data: TransactionFormData,
  kind: Transaction["kind"],
) {
  const now = Number(new Date());
  await db.transactions.add({
    id: crypto.randomUUID(),
    kind: kind,
    amount: toCents(data.amount),
    description: data.description.trim(),
    paymentMethod: kind === "expense" ? data.paymentMethod : "pix",
    source: kind === "expense" ? data.source : "income",
    date: data.date,
    recurring: data.recurring,
    createdAt: now,
    updatedAt: now,
  });
}

export async function updateTransaction(
  id: Transaction["id"],
  data: TransactionFormData,
  kind: Transaction["kind"],
) {
  const now = Number(new Date());
  const updated = await db.transactions.update(id, {
    amount: toCents(data.amount),
    description: data.description.trim(),
    paymentMethod: kind === "expense" ? data.paymentMethod : "pix",
    source: kind === "expense" ? data.source : "income",
    date: data.date,
    recurring: data.recurring,
    updatedAt: now,
  });

  if (updated === 0) {
    throw new Error("Transação não encontrada.");
  }
}

export async function deleteTransaction(id: Transaction["id"]) {
  const now = Number(new Date());
  const deleted = await db.transactions.update(id, {
    updatedAt: now,
    deletedAt: now,
  });

  if (deleted === 0) {
    throw new Error("Transação não encontrada.");
  }
}

export async function restoreTransaction(id: Transaction["id"]) {
  const now = Number(new Date());
  const restored = await db.transactions.update(id, {
    updatedAt: now,
    deletedAt: undefined,
  });

  if (restored === 0) {
    throw new Error("Transação não encontrada.");
  }
}
