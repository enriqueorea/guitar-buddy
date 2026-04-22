export type QuickModule = {
  href: string;
  title: string;
  description: string;
  icon: "guitar" | "waveform" | "timer" | "book" | "calendar";
  accent: string;
};

export const quickModules: QuickModule[] = [
  {
    href: "/acordes",
    title: "Acordes",
    description: "Diccionario visual de acordes en el diapasón.",
    icon: "guitar",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    href: "/escalas",
    title: "Escalas",
    description: "Mayor, menor, modos y patrones CAGED.",
    icon: "waveform",
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    href: "/metronomo",
    title: "Metrónomo",
    description: "Tempo preciso con compases y presets.",
    icon: "timer",
    accent: "from-sky-500/20 to-indigo-500/10",
  },
  {
    href: "/glosario",
    title: "Glosario",
    description: "40+ términos de teoría musical.",
    icon: "book",
    accent: "from-violet-500/20 to-fuchsia-500/10",
  },
  {
    href: "/rutina",
    title: "Rutina 12 semanas",
    description: "Programa de Maru, semana a semana.",
    icon: "calendar",
    accent: "from-rose-500/20 to-pink-500/10",
  },
];

export type ChordShape = {
  name: string;
  fullName: string;
  formula: string;
  notes: string[];
  // frets: -1 = muted, 0 = open, n = fret number; length 6, from low E to high E
  frets: number[];
  // fingers per string (0 = none/open). Low E to high E
  fingers: number[];
  baseFret: number;
};

export const dailyChords: ChordShape[] = [
  {
    name: "C",
    fullName: "Do mayor",
    formula: "1 - 3 - 5",
    notes: ["Do", "Mi", "Sol"],
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    baseFret: 1,
  },
  {
    name: "G",
    fullName: "Sol mayor",
    formula: "1 - 3 - 5",
    notes: ["Sol", "Si", "Re"],
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    baseFret: 1,
  },
  {
    name: "Am",
    fullName: "La menor",
    formula: "1 - b3 - 5",
    notes: ["La", "Do", "Mi"],
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    baseFret: 1,
  },
  {
    name: "D",
    fullName: "Re mayor",
    formula: "1 - 3 - 5",
    notes: ["Re", "Fa#", "La"],
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    baseFret: 1,
  },
  {
    name: "Em",
    fullName: "Mi menor",
    formula: "1 - b3 - 5",
    notes: ["Mi", "Sol", "Si"],
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    baseFret: 1,
  },
  {
    name: "E",
    fullName: "Mi mayor",
    formula: "1 - 3 - 5",
    notes: ["Mi", "Sol#", "Si"],
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    baseFret: 1,
  },
  {
    name: "Dm",
    fullName: "Re menor",
    formula: "1 - b3 - 5",
    notes: ["Re", "Fa", "La"],
    frets: [-1, -1, 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    baseFret: 1,
  },
];

export type DailyTip = {
  term: string;
  category: string;
  definition: string;
};

export const dailyTips: DailyTip[] = [
  {
    term: "Tónica",
    category: "Armonía",
    definition:
      "La nota principal de una escala o acorde, el centro gravitatorio al que todo tiende a resolver.",
  },
  {
    term: "Intervalo",
    category: "Altura",
    definition:
      "Distancia entre dos notas, medida en semitonos. El ADN de acordes y melodías.",
  },
  {
    term: "Tempo",
    category: "Ritmo",
    definition:
      "Velocidad de la música, expresada en BPM (pulsaciones por minuto).",
  },
  {
    term: "Sistema CAGED",
    category: "CAGED",
    definition:
      "Método que usa las 5 formas abiertas (C, A, G, E, D) para moverte por todo el diapasón.",
  },
  {
    term: "Modo Dórico",
    category: "Escalas",
    definition:
      "Segundo modo de la escala mayor: menor con 6ª mayor. Muy usado en jazz y folk.",
  },
  {
    term: "Cejilla",
    category: "Técnica",
    definition:
      "Presionar varias cuerdas con un solo dedo para trasladar formas a distintas posiciones.",
  },
  {
    term: "Pentatónica",
    category: "Escalas",
    definition:
      "Escala de 5 notas, la base del blues, rock y solos. Sin medios tonos conflictivos.",
  },
];

export type ActiveWeek = {
  number: number;
  title: string;
  goal: string;
  todayFocus: string;
  minutesToday: number;
  completedDays: number;
  totalDays: number;
};

export const activeWeek: ActiveWeek = {
  number: 3,
  title: "Acordes mayores abiertos",
  goal: "Dominar los cambios C ↔ G ↔ Am sin mirar el diapasón.",
  todayFocus: "Progresión I-V-vi-IV en Do mayor, 80 BPM.",
  minutesToday: 25,
  completedDays: 3,
  totalDays: 6,
};

export function pickByDay<T>(items: T[]): T {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      86_400_000,
  );
  return items[dayOfYear % items.length];
}
