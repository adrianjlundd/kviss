import { useEffect, useState } from "react";
import { Check, Layers3, Repeat2, RotateCcw } from "lucide-react";
import { deck, englishById } from "./englishDeck";
import { topics, shuffle } from "./model";
import { Counter } from "./ui";
import "./english.css";

const directions = {
  meaning: "Term → Explanation",
  name: "Explanation → Term",
};
type Direction = keyof typeof directions;
type Ratings = Record<string, "known" | "review">;
type Run = {
  ids: string[];
  pos: number;
  revealed: boolean;
  direction: Direction;
  topic: string;
  review: boolean;
};
type State = {
  marks: Record<Direction, Ratings>;
  run: Run | null;
  topic: string;
  direction: Direction;
  random: boolean;
};
const storage = "kviss.english.h26.v1";
const coreCount = deck.filter((c) => c.topic !== "extra").length;
const topicName = (id: string) =>
  topics.find((t) => t.id === id)?.english ??
  (id === "extra" ? "Optional supplement · Chapter 25" : "All core topics");
function restore(): State {
  try {
    const state = JSON.parse(localStorage.getItem(storage) ?? "null");
    if (
      state?.marks?.meaning &&
      state.marks.name &&
      Object.hasOwn(directions, state.direction)
    ) {
      if (
        state.run &&
        (!state.run.ids?.length ||
          !state.run.ids.every((id: string) => englishById.has(id)) ||
          !Object.hasOwn(directions, state.run.direction) ||
          !Number.isInteger(state.run.pos) ||
          state.run.pos < 0 ||
          state.run.pos > state.run.ids.length)
      )
        state.run = null;
      return state;
    }
  } catch {}
  return {
    marks: { meaning: {}, name: {} },
    run: null,
    topic: "all",
    direction: "meaning",
    random: false,
  };
}
export default function EnglishFlashcards() {
  const [state, set] = useState(restore),
    [settings, configure] = useState(false),
    [error, failed] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(state));
      failed(false);
    } catch {
      failed(true);
    }
  }, [state]);
  const { run, direction, topic } = state,
    working = run && !settings,
    done = working && run.pos === run.ids.length;
  const pool = deck.filter((c) =>
    topic === "all" ? c.topic !== "extra" : c.topic === topic,
  );
  const reviewPool = pool.filter(
    (c) => state.marks[direction][c.id] === "review",
  );
  const mastered = deck.filter(
    (c) => c.topic !== "extra" && state.marks[direction][c.id] === "known",
  ).length;
  const current =
    working && !done ? englishById.get(run.ids[run.pos]) : undefined;
  function start(review: boolean) {
    const ids = (review ? reviewPool : pool).map((c) => c.id);
    if (!ids.length) return;
    set((s) => ({
      ...s,
      run: {
        ids: s.random
          ? shuffle(ids, crypto.getRandomValues(new Uint32Array(1))[0])
          : ids,
        pos: 0,
        topic,
        direction,
        review,
        revealed: false,
      },
    }));
    configure(false);
  }
  function mark(value: "known" | "review") {
    set((s) => {
      const r = s.run;
      if (!r?.revealed || r.pos >= r.ids.length) return s;
      return {
        ...s,
        marks: {
          ...s.marks,
          [r.direction]: { ...s.marks[r.direction], [r.ids[r.pos]]: value },
        },
        run: { ...r, pos: r.pos + 1, revealed: false },
      };
    });
  }
  return (
    <section className="english-section" lang="en">
      <p className="eyebrow">
        <Layers3 size={16} /> TDT4136 · AUTUMN 2026
      </p>
      <h1>English Flashcards</h1>
      {error && <p role="alert">This browser could not save your progress.</p>}
      {working ? (
        <>
          <p className="lede">
            {topicName(run.topic)} · {directions[run.direction]}
            {run.review ? " · Review queue" : ""}
          </p>
          {current ? (
            <>
              <div className="section-head en-status">
                <strong>
                  Card {run.pos + 1} of {run.ids.length}
                </strong>
                <button className="secondary" onClick={() => configure(true)}>
                  Deck settings
                </button>
              </div>
              <Counter english n={run.pos} total={run.ids.length} />
              <button
                className="en-flip"
                aria-label={run.revealed ? "Show front" : "Reveal answer"}
                onClick={() =>
                  set((s) => ({
                    ...s,
                    run: s.run && { ...s.run, revealed: !s.run.revealed },
                  }))
                }
              >
                <small>
                  {(run.direction === "meaning") !== run.revealed
                    ? "TERM"
                    : "EXPLANATION"}
                </small>
                <strong>
                  {(run.direction === "meaning") !== run.revealed
                    ? current.term
                    : current.explanation}
                </strong>
                <span>
                  <Repeat2 size={17} />
                  {run.revealed ? "Show front" : "Tap to reveal"}
                </span>
              </button>
              {run.revealed && (
                <div className="en-actions">
                  <button className="secondary" onClick={() => mark("review")}>
                    <RotateCcw size={17} />
                    Review again
                  </button>
                  <button className="primary" onClick={() => mark("known")}>
                    <Check size={17} />
                    Know it
                  </button>
                </div>
              )}
            </>
          ) : (
            <article className="white-box">
              <h2>Deck complete</h2>
              <p>
                {run.ids.length} cards studied ·{" "}
                {
                  run.ids.filter(
                    (id) => state.marks[run.direction][id] === "review",
                  ).length
                }{" "}
                marked for review
              </p>
              <button
                className="primary"
                onClick={() => {
                  set((s) => ({
                    ...s,
                    direction: run.direction,
                    topic: run.topic,
                  }));
                  configure(true);
                }}
              >
                Choose a deck
              </button>
            </article>
          )}
        </>
      ) : (
        <>
          <p className="lede">
            Choose a topic and practise recall in either direction.
          </p>
          <div className="white-box setup en-settings">
            <label htmlFor="en-topic">Topic</label>
            <select
              id="en-topic"
              value={topic}
              onChange={(e) => set({ ...state, topic: e.target.value })}
            >
              <option value="all">All core topics</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.english}
                </option>
              ))}
              <option value="extra">{topicName("extra")}</option>
            </select>
            <label htmlFor="en-direction">Study direction</label>
            <select
              id="en-direction"
              value={direction}
              onChange={(e) =>
                set({ ...state, direction: e.target.value as Direction })
              }
            >
              {Object.entries(directions).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <label className="en-check">
              <input
                type="checkbox"
                checked={state.random}
                onChange={(e) => set({ ...state, random: e.target.checked })}
              />
              Shuffle the deck
            </label>
            <div className="en-actions">
              <button className="primary" onClick={() => start(false)}>
                Study {pool.length} cards
              </button>
              <button
                className="secondary"
                disabled={!reviewPool.length}
                onClick={() => start(true)}
              >
                Review again ({reviewPool.length})
              </button>
              {run && run.pos < run.ids.length && (
                <button className="secondary" onClick={() => configure(false)}>
                  Resume session
                </button>
              )}
            </div>
          </div>
          <section className="white-box setup">
            <h2>Core mastery</h2>
            <p>
              {mastered} of {coreCount} cards · {directions[direction]}
            </p>
            <Counter english n={mastered} total={coreCount} />
          </section>
        </>
      )}
    </section>
  );
}
