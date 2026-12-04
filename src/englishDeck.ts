import { cards } from "./bank";
const files = import.meta.glob<string>("./english/*.txt", {
  eager: true,
  query: "?raw",
  import: "default",
});
const explanations = new Map<string, string>();
for (const [path, raw] of Object.entries(files)) {
  const topic = path.split("/").pop()!.replace(".txt", "");
  for (const row of raw.trim().split(/\r?\n/)) {
    const [slug, definition, ...rest] = row.split("|");
    const id = topic + "/" + slug.trim();
    if (!definition?.trim() || rest.length || explanations.has(id))
      throw Error("Invalid English definition: " + id);
    explanations.set(id, definition.trim());
  }
}
export const deck = cards.map(({ id, topic, en }) => {
  const explanation = explanations.get(id);
  if (!explanation) throw Error("Missing English definition: " + id);
  return {
    id,
    topic,
    term: id === "search/ucs" ? "Uniform-cost search (UCS)" : en,
    explanation,
  };
});
if (explanations.size !== deck.length)
  throw Error("Unmatched English definitions");
export const englishById = new Map(deck.map((c) => [c.id, c]));

// Ordered study path: a worked family of concepts, then methods from each topic.
const studyPath: Record<string,string> = {
  games: "mcts selection expansion rollout backpropagation uct minimax alpha-beta expectiminimax",
  agents: "rationality peas model-reflex goal-agent utility-agent learning-agent",
  search: "formulation bfs dfs ucs ids greedy astar admissible consistent",
  complex: "hill annealing ga and-or belief lrta",
  csp: "constraint arc-consistency revise ac3 backtracking fc mac mrv lcv",
  theory: "best-response strictly-dominant nash mixed indifference pareto-optimal",
  logic: "entailment validity cnf resolution refutation dpll walksat",
  fol: "quantifier-order unification mgu fol-cnf fol-resolution fol-forward fol-backward",
  knowledge: "ontology inheritance partition fluent event-calculus description-logic",
  planning: "classical pddl result progression regression ignore-deletes hierarchical",
  nlp: "bigram markov laplace hmm viterbi pcfg cyk attention",
  ethics: "chinese-room differential-privacy fairness specification-gaming alignment"
};
export const essentials = Object.entries(studyPath).flatMap(([topic,slugs]) =>
  slugs.split(" ").map(slug => {
    const card=englishById.get(topic+"/"+slug);
    if(!card)throw Error("Unknown essential concept: "+topic+"/"+slug);
    return card;
  })
);
export const studyPool = (topic:string) => topic==="essentials" ? essentials : deck.filter(c=>topic==="all"?c.topic!=="extra":c.topic===topic);
