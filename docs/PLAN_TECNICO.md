# Guitar Buddy — Plan Técnico de Desarrollo

## Visión del Producto

**Guitar Buddy** es una herramienta web personal de estudio, pensada para acompañar a Enrique en su camino como guitarrista principiante. Funciona como una "navaja suiza" que reúne en un solo lugar las herramientas que necesita día a día: diccionario de acordes, explorador de escalas, metrónomo, glosario de teoría musical y su rutina de práctica de 12 semanas.

La app se apoya en dos pilares propios: el **mapa de teoría musical** y la **rutina semanal de Maru**, usándolos como columna vertebral del aprendizaje. No es un producto comercial — es un compañero de práctica diario, accesible desde cualquier dispositivo, que busca tanto servir de referencia puntual (consultar un acorde, una escala) como motivar el uso constante (acorde del día, tip del día, progreso de la rutina).

---

## Stack Tecnológico

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | **Next.js 14** (App Router) | Despliegue trivial en Vercel, SSR/SSG, file-based routing |
| Lenguaje | **TypeScript** | Tipado fuerte para la capa de datos musicales |
| Estilos | **Tailwind CSS** | Utilidad-first, sin CSS externo |
| Componentes | **shadcn/ui** | Componentes accesibles y personalizables |
| Audio | **Tone.js** | Metrónomo con timing preciso en el browser |
| Diagramas | **SVG nativo** | Diapasón renderizado como SVG, sin dependencias extra |
| Persistencia | **localStorage** | Guardar progreso de rutina, sin backend |
| Deploy | **Vercel** | Free tier, deploy automático desde GitHub, dominio gratis |

---

## Estructura del Proyecto

```
guitar-buddy/
├── app/
│   ├── layout.tsx              # Layout raíz: nav + sidebar
│   ├── page.tsx                # Home / dashboard
│   ├── acordes/
│   │   └── page.tsx            # Diccionario de acordes
│   ├── escalas/
│   │   └── page.tsx            # Explorador de escalas
│   ├── metronomo/
│   │   └── page.tsx            # Metrónomo
│   ├── glosario/
│   │   └── page.tsx            # Glosario de teoría
│   └── rutina/
│       └── page.tsx            # Rutina 12 semanas
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   ├── fretboard/
│   │   ├── Fretboard.tsx       # Componente SVG reutilizable
│   │   ├── FretboardNote.tsx   # Punto/nota sobre el diapasón
│   │   └── FretboardBarre.tsx  # Cejilla visual
│   ├── chords/
│   │   ├── ChordSelector.tsx   # Selector raíz + tipo
│   │   └── ChordCard.tsx       # Tarjeta de acorde con diagrama
│   ├── scales/
│   │   ├── ScaleSelector.tsx   # Selector raíz + tipo de escala
│   │   ├── ScaleFormula.tsx    # T-T-ST display
│   │   └── PatternSelector.tsx # Selector patrón CAGED
│   ├── metronome/
│   │   ├── BpmControl.tsx      # Slider + input numérico
│   │   ├── TimeSignature.tsx   # 4/4, 3/4, 6/8
│   │   └── BeatVisualizer.tsx  # Pulso visual
│   ├── glossary/
│   │   ├── GlossarySearch.tsx
│   │   └── TermCard.tsx
│   └── routine/
│       ├── WeekNav.tsx         # Navegación semanas
│       ├── DayCard.tsx         # Tarjeta de ejercicios
│       └── ProgressBar.tsx
├── lib/
│   ├── music/
│   │   ├── notes.ts            # Las 12 notas, enharmonics
│   │   ├── intervals.ts        # Los 12 intervalos, nombres
│   │   ├── chords.ts           # Definiciones de todos los acordes
│   │   ├── scales.ts           # Definiciones de escalas y modos
│   │   └── fretboard.ts        # Lógica de posición en diapasón
│   └── data/
│       ├── glossary.ts         # 40+ términos de teoría musical
│       └── routine.ts          # Las 12 semanas del programa
└── public/
    └── click.mp3               # Sonido de click (fallback)
```

---

## Módulos y Actividades

---

### Módulo 0 — Setup & Deploy Base

**Objetivo:** Proyecto corriendo en Vercel desde el día 1.

