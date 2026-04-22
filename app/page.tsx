import { ChordOfDay } from "@/components/dashboard/ChordOfDay";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { MiniMetronome } from "@/components/dashboard/MiniMetronome";
import { QuickAccess } from "@/components/dashboard/QuickAccess";
import { TipOfDay } from "@/components/dashboard/TipOfDay";
import { WeekCard } from "@/components/dashboard/WeekCard";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
      <HeroSection />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <WeekCard />
        </div>
        <div className="lg:col-span-2">
          <MiniMetronome />
        </div>
      </div>

      <QuickAccess />

      <div className="grid gap-6 md:grid-cols-2">
        <ChordOfDay />
        <TipOfDay />
      </div>
    </div>
  );
}
