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
