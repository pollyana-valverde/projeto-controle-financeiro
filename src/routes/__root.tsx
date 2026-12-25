import { Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <main className="mx-3 mt-5 mb-26 space-y-4">
      <Outlet />
      <Navbar />
      <Toaster />
    </main>
  );
}
