import { useEffect, useRef } from "react";
// A data-flow diagram printed on three translucent study cards.
export function StudyStack() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cvs = ref.current,
      ctx = cvs?.getContext("2d");
    if (!cvs || !ctx) return;
    const r = Math.min(window.devicePixelRatio || 1, 2);
    cvs.width = 376 * r;
    cvs.height = 234 * r;
    ctx.scale(r, r);
    const pt = (u: number, v: number, z: number) => [
      190 + u * 1.06 + v * 0.72,
      112 - u * 0.4 + v * 0.6 - z,
    ];
    function line(a: number[], b: number[], color: string, w = 1) {
      ctx!.strokeStyle = color;
      ctx!.lineWidth = w;
      ctx!.beginPath();
      ctx!.moveTo(a[0], a[1]);
      ctx!.lineTo(b[0], b[1]);
      ctx!.stroke();
    }
    function polygon(
      coords: number[][],
      fill: string | CanvasGradient,
      stroke?: string,
    ) {
      ctx!.beginPath();
      coords.forEach(([x, y], i) =>
        i ? ctx!.lineTo(x, y) : ctx!.moveTo(x, y),
      );
      ctx!.closePath();
      ctx!.fillStyle = fill;
      ctx!.fill();
      if (stroke) {
        ctx!.strokeStyle = stroke;
        ctx!.lineWidth = 1;
        ctx!.stroke();
      }
    }
    const corners = [
      [-78, -60],
      [-73, -65],
      [73, -65],
      [78, -60],
      [78, 60],
      [73, 65],
      [-73, 65],
      [-78, 60],
    ];
    ctx.strokeStyle = "rgba(101,228,185,.18)";
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    ctx.ellipse(194, 135, 157, 66, -0.22, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [x, y] of [
      [39, 91],
      [284, 35],
      [323, 162],
      [71, 196],
      [338, 78],
    ]) {
      line([x - 4, y], [x + 4, y], "#6eae9d");
      line([x, y - 4], [x, y + 4], "#6eae9d");
    }
    for (const [z, light, dark] of [
      [-28, "#246b61", "#184438"],
      [-7, "#439985", "#236658"],
      [15, "#c1f6d8", "#63c6a3"],
    ] as const) {
      const outline = (h: number) => corners.map(([u, v]) => pt(u, v, h));
      polygon(outline(z - 7), dark, "#65bd96");
      for (let i = 0; i < corners.length; i++) {
        const n = (i + 1) % corners.length;
        polygon(
          [outline(z)[i], outline(z)[n], outline(z - 7)[n], outline(z - 7)[i]],
          dark,
        );
      }
      const gradient = ctx.createLinearGradient(80, 60, 278, 154);
      gradient.addColorStop(0, light);
      gradient.addColorStop(1, dark);
      polygon(outline(z), gradient, z === 15 ? "#bcf9d6" : "#6ad5a7");
      if (z !== 15) continue;
      ctx.save();
      ctx.transform(1.06, -0.4, 0.72, 0.6, 190, 112 - z);
      ctx.strokeStyle = "#397c6555";
      ctx.lineWidth = 0.6;
      for (let u = -65; u < 77; u += 12) {
        ctx.beginPath();
        ctx.moveTo(u, -58);
        ctx.lineTo(u, 59);
        ctx.stroke();
      }
      for (let v = -53; v < 61; v += 12) {
        ctx.beginPath();
        ctx.moveTo(-71, v);
        ctx.lineTo(71, v);
        ctx.stroke();
      }
      const nodes = [
        [-48, 8],
        [-17, -29],
        [-13, 32],
        [19, 0],
        [48, -30],
        [50, 26],
      ];
      for (const [a, b] of [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [3, 4],
        [3, 5],
        [4, 5],
      ])
        line(nodes[a], nodes[b], "#215841", 2.3);
      nodes.forEach(([x, y], i) => {
        ctx.fillStyle = i === 3 ? "#245940" : "#d8ffe6";
        ctx.strokeStyle = "#255e45";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(x, y, i === 3 ? 8 : 5.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      for (let i = 0; i < 5; i++)
        line([-63 + i * 3, 49], [-63 + i * 3, 55], "#316f56", 1.5);
      ctx.restore();
    }
  }, []);
  return <canvas className="study-stack" ref={ref} aria-hidden="true" />;
}
