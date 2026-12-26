import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Text } from "@/components/ui/text";
import { toCents } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const incomeFormSchema = z.object({
  income: z
    .string()
    .min(1, "Informe o valor")
    .refine((v) => toCents(v) > 0, "Valor inválido"),
});

export type IncomeFormData = z.infer<typeof incomeFormSchema>;

interface IncomeFormProps {
  onSubmit: (data: IncomeFormData) => Promise<void>;
  initialIncome?: string;
}

export function IncomeForm({ onSubmit, initialIncome }: IncomeFormProps) {
  const { handleSubmit, control } = useForm<IncomeFormData>({
    resolver: zodResolver(incomeFormSchema),
    defaultValues: { income: initialIncome ?? "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <Controller
        name="income"
        control={control}
        render={({ field, fieldState }) => (
          <Field
            className="flex flex-col gap-0.5"
            data-invalid={fieldState.invalid}
          >
            <FieldLabel htmlFor="income">
              <Text variant={"label"}>Valor da entrada</Text>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                autoFocus
                inputMode="decimal"
                aria-invalid={fieldState.invalid}
                placeholder="0,00"
                id="income"
              />
              <InputGroupAddon>
                <Text variant={"heading"}>R$</Text>
              </InputGroupAddon>
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button type="submit">
        <Text variant={"button"}>Salvar</Text>
      </Button>
    </form>
  );
}
