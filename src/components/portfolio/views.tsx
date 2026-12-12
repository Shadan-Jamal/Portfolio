import { type ReactNode } from "react"
import { motion } from "motion/react"

import { BorderBeam } from "@/components/ui/border-beam"
import { Dock, DockIcon } from "@/components/ui/dock"
import { HyperText } from "@/components/ui/hyper-text"
import { MagicCard } from "@/components/ui/magic-card"
import { Marquee } from "@/components/ui/marquee"
import { NumberTicker } from "@/components/ui/number-ticker"
import { RetroGrid } from "@/components/ui/retro-grid"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation as TerminalLine,
} from "@/components/ui/terminal"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { AnimatedList } from "@/components/ui/animated-list"
import { SocialIcon, StackIcon } from "@/components/portfolio/icons"
import {
  achievements,
  findNode,
  now,
  profile,
  projects,
  roles,
  socials,
  stack,
  type Project,
  type Role,
} from "@/data/portfolio"
import GameView from "./game/GameView"

type Open = (id: string) => void

function Buffer({
  children,
  wide = false,
}: {
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div
      className={`mx-auto flex w-full flex-col gap-3 px-4 py-6 md:px-8 ${
        wide ? "max-w-7xl" : "max-w-3xl"
      }`}
    >
      {children}
    </div>
  )
}

function Comment({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground text-sm leading-relaxed">{children}</p>
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-primary text-xs tracking-[0.18em] uppercase">{children}</p>
  )
}

function ReadmeView() {
  return (
    <Buffer>
      <div className="hero-grid border-border relative isolate h-72 overflow-hidden rounded-2xl border md:h-80">
        <div className="relative z-10 flex h-full flex-col justify-end gap-3 p-6 md:p-8">
          <HyperText
            as="p"
            className="text-primary text-xs font-normal tracking-[0.18em]"
            startOnView={false}
            animateOnHover
            duration={700}
          >
            {profile.location}
          </HyperText>
          <h1 className="font-heading text-5xl leading-none font-light tracking-tight md:text-7xl">
            {profile.name}
          </h1>
          <TypingAnimation
            words={profile.roles}
            loop
            cursorStyle="line"
            className="font-heading text-primary text-xl italic md:text-2xl"
            typeSpeed={70}
            deleteSpeed={40}
            pauseDelay={1400}
          />
          <p className="max-w-md text-sm leading-relaxed md:text-base">
            {profile.tagline}
          </p>
        </div>
        <RetroGrid
          angle={68}
          cellSize={56}
          opacity={0.35}
          lightLineColor="#b8885a"
          darkLineColor="#b8885a"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="px-1 py-2">
            <NumberTicker
              value={stat.value}
              className="font-heading text-foreground text-4xl font-light"
            />
            <p className="text-muted-foreground mt-1 text-xs tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <Marquee pauseOnHover className="[--duration:32s]">
        {stack.map((item) => (
          <span
            key={item}
            className="text-muted-foreground flex items-center gap-2 px-4 text-sm"
          >
            <StackIcon name={item} className="size-10" />
            {item}
          </span>
        ))}
      </Marquee>

      <div className="max-w-xl space-y-4 text-base leading-7">
        <h2 className="font-heading text-4xl leading-tight font-light">
          Hi, I'm Shadan.
        </h2>
        <p>
          I'm a {profile.role}, {profile.location}.
        </p>
        <p>
          I've been working professionally for more than a year. Mainly developing fullstack applications using 
          languages like Javascript and Python, and frameworks like NextJS, ExpressJS, FastAPI, MongoDB, and many more.
        </p>
        <p>
          Keen eye for design and striving for completion is what drives me.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="font-heading text-4xl font-light">Say hello.</h2>
        <Terminal
          className="border-border max-h-none max-w-none rounded-2xl bg-card"
          startOnView={false}
        >
          <TerminalLine>{`Hello, I'm ${profile.name}.`}</TerminalLine>
          <AnimatedSpan className="text-muted-foreground">
            {`A ${profile.role}`}
          </AnimatedSpan>
          <TerminalLine>{profile.email}</TerminalLine>
        </Terminal>
        <Dock
          direction="middle"
          iconSize={45}
          iconMagnification={60}
          className="border-border bg-card/80 mt-0 rounded-full"
        >
          {socials.map((social) => (
            <DockIcon key={social.id} className="rounded-full hover:bg-accent transition-colors duration-200 ease-in">
              <a
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={social.name}
                className="text-foreground"
              >
                <SocialIcon id={social.id} className="size-7" />
              </a>
            </DockIcon>
          ))}
        </Dock>
      </div>
    </Buffer>
  )
}

