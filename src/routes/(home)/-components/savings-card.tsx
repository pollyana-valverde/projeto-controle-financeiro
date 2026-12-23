import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { ChevronRight, PiggyBank } from "lucide-react";

export function SavingsCard() {
  return (
    <Card className="grid grid-cols-2 p-3">
      <CardHeader className="flex flex-1 items-center gap-3">
        <div className="bg-muted rounded-full p-2.5">
          <PiggyBank size={18} />
        </div>
        <CardTitle>
          <Text>Guardado</Text>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-end gap-3">
        <Text variant={"button"}>
          R$ 2.349
          <Text variant={"cents"}>,00</Text>
        </Text>
        <ChevronRight size={18} className="text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
