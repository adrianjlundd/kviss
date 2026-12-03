import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  ChartNoAxesCombined,
  CheckCheck,
  ChevronRight,
  CircleCheck,
  Clock3,
  GraduationCap,
  House,
  Layers3,
  PanelTop,
  Play,
  RotateCcw,
  Search,
  Shuffle,
} from "lucide-react";
import { allTopics, extra, getTopic, topics, type Topic } from "./model";
import {
  byId,
  cards,
  core,
  getStep,
  key,
  labs,
  modes,
  type Mode,
} from "./bank";
import { createSession, restore, storageKey } from "./session";
import { StudyStack } from "./illustration";
import {
  colors,
  Counter,
  descriptions,
  go,
  Link,
  modeIcons,
  Tile,
  topicIcons,
} from "./ui";
import { Glossary } from "./Glossary";
import { Practice, type Start } from "./Practice";
const EnglishFlashcards = lazy(() => import("./EnglishFlashcards"));
const nav = [
  { to: "", label: "Oversikt", icon: House },
  { to: "emner", label: "Emnebibliotek", icon: BookOpen },
  { to: "register", label: "Begrepsregister", icon: BookMarked },
  { to: "english-flashcards", label: "English Flashcards", icon: Layers3 },
  { to: "feil", label: "Øv på feil", icon: RotateCcw },
];
const route = () =>
  location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return "";
      }
    });