function RoleCard({ role, onOpen }: { role: Role; onOpen?: Open }) {
  const body = (
    <div className="border-border bg-card w-full rounded-2xl border px-4 py-4 text-left cursor-pointer">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-heading text-xl font-light">{role.org}</p>
        <p className="text-muted-foreground text-xs">{role.when}</p>
      </div>
      <p className="text-primary mt-1 text-sm">{role.title}</p>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {role.summary}
      </p>
      <ul className="text-muted-foreground mt-3 list-disc space-y-1 pl-4 text-xs leading-relaxed">
        {role.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  )

  if (!onOpen) return body

  return (
    <button type="button" className="w-full" onClick={() => onOpen(role.id)}>
      {body}
    </button>
  )
}

function ExperienceFolder({ onOpen }: { onOpen: Open }) {
  return (
    <Buffer>
      <SectionLabel>Work</SectionLabel>
      <h2 className="font-heading text-4xl font-light">Places I have worked</h2>
      <Comment>Newest first. Open a name for a longer note.</Comment>
      <AnimatedList delay={450} className="items-stretch">
        {[...roles].reverse().map((role) => (
          <RoleCard key={role.id} role={role} onOpen={onOpen} />
        ))}
      </AnimatedList>
    </Buffer>
  )
}

function ExperienceFile({ id }: { id: string }) {
  const role = roles.find((item) => item.id === id)
  if (!role) return null

  return (
    <Buffer>
      <SectionLabel>{role.when}</SectionLabel>
      <h2 className="font-heading text-4xl font-light">{role.org}</h2>
      <p className="text-primary">{role.title}</p>
      <p className="max-w-xl text-base leading-7">{role.summary}</p>
      <ul className="text-muted-foreground max-w-xl list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
        {role.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </Buffer>
  )
}

const enter = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
} as const

function ProjectRow({ project, onOpen }: { project: Project; onOpen?: Open }) {
  return (
    <li className="grid items-stretch gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
      <motion.figure
        {...enter}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="border-border relative overflow-hidden rounded-lg border"
      >
        {project.image ? (
          <img
            src={project.image}
            alt=""
            className="aspect-4/3 h-full w-full object-contain bg-accent/30"
          />
        ) : (
          <div className="bg-muted text-muted-foreground flex aspect-4/3 items-center justify-center text-sm">
            Picture
          </div>
        )}
        {project.featured ? (
          <BorderBeam
            colorFrom="#e4c4a0"
            colorTo="#8d4b32"
            size={70}
            radius={26}
            duration={8}
          />
        ) : null}
      </motion.figure>

      <motion.div
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
      >
        <MagicCard
          className="soft-magic h-full rounded-2xl"
          gradientFrom="#e4c4a088"
          gradientTo="#8d4b3266"
          gradientColor="color-mix(in oklch, var(--primary) 28%, transparent)"
          gradientOpacity={0.35}
        >
          <div className="flex h-full flex-col gap-3 p-5 text-left md:p-6">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-primary">{project.status}</span>
              <span className="text-muted-foreground">{project.year}</span>
            </div>
            {onOpen ? (
              <button
                type="button"
                onClick={() => onOpen(project.id)}
                className="font-heading text-left text-3xl font-light"
              >
                {project.name}
              </button>
            ) : (
              <h3 className="font-heading text-3xl font-light">{project.name}</h3>
            )}
            <p className="text-muted-foreground text-sm leading-relaxed">
              {project.summary}
            </p>
            <ul className="text-muted-foreground list-disc space-y-1 pl-4 text-xs leading-relaxed">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ul className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="text-muted-foreground flex items-center gap-1.5 text-xs"
                >
                  <StackIcon name={item} className="size-3.5" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              className="text-primary w-fit text-sm underline decoration-primary/30 underline-offset-4"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              Visit {project.name}
            </a>
          </div>
        </MagicCard>
      </motion.div>
    </li>
  )
}

function ProjectsFolder({ onOpen }: { onOpen: Open }) {
  return (
    <Buffer wide>
      <SectionLabel>Selected</SectionLabel>
      <h2 className="font-heading text-4xl font-light">A few recent pieces</h2>
      <ol className="space-y-12">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} onOpen={onOpen} />
        ))}
      </ol>
    </Buffer>
  )
}

