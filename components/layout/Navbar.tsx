import { Flame } from "lucide-react";

export function Navbar() {
  const today = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur md:px-8">
      <div className="flex flex-col leading-tight">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {today}
        </span>
        <h1 className="text-base font-semibold md:text-lg">Dashboard</h1>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
        <Flame className="size-3.5 text-orange-500" />
        <span>Racha: 5 días</span>
      </div>
    </header>
  );
}
