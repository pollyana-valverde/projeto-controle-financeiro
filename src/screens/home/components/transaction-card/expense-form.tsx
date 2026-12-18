import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Switch } from "@/components/ui/switch";
import { Text } from "@/components/ui/text";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Component, CreditCard, Dock } from "lucide-react";

export function ExpenseForm() {
  return (
    <form className="flex flex-col gap-3">
      <FieldSet>
        <FieldGroup className="flex flex-col gap-3">
          <Field className="flex flex-col gap-0.5">
            <FieldLabel htmlFor="amount">
              <Text variant={"label"}>Quanto gastou?</Text>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput placeholder="0,00" id="amount" />
              <InputGroupAddon>
                <Text variant={"heading"}>R$</Text>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <Input id="description" placeholder="Descrição (opcional)" />
          </Field>
          <Field>
            <ToggleGroup
              id="paymentMethod"
              defaultValue={["credit"]}
              className={"grid grid-cols-3"}
            >
              <ToggleGroupItem
                value="credit"
                className={"flex items-center gap-2"}
              >
                <CreditCard />
                Crédito
              </ToggleGroupItem>
              <ToggleGroupItem value="debit">
                <Dock />
                Débito
              </ToggleGroupItem>
              <ToggleGroupItem value="pix">
                <Component />
                Pix
              </ToggleGroupItem>
            </ToggleGroup>
          </Field>
          <Field>
            <ToggleGroup defaultValue={["income"]} id="source">
              <Text variant={"label"}>Sai de</Text>
              <ToggleGroupItem
                className="aria-pressed:bg-muted-foreground/20 aria-pressed:text-foreground h-9"
                value="income"
              >
                Entrada do mês
              </ToggleGroupItem>
              <ToggleGroupItem
                className="aria-pressed:bg-muted-foreground/20 aria-pressed:text-foreground h-9"
                value="savings"
              >
                Poupança
              </ToggleGroupItem>
            </ToggleGroup>
          </Field>
          <Field orientation="horizontal" className="my-2">
            <Switch id="recurring" />
            <FieldLabel htmlFor="recurring">
              <Text>Recorrente</Text>
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <Button>
        <Text variant={"button"}> Lançar</Text>
      </Button>
    </form>
  );
}