| # | Actividad | Detalle |
|---|---|---|
| 0.1 | Inicializar proyecto | `npx create-next-app@latest guitar-buddy --ts --tailwind --app` |
| 0.2 | Instalar dependencias | shadcn/ui, Tone.js, lucide-react |
| 0.3 | Configurar shadcn/ui | `npx shadcn-ui@latest init`, agregar componentes base |
| 0.4 | Definir tokens de diseño | Paleta de colores, tipografía, espaciado — identidad visual de la app |
| 0.5 | Layout raíz | Sidebar fija en desktop, bottom nav en mobile, header con título |
| 0.6 | Subir a GitHub | Repo público o privado |
| 0.7 | Conectar a Vercel | Import repo → deploy automático → dominio `.vercel.app` |

---

### Módulo 1 — Dashboard (Home)

**Objetivo:** Primera pantalla que el usuario ve. Gran UX: orientadora, útil y atractiva desde el primer segundo.

**Concepto UX:** El dashboard no es solo un menú — es un punto de partida diario. Le dice al usuario dónde está, qué practicar hoy y le da acceso rápido a las herramientas más usadas.

| # | Actividad | Detalle |
|---|---|---|
| 1.1 | Hero section | Saludo personalizable ("Hola, Enrique 🎸"), fecha, motivación del día |
| 1.2 | Semana activa | Card prominente con la semana actual del programa: título, objetivo y botón "Ir a la rutina" |
| 1.3 | Acceso rápido | 5 cards grandes con ícono, nombre y descripción corta de cada módulo (Acordes, Escalas, Metrónomo, Glosario, Rutina) |
| 1.4 | Acorde del día | Card que muestra un acorde aleatorio cada día con su diagrama en miniatura |
| 1.5 | Tip del día | Fragmento rotativo de teoría musical (sacado del glosario) |
| 1.6 | Acceso rápido al metrónomo | Mini-metrónomo inline en el dashboard: BPM + botón start/stop sin salir de la home |
| 1.7 | Responsive layout | Grid adaptativo: 1 columna en mobile, 2-3 columnas en desktop |

---

### Módulo 2 — Data Layer (Motor de Teoría Musical)

**Objetivo:** Toda la lógica musical vivir en `lib/music/` — pura lógica TypeScript, sin UI.

