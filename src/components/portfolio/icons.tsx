import type { SVGProps } from "react"
import type { IconType } from "react-icons"
import { FaLinkedin } from "react-icons/fa"
import {
  LuAccessibility,
  LuAudioLines,
  LuAward,
  LuBox,
  LuBriefcase,
  LuCircle,
  LuClock,
  LuDatabase,
  LuFileText,
  LuFolder,
  LuLayers,
  LuLayoutGrid,
  LuMail,
  LuSparkles,
  LuUser,
} from "react-icons/lu"

import { BiLogoGoLang } from "react-icons/bi";

import {
  SiBun,
  SiCanvas,
  SiCss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiJavascript,
  SiLinux,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSqlite,
  SiTypescript,
  SiVite,
  SiHtmx,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiOllama,
  SiPython,
  SiFastapi
} from "react-icons/si"
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";

type MarkProps = SVGProps<SVGSVGElement> & { icon: IconType }

function Mark({ icon: Icon, ...props }: MarkProps) {
  return <Icon aria-hidden {...props} />
}

const nodeIcons: Record<string, IconType> = {
  portfolio: LuFolder,
  readme: LuUser,
  experience: LuBriefcase,
  projects: LuLayers,
  skills: LuSparkles,
  now: LuClock,
  achievements: LuAward,
}

export function NodeIcon({
  id,
  ...props
}: SVGProps<SVGSVGElement> & { id: string }) {
  const icon = id.startsWith("exp-")
    ? LuFileText
    : id.startsWith("proj-")
      ? LuBox
      : (nodeIcons[id] ?? LuCircle)
  return <Mark icon={icon} {...props} />
}

const stackIcons: Record<string, IconType> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  react: SiReact,
  nextjs: RiNextjsFill,
  tailwindcss: RiTailwindCssFill,
  mongodb: SiMongodb,
  socketio: SiSocketdotio,
  ollama: SiOllama,
  go: BiLogoGoLang,
  python: SiPython,
  fastapi: SiFastapi,
  node: SiNodedotjs,
  sql: LuDatabase,
  git: SiGit,
  bun: SiBun,
  vite: SiVite,
  sqlite: SiSqlite,
  htmx: SiHtmx,
  expressjs: SiExpress,
  motion: SiFramer,
  accessibility: LuAccessibility,
  "design systems": LuLayoutGrid,
}

export function StackIcon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: string }) {
  return <Mark icon={stackIcons[name.toLowerCase()] ?? LuCircle} {...props} />
}

const socialIcons: Record<string, IconType> = {
  gh: SiGithub,
  in: FaLinkedin,
  mail: LuMail,
}

export function SocialIcon({
  id,
  ...props
}: SVGProps<SVGSVGElement> & { id: string }) {
  return <Mark icon={socialIcons[id] ?? LuCircle} {...props} />
}
