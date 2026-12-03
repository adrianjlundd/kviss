import { useId } from "react";
import type { Board } from "./exercises/schema";
export function Diagram({ board }: { board: Board }) {
  const marker = useId().replace(/:/g, "");
  const layers = board.layers;
  const height = layers
    ? Math.max(150, Math.max(...layers.map((x) => x.length)) * 39 + 34)
    : 0;
  const nodes = new Map<string, { x: number; y: number }>();
  layers?.forEach((col, i) =>
    col.forEach((n, j) =>
      nodes.set(n, {
        x: 34 + (i * 270) / Math.max(1, layers.length - 1),
        y: height * 0.53 + (j - (col.length - 1) / 2) * 39,
      }),
    ),
  );
  return (
    <>
      {layers && (
        <svg
          className="graph"
          viewBox={"0 0 338 " + height}
          role="img"
          aria-label={board.edges
            ?.map(
              ([a, b, w]) =>
                a + " til " + b + (w === undefined ? "" : " med kostnad " + w),
            )
            .join(", ")}
        >
          <defs>
            <marker
              id={marker}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8" fill="#648478" />
            </marker>
          </defs>
          {board.edges?.map(([a, b, w]) => {
            const p = nodes.get(a)!,
              q = nodes.get(b)!,
              back = p.x >= q.x;
            const bend = back
              ? 40
              : Math.abs(q.x - p.x) > 140 && layers.length > 3
                ? -55
                : 0;
            const mx = (p.x + q.x) / 2,
              my = (p.y + q.y) / 2 + bend;
            const angle = Math.atan2(q.y - my, q.x - mx),
              x = q.x - 17 * Math.cos(angle),
              y = q.y - 17 * Math.sin(angle);
            return (
              <g key={a + b}>
                <path
                  d={`M ${p.x} ${p.y} Q ${mx} ${my} ${x} ${y}`}
                  fill="none"
                  stroke="#648478"
                  strokeWidth="1.8"
                  markerEnd={
                    board.directed ? "url(#" + marker + ")" : undefined
                  }
                />
                {w !== undefined && (
                  <text
                    x={mx}
                    y={(my + (p.y + q.y) / 2) / 2 - 4}
                    className="weight"
                    textAnchor="middle"
                  >
                    {w}
                  </text>
                )}
              </g>
            );
          })}
          {[...nodes].map(([n, p]) => (
            <g key={n}>
              <circle
                cx={p.x}
                cy={p.y}
                r="14"
                fill={n === "S" ? "#b6f3d4" : "#f4fcf7"}
                stroke="#4b7762"
                strokeWidth="1.5"
              />
              <text x={p.x} y={p.y + 4} textAnchor="middle">
                {n}
              </text>
            </g>
          ))}
        </svg>
      )}
      {board.columns && (
        <div className="table-scroll" tabIndex={0} aria-label="Oppgavetabell">
          <table>
            <thead>
              <tr>
                {board.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {board.rows?.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {board.note && <p className="board-note">{board.note}</p>}
    </>
  );
}
