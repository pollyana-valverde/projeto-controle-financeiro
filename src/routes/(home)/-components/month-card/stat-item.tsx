import { Text } from "@/components/ui/text";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";

interface StatItemProps {
  Icon?: LucideIcon;
  label: string;
  value: string;
}

export function StatItem({ Icon, label, value }: StatItemProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <Text
        className={cn(Icon && "flex items-center gap-1")}
        variant={"caption"}
      >
        {label}
        {Icon && <Icon size={10} className="text-muted-foreground" />}
      </Text>

      <Text className="font-black">R$ {value}</Text>
    </div>
  );
}
