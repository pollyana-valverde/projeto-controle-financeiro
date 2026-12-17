import { Button } from "./components/ui/button";

export default function App() {
  return (
    <div className="m-2 space-y-2">
      <Button>teste</Button>
      <Button variant={"destructive"}>teste</Button>
      <Button variant={"ghost"}>teste</Button>
      <Button variant={"link"}>teste</Button>
      <Button variant={"outline"}>teste</Button>
      <Button variant={"secondary"}>teste</Button>
    </div>
  );
}
