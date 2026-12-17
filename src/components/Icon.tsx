// Icon names used in portfolio.json. Add an import and an entry here to use a new one.
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa6";
import {
  LuArrowRight, LuArrowUpRight, LuBot, LuBrain, LuChartColumn, LuChartPie, LuCode, LuCompass,
  LuDatabase, LuFileText, LuFilter, LuGauge, LuHandshake, LuLayers, LuListChecks, LuListOrdered,
  LuMail, LuPanelsTopLeft, LuPlug, LuRadar, LuRefreshCw, LuRocket, LuRoute, LuSearch,
  LuShieldCheck, LuSparkles, LuSplit, LuStar, LuStethoscope, LuTarget, LuTerminal, LuUser,
  LuUsers, LuWorkflow,
} from "react-icons/lu";
import { SiClaude, SiFigma, SiGithub, SiJira } from "react-icons/si";

const icons: Record<string, IconType> = {
  arrowRight: LuArrowRight,
  arrowUpRight: LuArrowUpRight,
  bot: LuBot,
  brain: LuBrain,
  chart: LuChartColumn,
  checklist: LuListChecks,
  claude: SiClaude,
  code: LuCode,
  compass: LuCompass,
  database: LuDatabase,
  document: LuFileText,
  figma: SiFigma,
  funnel: LuFilter,
  gauge: LuGauge,
  github: SiGithub,
  handshake: LuHandshake,
  jira: SiJira,
  layers: LuLayers,
  linkedin: FaLinkedin,
  mail: LuMail,
  persona: LuUser,
  pie: LuChartPie,
  plug: LuPlug,
  prompt: LuTerminal,
  radar: LuRadar,
  ranking: LuListOrdered,
  refresh: LuRefreshCw,
  rocket: LuRocket,
  route: LuRoute,
  search: LuSearch,
  shield: LuShieldCheck,
  sparkles: LuSparkles,
  split: LuSplit,
  star: LuStar,
  stethoscope: LuStethoscope,
  target: LuTarget,
  users: LuUsers,
  wireframe: LuPanelsTopLeft,
  workflow: LuWorkflow,
};

/** Decorative icon. Renders nothing for an unknown or missing name. */
export function Icon({ name }: { name?: string }) {
  const Glyph = name ? icons[name] : undefined;
  return Glyph ? <Glyph aria-hidden="true" focusable="false" /> : null;
}
