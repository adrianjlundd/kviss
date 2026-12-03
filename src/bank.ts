import { parseCards, allTopics, hash, shuffle, type Card } from "./model";
import { exercises } from "./exercises/labs";
import type { Exercise, Step } from "./exercises/schema";
import { applied } from "./data/applied";
const files = import.meta.glob<string>("./data/*.txt", {
  eager: true,
  query: "?raw",
  import: "default",
});
export const cards = allTopics.flatMap((t) =>
  parseCards(t.id, files["./data/" + t.id + ".txt"] ?? ""),
);
export const byId = new Map(cards.map((c) => [c.id, c]));
export const core = cards.filter((c) => c.topic !== "extra");
const cache = new Map<number, Exercise[]>();
export function labs(seed: number) {
  const variant = seed % 2;
  if (!cache.has(variant)) cache.set(variant, exercises(variant));
  return cache.get(variant)!;
}
export const normalize = (s: string) =>
  s
    .toLocaleLowerCase("nb-NO")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ø", "o")
    .replaceAll("æ", "ae");
export type Mode = "cards" | "quiz" | "steps";
export const modes: Record<Mode, string> = {
  cards: "Begrepskort",
  quiz: "Quiz",
  steps: "Neste steg",
};
export type Item = {
  type: Mode;
  id: string;
  index?: number;
  seed: number;
  reverse?: boolean;
  retry?: boolean;
};
export const key = (i: Item) =>
  i.type === "steps"
    ? "lab/" + i.id + "/" + (i.seed % 2) + "/" + i.index
    : i.id;
export function getStep(i: Item) {
  const lab = labs(i.seed).find((l) => l.id === i.id)!;
  return { lab, step: lab.steps[i.index ?? 0] };
}
export function choiceOrder(s: Step, seed: number) {
  return shuffle([s.answer, ...s.distractors], seed);
}
export function termQuiz(c: Card, seed: number) {
  const entry = applied[c.id];
  if (entry) {
    const [question, answer, b, d, e, why] = entry;
    return { question, answer, options: shuffle([answer, b, d, e], seed), why };
  }
  const pool = cards.filter((o) => o.topic === c.topic && o.id !== c.id);
  const used = new Set([normalize(c.no)]);
  const candidates = [
    ...shuffle(pool, hash(c.id)),
    ...shuffle(
      core.filter((o) => o.topic !== c.topic),
      hash(c.id),
    ),
  ];
  const distractors = candidates
    .filter((o) => {
      const label = normalize(o.no);
      if (used.has(label)) return false;
      used.add(label);
      return true;
    })
    .slice(0, 3)
    .map((o) => o.no);
  const question =
    hash(c.id) % 5 === 0
      ? "Which Norwegian term corresponds to “" + c.en + "”?"
      : "Hva heter «" + c.en + "» på norsk?";
  return {
    question,
    answer: c.no,
    options: shuffle([c.no, ...distractors], seed),
    why: c.answer + " " + c.explanation,
  };
}
export const labQuiz = labs(0).flatMap((l) =>
  l.steps
    .map((s, index) => ({ lab: l.id, index, s, topic: l.topic }))
    .filter((x) => x.s.distractors.length >= 3 && !x.s.cells),
);
export const quizCount = core.length + labQuiz.length;
