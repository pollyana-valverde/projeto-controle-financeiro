import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PAYMENT_FILTERS } from "@/constants/payment-method";
import type { PaymentFilter } from "@/types/transaction";

type FilterMonthExpensesProps = {
  value: PaymentFilter;
  onChange: (value: PaymentFilter) => void;
};

export function FilterMonthExpenses({
  value,
  onChange,
}: FilterMonthExpensesProps) {
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(newValue) => {
        const selected = PAYMENT_FILTERS.find(
          (item) => item.value === newValue[0],
        );

        if (selected) onChange(selected.value);
      }}
      className={"flex-nowrap"}
    >
      {PAYMENT_FILTERS.map((item) => (
        <ToggleGroupItem
          key={item.value}
          value={item.value}
          className={"bg-card h-fit rounded-full px-3 py-2"}
        >
          {item.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
