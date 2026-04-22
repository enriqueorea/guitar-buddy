"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Minus, Pause, Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MiniMetronome() {
  const [bpm, setBpm] = useState(80);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);

  const toneRef = useRef<typeof import("tone") | null>(null);
  const synthRef = useRef<import("tone").MembraneSynth | null>(null);
  const loopRef = useRef<import("tone").Loop | null>(null);
  const beatRef = useRef(0);

  useEffect(() => {
    return () => {
      loopRef.current?.dispose();
      synthRef.current?.dispose();
      if (toneRef.current) {
        toneRef.current.Transport.stop();
        toneRef.current.Transport.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (toneRef.current && playing) {
      toneRef.current.Transport.bpm.value = bpm;
    }
  }, [bpm, playing]);

  async function toggle() {
    if (!toneRef.current) {
      toneRef.current = await import("tone");
    }
    const Tone = toneRef.current;

    if (playing) {
      Tone.Transport.stop();
      Tone.Transport.cancel();
      loopRef.current?.dispose();
      loopRef.current = null;
      setPlaying(false);
      setBeat(0);
      beatRef.current = 0;
      return;
    }

    await Tone.start();
    if (!synthRef.current) {
      synthRef.current = new Tone.MembraneSynth({
        pitchDecay: 0.008,
        octaves: 2,
        envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.1 },
      }).toDestination();
    }

    beatRef.current = 0;
    Tone.Transport.bpm.value = bpm;

    loopRef.current = new Tone.Loop((time) => {
      const accent = beatRef.current % 4 === 0;
      synthRef.current?.triggerAttackRelease(
        accent ? "C5" : "C4",
        "32n",
        time,
        accent ? 1 : 0.55,
      );
      const current = beatRef.current % 4;
      Tone.Draw.schedule(() => setBeat(current), time);
      beatRef.current += 1;
    }, "4n").start(0);

    Tone.Transport.start();
    setPlaying(true);
  }

  function nudge(delta: number) {
    setBpm((prev) => Math.max(40, Math.min(240, prev + delta)));
  }

  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Mini metrónomo
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-3xl font-bold tabular-nums">{bpm}</span>
            <span className="text-sm text-muted-foreground">BPM</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn(
                "size-2.5 rounded-full transition-all duration-75",
                playing && beat === i
                  ? i === 0
                    ? "scale-150 bg-amber-500"
                    : "scale-125 bg-foreground"
                  : "bg-border",
              )}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => nudge(-5)}
          aria-label="Reducir BPM"
        >
          <Minus className="size-4" />
        </Button>
        <input
          type="range"
          min={40}
          max={240}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          className="flex-1 accent-amber-500"
          aria-label="BPM"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={() => nudge(5)}
          aria-label="Aumentar BPM"
        >
          <Plus className="size-4" />
        </Button>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Button onClick={toggle} className="flex-1">
          {playing ? (
            <>
              <Pause className="size-4" /> Detener
            </>
          ) : (
            <>
              <Play className="size-4" /> Iniciar
            </>
          )}
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/metronomo">
            Completo
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
