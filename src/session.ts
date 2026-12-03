import {
  byId,
  cards,
  core,
  key,
  labs,
  labQuiz,
  type Item,
  type Mode,
} from "./bank";
import { shuffle } from "./model";
import { applied } from "./data/applied";
export type Session = {
  mode: Mode;
  topic: string;
  queue: Item[];
  pos: number;
  flipped: boolean;
  answer: string | null;
  firstCount: number;
  right: number;
  missed: number;
  seed: number;
  completed: boolean;
  review: boolean;
};
type Progress = { correct: number; seen: number; known: boolean };
export type Saved = {
  version: 1;
  active: Session | null;
  progress: Record<string, Progress>;
  errors: Record<string, Item>;
  sessions: number;
};
export const storageKey = "kviss.tdt4136.h26.v1";
export const fresh = (): Saved => ({
  version: 1,
  active: null,
  progress: {},
  errors: {},
  sessions: 0,
});
function exists(i: Item) {
  return (
    i &&
    (i.type === "steps"
      ? Boolean(labs(i.seed).find((l) => l.id === i.id)?.steps[i.index ?? 0])
      : byId.has(i.id))
  );
}
export function restore(): Saved {
  try {
    const v = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    ) as Saved | null;
    if (
      v?.version !== 1 ||
      !v.progress ||
      !v.errors ||
      typeof v.sessions !== "number"
    )
      return fresh();
    if (
      v.active &&
      (!Array.isArray(v.active.queue) ||
        !v.active.queue.length ||
        !v.active.queue.every(exists) ||
        !Number.isInteger(v.active.pos) ||
        v.active.pos < 0 ||
        v.active.pos >= v.active.queue.length)
    )
      v.active = null;
    v.errors = Object.fromEntries(
      Object.entries(v.errors).filter(([, i]) => exists(i)),
    );
    return v;
  } catch {
    return fresh();
  }
}
export function createSession(
  mode: Mode,
  topic: string,
  seed: number,
  selected?: string,
  reviewItems?: Item[],
): Session | null {
  let queue: Item[];
  if (reviewItems)
    queue = shuffle(reviewItems, seed)
      .slice(0, 10)
      .map((i) => ({ ...i, retry: false }));
  else if (mode === "steps") {
    // The worked comparisons always share the same graph. Short quizzes vary the instance.
    const task = selected
      ? labs(0).find((l) => l.id === selected)
      : shuffle(
          labs(0).filter((l) => topic === "all" || l.topic === topic),
          seed,
        )[0];
    queue =
      task?.steps.map((_, index) => ({
        type: "steps",
        id: task.id,
        seed: seed - (seed % 2),
        index,
      })) ?? [];
  } else {
    const pool =
      topic === "all" ? core : cards.filter((c) => c.topic === topic);
    let available = shuffle(pool, seed);
    if (selected) {
      const c = byId.get(selected);
      if (c) available = [c, ...available.filter((x) => x.id !== selected)];
    }
    queue = available
      .slice(0, 10)
      .map((c, j) => ({
        type: mode,
        id: c.id,
        seed: seed + j,
        reverse: mode === "cards" && j % 4 === 3,
      }));
    if (mode === "quiz") {
      // Keep the applied questions in rotation, including topics without a lab.
      const contextual = available.filter((c) => applied[c.id]).slice(0, 2);
      const other = available.filter((c) => !contextual.includes(c));
      const featured = shuffle(
        [...contextual, ...other.slice(0, 10 - contextual.length)],
        seed + 17,
      );
      queue = featured.map((c, j) => ({
        type: "quiz",
        id: c.id,
        seed: seed + j,
      }));
      const practice = shuffle(
        labQuiz.filter((x) => topic === "all" || x.topic === topic),
        seed + 91,
      );
      const slots = queue.flatMap((item, i) => (applied[item.id] ? [] : [i]));
      for (let j = 0; j < Math.min(practice.length, 3, slots.length); j++) {
        const p = practice[j],
          variant = labs(seed).find((l) => l.id === p.lab)?.steps[p.index];
        queue[slots[j]] = {
          type: "steps",
          id: p.lab,
          index: p.index,
          seed: variant && variant.distractors.length >= 3 ? seed : 0,
        };
      }
    }
  }
  if (!queue.length) return null;
  return {
    mode,
    topic,
    queue,
    pos: 0,
    flipped: false,
    answer: null,
    firstCount: queue.length,
    right: 0,
    missed: 0,
    seed,
    completed: false,
    review: !!reviewItems,
  };
}
export function grade(state: Saved, answer: string, correct: boolean): Saved {
  const a = state.active;
  if (!a || a.answer !== null || a.completed) return state;
  const item = a.queue[a.pos],
    id = key(item),
    progress = { ...state.progress },
    errors = { ...state.errors },
    p = progress[id];
  progress[id] = {
    known: correct,
    correct: (p?.correct ?? 0) + Number(correct),
    seen: (p?.seen ?? 0) + 1,
  };
  if (correct) delete errors[id];
  else errors[id] = { ...item, retry: false };
  const queue = [...a.queue];
  // Finish unseen items first. A missed item returns once, after two intervening items.
  let firstCount = a.firstCount;
  if (!correct && !item.retry && queue.length - a.pos > 2) {
    if (queue.length < 10) queue.push({ ...item, retry: true });
    else if (a.mode !== "steps" && !a.review && firstCount > a.pos + 3) {
      queue.splice(firstCount - 1, 1);
      firstCount--;
      queue.push({ ...item, retry: true });
    }
  }
  return {
    ...state,
    progress,
    errors,
    active: {
      ...a,
      queue,
      firstCount,
      answer,
      right: a.right + Number(correct),
      missed: a.missed + Number(!correct),
    },
  };
}
export function advance(state: Saved): Saved {
  const a = state.active;
  if (!a || a.completed || a.answer === null) return state;
  if (a.pos === a.queue.length - 1)
    return {
      ...state,
      sessions: state.sessions + 1,
      active: { ...a, completed: true },
    };
  return {
    ...state,
    active: { ...a, pos: a.pos + 1, flipped: false, answer: null },
  };
}
