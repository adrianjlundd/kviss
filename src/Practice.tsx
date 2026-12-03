import { useRef, useEffect, type Dispatch, type SetStateAction } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronRight,
  Eye,
  Flag,
  Layers3,
  RotateCcw,
} from "lucide-react";
import { byId, getStep, key, modes, termQuiz, type Mode } from "./bank";
import { advance, grade, type Saved } from "./session";
import { getTopic, shuffle } from "./model";
import { Diagram } from "./Board";
import { Counter, Link, Tile } from "./ui";
export type Start = (
  mode: Mode,
  topic?: string,
  id?: string,
  review?: boolean,
) => void;
export function Practice({
  data,
  setData,
  start,
}: {
  data: Saved;
  setData: Dispatch<SetStateAction<Saved>>;
  start: Start;
}) {
  const a = data.active,
    misses = Object.keys(data.errors).length,
    heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [a?.pos, a?.completed]);
  if (!a)
    return (
      <div className="empty">
        <Tile color="mint" icon={Layers3} />
        <h1>Start en økt</h1>
        <p>Velg et emne for å begynne.</p>
        <Link to="emner" className="primary">
          Emnebibliotek
        </Link>
      </div>
    );
  if (a.completed)
    return (
      <section className="result white-box">
        <Tile color="mint" icon={Flag} />
        <p className="eyebrow">ØKT FULLFØRT</p>
        <h1 tabIndex={-1} ref={heading}>
          Godt jobbet!
        </h1>
        <p className="lede">
          {a.review
            ? "Repetisjon"
            : (getTopic(a.topic)?.name ?? "Blandede emner")}{" "}
          · {modes[a.mode]}
        </p>
        <div className="result-counts">
          <div>
            <b>{a.right}</b>
            <small>Riktige / kan</small>
          </div>
          <div>
            <b>{a.missed}</b>
            <small>Feil / usikre</small>
          </div>
          <div>
            <b>{a.queue.length}</b>
            <small>Svar totalt</small>
          </div>
        </div>
        <div className="actions">
          {misses > 0 && (
            <button
              className="primary"
              onClick={() => start("quiz", "all", undefined, true)}
            >
              Øv på feil ({misses})
            </button>
          )}
          <button
            className="secondary"
            onClick={() =>
              start(
                a.mode,
                a.topic,
                a.mode === "steps" ? a.queue[0].id : undefined,
              )
            }
          >
            Øv på nytt
          </button>
          <Link to="" className="secondary">
            Oversikt
          </Link>
        </div>
      </section>
    );
  const item = a.queue[a.pos],
    isCard = item.type === "cards",
    c = byId.get(item.id),
    solved = a.answer !== null,
    lab = item.type === "steps" ? getStep(item) : null,
    quiz = c && item.type === "quiz" ? termQuiz(c, item.seed) : null;
  const solution = lab?.step.answer ?? quiz?.answer ?? c?.answer ?? "";
  const correct = isCard ? a.answer === "Kan" : a.answer === solution;
  const question =
    lab?.step.question ??
    quiz?.question ??
    (item.reverse
      ? "Hvilket norsk begrep svarer til «" + c!.en + "»?"
      : c!.question);
  const opt = lab
    ? shuffle(
        [
          lab.step.answer,
          ...(a.mode === "quiz"
            ? lab.step.distractors.slice(0, 3)
            : lab.step.distractors),
        ],
        item.seed + (item.index ?? 0),
      )
    : (quiz?.options ?? []);
  const respond = (choice: string, ok: boolean) =>
    setData((d) => grade(d, choice, ok));
  return (
    <>
      <Link to="" className="back">
        <ArrowLeft size={16} />
        Lagre og gå til oversikt
      </Link>
      <div className="section-head">
        <div>
          <p className="eyebrow">
            {a.review
              ? "REPETISJON"
              : getTopic(
                  lab?.lab.topic ?? c?.topic ?? "",
                )?.name.toLocaleUpperCase("nb")}
          </p>
          <h1 className="session-title">{lab?.lab.title ?? modes[a.mode]}</h1>
        </div>
        <b className="count-pill">
          {a.pos + 1} / {a.queue.length}
        </b>
      </div>
      <Counter n={a.pos + Number(solved)} total={a.queue.length} />
      {lab && (
        <section className="lab-panel">
          <h3>{lab.lab.en}</h3>
          <p>{lab.lab.intro}</p>
          <Diagram board={lab.lab.board} />
          <div className="work">
            <small>ARBEIDSLISTE</small>
            <div>{lab.step.work}</div>
            {lab.step.board && <Diagram board={lab.step.board} />}
          </div>
        </section>
      )}
      <article key={key(item) + a.pos} className="question">
        <div className="eyebrow">
          {item.retry
            ? "REPETISJON"
            : isCard
              ? "BEGREPSKORT"
              : lab && a.mode === "steps"
                ? "NESTE STEG"
                : "QUIZ"}
        </div>
        <h2 tabIndex={-1} ref={heading}>
          {question}
        </h2>
        {isCard && !a.flipped ? (
          <button
            className="primary"
            onClick={() =>
              setData((d) => ({
                ...d,
                active: { ...d.active!, flipped: true },
              }))
            }
          >
            <Eye size={18} />
            Snu kortet
          </button>
        ) : isCard ? (
          <>
            <div className="reveal">
              <small>FASIT</small>
              <h3>
                {c!.no} <span>· {c!.en}</span>
              </h3>
              <p>{c!.answer}</p>
              <p>{c!.explanation}</p>
              <p>
                <b>Eksempel</b> · {c!.example}
              </p>
            </div>
            <div className="ratings">
              {["Øv igjen", "Usikker", "Kan"].map((v) => (
                <button
                  className={"secondary " + (a.answer === v ? "selected" : "")}
                  key={v}
                  disabled={solved}
                  onClick={() => respond(v, v === "Kan")}
                >
                  {v}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className={lab?.step.cells ? "cell-grid" : "options"}>
            {(lab?.step.cells ?? opt).map((v, i) => (
              <button
                key={v}
                disabled={solved}
                className={
                  "option " +
                  (solved && v === solution
                    ? "correct"
                    : solved && v === a.answer
                      ? "incorrect"
                      : "")
                }
                onClick={() => respond(v, v === solution)}
              >
                {!lab?.step.cells && <span>{String.fromCharCode(65 + i)}</span>}
                {v}
                {solved && v === solution && <Check size={18} />}
              </button>
            ))}
          </div>
        )}
        {solved && (
          <div
            className={"feedback " + (correct ? "good" : "again")}
            role="status"
          >
            <strong>
              {correct ? <CheckCheck size={19} /> : <RotateCcw size={17} />}{" "}
              {isCard
                ? correct
                  ? "Merket som «Kan»"
                  : "Lagt til for repetisjon"
                : correct
                  ? "Riktig svar"
                  : "Riktig svar er «" + solution + "»"}
            </strong>
            {!isCard && <p>{lab?.step.why ?? quiz?.why}</p>}
            {quiz && (
              <>
                <p>
                  <b>{c!.no}</b> · {c!.en}
                </p>
                <p>
                  <b>Eksempel</b> · {c!.example}
                </p>
              </>
            )}
          </div>
        )}
        {(solved || (isCard && a.flipped)) && (
          <p className="source">{lab?.lab.source ?? c?.source}</p>
        )}
        {solved && (
          <button className="primary next" onClick={() => setData(advance)}>
            {a.pos === a.queue.length - 1 ? "Fullfør økten" : "Neste"}
            <ChevronRight size={17} />
          </button>
        )}
      </article>
    </>
  );
}
