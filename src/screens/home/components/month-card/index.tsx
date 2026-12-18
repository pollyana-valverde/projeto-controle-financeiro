import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { Pen } from "lucide-react";
import { StatItem } from "./stat-item";

export function MonthCard() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <Text variant={"label"}>Sobra em dezembro</Text>
        <Text variant={"display"}>
          R$ 1.857
          <Text variant={"cents"}>,44</Text>
        </Text>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Separator />
        <div className="grid w-full grid-cols-3 gap-2">
          <StatItem label="Entrada" value="2.715,44" Icon={Pen} />
          <StatItem label="Gastos" value="1.000,00" />
          <StatItem label="Guardado" value="500,00" />
        </div>
      </CardFooter>
    </Card>
  );
}
