import {
  BookOpen,
  Boxes,
  BrainCircuit,
  GitBranch,
  Grid2X2,
  ListChecks,
  ListTree,
  Network,
  Route,
  Scale,
  SpellCheck,
  SquareStack,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Mode } from "./bank";
export const topicIcons: Record<string, LucideIcon> = {
  agents: BrainCircuit,
  search: Network,
  complex: Route,
  csp: Grid2X2,
  games: GitBranch,
  theory: Scale,
  logic: Workflow,
  fol: ListTree,
  knowledge: Boxes,
  planning: ListChecks,
  nlp: SpellCheck,
  ethics: Scale,
  extra: BookOpen,
};
export const modeIcons: Record<Mode, LucideIcon> = {
  cards: SquareStack,
  quiz: ListChecks,
  steps: Workflow,
};
export const descriptions = {
  cards: "Snu kort og test det du husker.",
  quiz: "Velg svar og få en forklaring.",
  steps: "Følg algoritmen steg for steg.",
};
export const colors = { cards: "mint", quiz: "violet", steps: "amber" };
export function Tile({
  icon: Icon,
  color,
}: {
  icon: LucideIcon;
  color: string;
}) {
  return (
    <span className={"tile " + color}>
      <Icon size={23} strokeWidth={1.75} />
    </span>
  );
}
export function Link({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={"#/" + to} className={className}>
      {children}
    </a>
  );
}
export function Counter({
  n,
  total,
  english = false,
}: {
  n: number;
  total: number;
  english?: boolean;
}) {
  return (
    <div className="track" aria-label={n + (english ? " of " : " av ") + total}>
      <i style={{ width: (total ? (n / total) * 100 : 0) + "%" }} />
    </div>
  );
}
export const go = (s: string) => {
  location.hash = "/" + s;
};
