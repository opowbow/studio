import { Landmark } from "lucide-react";

export function Header() {
  return (
    <header className="p-4 border-b bg-card sticky top-0 z-20 shadow-sm">
      <div className="container mx-auto flex items-center gap-4">
        <Landmark className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-foreground font-headline">
          Classroom Economy Simulator
        </h1>
      </div>
    </header>
  );
}