export default function App() {
  const [path, setPath] = useState(route),
    [data, setData] = useState(restore),
    [storageError, setStorageError] = useState(false);
  const [page, arg, sub] = path,
    heading = useRef<HTMLElement>(null);
  useEffect(() => {
    const listen = () => {
      setPath(route());
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        heading.current?.focus({ preventScroll: true }),
      );
    };
    window.addEventListener("hashchange", listen);
    return () => window.removeEventListener("hashchange", listen);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [data]);
  const mistakes = Object.values(data.errors),
    known = core.filter((c) => data.progress[c.id]?.known).length;
  const active = data.active,
    live = active && !active.completed;
  const label =
    nav.find((n) => n.to === page)?.label ??
    { emne: getTopic(arg)?.name, velg: "Velg økt", okt: "Øvingsøkt" }[page] ??
    "Oversikt";
  useEffect(() => {
    document.title = label + " · Kviss TDT4136";
  }, [label]);
  const start: Start = (mode, topic = "all", id, review = false) => {
    const a = createSession(
      mode,
      topic,
      crypto.getRandomValues(new Uint32Array(1))[0],
      id,
      review ? mistakes : undefined,
    );
    if (a) {
      setData((d) => ({ ...d, active: a }));
      go("okt");
    }
  };
  const topicName = (id: string) => getTopic(id)?.name ?? "Blandede emner";
  function topicCard(t: Topic) {
    const pool = cards.filter((c) => c.topic === t.id),
      n = pool.filter((c) => data.progress[c.id]?.known).length;
    return (
      <Link key={t.id} to={"emne/" + t.id} className="topic-card">
        <div className="flex spread">
          <Tile icon={topicIcons[t.id]} color={t.color} />
          <span className="meta">Kap. {t.chapter}</span>
        </div>
        <h3>{t.name}</h3>
        <p className="english">{t.english}</p>
        <div className="topic-foot">
          <div className="flex spread">
            <small>{pool.length} kort</small>
            <small>{n} mestret</small>
          </div>
          <Counter n={n} total={pool.length} />
        </div>
      </Link>
    );
  }
  function modeCard(mode: Mode, topic = "all") {
    return (
      <Link key={mode} to={"velg/" + mode + "/" + topic} className="mode-card">
        <Tile color={colors[mode]} icon={modeIcons[mode]} />
        <span>
          <strong>{modes[mode]}</strong>
          <small>{descriptions[mode]}</small>
        </span>
        <ChevronRight size={17} />
      </Link>
    );
  }
  const overview = (
    <>
      <div className="headline">
        <div>
          <p className="eyebrow">
            <span className="green-line" />
            TDT4136 · EKSAMENSTRENING
          </p>
          <h1>Studieoversikt</h1>
          <p className="lede">
            Din øvingsplass for introduksjon til kunstig intelligens.
          </p>
        </div>
        <form
          className="home-search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            go(
              "register/" +
                encodeURIComponent(
                  String(
                    new FormData(e.currentTarget).get("term") ?? "",
                  ).trim(),
                ),
            );
          }}
        >
          <input
            name="term"
            aria-label="Søk etter fagbegrep"
            placeholder="Søk etter fagbegrep …"
          />
          <button aria-label="Søk i registeret">
            <Search size={18} />
          </button>
        </form>
      </div>
      <div className="overview-top">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-tag">
              <span className="live-dot" />
              {live ? "AKTIV ØKT" : "HURTIGØKT"}
            </div>
            <h2>{live ? "Fortsett økten" : "En økt med søk"}</h2>
            <p>
              {live
                ? (active.review ? "Øv på feil" : topicName(active.topic)) +
                  " · " +
                  modes[active.mode]
                : "Utforsk søkealgoritmer med begrepskort."}
            </p>
            <div className="hero-meta">
              <span>
                <Layers3 size={15} />
                {live
                  ? active.pos + 1 + " av " + active.queue.length
                  : Math.min(
                      10,
                      cards.filter((c) => c.topic === "search").length,
                    ) + " kort"}
              </span>
              <span>
                <Clock3 size={15} />
                ca. 5 min
              </span>
            </div>
            <button
              className="primary mint-btn"
              onClick={() => (live ? go("okt") : start("cards", "search"))}
            >
              <Play size={15} fill="currentColor" />
              {live ? "Fortsett økten" : "Start økten"}
            </button>
            <Link to="english-flashcards" className="hero-flashcards">English Flashcards <ChevronRight size={16}/></Link>
          </div>
          <StudyStack />
        </section>
        <section className="progress-panel">
          <div className="flex spread">
            <h2>Din progresjon</h2>
            <ChartNoAxesCombined size={20} />
          </div>
          <div className="progress-num">
            {known} <span>/ {core.length}</span>
          </div>
          <p>begreper mestret</p>
          <Counter n={known} total={core.length} />
          <div className="progress-bottom">
            <span>
              <CircleCheck size={16} />
              Fullførte økter
            </span>
            <b>{data.sessions}</b>
          </div>
        </section>
      </div>
      <section className="home-section">
        <h2>Øvingsmodi</h2>
        <div className="mode-grid">
          {(["cards", "quiz", "steps"] as Mode[]).map((m) => modeCard(m))}
        </div>
      </section>
      <section className="home-section">
        <div className="section-head">
          <h2>
            Emnebibliotek <span className="count-pill">{topics.length}</span>
          </h2>
          <Link to="emner" className="text-link">
            Se alle emner <ChevronRight size={16} />
          </Link>
        </div>
        <div className="topic-grid">{topics.slice(0, 6).map(topicCard)}</div>
      </section>
    </>
  );
  const back = (to: string, name: string) => (
    <Link to={to} className="back">
      <ArrowLeft size={16} />
      {name}
    </Link>
  );
  function library() {
    return (
      <>
        {back("", "Oversikt")}
        <h1>Emnebibliotek</h1>
        <p className="lede">
          {topics.length} emner · {core.length} begrepskort
        </p>
        <Link to="velg/cards/all" className="secondary mix">
          <Shuffle size={17} />
          Bland emner
        </Link>
        <div className="topic-grid">{topics.map(topicCard)}</div>
        <h2 className="home-section">Tilleggsstoff</h2>
        <div className="topic-grid">{topicCard(extra)}</div>
      </>
    );
  }
  function detail() {
    const t = getTopic(arg);
    if (!t) return overview;
    const pool = cards.filter((c) => c.topic === t.id),
      n = pool.filter((c) => data.progress[c.id]?.known).length,
      practice = labs(0).filter((l) => l.topic === t.id);
    return (
      <>
        {back("emner", "Emnebibliotek")}
        <div className="detail-heading">
          <Tile color={t.color} icon={topicIcons[t.id]} />
          <span className="eyebrow">KAPITTEL {t.chapter}</span>
        </div>
        <h1>{t.name}</h1>
        <p className="lede">
          {t.english} · {t.description}
        </p>
        <section className="white-box">
          <div className="section-head">
            <h3>Begreper mestret</h3>
            <b>
              {n} / {pool.length}
            </b>
          </div>
          <Counter n={n} total={pool.length} />
        </section>
        <h2 className="home-section">Velg øvingsmodus</h2>
        <div className="mode-grid">
          {(["cards", "quiz", "steps"] as Mode[])
            .filter((m) => m !== "steps" || practice.length)
            .map((m) => modeCard(m, t.id))}
        </div>
        <Glossary
          key={t.id}
          topic={t.id}
          onStart={(id) => start("cards", t.id, id)}
        />
      </>
    );
  }
  function setup() {
    const mode: Mode = Object.hasOwn(modes, arg) ? (arg as Mode) : "cards",
      topic = getTopic(sub)?.id ?? "all";
    const choices = allTopics.filter(
        (t) => mode !== "steps" || labs(0).some((l) => l.topic === t.id),
      ),
      scenarios = labs(0).filter((l) => topic === "all" || l.topic === topic);
    return (
      <>
        {back(
          getTopic(sub) ? "emne/" + sub : "",
          getTopic(sub)?.name ?? "Oversikt",
        )}
        <div className="detail-heading">
          <Tile color={colors[mode]} icon={modeIcons[mode]} />
          <span className="eyebrow">VELG ØKT</span>
        </div>
        <h1>{modes[mode]}</h1>
        <p className="lede">{descriptions[mode]}</p>
        <section className="white-box setup">
          <label htmlFor="tema">Emne</label>
          <select
            id="tema"
            value={topic}
            onChange={(e) => go("velg/" + mode + "/" + e.target.value)}
          >
            <option value="all">Bland emner</option>
            {choices.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          {mode === "steps" ? (
            <p>Velg en flertrinnsoppgave nedenfor, eller trekk en tilfeldig.</p>
          ) : (
            <p>
              {Math.min(
                10,
                topic === "all"
                  ? core.length
                  : cards.filter((c) => c.topic === topic).length,
              )}{" "}
              {mode === "quiz" ? "spørsmål" : "kort"} i første gjennomgang.
            </p>
          )}
          <button className="primary" onClick={() => start(mode, topic)}>
            <Play size={16} />
            {mode === "steps" ? "Trekk en oppgave" : "Start ny økt"}
          </button>
        </section>
        {mode === "steps" && (
          <>
            <h2 className="home-section">
              Stegoppgaver{" "}
              <span className="count-pill">{scenarios.length}</span>
            </h2>
            <div className="rows">
              {scenarios.map((l) => (
                <button
                  key={l.id}
                  className="row-button"
                  onClick={() => start(mode, l.topic, l.id)}
                >
                  <Tile
                    icon={topicIcons[l.topic]}
                    color={getTopic(l.topic)!.color}
                  />
                  <span>
                    <strong>{l.title}</strong>
                    <small>
                      {l.en} · {l.steps.length} steg
                    </small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>
          </>
        )}
      </>
    );
  }
  function errorsPage() {
    return (
      <>
        {back("", "Oversikt")}
        <h1>Øv på feil</h1>
        <p className="lede">
          Feilsvar og kort du har merket «Usikker» eller «Øv igjen».
        </p>
        {!mistakes.length ? (
          <div className="empty">
            <Tile icon={CheckCheck} color="mint" />
            <h2>Ingen kort til repetisjon</h2>
            <p>Her samles oppgavene du trenger å øve mer på.</p>
            <Link className="secondary" to="emner">
              Velg emne
            </Link>
          </div>
        ) : (
          <>
            <button
              className="primary"
              onClick={() => start("quiz", "all", undefined, true)}
            >
              <RotateCcw size={17} />
              Øv på feil ({Math.min(mistakes.length, 10)})
            </button>
            <div className="rows home-section">
              {mistakes.map((i) => (
                <div className="row-button" key={key(i)}>
                  <Tile icon={RotateCcw} color="amber" />
                  <span>
                    <strong>
                      {i.type === "steps"
                        ? getStep(i).lab.title
                        : byId.get(i.id)?.no}
                    </strong>
                    <small>
                      {i.type === "steps"
                        ? getStep(i).step.question
                        : byId.get(i.id)?.en}
                    </small>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </>
    );
  }
  const english = page === "english-flashcards";
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "nb";
  }, [english]);
  const navNames: Record<string, string> = {
    "": "Overview",
    emner: "Topics",
    register: "Glossary",
    feil: "Review errors",
    "english-flashcards": "English Flashcards",
  };
  const shortNames: Record<string, string> = {
    "": "Oversikt",
    emner: "Emner",
    register: "Register",
    feil: "Feil",
    "english-flashcards": "English",
  };
  const activeNav = page === "emne" ? "emner" : page;
  const navLinks = nav.map(({ to, label, icon: Icon }) => (
    <a
      key={to}
      aria-label={english ? navNames[to] : label}
      href={"#/" + to}
      aria-current={activeNav === to ? "page" : undefined}
      className={"nav-item " + (activeNav === to ? "active" : "")}
    >
      <Icon size={19} />
      <span className="full-nav">{english ? navNames[to] : label}</span>
      <span className="short-nav">
        {english
          ? to === "english-flashcards"
            ? "Cards"
            : to === "feil" ? "Errors" : navNames[to]
          : shortNames[to]}
      </span>
      {to === "feil" && <i>{mistakes.length}</i>}
    </a>
  ));
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          heading.current?.focus();
        }}
      >
        {english ? "Skip to content" : "Til innhold"}
      </a>
      <aside className="sidebar">
        <Link to="" className="brand">
          <img src={import.meta.env.BASE_URL + "kviss.svg"} alt="" />
          Kviss<span className="brand-dot">.</span>
        </Link>
        <div className="side-label">
          {english ? "STUDY SPACE" : "STUDIEPLASS"}
        </div>
        <nav aria-label={english ? "Main navigation" : "Hovedmeny"}>
          {navLinks}
        </nav>
        <div className="side-course">
          <span className="course-icon">
            <GraduationCap size={21} />
          </span>
          <div>
            <strong>TDT4136</strong>
            <small>{english ? "Autumn 2026" : "Høst 2026"}</small>
          </div>
        </div>
      </aside>
      <div className="shell">
        <header>
          <div className="crumb">
            <span className="desktop-crumb">
              <PanelTop size={16} /> {english ? "Study space" : "Studieplass"}{" "}
              <ChevronRight size={14} />
            </span>
            <b>{label}</b>
          </div>
          <div className="semester">
            <span className="live-dot" />
            {english ? "Autumn 2026" : "Høst 2026"}
          </div>
          <Link to="" className="mobile-brand">
            <img src={import.meta.env.BASE_URL + "kviss.svg"} alt="" />
            Kviss.
          </Link>
        </header>
        <main id="content" ref={heading} tabIndex={-1}>
          {storageError && !english && (
            <p role="alert">Nettleseren kunne ikke lagre fremgangen lokalt.</p>
          )}
          {english ? (
            <Suspense fallback={<p>Loading flashcards…</p>}>
              <EnglishFlashcards mode={arg === "choice" || arg === "match" ? arg : "cards"} />
            </Suspense>
          ) : page === "emner" ? (
            library()
          ) : page === "emne" ? (
            detail()
          ) : page === "velg" ? (
            setup()
          ) : page === "register" ? (
            <>
              {back("", "Oversikt")}
              <h1>Begrepsregister</h1>
              <p className="lede">
                Slå opp norske og engelske fagtermer og forkortelser.
              </p>
              <Glossary
                key={arg}
                initialSearch={arg}
                onStart={(id) => start("cards", byId.get(id)!.topic, id)}
              />
            </>
          ) : page === "feil" ? (
            errorsPage()
          ) : page === "okt" ? (
            <Practice data={data} setData={setData} start={start} />
          ) : (
            overview
          )}
        </main>
        <footer>
          <span>
            <Layers3 size={14} /> Kviss
          </span>
          <span>TDT4136 · {english ? "Autumn 2026" : "Høst 2026"}</span>
        </footer>
      </div>
      <nav
        className="bottom-nav"
        aria-label={english ? "Mobile navigation" : "Mobilmeny"}
      >
        {navLinks}
      </nav>
    </>
  );
}
