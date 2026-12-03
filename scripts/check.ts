import assert from "node:assert/strict";
import { createServer } from "vite";
import { allTopics, topics } from "../src/model";
import { applied } from "../src/data/applied";
const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  logLevel: "error",
});
try {
  const bank = (await server.ssrLoadModule(
    "/src/bank.ts",
  )) as typeof import("../src/bank");
  const sessions = (await server.ssrLoadModule(
    "/src/session.ts",
  )) as typeof import("../src/session");
  const { cards, core, byId, labs, labQuiz, termQuiz } = bank;
  const {deck} = await server.ssrLoadModule("/src/englishDeck.ts") as typeof import("../src/englishDeck");
  assert.deepEqual(deck.map(c=>[c.id,c.topic]),cards.map(c=>[c.id,c.topic]));
  assert.equal(deck.filter(c=>c.topic!=="extra").length,479);
  assert.equal(deck.filter(c=>c.topic==="extra").length,2);
  for(const card of deck){
    assert.ok(card.term.trim() && card.explanation.trim().length>15,card.id);
  }
  console.log("English definitions verified for 479 core cards and 2 optional cards.");
  assert.equal(byId.size, cards.length);
  for (const id of Object.keys(applied)) assert.ok(byId.has(id), id);
  const coverage: Record<string, number> = {
    agents: 39,
    search: 63,
    complex: 39,
    csp: 33,
    games: 35,
    theory: 29,
    logic: 38,
    fol: 43,
    knowledge: 31,
    planning: 34,
    nlp: 62,
    ethics: 33,
    extra: 2,
  };
  for (const t of allTopics) {
    const pool = cards.filter((c) => c.topic === t.id);
    assert.equal(pool.length, coverage[t.id], t.id);
    console.log(t.name + " · " + pool.length + " kort");
  }
  const forbidden =
    /tree.csp.solver|backjumping|constraint learning|robot rights|robotrettigheter|future of work|fremtidens arbeidsliv|modal logic|default reasoning|augmented grammar|planning graphs|critical path method|prolog database semantics|dependency grammar/i;
  assert.ok(cards.every((c) => !forbidden.test(c.no + " " + c.en)));
  for (const id of [
    "logic/dpll",
    "logic/walksat",
    "fol/fol-backward",
    "fol/fol-resolution",
    "fol/database-semantics",
    "csp/backtracking",
  ])
    assert.ok(byId.has(id));
  for (const c of cards) {
    assert.match(c.id, /^[a-z0-9-]+\/[a-z0-9-]+$/);
    const quiz = termQuiz(c, 83);
    assert.equal(new Set(quiz.options).size, 4, c.id);
    assert.equal(quiz.options.filter((x) => x === quiz.answer).length, 1, c.id);
  }
  assert.deepEqual(
    cards
      .filter((c) => c.topic === "extra")
      .map((c) => c.id)
      .sort(),
    ["extra/contextual", "extra/pretraining"],
  );
  for (const seed of [0, 1]) {
    const labsForSeed = labs(seed);
    assert.equal(
      new Set(labsForSeed.map((l) => l.id)).size,
      labsForSeed.length,
    );
    for (const l of labsForSeed) {
      assert.ok(topics.some((t) => t.id === l.topic));
      const nodes = new Set(l.board.layers?.flat());
      for (const [a, b] of l.board.edges ?? []) {
        assert.ok(nodes.has(a));
        assert.ok(nodes.has(b));
      }
      for (const s of l.steps) {
        assert.ok(
          s.distractors.length > 0 && !s.distractors.includes(s.answer),
          l.id,
        );
        assert.equal(new Set(s.distractors).size, s.distractors.length);
        if (s.cells) assert.ok(s.cells.includes(s.answer));
      }
    }
    const answers = (id: string) =>
      labsForSeed.find((l) => l.id === id)!.steps.map((s) => s.answer);
    assert.deepEqual(answers("bfs").slice(-3), [
      "S → A → B → C → " + (seed ? "E" : "D") + " → G",
      "S → A → B → C → " + (seed ? "E" : "D"),
      "S → A → C → G",
    ]);
    assert.deepEqual(answers("dfs").slice(-3), [
      "S → A → C → G",
      "S → A → C",
      "S → A → C → G",
    ]);
    for (const id of ["ucs", "astar", "greedy"]) {
      const end = answers(id).slice(-3);
      assert.deepEqual(end, [
        id === "greedy" ? "S → G" : "S → A → C → G",
        "Ja, h(n) ≤ h*(n) overalt",
        seed ? "Ingen" : "S → B",
      ]);
    }
    for (const [id, expected] of Object.entries({
      ids: ["1", "3", "9"],
      idastar: ["3", "4", "4"],
      rbfs: ["5", "7", "B"],
      smastar: ["B", "8", "Den glemte B-grenen"],
      lrta: ["3", "Det uprøvde trekket"],
      ac3: ["3 fra D(Y)", "(X,Y)", "2"],
      "fc-mac": ["{2}", "{1,2}", "{1}"],
      alphabeta: ["3", "Kutt bladet 8", "3"],
      chance: [seed ? "4" : "3", "Lotteri"],
      uct: ["B", "B"],
      nash: ["(Opp, Venstre) og (Ned, Høyre)", "1/3", "2/3"],
      bigram: ["2", "1/2", "1/3"],
      cyk: ["[2,2]", "[2,3]", "[1,3]"],
    })) {
      assert.deepEqual(answers(id), expected, id);
    }
    assert.deepEqual(answers("resolution").slice(-2), [
      "Anbefaler(Ada,B1) ∨ Eier(Ada,B1)",
      "Anbefaler(Ada,B1)",
    ]);
    assert.deepEqual(answers("cargo").slice(-2), [
      "{I(k,p), Ved(p,A)}",
      "{Ved(k,A), Ved(p,A)}",
    ]);
    for (const topic of ["all", ...allTopics.map((t) => t.id)])
      for (const mode of ["cards", "quiz", "steps"] as const) {
        const a = sessions.createSession(mode, topic, seed);
        if (
          mode === "steps" &&
          topic !== "all" &&
          !labsForSeed.some((l) => l.topic === topic)
        ) {
          assert.equal(a, null);
          continue;
        }
        assert.ok(a);
        assert.equal(new Set(a.queue.map(bank.key)).size, a.queue.length);
        for (const i of a.queue) {
          if (i.type === "steps") {
            const { step } = bank.getStep(i);
            if (mode === "quiz") assert.ok(step.distractors.length >= 3);
          } else {
            assert.ok(byId.has(i.id));
            if (topic === "all") assert.ok(byId.get(i.id)!.topic !== "extra");
          }
        }
      }
  }
  const active = sessions.createSession("cards", "search", 10)!;
  let state = sessions.grade(
    { ...sessions.fresh(), active },
    "Øv igjen",
    false,
  );
  assert.equal(state.active!.queue.at(-1)!.id, active.queue[0].id);
  assert.ok(state.active!.queue.length <= 10);
  assert.equal(state.progress[active.queue[0].id].seen, 1);
  assert.equal(sessions.grade(state, "Kan", true), state);
  state = sessions.advance(state);
  assert.equal(state.active!.pos, 1);
  console.log(
    core.length +
      " ordinære kort + " +
      (cards.length - core.length) +
      " tilleggskort",
  );
  console.log(
    bank.quizCount +
      " ordinære quizspørsmål (" +
      labQuiz.length +
      " anvendte delsteg)",
  );
  console.log(
    labs(0).length +
      " stegoppgaver / " +
      labs(0).reduce((sum, l) => sum + l.steps.length, 0) +
      " delsteg i variant 0",
  );
} finally {
  await server.close();
}
