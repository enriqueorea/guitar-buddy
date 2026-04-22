import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MiniFretboard } from "./MiniFretboard";
import { dailyChords, pickByDay } from "@/lib/data/mock";

export function ChordOfDay() {
  const chord = pickByDay(dailyChords);

  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-6">
      <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Acorde del día
      </div>
      <h3 className="text-xl font-semibold">{chord.fullName}</h3>
      <p className="text-sm text-muted-foreground">
        {chord.name} · {chord.notes.join(" · ")}
      </p>

      <div className="my-4 flex items-center justify-center rounded-xl bg-secondary/40 py-3 text-foreground">
        <MiniFretboard chord={chord} />
      </div>

      <div className="flex items-baseline justify-between gap-3 text-xs">
        <div>
          <span className="font-medium text-muted-foreground">Fórmula</span>
          <p className="mt-0.5 font-mono text-sm text-foreground">
            {chord.formula}
          </p>
        </div>
        <Link
          href="/acordes"
          className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
        >
          Ver todos
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