function ProjectFile({ id }: { id: string }) {
  const project = projects.find((item) => item.id === id)
  if (!project) return null

  return (
    <Buffer wide>
      <SectionLabel>{project.year}</SectionLabel>
      <ol>
        <ProjectRow project={project} />
      </ol>
      <a
        className="text-primary w-fit text-sm underline decoration-primary/30 underline-offset-4"
        href={project.href}
        target="_blank"
        rel="noreferrer"
      >
        Visit {project.name}
      </a>
    </Buffer>
  )
}

function PlayView() {
  return (
    <Buffer wide={true}>
      <SectionLabel>Game</SectionLabel>
      <h2 className="font-heading text-4xl font-light">Block Breakers</h2>
      <p className="mt-3 text-muted-foreground text-xs">
        A and D move the paddle. Pause and Reset sit under the board.
       </p>
      <div className="mx-auto mt-6 border-border border max-w-4xl p-1">
        <GameView />
      </div>
    </Buffer>
  )
}

function NowView() {
  return (
    <Buffer>
      <SectionLabel>Lately</SectionLabel>
      <h2 className="font-heading text-4xl font-light">What is on the desk</h2>
      <ol className="max-w-xl">
        {now.map((entry) => (
          <li key={entry.when} className="grid grid-cols-[3.25rem_1fr] gap-4">
            <div className="pt-5 text-right">
              <p className="text-primary text-sm">{entry.when}</p>
            </div>
            <article className="border-border relative border-l py-5 pl-6">
              <span className="bg-primary absolute top-6 -left-1.25 size-2 rounded-full" />
              <p className="font-heading text-xl font-light leading-snug">{entry.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </Buffer>
  )
}

function AchievementsView() {
  return (
    <Buffer>
      <SectionLabel>Achievements</SectionLabel>
      <h2 className="font-heading text-4xl font-light">Competition highlights</h2>
      <ol className="max-w-xl">
        {achievements.map((achievement) => (
          <li key={achievement.id} className="grid grid-cols-[3.25rem_1fr] gap-4">
            <div className="pt-5 text-right">
              <p className="text-primary text-sm">{achievement.year}</p>
            </div>
            <article className="border-border relative border-l py-5 pl-6">
              <span className="bg-primary absolute top-6 -left-1.25 size-2 rounded-full" />
              <p className="text-primary text-xs tracking-wide">{achievement.place} prize</p>
              <h3 className="font-heading mt-1 text-2xl font-light">{achievement.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {achievement.detail}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </Buffer>
  )
}

function DirectoryView({ id, onOpen }: { id: string; onOpen: Open }) {
  const node = findNode(id)
  if (!node) return null

  return (
    <Buffer>
      <SectionLabel>Index</SectionLabel>
      <h2 className="font-heading text-4xl font-light">{node.name}</h2>
      <ul className="max-w-md">
        {(node.children ?? []).map((child) => (
          <li key={child.id} className="border-border border-b">
            <button
              type="button"
              onClick={() => onOpen(child.id)}
              className="hover:text-primary flex w-full items-center justify-between py-3 text-left"
            >
              <span className="font-heading text-2xl font-light">{child.name}</span>
              <span className="text-muted-foreground text-xs">Open</span>
            </button>
          </li>
        ))}
      </ul>
    </Buffer>
  )
}

export function FileView({ id, onOpen }: { id: string; onOpen: Open }) {
  if (id === "readme" || id === "about" || id === "contact") return <ReadmeView />
  if (id === "experience") return <ExperienceFolder onOpen={onOpen} />
  if (id === "projects") return <ProjectsFolder onOpen={onOpen} />
  if (id === "achievements") return <AchievementsView />
  if (id === "play") return <PlayView />
  if (id === "now") return <NowView />
  if (id.startsWith("exp-")) return <ExperienceFile id={id} />
  if (id.startsWith("proj-")) return <ProjectFile id={id} />
  if (findNode(id)?.children) return <DirectoryView id={id} onOpen={onOpen} />

  return (
    <Buffer>
      <p>No buffer for {id}.</p>
    </Buffer>
  )
}
