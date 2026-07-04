/* ============================================================
   EDIT ME — All your content lives here. Change text freely.
   ============================================================ */

export const PROFILE = {
  name: "Your Name",
  firstName: "Your",
  lastName: "Name",
  roles: [
    "Full-Stack Engineer",
    "Software Developer",
    "React Specialist",
    "API Architect",
  ],
  tagline:
    "I design and build end-to-end web products — from pixel-perfect interfaces to resilient backend systems that scale.",
  email: "ind.utkarsh10@gmail.com",
  location: "Seattle, WA",
  resumeUrl: "#",
  // Put your photo file in the `public/` folder (e.g. public/profile.jpg)
  // then reference it here starting with a leading slash.
  photoUrl: "/profile.jpg",
};

export const SOCIALS = [
  { label: "GitHub", url: "https://github.com/codewithuv" },
  { label: "LeetCode", url: "https://leetcode.com/u/codeuv10/" },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
];

export const ABOUT = {
  p1: "I'm a full-stack engineer with 4+ years of experience shipping production software. I care about clean architecture, fast feedback loops, and interfaces that feel effortless to use.",
  p2: "My sweet spot is the seam between frontend and backend — designing APIs that make UI work simple, and UIs that make complex systems feel obvious. Lately I've been deep in real-time systems, edge deployment, and 3D on the web.",
  stats: [
    { value: "4+", label: "Years experience" },
    { value: "25+", label: "Projects shipped" },
    { value: "12", label: "Happy clients" },
    { value: "99.9%", label: "Uptime maintained" },
  ],
};

export const SKILLS = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Three.js / R3F",
      "Tailwind CSS",
      "Redux / Zustand",
      "Framer Motion",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "Python / FastAPI",
      "GraphQL",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    group: "Data & Storage",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Elasticsearch"],
  },
  {
    group: "DevOps & Cloud",
    items: ["Docker", "AWS", "CI/CD", "Kubernetes", "Nginx", "Vercel", "GitHub Actions"],
  },
];

/* ------------------------------------------------------------------
   YOUR GITHUB PROJECTS — add one object per repo.
   • title:       repo / project name
   • description: 1–2 sentences on what it does
   • tags:        tech stack (shown as small labels)
   • repo:        GitHub URL  ("Code" button)
   • link:        live demo URL, or use the repo URL again if none
   • accent:      "gold" or "ice"  (just alternates the card color)
   Copy the template block below for each new repo.
------------------------------------------------------------------ */
export const PROJECTS = [
  // ---- TEMPLATE: copy this block for each GitHub repo ----
  {
    title: "Project name",
    description:
      "Short description of what this project does and why it's cool.",
    tags: ["Tech", "Stack", "Here"],
    repo: "https://github.com/yourhandle/your-repo",
    link: "https://github.com/yourhandle/your-repo",
    accent: "gold",
  },
  {
    title: "Project name",
    description:
      "Short description of what this project does and why it's cool.",
    tags: ["Tech", "Stack", "Here"],
    repo: "https://github.com/yourhandle/your-repo",
    link: "https://github.com/yourhandle/your-repo",
    accent: "ice",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 — Present",
    role: "Senior Full-Stack Engineer",
    company: "Acme Corp",
    description:
      "Leading a team of 4 building the core product platform. Cut API p95 latency 60% and drove the migration to a typed monorepo.",
  },
  {
    period: "2022 — 2024",
    role: "Full-Stack Developer",
    company: "Startup Labs",
    description:
      "Owned features end-to-end from schema design to deployed UI. Shipped the billing system, admin console, and public API v2.",
  },
  {
    period: "2021 — 2022",
    role: "Frontend Developer",
    company: "Digital Agency",
    description:
      "Built marketing sites and web apps for 10+ clients. Introduced a shared component library that cut build time in half.",
  },
];
