import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { dailyTips, pickByDay } from "@/lib/data/mock";

export function TipOfDay() {
  const tip = pickByDay(dailyTips);

  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Lightbulb className="size-4" />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Tip del día
        </span>
      </div>

      <div className="mt-3 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="text-xl font-semibold">{tip.term}</h3>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {tip.category}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {tip.definition}
        </p>
      </div>

      <Link
        href="/glosario"
        className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
      >
        Explorar el glosario
        <ArrowRight className="size-3.5" />
      </Link>
    </section>
  );
}
