import {
  step,
  table,
  type Edge,
  type Exercise,
  type Board,
  type Step,
} from "./schema";
export function unweighted(mode: "BFS" | "DFS", seed: number): Exercise {
  const dfs = mode === "DFS",
    leaf = seed % 2 ? "E" : "D";
  const edges: Edge[] = [
    ["S", "A"],
    ["S", "B"],
    ["A", "C"],
    ["B", "C"],
    ["B", leaf],
    ["C", "G"],
    [leaf, "G"],
  ];
  const board: Board = {
    layers: [["S"], ["A", "B"], ["C", leaf], ["G"]],
    edges,
    directed: true,
  };
  const frontier = ["S"],
    parent = new Map<string, string>([["S", ""]]),
    expanded: string[] = [],
    popped: string[] = [],
    generated = ["S"];
  const steps: Step[] = [];
  const work = () =>
    (dfs ? "Stakk · TOPP til venstre" : "FIFO-kø · først til venstre") +
    "   [" +
    frontier.join(", ") +
    "]\nEkspandert   " +
    (expanded.join(" → ") || "ingen");
  while (frontier.length) {
    const before = work(),
      n = frontier.shift()!;
    popped.push(n);
    if (n === "G") break;
    const children = edges
      .filter((e) => e[0] === n && !parent.has(e[1]))
      .map((e) => e[1])
      .sort();
    if (dfs) children.reverse();
    for (const c of children) {
      parent.set(c, n);
      generated.push(c);
      if (dfs) frontier.unshift(c);
      else frontier.push(c);
    }
    expanded.push(n);
    if (n === "S")
      steps.push(
        step(
          dfs
            ? "I hvilken rekkefølge pushes de nye barna?"
            : "I hvilken rekkefølge legges de nye barna bakerst?",
          children.join(" → "),
          [...["B → A", "A → B"], "S → A", "A → G"],
          "Alfabetisk utforsking krever " +
            (dfs
              ? "at B pushes før A, slik at A ligger øverst."
              : "at A legges i FIFO-køen før B."),
          before,
        ),
      );
    if (n === "A")
      steps.push(
        step(
          "Which node leaves the frontier next?",
          frontier[0],
          ["A", "B", "C", "G"].filter((k) => k !== frontier[0]).slice(0, 3),
          dfs
            ? "Stakken leverer sist innlagte node først."
            : "FIFO leverer den eldste ventende noden først.",
          work(),
        ),
      );
  }
  const path: string[] = [];
  for (let x = "G"; x; x = parent.get(x)!) path.unshift(x);
  steps.push(
    step(
      "Hvilken rekkefølge ble unike noder generert i, med startnoden?",
      generated.join(" → "),
      [
        ...["S → A → C → G", "S → B → C → A", "S → A → B → G"],
        popped.join(" → "),
      ],
      "En node telles ved første innlegging. Et barn som allerede er registrert, får ingen ny forelder.",
      "Etter kjøringen · følg kantene i figuren.",
    ),
  );
  steps.push(
    step(
      "Hvilke noder ble tatt ut, inkludert målet?",
      popped.join(" → "),
      [expanded.join(" → "), path.join(" → "), "S → B → G"],
      "Måltesten utføres straks noden tas ut. G blir derfor tatt ut én gang.",
      "Mål G · " + (dfs ? "stakk" : "kø") + " ved uttak",
    ),
  );
  steps.push(
    step(
      "Hvilke noder ble ekspandert?",
      expanded.join(" → "),
      [popped.join(" → "), path.join(" → "), "S → A → G"],
      "Å ekspandere er å undersøke etterfølgerne. Søkingen stoppet før barna til G ble undersøkt.",
      "Uttak   " + popped.join(" → "),
    ),
  );
  steps.push(
    step(
      "Hvilken sti returneres fra S til G?",
      path.join(" → "),
      ["S → B → G", "S → G", "S → A → B → G"],
      "Følg foreldrepekerne bakover fra G og snu listen.",
      "Foreldre   " +
        [...parent]
          .slice(1)
          .map(([c, p]) => c + "←" + p)
          .join("   "),
    ),
  );
  return {
    id: mode.toLowerCase(),
    topic: "search",
    title: dfs ? "Dybde-først med stakk" : "Bredde-først med kø",
    en: mode,
    source: "AIMA · kap. 3",
    intro:
      "Start i S med mål G. Merk noder ved innlegging, sjekk duplikater før innlegging og test mål ved uttak. Utforsk søsken alfabetisk.",
    board,
    steps,
  };
}
export function weighted(
  mode: "UCS" | "Greedy" | "A*",
  seed: number,
): Exercise {
  const b = 4 + (seed % 2),
    edges: Edge[] = [
      ["S", "A", 1],
      ["S", "B", b],
      ["S", "G", 10],
      ["A", "C", 2],
      ["B", "G", 4],
      ["C", "G", 2],
    ];
  const h: Record<string, number> = { S: 5, A: 4, B: 1, C: 2, G: 0 },
    g: Record<string, number> = { S: 0 },
    parent: Record<string, string> = { S: "–" };
  const graph: Board = {
    layers: [["S"], ["A", "B"], ["C"], ["G"]],
    edges,
    directed: true,
  };
  const frontier = ["S"],
    closed = new Set<string>(),
    steps: Step[] = [];
  const rank = (x: string) =>
    mode === "Greedy" ? h[x] : mode === "UCS" ? g[x] : g[x] + h[x];
  while (frontier.length) {
    frontier.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    const rows = frontier.map((n) => [
      n,
      "" + g[n],
      "" + h[n],
      "" + (g[n] + h[n]),
      parent[n],
    ]);
    const n = frontier.shift()!;
    if (n !== "S")
      steps.push(
        step(
          "Hvilken node tas ut nå?",
          n,
          ["A", "B", "C", "G", "S"].filter((x) => x !== n).slice(0, 3),
          mode +
            " velger lavest " +
            (mode === "UCS" ? "g" : mode === "Greedy" ? "h" : "g + h") +
            ". Ved lik verdi velges alfabetisk.",
          "Frontier før uttak",
          table(["Node", "g", "h", "f", "Forelder"], rows),
        ),
      );
    if (n === "G") break;
    closed.add(n);
    for (const [from, to, cost] of edges) {
      if (from !== n) continue;
      const val = g[n] + cost!;
      if (val < (g[to] ?? Infinity)) {
        g[to] = val;
        parent[to] = n;
        closed.delete(to);
        if (!frontier.includes(to)) frontier.push(to);
      }
    }
    if (n === "S")
      steps.push(
        step(
          "Hva koster den første stien som genererer målet?",
          String(g.G),
          ["5", "4", "0"],
          "Kanten S → G genererer målet direkte. Måltesten venter til uttak.",
          "Ekspander S · g(S) = 0",
        ),
      );
  }
  const path: string[] = [];
  for (let x = "G"; x !== "–"; x = parent[x]) path.unshift(x);
  steps.push(
    step(
      "Hvilken sti returnerer søket?",
      path.join(" → "),
      ["S → G", "S → A → C → G", "S → B → G", "S → C → G"],
      "Foreldrepekerne gir en sti med kostnad " + g.G + ".",
      "Foreldre   " +
        Object.entries(parent)
          .map(([c, p]) => c + "←" + p)
          .join("   "),
    ),
  );
  const rest: Record<string, number> = { G: 0 };
  for (const n of ["C", "B", "A", "S"])
    rest[n] = Math.min(
      ...edges.filter((e) => e[0] === n).map((e) => e[2]! + rest[e[1]]),
    );
  steps.push(
    step(
      "Er h admissibel i alle nodene?",
      "Ja, h(n) ≤ h*(n) overalt",
      ["Nei, h(B) må være lik h*(B)", "Nei, h(S) må være 0", "Bare i G"],
      "Faktisk billigste restkostnad finnes ved å minimere kantkostnad pluss restkostnad bakover fra G.",
      "Kontroller h mot fasit for restkostnad.",
      table(
        ["Node", "h", "h*"],
        Object.keys(h).map((n) => [n, String(h[n]), String(rest[n])]),
      ),
    ),
  );
  const trial: Record<string, number> = { ...h, B: 0 },
    violations = edges
      .filter(([a, n, c]) => trial[a] > c! + trial[n])
      .map(([a, n]) => a + " → " + n);
  steps.push(
    step(
      "Sett h(B) = 0. Hvilke rettede kanter bryter konsistens?",
      violations.join(", ") || "Ingen",
      ["Ingen", "S → B", "A → C", "C → G"].filter(
        (x) => x !== (violations.join(", ") || "Ingen"),
      ),
      "Sjekk h(u) ≤ c(u,v) + h(v) for hver rettet kant. For S → B sammenlignes 5 med " +
        b +
        " + 0.",
      "Én test per kant",
      table(
        ["Kant", "h(u)", "c + h(v)"],
        edges.map(([a, n, c]) => [
          a + " → " + n,
          String(trial[a]),
          c + " + " + trial[n],
        ]),
      ),
    ),
  );
  return {
    id: mode === "A*" ? "astar" : mode.toLowerCase(),
    topic: "search",
    title:
      mode === "UCS"
        ? "Uniformkostnadssøk"
        : mode === "A*"
          ? "A* på vektet graf"
          : "Grådig best-først",
    en: mode,
    source: "AIMA · kap. 3",
    intro:
      "Start S, mål G. Prioriter " +
      (mode === "Greedy" ? "h" : mode === "UCS" ? "g" : "f = g + h") +
      ". Alfabetisk ved likhet. Oppdater forelder og gjenåpne ved lavere g. Test mål ved uttak. h(S,A,B,C,G) = (5,4,1,2,0).",
    board: graph,
    steps,
  };
}
