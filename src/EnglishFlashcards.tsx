import { useEffect, useLayoutEffect, useState } from "react";
import { Check, Layers3, Repeat2, RotateCcw } from "lucide-react";
import { deck, englishById } from "./englishDeck";
import { topics, shuffle } from "./model";
import { Counter } from "./ui";
import "./english.css";
import {EnglishPractice, type StudyMode} from "./EnglishPractice";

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
  pausedDeck?: Run | null;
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
      for (const field of ["run", "pausedDeck"] as const) {
        const run = state[field];
        if (run && (!Array.isArray(run.ids) || !run.ids.length ||
          !run.ids.every((id: string) => englishById.has(id)) ||
          !Object.hasOwn(directions, run.direction) ||
          !Number.isInteger(run.pos) || run.pos < 0 || run.pos > run.ids.length))
          state[field] = null;
      }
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
export default function EnglishFlashcards({mode}:{mode:StudyMode}) {
  const [state, set] = useState(restore),
    [settings, configure] = useState(false),
    [error, failed] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    navigator.serviceWorker?.ready.then(() => { if (mounted) setOfflineReady(true); });
    return () => { mounted = false; };
  }, []);
  useLayoutEffect(() => {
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
  const remaining = pool.filter(c => state.marks[direction][c.id] !== "known");
  const markedInDeck = run ? deck.filter(c =>
    (run.topic === "all" ? c.topic !== "extra" : c.topic === run.topic) &&
    state.marks[run.direction][c.id] === "review"
  ) : [];
  function resumeDeck() {
    const paused = state.pausedDeck;
    if (!paused) return;
    set(s => ({ ...s, run: paused, topic: paused.topic, direction: paused.direction, pausedDeck: null }));
    configure(false);
  }
  function start(review: boolean, selection = review ? reviewPool : pool, selectedTopic = topic, selectedDirection = direction) {
    const ids = selection.map((c) => c.id);
    if (!ids.length) return;
    set((s) => ({
      ...s,
      topic: selectedTopic,
      direction: selectedDirection,
      pausedDeck: review ? (s.run && !s.run.review && s.run.pos < s.run.ids.length ? s.run : s.pausedDeck) : null,
      run: {
        ids: s.random
          ? shuffle(ids, crypto.getRandomValues(new Uint32Array(1))[0])
          : ids,
        pos: 0,
        topic: selectedTopic,
        direction: selectedDirection,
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
      <nav className="en-modes" aria-label="Study mode">
        {([["cards","Flashcards"],["choice","Multiple choice"],["match","Match pairs"]] as const).map(([id,label])=><a key={id} href={"#/english-flashcards"+(id==="cards"?"":"/"+id)} aria-current={mode===id?"page":undefined}>{label}</a>)}
      </nav>
      {error && <p role="alert">This browser could not save your progress.</p>}
      {mode!=="cards" ? <EnglishPractice key={mode} mode={mode} initialTopic={run?.topic??topic} initialDirection={run?.direction??direction} onMiss={(id,dir)=>set(s=>({...s,marks:{...s.marks,[dir]:{...s.marks[dir],[id]:"review"}}}))}/> : working ? (
        <>
          <p className="lede">
            {topicName(run.topic)} · {directions[run.direction]}
            {run.review ? " · Review queue" : ""}
          </p>
          <div className="en-queue-tools">
            {run.review && state.pausedDeck && <button className="secondary" onClick={resumeDeck}>Back to deck · Card {state.pausedDeck.pos + 1}</button>}
            {!run.review && current && <button className="secondary" disabled={!markedInDeck.length} onClick={() => start(true, markedInDeck, run.topic, run.direction)}><RotateCcw size={16}/> Review queue ({markedInDeck.length})</button>}
          </div>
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
              {run.ids.some(id => state.marks[run.direction][id] === "review") && <button className="primary" onClick={() => start(true, run.ids.filter(id => state.marks[run.direction][id] === "review").map(id => englishById.get(id)!), run.topic, run.direction)}>Study marked cards</button>}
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
              {remaining.length > 0 && remaining.length < pool.length && <button className="secondary" onClick={() => start(false, remaining)}>Study remaining ({remaining.length})</button>}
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
            {reviewPool.length > 0 && <details className="review-list"><summary>Cards marked for review ({reviewPool.length})</summary><ul>{reviewPool.map(c => <li key={c.id}>{c.term}</li>)}</ul></details>}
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
      <details className="en-install"><summary>Use Kviss on your phone</summary>
        <p><b>iPhone</b> · In Safari, open Share, then Add to Home Screen. Choose Open as Web App if offered.</p>
        <p><b>Android</b> · In Chrome, open the menu and choose Install app or Add to Home screen.</p>
        <p>Your position, review queue and mastery are saved on this device. Clearing site data resets them.</p>
        {offlineReady && <p role="status"><Check size={16}/> Ready for offline study</p>}
      </details>
    </section>
  );
}
