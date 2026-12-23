import { Link, useRouterState } from "@tanstack/react-router";
import { Home, List, PiggyBank, Repeat } from "lucide-react";
import { Text } from "./ui/text";
import { cn } from "cn";

const NAVBAR_LINKS = [
  {
    Icon: Home,
    label: "Início",
    to: "/",
  },
  {
    Icon: List,
    label: "Gastos",
    to: "/transactions",
  },
  {
    Icon: Repeat,
    label: "Recorrentes",
    to: "/recurring",
  },
  {
    Icon: PiggyBank,
    label: "Poupança",
    to: "/savings",
  },
];

export function Navbar() {
  const state = useRouterState();
  console.log(state.location.pathname);

  return (
    <div className="bg-foreground shadow-nav fixed inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-1 rounded-full p-2">
      {NAVBAR_LINKS.map((link) => (
        <Link
          to={link.to}
          className={cn(
            "text-card flex items-center gap-2 rounded-full px-4 py-3",
            state.location.pathname === link.to && "bg-primary text-foreground",
          )}
        >
          <link.Icon size={state.location.pathname === link.to ? 16 : 20} />
          {state.location.pathname === link.to && <Text>{link.label}</Text>}
        </Link>
      ))}
    </div>
  );
}
