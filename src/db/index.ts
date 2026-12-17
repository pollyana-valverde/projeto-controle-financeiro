import type { Transaction, MonthConfig } from "@/types";
import Dexie, { type EntityTable } from "dexie";

export const db = new Dexie("ControleGastosDB") as Dexie & {
  transactions: EntityTable<Transaction, "id">;
  monthConfigs: EntityTable<MonthConfig, "month">;
};

db.version(1).stores({
  transactions: "id, date",
  monthConfigs: "month",
});
