import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Switch } from "@/components/ui/switch";
import { Text } from "@/components/ui/text";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Calendar,
  ChevronDown,
  Component,
  CreditCard,
  Dock,
} from "lucide-react";
import { toast } from "sonner";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { db } from "@/db";
import {
  formatCurrency,
  formatDateLabel,
  getTodayDate,
  toCents,
} from "@/utils";

const expenseFormSchema = z.object({
  amount: z
    .string()
    .min(1, "Informe o valor")
    .refine((v) => toCents(v) > 0, "Valor inválido"),
  description: z.string(),
  paymentMethod: z.enum(["credit", "debit", "pix"]),
  source: z.enum(["income", "savings"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida"),
  recurring: z.boolean(),
});

type ExpenseFormData = z.infer<typeof expenseFormSchema>;

function getDefaultValues(): ExpenseFormData {
  return {
    amount: "",
    description: "",
    paymentMethod: "credit",
    source: "income",
    date: getTodayDate(),
    recurring: false,
  };
}

export function ExpenseForm() {
  const { handleSubmit, control, reset } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: getDefaultValues(),
  });

  async function onSubmitExpense(data: ExpenseFormData) {
    try {
      const now = Number(new Date());
      await db.transactions.add({
        id: crypto.randomUUID(),
        kind: "expense",
        amount: toCents(data.amount),
        description: data.description.trim(),
        paymentMethod: data.paymentMethod,
        source: data.source,
        date: data.date,
        recurring: data.recurring,
        createdAt: now,
        updatedAt: now,
      });

      toast.success(
        `Gasto de ${formatCurrency(toCents(data.amount))} lançado!`,
        { position: "top-center" },
      );

      reset(getDefaultValues());
    } catch (error) {
      console.error(error);
      toast.error("Algo deu errado. Tente novamente mais tarde.", {
        position: "top-center",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmitExpense)}
      className="flex flex-col gap-3"
    >
      <FieldSet>
        <FieldGroup className="flex flex-col gap-3">
          <Controller
            name="amount"
            control={control}
            render={({ field, fieldState }) => (
              <Field
                className="flex flex-col gap-0.5"
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="amount">
                  <Text variant={"label"}>Quanto gastou?</Text>
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    {...field}
                    autoFocus
                    inputMode="decimal"
                    aria-invalid={fieldState.invalid}
                    placeholder="0,00"
                    id="amount"
                  />
                  <InputGroupAddon>
                    <Text variant={"heading"}>R$</Text>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  id="description"
                  aria-invalid={fieldState.invalid}
                  placeholder="Descrição (opcional)"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="paymentMethod"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <ToggleGroup
                  value={[field.value]}
                  onValueChange={(value) => {
                    if (value[0]) field.onChange(value[0]);
                  }}
                  id="paymentMethod"
                  className={"grid grid-cols-3"}
                >
                  <ToggleGroupItem
                    aria-invalid={fieldState.invalid}
                    value="credit"
                    className={"flex items-center gap-2"}
                  >
                    <CreditCard />
                    Crédito
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    aria-invalid={fieldState.invalid}
                    value="debit"
                    className={"flex items-center gap-2"}
                  >
                    <Dock />
                    Débito
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    aria-invalid={fieldState.invalid}
                    value="pix"
                    className={"flex items-center gap-2"}
                  >
                    <Component />
                    Pix
                  </ToggleGroupItem>
                </ToggleGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="source"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <ToggleGroup
                  value={[field.value]}
                  onValueChange={(value) => {
                    if (value[0]) field.onChange(value[0]);
                  }}
                  id="source"
                >
                  <Text variant={"label"}>Sai de</Text>
                  <ToggleGroupItem
                    aria-invalid={fieldState.invalid}
                    className="aria-pressed:bg-muted-foreground/20 aria-pressed:text-foreground h-9"
                    value="income"
                  >
                    Entrada do mês
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    aria-invalid={fieldState.invalid}
                    className="aria-pressed:bg-muted-foreground/20 aria-pressed:text-foreground h-9"
                    value="savings"
                  >
                    Poupança
                  </ToggleGroupItem>
                </ToggleGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div className="my-2 grid grid-cols-3 items-center gap-2">
            <Controller
              name="recurring"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  orientation="horizontal"
                  className="col-span-2"
                  data-invalid={fieldState.invalid}
                >
                  <Switch
                    id="recurring"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldLabel htmlFor="recurring">
                    <Text>Recorrente</Text>
                  </FieldLabel>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="date"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="text-muted-foreground relative flex h-11 items-center justify-end gap-1.5">
                    <Calendar size={16} strokeWidth={2} />
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {formatDateLabel(field.value)}
                    </span>
                    <ChevronDown size={16} strokeWidth={2} />
                    <Input
                      {...field}
                      id="date"
                      type="date"
                      aria-label="Data do gasto"
                      aria-invalid={fieldState.invalid}
                      className="absolute inset-0 h-full w-full cursor-pointer border-none bg-transparent opacity-0"
                    />
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </FieldGroup>
      </FieldSet>

      <Button type="submit">
        <Text variant={"button"}> Lançar</Text>
      </Button>
    </form>
  );
}
