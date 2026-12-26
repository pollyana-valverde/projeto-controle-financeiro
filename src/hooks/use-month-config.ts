import { db } from "@/db";
import { useLiveQuery } from "dexie-react-hooks";

export function useMonthConfig(month: string) {
  return useLiveQuery(
    async () => (await db.monthConfigs.get(month)) ?? null,
    [month],
  );
}
