import type { TreeViewElement } from "@/components/ui/file-tree"

/**
 * Temporary portfolio copy.
 * Swap the strings in this file when the real bio, work, and links are ready.
 */

export const profile = {
  name: "Shadan Jamal",
  handle: "shadan",
  role: "Software Developer",
  location: "working remotely",
  email: "shadanj05@gmail.com",
  tagline:
    "I build stuff.",
  roles: ["Frontend Developer", "Fullstack Developer"],
  stats: [
    { label: "experience", value: 1 },
    { label: "projects", value: 4 },
  ],
}

export const stack = [
  "TypeScript",
  "NextJS",
  "ExpressJS",
  "Python",
  "FastAPI",
  "Go",
  "MongoDB",
  "Git",
]

export type Role = {
  id: string
  file: string
  org: string
  title: string
  when: string
  summary: string
  notes: string[]
}

export const roles: Role[] = [
  {
    id: "exp-abai",
    file: "AutobotAI",
    org: "Northwind Labs",
    title: "Senior design engineer",
    when: "2024 — now",
    summary: "Led the console used by operators to watch a fleet of sensors.",
    notes: [
      "Rebuilt the live map so 2k markers stay at 60fps.",
      "Designed a keyboard-first command palette the night shift actually uses.",
      "Cut dashboard load from 4.8s to 900ms.",
    ],
  },
  {
    id: "exp-scc",
    file: "St. Claret College",
    org: "Lumen Transit",
    title: "Product engineer",
    when: "2021 — 2024",
    summary: "Shipped the rider and dispatcher apps for a regional transit tool.",
    notes: [
      "Owned the trip-planning UI from sketch to production.",
      "Introduced a shared design token pipeline across web and kiosk.",
      "Mentored two juniors through their first production releases.",
    ],
  },
]

export type Project = {
  id: string
  file: string
  name: string
  year: string
  status: string
  summary: string
  stack: string[]
  featured?: boolean
  href: string
  /** Drop a picture path here, for example "/projects/orbit.jpg". */
  image?: string
}

export const projects: Project[] = [
  {
    id: "proj-snippd",
    file: "Snippd",
    name: "Snippd",
    year: "2026",
    status: "Finished",
    image: "/snippd-image.png",
    summary:
      `A local-only snippet library for the terminal. Search it, then open the result in your preferred editor — with your keybindings, syntax, and lint.`,
    stack: ["TypeScript", "SQLite", "Commander.js", "htmx", "Expressjs", "Ollama"],
    featured: true,
    href: "https://snippd-cli.vercel.app",
  },
  {
    id: "proj-care",
    file: "Care",
    name: "Care",
    year: "2025",
    status: "Finished",
    image: "/care-image.png",
    featured: true,
    summary:
    "A comprehensive mental health support platform built for providing accessible mental health services and resources to students.",
    stack: ["NextJS", "NextAuth", "SocketIO", "MongoDB","TailwindCSS", "Framer Motion"],
    href: "https://care-scc.vercel.app",
  },
  {
    id: "proj-movie",
    file: "Movie Recommendation",
    name: "Movie Recommendation",
    year: "2024",
    image: "/movie-image.png",
    status: "Finished",
    featured: true,
    summary:
      "Find your favorite movies by either describing key details or describing your feelings",
    stack: ["React","Typescript", "Pinecone", "Vector Embeddings", "ExpressJS"],
    href: "https://example.com/signal",
  },
]

export const skills = {
  languages: ["TypeScript", "JavaScript", "Rust", "SQL", "CSS"],
  interface: ["React", "Astro", "accessibility", "motion", "design systems"],
  tools: ["Git", "Postgres", "Linux", "Figma", "Bun"],
}

export const now = [
  { when: "Nov", text: "Shaping this portfolio, and leaving room for the real story." },
  { when: "Oct", text: "Sketching a calmer way to plan the week in Orbit Desk." },
  { when: "Aug", text: "Collecting references from old print and quiet interfaces." },
]

export type Achievement = {
  id: string
  title: string
  year: string
  detail: string
}

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Acharya Institute of Graduate Studies",
    year: "2025",
    detail: "Secured the 1st prize along with my teammate in an inter-collegiate fest in the coding and debugging event held in Acharya Institute, Bangalore. Through hardwork, our college also won the overall championship for the entire fest.",
  },
  {
    id: "ach-2",
    title: "Christ(Deemed to be University)",
    year: "2024",
    detail: "Secured the 1st prize along with my teammate in an inter-collegiate fest in the coding and debugging competition held in Christ University(Central Campus), Bangalore.",
  },
  {
    id: "ach-3",
    title: "St. Claret College",
    year: "2024",
    detail: "Secured the 2nd prize in the intra-departmental fest, Inspire, held in our college in the coding and debugging competition.",
  },
  {
    id: "ach-4",
    title: "Jyoti Nivas College, Autonomous",
    year: "2023",
    detail: "Secured the 2nd prize along with my teammate in an inter-collegiate fest in the coding and debugging competition held in Jyoti Nivas College(Autonomous), Bangalore.",
  },
  {
    id: "ach-5",
    title: "Ramaiah Institute of Technology",
    year: "2022",
    detail: "Secured the 1st prize in an inter-collegiate fest in the Web Development competition held in Ramaiah Institute,Bangalore. Our college won in multiple events, therefore winning the overall UG championship trophy.",
  },
]

export const socials = [
  { id: "gh", label: "GitHub", name: "GitHub", href: "https://github.com/Shadan-Jamal" },
  { id: "in", label: "LinkedIn", name: "LinkedIn", href: "https://www.linkedin.com/in/shadan-jamal-99696824b/" },
  {
    id: "mail",
    label: "Email",
    name: "Email",
    href: "mailto:shadanj05@gmail.com",
  },
]

export const tree: TreeViewElement[] = [
  {
    id: "portfolio",
    name: "src",
    type: "folder",
    children: [
      { id: "readme", name: "Intro" },
      {
        id: "experience",
        name: "Work",
        type: "folder",
        children: roles.map((role) => ({ id: role.id, name: role.file })),
      },
      {
        id: "projects",
        name: "Projects",
        type: "folder",
        children: projects.map((project) => ({
          id: project.id,
          name: project.file,
        })),
      },
      { id: "achievements", name: "Achievements" },
      { id: "skills", name: "Practice" },
      { id: "now", name: "Lately" },
    ],
  },
]

const index = new Map<string, TreeViewElement>()

function walk(nodes: TreeViewElement[]) {
  for (const node of nodes) {
    index.set(node.id, node)
    if (node.children) walk(node.children)
  }
}

walk(tree)

export function findNode(id: string) {
  return index.get(id)
}

export function isFolder(id: string) {
  const node = index.get(id)
  return node?.type === "folder" || Boolean(node?.children?.length)
}

export function pathTo(id: string): TreeViewElement[] {
  const trail: TreeViewElement[] = []

  function search(nodes: TreeViewElement[]): boolean {
    for (const node of nodes) {
      trail.push(node)
      if (node.id === id) return true
      if (node.children && search(node.children)) return true
      trail.pop()
    }
    return false
  }

  search(tree)
  return trail
}

export const defaultFileId = "readme"

export const expandedFolders = ["portfolio", "experience", "projects"]
