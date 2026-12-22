import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const FILTER_ITEM = [
  {
    name: "Todos",
    value: "all",
  },
  {
    name: "Crédito",
    value: "credit",
  },
  {
    name: "Débito",
    value: "debit",
  },
  {
    name: "Pix",
    value: "pix",
  },
];

type FilterMonthExpensesProps = {
  value: "all" | "credit" | "debit" | "pix";
  onChange: (value: "all" | "credit" | "debit" | "pix") => void;
};

export function FilterMonthExpenses({
  value,
  onChange,
}: FilterMonthExpensesProps) {
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(value) => {
        if (value[0]) onChange(value[0] as "all" | "credit" | "debit" | "pix");
      }}
      className={"flex-nowrap"}
    >
      {FILTER_ITEM.map((item) => (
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
