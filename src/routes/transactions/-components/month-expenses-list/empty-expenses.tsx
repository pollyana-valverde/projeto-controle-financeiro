import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Text } from "@/components/ui/text";
import { Link } from "@tanstack/react-router";
import { CreditCardReader } from "lucide-react";

export function EmptyExpenses() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant={"icon"}>
          <CreditCardReader />
        </EmptyMedia>
        <EmptyTitle>
          <Text variant={"heading"}>Nenhum gasto por aqui.</Text>
        </EmptyTitle>
        <EmptyDescription>
          <Text className="text-muted-foreground">
            Nenhum gasto lançado, volte para o início para lançar um gasto.
          </Text>
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          render={
            <Link to="/">
              <Text variant={"button"}> Lançar gasto</Text>
            </Link>
          }
        />
      </EmptyContent>
    </Empty>
  );
}
