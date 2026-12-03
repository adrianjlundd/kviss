import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { allTopics, getTopic } from "./model";
import { cards, normalize } from "./bank";
export function Glossary({
  topic,
  onStart,
  initialSearch = "",
}: {
  topic?: string;
  onStart: (id: string) => void;
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch),
    [filter, setFilter] = useState("all"),
    [limit, setLimit] = useState(30);
  const results = cards
    .filter(
      (c) =>
        (topic ? topic === c.topic : filter === "all" || filter === c.topic) &&
        normalize([c.no, c.en, c.id].join(" ")).includes(normalize(search)),
    )
    .sort((a, b) => a.no.localeCompare(b.no, "nb"));
  return (
    <section className="home-section">
      {topic && <h2>Begrepsregister</h2>}
      <div className="searchbar">
        <Search size={19} />
        <input
          aria-label="Søk i begrepsregister"
          placeholder="Søk etter begrep eller forkortelse …"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(30);
          }}
        />
        {search && (
          <button aria-label="Tøm søk" onClick={() => setSearch("")}>
            <X size={17} />
          </button>
        )}
      </div>
      {!topic && (
        <select
          aria-label="Filtrer på emne"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setLimit(30);
          }}
        >
          <option value="all">Alle emner</option>
          {allTopics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      )}
      <p className="result-meta" aria-live="polite">
        {results.length} treff
      </p>
      <div className="rows">
        {results.slice(0, limit).map((c) => (
          <details key={c.id}>
            <summary>
              <span>
                <strong>{c.no}</strong>
                <small>
                  {c.en} · {getTopic(c.topic)?.name}
                </small>
              </span>
              <ChevronDown size={18} />
            </summary>
            <div className="definition">
              <p>{c.answer}</p>
              <p>{c.explanation}</p>
              <p>
                <b>Eksempel</b> · {c.example}
              </p>
              <p className="source">{c.source}</p>
              <button className="secondary" onClick={() => onStart(c.id)}>
                Øv fra dette kortet
              </button>
            </div>
          </details>
        ))}
      </div>
      {results.length === 0 && (
        <p>Prøv et annet søkeord eller velg et annet emne.</p>
      )}
      {results.length > limit && (
        <button
          className="secondary more"
          onClick={() => setLimit((l) => l + 30)}
        >
          Vis flere begreper
        </button>
      )}
    </section>
  );
}
