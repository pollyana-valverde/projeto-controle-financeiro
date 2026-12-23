import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <main className="m-3 mt-7 space-y-4">
      <Outlet />
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant={"secondary"}>Início</Button>
        </Link>
        <Link to="/transactions">
          <Button variant={"secondary"}>Gastos</Button>
        </Link>
      </div>
    </main>
  );
}