| # | Actividad | Detalle |
|---|---|---|
| 2.1 | `notes.ts` | Array de 12 notas, nombres en Do-Re-Mi y ABC, enarmónicos (C#/Db) |
| 2.2 | `intervals.ts` | 12 intervalos: nombre, semitones, abreviatura (ej: "5ª Justa" = 7 st) |
| 2.3 | `chords.ts` | ~15 tipos de acorde: fórmula de intervalos + posiciones en diapasón para todas las raíces |
| 2.4 | `scales.ts` | Mayor, menor natural, menor armónica, pentatónica M/m, 7 modos: fórmula + notas por raíz |
| 2.5 | `fretboard.ts` | Función `getFretsForNotes(notes, tuning)` → coordenadas SVG de cada nota |
| 2.6 | `glossary.ts` | 40+ términos con: nombre, definición, categoría, ejemplo |
| 2.7 | `routine.ts` | 12 semanas: estructura JSON con días, minutos, descripción y links |

---

### Módulo 3 — Componente Fretboard (Diapasón SVG)

**Objetivo:** Componente reutilizable que muestra cualquier conjunto de notas sobre el diapasón.

| # | Actividad | Detalle |
|---|---|---|
| 3.1 | SVG base | 6 cuerdas × 12 trastes, cejillas numeradas, cuerda al aire |
| 3.2 | Marcadores de notas | Círculos con nombre de nota o número de dedo |
| 3.3 | Muted/Open strings | X para cuerda muda, O para cuerda al aire |
| 3.4 | Barre chord | Barra horizontal para cejilla |
| 3.5 | Modo escala | Colores distintos por grado (raíz en otro color) |
| 3.6 | Responsive | SVG escala bien en mobile y desktop |

---

### Módulo 4 — Diccionario de Acordes

**Objetivo:** Dado cualquier acorde, ver su fórmula y diagrama en el diapasón al instante.

| # | Actividad | Detalle |
|---|---|---|
| 4.1 | Selector de raíz | 12 notas con nombre Do/Re/Mi, botones o dropdown |
| 4.2 | Selector de tipo | Mayor, menor, 7, maj7, m7, dim, aug, sus2, sus4… |
| 4.3 | Display de fórmula | "1 - 3 - 5" con nombres de intervalos |
| 4.4 | Diagrama Fretboard | Componente del Módulo 3 mostrando el acorde |
| 4.5 | Posiciones alternativas | Mismo acorde en distintas posiciones del diapasón |

---

### Módulo 5 — Explorador de Escalas

**Objetivo:** Visualizar cualquier escala en el diapasón con sus patrones CAGED.

| # | Actividad | Detalle |
|---|---|---|
| 5.1 | Selector raíz + escala | Igual que acordes pero para escalas |
| 5.2 | Display de notas | Lista de notas de la escala seleccionada |
| 5.3 | Fórmula de intervalos | "T - T - ST - T - T - T - ST" |
| 5.4 | Patrón CAGED | Selector de patrón 1-5, muestra ese patrón en el diapasón |
| 5.5 | Vista completa | Opción de ver todas las notas de la escala en todo el diapasón |
| 5.6 | Modos | Para el modo Mayor: mostrar los 7 modos derivados con su carácter |

---

### Módulo 6 — Metrónomo

**Objetivo:** Metrónomo preciso con control de tempo y compás, con feedback visual y sonoro.

| # | Actividad | Detalle |
|---|---|---|
| 6.1 | BPM control | Slider (40-240 BPM) + campo numérico editable |
| 6.2 | Tap tempo | Botón para calcular BPM tocando el ritmo |
| 6.3 | Time signature | Selector 4/4, 3/4, 6/8, 2/4 |
| 6.4 | Audio engine | Tone.js con `Transport` + `Synth` para click preciso |
| 6.5 | Beat visualizer | Indicador visual que pulsa en cada tiempo (primer tiempo destacado) |
| 6.6 | Presets de tempo | Botones: Largo (40), Andante (76), Moderato (108), Allegro (144) |

---

### Módulo 7 — Glosario de Teoría

**Objetivo:** Diccionario consultable de todos los términos musicales del programa.

| # | Actividad | Detalle |
|---|---|---|
| 7.1 | Datos del glosario | ~40 términos con definición, categoría y ejemplo práctico |
| 7.2 | Búsqueda en tiempo real | Input que filtra términos mientras escribís |
| 7.3 | Filtro por categoría | Ritmo, Altura, Escalas, Acordes, Armonía, Sistema CAGED |
| 7.4 | Tarjetas de término | Nombre, categoría, definición, ejemplo musical |

---

### Módulo 8 — Rutina de 12 Semanas

**Objetivo:** Las rutinas de Maru disponibles directamente en la app, con seguimiento de progreso.

| # | Actividad | Detalle |
|---|---|---|
| 8.1 | Datos de rutina | Las 12 semanas del .docx convertidas a JSON estructurado |
| 8.2 | Semana actual | Destacar la semana activa, navegación prev/next |
| 8.3 | Vista de semana | Ejercicios diarios con tiempo asignado y descripción |
| 8.4 | Links a recursos | Links del programa (musictheory.net, YouTube, etc.) |
| 8.5 | Progreso local | Marcar semanas/días completados (localStorage) |

---

## Orden de Implementación Sugerido

```
M0 Setup → M1 Dashboard → M2 Data Layer → M3 Fretboard → M4 Acordes → M5 Escalas → M6 Metrónomo → M7 Glosario → M8 Rutina
```

El Dashboard va temprano (M1) para tener algo visual desde el comienzo — aunque use datos de ejemplo hasta que el Data Layer esté listo.
El Data Layer (M2) alimenta todos los módulos siguientes.
El Fretboard SVG (M3) es el corazón visual, reutilizado por Acordes y Escalas.

---

## Deploy

1. GitHub repo → conectar a [vercel.com](https://vercel.com) (free tier)
2. Cada `git push` a `main` despliega automáticamente
3. URL final: `guitar-buddy.vercel.app` (o dominio propio si querés)

---

## Estimación por Módulo

| Módulo | Complejidad | Tiempo estimado |
|---|---|---|
| M0 Setup | Baja | 1 sesión |
| M1 Dashboard | Media-Alta | 1-2 sesiones |
| M2 Data Layer | Media | 1-2 sesiones |
| M3 Fretboard SVG | Alta | 2 sesiones |
| M4 Acordes | Media | 1 sesión |
| M5 Escalas | Media | 1 sesión |
| M6 Metrónomo | Media | 1 sesión |
| M7 Glosario | Baja | 1 sesión |
| M8 Rutina | Baja | 1 sesión |
