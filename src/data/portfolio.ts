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
    "Building.",
  roles: ["Software Developer", "Fullstack Developer"],
  stats: [
    { label: "experience", value: 1 },
    { label: "projects", value: 3 },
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
    org: "AutobotAI",
    title: "Fullstack Developer",
    when: "2025 — now",
    summary: "Worked on multiple production ready Frontend and Backend features along with occasional client meeting to honor commitments on a first-hand basis.",
    notes: [
      "Designed an end-to-end dashboard renderer for a global orchestrator agent using Vega-Lite.",
      "Modified a legacy node to add bilateral branching in workflows.",
      "Utilized MongoDB's aggregation pipelines to optimise saving a bot's metadata.",
    ],
  },
  {
    id: "exp-scc",
    file: "St. Claret College",
    org: "St. Claret College",
    title: "Fullstack Developer",
    when: "2025 (3 months)",
    summary: "Collaborated with a team of 4 to build a fullstack platform for the college's psychology department.",
    notes: [
      "Designed the platform's UI using NextJS and Framer Motion.",
      "Used Socket.io to design low-latency chat system.",
      "Utilized NextAuth for email/password authentication along with using Nodemailer for OTP based MFA.",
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
  image?: string
  points: string[]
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
    points: [
      "Search a local snippet library from the terminal.",
      "Open a match in your editor, with your keybindings, syntax, and lint.",
      "Snippets stay on your machine.",
    ],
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
    points: [
      "Mental health advice and resources for students.",
      "Built for the college psychology department.",
      "Includes sign-in and a secure-chat for the people using it.",
    ],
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
    stack: ["React","Typescript", "Pinecone", "Vector Search", "ExpressJS"],
    href: "https://movie-recommendation-frontend-three.vercel.app/",
    points: [
      "Find a film by the details you remember.",
      "Or describe a feeling and get a recommendation back.",
    ],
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
  place: string
  detail: string
}

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Acharya Institute of Graduate Studies",
    year: "2025",
    place: "1st",
    detail: "Secured the 1st prize along with my teammate in an inter-collegiate fest in the coding and debugging event held in Acharya Institute, Bangalore. Through hardwork, our college also won the overall championship for the entire fest.",
  },
  {
    id: "ach-2",
    title: "Christ (Deemed to be University)",
    year: "2024",
    place: "1st",
    detail: "Secured the 1st prize along with my teammate in an inter-collegiate fest in the coding and debugging competition held in Christ University(Central Campus), Bangalore.",
  },
  {
    id: "ach-3",
    title: "St. Claret College",
    year: "2024",
    place: "2nd",
    detail: "Secured the 2nd prize in the intra-departmental fest, Inspire, held in our college in the coding and debugging competition.",
  },
  {
    id: "ach-4",
    title: "Jyoti Nivas College, Autonomous",
    year: "2023",
    place: "2nd",
    detail: "Secured the 2nd prize along with my teammate in an inter-collegiate fest in the coding and debugging competition held in Jyoti Nivas College(Autonomous), Bangalore.",
  },
  {
    id: "ach-5",
    title: "Ramaiah Institute of Technology",
    year: "2022",
    place: "1st",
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
      { id: "play", name: "Play" },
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
