import Link from "next/link";
import { ArrowRight, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { activeWeek } from "@/lib/data/mock";

export function WeekCard() {
  const progress = (activeWeek.completedDays / activeWeek.totalDays) * 100;

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Semana {activeWeek.number} de 12
          </div>
          <h3 className="mt-1 text-xl font-semibold md:text-2xl">
            {activeWeek.title}
          </h3>
        </div>
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-amber-500/30 text-sm font-bold">
          {activeWeek.number}
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm text-muted-foreground">
        <p className="flex items-start gap-2">
          <Target className="mt-0.5 size-4 shrink-0 text-amber-500" />
          <span>
            <span className="font-medium text-foreground">Objetivo:</span>{" "}
            {activeWeek.goal}
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Clock className="mt-0.5 size-4 shrink-0 text-sky-500" />
          <span>
            <span className="font-medium text-foreground">Hoy:</span>{" "}
            {activeWeek.todayFocus} · {activeWeek.minutesToday} min
          </span>
        </p>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs font-medium">
          <span className="text-muted-foreground">Progreso semanal</span>
          <span>
            {activeWeek.completedDays}/{activeWeek.totalDays} días
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Button asChild className="mt-5 w-full sm:w-auto">
        <Link href="/rutina">
          Ir a la rutina
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </section>
  );
}
