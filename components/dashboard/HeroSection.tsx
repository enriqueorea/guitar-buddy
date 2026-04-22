import { Sparkles } from "lucide-react";

export function HeroSection() {
  const hour = new Date().getHours();
  const greeting =
    hour < 6
      ? "Trasnochando"
      : hour < 12
        ? "Buen día"
        : hour < 20
          ? "Buenas tardes"
          : "Buenas noches";

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-background p-6 md:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-rose-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-3">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          <Sparkles className="size-3.5 text-amber-500" />
          Día 17 de tu viaje
        </div>
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
          {greeting}, Enrique <span aria-hidden>🎸</span>
        </h2>
        <p className="max-w-xl text-sm text-muted-foreground md:text-base">
          Dedicá 20 minutos hoy. Consistencia gana a intensidad: un poco todos
          los días mueve más la aguja que una maratón del domingo.
        </p>
      </div>
    </section>
  );
}
