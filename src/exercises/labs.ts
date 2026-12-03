import {
  step as q,
  table,
  type Exercise,
  type Board,
  type Step,
} from "./schema";
import { unweighted, weighted } from "./search";
import { getTopic } from "../model";
const graph = (
  layers: string[][],
  edges: Board["edges"],
  note?: string,
): Board => ({ layers, edges, directed: true, note });
function lab(
  id: string,
  topic: string,
  title: string,
  en: string,
  intro: string,
  board: Board,
  steps: Step[],
): Exercise {
  return {
    id,
    topic,
    title,
    en,
    intro,
    board,
    steps,
    source: "AIMA 4e Global · kap. " + getTopic(topic)!.chapter,
  };
}
export function exercises(seed: number): Exercise[] {
  const delta = seed % 2,
    gain = 6 + 2 * delta,
    probability = 0.5;
  return [
    unweighted("BFS", seed),
    unweighted("DFS", seed),
    weighted("UCS", seed),
    weighted("Greedy", seed),
    weighted("A*", seed),
    lab(
      "ids",
      "search",
      "Tell besøk per dybdegrense",
      "Iterative deepening search",
      "Start i S, utforsk venstre barn først og test mål ved besøk. Tell også noder på dybdegrensen. Målet G ligger under B.",
      graph(
        [["S"], ["A", "B"], ["C", "G"]],
        [
          ["S", "A"],
          ["S", "B"],
          ["A", "C"],
          ["B", "G"],
        ],
      ),
      [
        q(
          "Hvor mange besøk gir grense 0?",
          "1",
          ["0", "2", "3"],
          "Bare S besøkes. Dybdegrensen stopper utvidelsen.",
          "Grense 0 · start på nytt i S",
        ),
        q(
          "Hvor mange besøk gir grense 1?",
          "3",
          ["2", "4", "5"],
          "Rekkefølgen er S, A, B. Ingen av dem er målet.",
          "Grense 1 · start på nytt i S",
        ),
        q(
          "Hvor mange besøk totalt gjennom grense 2?",
          "9",
          ["5", "8", "10"],
          "Grensene bidrar med 1 + 3 + 5. Ved siste grense besøkes S, A, C, B og G.",
          "Tidligere grenser   1 + 3 besøk",
        ),
      ],
    ),
    lab(
      "idastar",
      "search",
      "Finn neste f-grense",
      "IDA*",
      "Dybde-først, venstre gren først. Avskjær når g + h overstiger grensen. h(S,A,B,G) = (3,3,4,0).",
      graph(
        [["S"], ["A", "B"], ["G"]],
        [
          ["S", "A", 1],
          ["S", "B", 2],
          ["A", "G", 3],
          ["B", "G", 4],
        ],
      ),
      [
        q(
          "Hvilken grense starter IDA* med?",
          "3",
          ["0", "4", "6"],
          "Første terskel er f(S) = 0 + h(S).",
          "g(S) = 0",
        ),
        q(
          "Hvilken terskel får neste iterasjon?",
          "4",
          ["3", "5", "6"],
          "A har f = 1 + 3 = 4 og B har f = 2 + 4 = 6. Den minste overskridelsen er 4.",
          "Terskel 3 · begge barn avskåret",
        ),
        q(
          "Hvilken målkostnad finner søket nå?",
          "4",
          ["3", "5", "6"],
          "S → A → G har f(G) = g(G) = 4 og er innenfor terskelen.",
          "Terskel 4",
        ),
      ],
    ),
    lab(
      "rbfs",
      "search",
      "Før en verdi tilbake",
      "Recursive best-first search",
      "S har alternativene A og B. Figuren viser kantkostnader. h(A)=2, h(B)=4 og h(C)=4. G er målet.",
      graph(
        [["S"], ["A", "B"], ["C", "G"]],
        [
          ["S", "A", 1],
          ["S", "B", 1],
          ["A", "C", 2],
          ["B", "G", 4],
        ],
      ),
      [
        q(
          "Hvilken f-grense får rekursjonen i A?",
          "5",
          ["3", "4", "7"],
          "A har f = 3. Nest beste alternativ B har f = 5 og setter den lokale grensen.",
          "A: f=3   B: f=5   Rotgrense: ∞",
        ),
        q(
          "Hva lagres som ny verdi for A ved retur?",
          "7",
          ["3", "5", "∞"],
          "C har g = 3 og h = 4. Beste etterfølger koster anslagsvis 7 og overskrider 5.",
          "I A · beste barn C",
        ),
        q(
          "Hvilken gren utforskes etter returen?",
          "B",
          ["A", "C", "Begge samtidig"],
          "Ved S sammenlignes oppdatert f(A)=7 med f(B)=5.",
          "Tilbake ved S   A: 7   B: 5",
        ),
      ],
    ),
    lab(
      "smastar",
      "search",
      "Velg blad ved fullt minne",
      "SMA*",
      "Minnet rommer tre noder med roten. Nytt barn C må få plass. Tallene i arbeidslisten er gjeldende f-verdier.",
      graph(
        [["S"], ["A", "B"], ["C"]],
        [
          ["S", "A"],
          ["S", "B"],
          ["A", "C"],
        ],
      ),
      [
        q(
          "Hvilket blad glemmes når C skal beholdes?",
          "B",
          ["A", "C", "S"],
          "Blant bladene B og C har B størst f. S og A er forfedre til C.",
          "S, A, B i minnet · B: f=8   nytt blad C: f=5",
        ),
        q(
          "Hvilken glemt verdi må S huske for B?",
          "8",
          ["0", "5", "∞"],
          "Forelderen lagrer kostnadsanslaget for den glemte grenen slik at den kan regenereres.",
          "Etter sletting   S → A → C",
        ),
        q(
          "C viser seg å ha f=10. Hvilken gren blir best ved roten?",
          "Den glemte B-grenen",
          ["A-grenen", "Begge har lik verdi", "Roten er bevist uløselig"],
          "Den glemte grenen har anslag 8, lavere enn oppdatert anslag 10 via A.",
          "S husker B: 8   A: 10",
        ),
      ],
    ),
    lab(
      "lrta",
      "complex",
      "Lær mens du går",
      "Learning real-time A*",
      "Bruk AIMA-varianten av LRTA*. Ukjent overgang fra s vurderes til h(s). Observerte overganger vurderes til c + H(neste). Oppdater forrige tilstand før valg av nytt trekk.",
      graph(
        [["S"], ["A"], ["G"]],
        [
          ["S", "A", 1],
          ["A", "S", 1],
          ["A", "G", 3],
        ],
        "Sitt sist valgte trekk fra S har ført til A. A → G er uprøvd for agenten.",
      ),
      [
        q(
          "S har bare trekket til A. Sett H(A)=2. Hva blir H(S)?",
          "3",
          ["1", "2", "4"],
          "For det observerte trekket er minstekostnaden 1 + H(A) = 3.",
          "Forrige tilstand S · nå A · H(A)=2",
        ),
        q(
          "A → S er kjent. Hva velges i A når h(A)=2?",
          "Det uprøvde trekket",
          ["Tilbake til S", "Stopp i A", "Nullstill H"],
          "Kjent retur har anslag 1 + 3 = 4. Ukjent overgang vurderes til h(A) = 2.",
          "Kjent A → S: 1 + H(S) · uprøvd handling: h(A)",
        ),
      ],
    ),
    lab(
      "ac3",
      "csp",
      "Revider en rettet bue",
      "AC-3",
      "Kjeden har X < Y og Y < Z. Køen starter med (Y,Z). En verdi trenger minst én støttende verdi i nabodomenet.",
      graph(
        [["X"], ["Y"], ["Z"]],
        [
          ["X", "Y"],
          ["Y", "Z"],
        ],
        "X < Y < Z",
      ),
      [
        q(
          "Hva stryker REVISE(Y,Z)?",
          "3 fra D(Y)",
          ["1 fra D(Y)", "3 fra D(Z)", "2 fra D(Y)"],
          "Y=3 trenger en større Z, men eneste Z er 3. Både Y=1 og Y=2 har støtte.",
          "D(X)={1,2}   D(Y)={1,2,3}   D(Z)={3}\nKø: [(Y,Z)]",
        ),
        q(
          "Hvilken innkommende bue må legges til?",
          "(X,Y)",
          ["(Y,X)", "(Z,Y)", "(Y,Z)"],
          "Når Y krymper kan X ha mistet støtte. Z var naboen vi nettopp brukte.",
          "D(Y)={1,2} · kø etter uttak: []",
        ),
        q(
          "Hvilken verdi mister nå støtte i X?",
          "2",
          ["1", "Begge", "Ingen"],
          "X=2 trenger Y>2, men Y er nå høyst 2.",
          "Kø: [(X,Y)]   D(X)={1,2}   D(Y)={1,2}",
        ),
      ],
    ),
    lab(
      "fc-mac",
      "csp",
      "Følg virkningen langs kjeden",
      "Forward checking / MAC",
      "A, B og C har domene {1,2}. Nabovariabler må være ulike. Sett A=1.",
      graph(
        [["A"], ["B"], ["C"]],
        [
          ["A", "B"],
          ["B", "C"],
        ],
        "A ≠ B og B ≠ C",
      ),
      [
        q(
          "Hva er D(B) etter forward checking?",
          "{2}",
          ["{1}", "{1,2}", "∅"],
          "Verdien 1 kolliderer med A=1.",
          "Tilordnet A=1   B og C utilordnet",
        ),
        q(
          "Hva er D(C) etter bare forward checking fra A?",
          "{1,2}",
          ["{1}", "{2}", "∅"],
          "C er ingen direkte nabo av A. FC sjekker bare naboer av tilordningen.",
          "A={1}   B={2}   C=?",
        ),
        q(
          "Hva er D(C) når MAC har nådd fikspunktet?",
          "{1}",
          ["{2}", "{1,2}", "∅"],
          "B={2} gir ingen støtte til C=2. MAC propagerer endringen ett ledd videre.",
          "Revider (C,B) · C ≠ B",
        ),
      ],
    ),
    lab(
      "alphabeta",
      "games",
      "Beskjær et minimax-tre",
      "Minimax / alpha–beta",
      "Roten S er MAX. Barna A og B er MIN. Besøk fra venstre mot høyre. Beskjær også ved likhet.",
      graph(
        [["S"], ["A", "B"], ["3", "5", "3′", "8"]],
        [
          ["S", "A"],
          ["S", "B"],
          ["A", "3"],
          ["A", "5"],
          ["B", "3′"],
          ["B", "8"],
        ],
        "3′ er et annet blad med samme nytte 3.",
      ),
      [
        q(
          "Hva er minimaxverdien til A?",
          "3",
          ["5", "8", "4"],
          "MIN velger min(3,5) = 3. Rotens alfa blir 3.",
          "S: α=−∞, β=∞   A: blader 3, 5",
        ),
        q(
          "B har sett første blad med verdi 3. Hva skjer?",
          "Kutt bladet 8",
          ["Les bladet 8", "Kutt hele A", "Sett alfa til 8"],
          "I B er β=3 og arvet α=3. β ≤ α er nok til å kutte.",
          "S: α=3   B: β=3",
        ),
        q(
          "Hvilken verdi returneres ved S?",
          "3",
          ["5", "8", "6"],
          "A gir 3 og B kan høyst gi 3. Uten beskjæring gir max(min(3,5),min(3,8)) samme verdi.",
          "A: 3   B: øvre grense 3",
        ),
      ],
    ),
    lab(
      "chance",
      "games",
      "Vei en sjanseknute",
      "Expectimax",
      "MAX velger mellom sikker nytte 2 og et lotteri med to like sannsynlige utfall.",
      table(
        ["Handling", "Utfall", "Sannsynlighet"],
        [
          ["Sikker", "2", "1"],
          ["Lotteri", "0", "½"],
          ["Lotteri", String(gain), "½"],
        ],
      ),
      [
        q(
          "Hva er lotteriets forventede nytte?",
          String(gain * probability),
          ["0", "2", String(gain)],
          "Summen av sannsynlighet ganger nytte er ½ · 0 + ½ · " + gain + ".",
          "Sjanseknute · summer over begge utfall",
        ),
        q(
          "Hvilken handling velger MAX?",
          "Lotteri",
          ["Sikker", "Begge like gode", "Velg tilfeldig"],
          "Lotteriets forventede nytte er " + gain / 2 + ", som overstiger 2.",
          "Tilbake ved MAX",
        ),
      ],
    ),
    lab(
      "uct",
      "games",
      "Velg neste simulering",
      "UCB1 / UCT",
      "Bruk score = gjennomsnitt + √(2 ln N / n). Alle barn har vært besøkt. Høyest score velges.",
      table(
        ["Barn", "Besøk n", "Snitt"],
        [
          ["A", "8", "0,75"],
          ["B", "2", "0,50"],
        ],
      ),
      [
        q(
          "Hvilket barn får størst utforskingsbonus?",
          "B",
          ["A", "Begge lik", "Ingen av dem"],
          "Færre besøk i nevneren gir høyere bonus ved samme forelder.",
          "N=10   ln(10)≈2,303",
        ),
        q(
          "Hvilket barn velges etter hele UCB1-beregningen?",
          "B",
          ["A", "Begge lik", "Forelderen"],
          "A får ca. 1,51. B får ca. 2,02. Utforskingsbonusen oppveier lavere empirisk snitt.",
          "A: 0,75 + √(4,606/8)   B: 0,50 + √(4,606/2)",
        ),
      ],
    ),
    lab(
      "nash",
      "theory",
      "Finn rene og blandede likevekter",
      "Nash equilibrium",
      "Radspillerens nytte står først. La p være sannsynligheten for Opp og q sannsynligheten for Venstre.",
      table(
        ["Rad / kolonne", "Venstre", "Høyre"],
        [
          ["Opp", "(2, 1)", "(0, 0)"],
          ["Ned", "(0, 0)", "(1, 2)"],
        ],
      ),
      [
        q(
          "Hvor finnes gjensidige beste responser?",
          "(Opp, Venstre) og (Ned, Høyre)",
          ["Bare (Opp, Venstre)", "Bare (Ned, Høyre)", "I de to andre cellene"],
          "I hver diagonalcelle reduserer et ensidig avvik avvikerens nytte til 0.",
          "Merk beste respons for hver spiller.",
        ),
        q(
          "Hvilken q gjør radspilleren indifferent?",
          "1/3",
          ["1/2", "2/3", "1"],
          "Kolonnespillerens blanding gir radspilleren 2q for Opp og 1−q for Ned. Likhet gir q=1/3.",
          "U(Opp)=2q   U(Ned)=1−q",
        ),
        q(
          "Hvilken p gjør kolonnespilleren indifferent?",
          "2/3",
          ["1/3", "1/2", "0"],
          "Radspillerens blanding gir kolonnespilleren p for Venstre og 2(1−p) for Høyre. Dermed p=2/3.",
          "U(Venstre)=p   U(Høyre)=2(1−p)",
        ),
      ],
    ),
    lab(
      "resolution",
      "fol",
      "Løs opp to klausuler",
      "CNF / first-order resolution",
      "Alle som leser en bok anbefaler den eller eier den. Bruk konstantene Ada og B1, og predikatene Leser, Anbefaler og Eier.",
      table(
        ["Nr.", "Kunnskapsbase"],
        [
          ["1", "∀x,y  Leser(x,y) ⇒ (Anbefaler(x,y) ∨ Eier(x,y))"],
          ["2", "Leser(Ada,B1)"],
          ["3", "¬Eier(Ada,B1)"],
        ],
      ),
      [
        q(
          "Hva er klausulformen til regel 1?",
          "¬Leser(x,y) ∨ Anbefaler(x,y) ∨ Eier(x,y)",
          [
            "Leser(x,y) ∨ Anbefaler(x,y) ∨ Eier(x,y)",
            "¬Leser(x,y) ∧ Anbefaler(x,y) ∧ Eier(x,y)",
            "Anbefaler(x,y) ∧ Eier(x,y)",
          ],
          "P ⇒ Q erstattes av ¬P ∨ Q. Universelle variabler er implisitte i klausulen.",
          "Mål: utled Anbefaler(Ada,B1).",
        ),
        q(
          "Hvilken MGU lar oss resolvere med faktum 2?",
          "{x ↦ Ada, y ↦ B1}",
          ["{x ↦ B1, y ↦ Ada}", "{x ↦ Ada}", "{}"],
          "Begge argumentpar i Leser må stemme. Bruk substitusjonen i alle literalene.",
          "¬Leser(x,y) mot Leser(Ada,B1)",
        ),
        q(
          "Hva er resolventen etter dette første steget?",
          "Anbefaler(Ada,B1) ∨ Eier(Ada,B1)",
          [
            "Anbefaler(x,y) ∨ Eier(Ada,B1)",
            "Anbefaler(Ada,B1)",
            "Eier(Ada,B1)",
          ],
          "Fjern bare det komplementære paret. Begge gjenværende literaler får samme substitusjon.",
          "θ={x ↦ Ada, y ↦ B1}",
        ),
        q(
          "Hva følger ved resolusjon med klausul 3?",
          "Anbefaler(Ada,B1)",
          ["Eier(Ada,B1)", "¬Anbefaler(Ada,B1)", "Tom klausul"],
          "Eier(Ada,B1) og dens negasjon faller bort. Anbefaler-literalet står igjen.",
          "Klausul 3: ¬Eier(Ada,B1)",
        ),
      ],
    ),
    lab(
      "cargo",
      "planning",
      "Flytt en kasse i PDDL",
      "Progression / regression",
      "Handlingen Last(k,p,A) legger kassen k i fly p på flyplass A. Skriv positive fluenter, og bruk lukket verden.",
      table(
        ["Liste", "Fluenter"],
        [
          ["Før", "Ved(k,A), Ved(p,A)"],
          ["Legg til", "I(k,p)"],
          ["Slett", "Ved(k,A)"],
        ],
      ),
      [
        q(
          "Kan Last(k,p,A) brukes i den viste tilstanden?",
          "Ja, begge førkrav er sanne",
          [
            "Nei, k må være i p",
            "Nei, p må være tomt",
            "Nei, Ved(k,A) skal slettes",
          ],
          "Anvendbarhet krever at alle førkrav er med i tilstanden før handlingen.",
          "Tilstand   {Ved(k,A), Ved(p,A)}",
        ),
        q(
          "Hvilken tilstand gir RESULT?",
          "{I(k,p), Ved(p,A)}",
          ["{I(k,p)}", "{Ved(k,A), I(k,p), Ved(p,A)}", "{Ved(k,A), Ved(p,A)}"],
          "Fjern slettelisten, behold flyets posisjon og legg til I(k,p).",
          "RESULT(s,a) = (s ∖ del(a)) ∪ add(a)",
        ),
        q(
          "Regresser målet {I(k,p), Ved(p,A)} gjennom Last. Hva kreves før?",
          "{Ved(k,A), Ved(p,A)}",
          ["{I(k,p)}", "{Ved(p,A)}", "{I(k,p), Ved(k,A)}"],
          "Handlingen oppnår I(k,p) og sletter ingen mål. Ta bort oppnådd mål, behold resten og legg til førkravene.",
          "G′ = (G ∖ add(a)) ∪ pre(a)",
        ),
      ],
    ),
    bigram(seed),
    cyk(),
  ];
}
function bigram(seed: number) {
  const animal = seed % 2 ? "rev" : "katt",
    sentences = [
      [animal, "sover"],
      [animal, "ser"],
      ["hund", "sover"],
    ];
  const runs = sentences.map((s) => ["<s>", ...s, "</s>"]);
  const pairs = runs.flatMap((s) => s.slice(1).map((w, i) => [s[i], w]));
  const count = (a: string, b?: string) =>
    pairs.filter(([x, y]) => x === a && (!b || b === y)).length;
  return lab(
    "bigram",
    "nlp",
    "Tell med setningsgrenser",
    "Bigram maximum likelihood",
    "Tren en bigrammodell uten glatting. Hver rad er én setning med egne grensemarkører.",
    table(
      ["Setning", "Treningskorpus"],
      runs.map((x, i) => [String(i + 1), x.join(" ")]),
    ),
    [
      q(
        "Hvor ofte kommer " + animal + " rett etter <s>?",
        String(count("<s>", animal)),
        ["0", "1", "3"],
        "To av de tre setningene starter med " + animal + ".",
        "Tell par innenfor én setning om gangen.",
      ),
      q(
        "Hva er P(sover gitt " + animal + ")?",
        count(animal, "sover") + "/" + count(animal),
        ["2/3", "1/3", "1"],
        "Del antall forekomster av paret på antall utgående par fra " +
          animal +
          ".",
        "Maksimum likelihood · C(kontekst, ord) / C(kontekst)",
      ),
      q(
        "Hva er sannsynligheten for hele setningen «" +
          animal +
          " sover» med sluttmarkør?",
        "1/3",
        ["1/2", "2/3", "1/6"],
        "Produktet er (2/3) · (1/2) · (2/2) = 1/3. Sluttmarkøren følger begge forekomster av «sover».",
        "<s> " + animal + " sover </s>",
      ),
    ],
  );
}
function cyk() {
  const cells = ["[1,1]", "[2,2]", "[3,3]", "[1,2]", "[2,3]", "[1,3]"];
  const select = (s: Step): Step => ({ ...s, cells });
  return lab(
    "cyk",
    "nlp",
    "Bygg et CYK-diagram",
    "CYK parsing",
    "Ordene er 1 «Ada», 2 «ser», 3 «Bo». En celle [i,j] dekker ordene fra i til og med j. Velg spenn direkte i diagrammet.",
    table(
      ["Regel", "Produksjon"],
      [
        ["S", "NP VP"],
        ["VP", "V NP"],
        ["NP", "«Ada» eller «Bo»"],
        ["V", "«ser»"],
      ],
    ),
    [
      select(
        q(
          "Velg spennet som får V fra en leksikalsk regel.",
          "[2,2]",
          cells,
          "Posisjon 2 inneholder «ser». Den leksikalske regelen er V → «ser».",
          "Diagonal   [1,1]: NP   [2,2]: ?   [3,3]: NP",
        ),
      ),
      select(
        q(
          "Hvilket spenn får VP ved deling etter ord 2?",
          "[2,3]",
          cells,
          "[2,2] har V og [3,3] har NP. VP → V NP kombinerer de to delspennene.",
          "[1,1]: NP   [2,2]: V   [3,3]: NP",
        ),
      ),
      select(
        q(
          "Velg spennet som får S.",
          "[1,3]",
          cells,
          "Del etter ord 1. [1,1]: NP og [2,3]: VP gir S ved regelen S → NP VP.",
          "[1,1]: NP   [2,3]: VP",
        ),
      ),
    ],
  );
}
