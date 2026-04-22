import type { ChordShape } from "@/lib/data/mock";

type Props = {
  chord: ChordShape;
};

/**
 * Miniature chord diagram. Temporary standalone SVG until Module 3
 * (Fretboard) is implemented. Renders 6 strings × 4 frets vertically.
 */
export function MiniFretboard({ chord }: Props) {
  const strings = 6;
  const fretsShown = 4;
  const width = 140;
  const height = 170;
  const padX = 18;
  const padTop = 26;
  const padBottom = 18;
  const boardW = width - padX * 2;
  const boardH = height - padTop - padBottom;
  const stringGap = boardW / (strings - 1);
  const fretGap = boardH / fretsShown;

  const maxFret = Math.max(...chord.frets.filter((f) => f > 0), 1);
  const minPositive = Math.min(
    ...chord.frets.filter((f) => f > 0).concat([Infinity]),
  );
  const offset = maxFret > fretsShown ? minPositive - 1 : 0;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-44 w-auto"
      role="img"
      aria-label={`Diagrama de acorde ${chord.name}`}
    >
      {/* Nut (top thick line) if no offset */}
      {offset === 0 && (
        <rect
          x={padX - 1}
          y={padTop - 3}
          width={boardW + 2}
          height={4}
          fill="currentColor"
        />
      )}
      {offset > 0 && (
        <text
          x={padX - 6}
          y={padTop + fretGap / 2 + 4}
          textAnchor="end"
          fontSize="10"
          fill="currentColor"
          opacity="0.6"
        >
          {offset + 1}fr
        </text>
      )}

      {/* Frets */}
      {Array.from({ length: fretsShown + 1 }).map((_, i) => (
        <line
          key={`fret-${i}`}
          x1={padX}
          y1={padTop + i * fretGap}
          x2={padX + boardW}
          y2={padTop + i * fretGap}
          stroke="currentColor"
          strokeWidth={1}
          opacity={0.25}
        />
      ))}

      {/* Strings */}
      {Array.from({ length: strings }).map((_, i) => (
        <line
          key={`string-${i}`}
          x1={padX + i * stringGap}
          y1={padTop}
          x2={padX + i * stringGap}
          y2={padTop + boardH}
          stroke="currentColor"
          strokeWidth={1}
          opacity={0.4}
        />
      ))}

      {/* Notes */}
      {chord.frets.map((fret, idx) => {
        const stringIdx = strings - 1 - idx; // reverse: drawing left-to-right = low E to high E
        const x = padX + stringIdx * stringGap;

        if (fret === -1) {
          return (
            <text
              key={`mute-${idx}`}
              x={x}
              y={padTop - 8}
              textAnchor="middle"
              fontSize="11"
              fill="currentColor"
              opacity="0.7"
            >
              ×
            </text>
          );
        }
        if (fret === 0) {
          return (
            <circle
              key={`open-${idx}`}
              cx={x}
              cy={padTop - 10}
              r={4}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              opacity={0.7}
            />
          );
        }
        const displayFret = fret - offset;
        const y = padTop + displayFret * fretGap - fretGap / 2;
        return (
          <g key={`dot-${idx}`}>
            <circle
              cx={x}
              cy={y}
              r={8}
              className="fill-foreground"
            />
            <text
              x={x}
              y={y + 3.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              className="fill-background"
            >
              {chord.fingers[idx] || ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
