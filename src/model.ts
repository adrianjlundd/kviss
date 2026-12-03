export type Topic = {
  id: string;
  name: string;
  english: string;
  chapter: string;
  color: string;
  description: string;
};
export const topics: Topic[] = [
  {
    id: "agents",
    name: "Agenter og miljøer",
    english: "Intelligent agents",
    chapter: "1–2",
    color: "mint",
    description: "Rasjonalitet, agenttyper og egenskaper ved miljøer.",
  },
  {
    id: "search",
    name: "Søk",
    english: "Search",
    chapter: "3",
    color: "blue",
    description: "Fra bredde-først-søk til heuristikker og A*.",
  },
  {
    id: "complex",
    name: "Komplekse søkemiljøer",
    english: "Complex environments",
    chapter: "4",
    color: "violet",
    description: "Lokalt søk, usikre utfall og læring underveis.",
  },
  {
    id: "csp",
    name: "Begrensningsproblemer",
    english: "Constraint satisfaction",
    chapter: "5",
    color: "amber",
    description: "Domener, konsistens og søk med begrensninger.",
  },
  {
    id: "games",
    name: "Spillsøk",
    english: "Adversarial search",
    chapter: "6",
    color: "rose",
    description: "Minimax, beskjæring og Monte Carlo-tresøk.",
  },
  {
    id: "theory",
    name: "Spillteori",
    english: "Game theory",
    chapter: "17.2.1–3",
    color: "blue",
    description: "Strategier, beste respons og Nash-likevekter.",
  },
  {
    id: "logic",
    name: "Utsagnslogikk",
    english: "Propositional logic",
    chapter: "7",
    color: "violet",
    description: "Modeller, klausuler og logisk inferens.",
  },
  {
    id: "fol",
    name: "Førsteordenslogikk",
    english: "First-order logic",
    chapter: "8–9",
    color: "mint",
    description: "Kvantorer, unifikasjon og resolusjon.",
  },
  {
    id: "knowledge",
    name: "Kunnskapsrepresentasjon",
    english: "Knowledge representation",
    chapter: "10",
    color: "amber",
    description: "Kategorier, hendelser og ontologier.",
  },
  {
    id: "planning",
    name: "Planlegging",
    english: "Planning",
    chapter: "11",
    color: "rose",
    description: "Handlinger, mål og planer i PDDL.",
  },
  {
    id: "nlp",
    name: "Språkteknologi",
    english: "Natural language processing · NLP",
    chapter: "24–25",
    color: "blue",
    description: "Språkmodeller, tagging og syntaksanalyse.",
  },
  {
    id: "ethics",
    name: "Filosofi og etikk",
    english: "Philosophy, ethics and safety",
    chapter: "28",
    color: "violet",
    description: "Intelligens, rettferdighet og AI-sikkerhet.",
  },
];
export const extra: Topic = {
  id: "extra",
  name: "Mulig tillegg · kap. 25",
  english: "Additional reading",
  chapter: "25",
  color: "amber",
  description: "Egen øving i temaer med uavklart pensumstatus.",
};
export const allTopics = [...topics, extra];
export const getTopic = (id: string) => allTopics.find((t) => t.id === id);
export type Card = {
  id: string;
  topic: string;
  no: string;
  en: string;
  question: string;
  answer: string;
  explanation: string;
  example: string;
  source: string;
};
const languageSources: Record<string, string> = {
  embedding: "§25.1 · Forelesning 9, PDF-side 27",
  seq2seq: "§25.3 · Forelesning 9, PDF-side 53",
  attention: "§25.3.1 · Forelesning 9, PDF-side 53",
  transformer: "§25.4 · Forelesning 9, PDF-side 23 og 53",
  "language-model": "§24.1 og §25.2.1 · Forelesning 9, PDF-side 8 og 57",
  contextual: "§25.5.2 · mulig tillegg",
  pretraining: "§25.5 · mulig tillegg",
};
export function parseCards(topic: string, raw: string): Card[] {
  const t = getTopic(topic);
  if (!t) throw Error("Ukjent emne " + topic);
  return raw
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line, i) => {
      const fields = line.split("|").map((x) => x.trim());
      if (fields.length !== 7 || fields.some((x) => !x))
        throw Error(topic + " linje " + (i + 1) + " må ha sju utfylte felt");
      const [slug, no, en, question, answer, explanation, example] = fields;
      const locator =
        topic === "nlp" || topic === "extra"
          ? (languageSources[slug] ?? "kap. 24 · Forelesning 9")
          : "kap. " + t.chapter;
      return {
        id: topic + "/" + slug,
        topic,
        no,
        en,
        question,
        answer,
        explanation,
        example,
        source: "AIMA 4e Global · " + locator,
      };
    });
}
export function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
export function shuffle<T>(items: T[], seed: number) {
  const next = random(seed),
    copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function hash(s: string) {
  return (
    Array.from(s).reduce(
      (n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) | 0,
      3,
    ) >>> 0
  );
}
