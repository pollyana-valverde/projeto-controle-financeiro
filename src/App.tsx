// import { Home } from "./screens/home";
import { Toaster } from "@/components/ui/sonner";
import { Transactions } from "./screens/transactions";

export default function App() {
  return (
    <div className="m-3 mt-12.5">
      {/*<Home />*/}
      <Toaster />
      <Transactions />
    </div>
  );
}
