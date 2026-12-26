import { db } from "@/db";
import type { MonthConfig } from "@/types";

export async function saveMonthConfig(data: Omit<MonthConfig, "updatedAt">) {
  const now = Number(new Date());
  await db.monthConfigs.put({
    month: data.month,
    income: data.income,
    updatedAt: now,
  });
}
