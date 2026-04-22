import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Guitar,
  Timer,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { quickModules, type QuickModule } from "@/lib/data/mock";

const iconMap: Record<QuickModule["icon"], LucideIcon> = {
  guitar: Guitar,
  waveform: Waves,
  timer: Timer,
  book: BookOpen,
  calendar: CalendarDays,
};

export function QuickAccess() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Herramientas
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {quickModules.map((mod) => {
          const Icon = iconMap[mod.icon];
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className={cn(
                "group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-border bg-card p-4 transition-all",
                "hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md",
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60 transition-opacity group-hover:opacity-100",
                  mod.accent,
                )}
              />
              <div className="relative flex items-start justify-between">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-background/70 backdrop-blur">
                  <Icon className="size-5" />
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="relative">
                <h4 className="text-base font-semibold">{mod.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  {mod.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
