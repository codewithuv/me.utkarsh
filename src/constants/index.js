/* ============================================================
   EDIT ME — All your content lives here. Change text freely.
   ============================================================ */

export const PROFILE = {
  name: "Utkarsh Gupta",
  firstName: "Utkarsh",
  lastName: "Gupta",
  roles: [
    "Full-Stack Engineer",
    "Software Developer",
    "React Specialist",
    "API Architect",
  ],
  tagline:
    "I design and build end-to-end web products — from pixel-perfect interfaces to resilient backend systems that scale.",
  email: "ind.utkarsh10@gmail.com",
  location: "Noida, India",
  resumeUrl: "/resume.pdf",
  // Put your photo file in the `public/` folder (e.g. public/profile.jpg)
  // then change photoUrl to "/profile.jpg". A placeholder is shown until then.
  photoUrl: "/Image (3).jpg",
};

export const SOCIALS = [
  { label: "GitHub", url: "https://github.com/codewithuv" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/utkarsh-gupta-2005oct10/" },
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
  p1: "I'm a full-stack engineer with 1+ year of experience shipping production software. I care about clean architecture, fast feedback loops, and interfaces that feel effortless to use.",
  p2: "My sweet spot is the seam between frontend and backend — designing APIs that make UI work simple, and UIs that make complex systems feel obvious. Lately I've been deep in real-time systems, edge deployment, and 3D on the web.",
  stats: [
    { value: "1+", label: "Years experience" },
    { value: "10+", label: "Projects shipped" },
    { value: "6", label: "Technologies" },
    { value: "100%", label: "Passion" },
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
  {
    title: "Myntra Clone",
    description:
      "A stylish and fully functional e-commerce fashion platform inspired by Myntra, offering seamless browsing, filtering, and shopping experiences.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/codewithuv/myntra-clone",
    link: "https://codewithuv.github.io/myntra-clone/",
    accent: "gold",
    openToContribute: true,
  },
  {
    title: "Travel & Tour Management System",
    description:
      "A desktop-based Travel Management System designed to streamline bookings, itineraries, and customer details for hassle-free trip planning and management.",
    tags: ["Java", "Desktop App", "OOP"],
    repo: "https://github.com/codewithuv/Travel-Management-System",
    link: null,
    accent: "ice",
    openToContribute: true,
  },
  {
    title: "Diabetes Prediction Model",
    description:
      "A machine learning-based diabetes prediction model built using Python, Pandas, NumPy, Scikit-learn, and Streamlit to analyze health metrics and predict diabetes risk accurately.",
    tags: ["Python", "scikit-learn", "Streamlit", "ML"],
    repo: "https://github.com/codewithuv/gfg-hackthon",
    link: "https://drive.google.com/file/d/1TJm_iKP4gQ0zQ95nI3-mJE_UYfwrV0QG/view",
    accent: "gold",
    openToContribute: true,
  },
  {
    title: "Smart Water Management System",
    description:
      "A responsive and interactive Smart Water Management System that visualizes real-time water data and promotes efficient usage through alerts and insights.",
    tags: ["JavaScript", "CSS", "HTML"],
    repo: "https://github.com/codewithuv/Smart-water-management-System/",
    link: "https://codewithuv.github.io/Smart-water-management-System/",
    accent: "ice",
    openToContribute: true,
  },
  {
    title: "E-Commerce Backend Microservices",
    description:
      "A microservices-based e-commerce backend built in Java — independently deployable services for the core shopping flow, designed for scalability and clean service boundaries.",
    tags: ["Java", "Spring Boot", "Microservices", "REST"],
    repo: "https://github.com/codewithuv/E-Commerce-Backend-Microservices-",
    link: "https://github.com/codewithuv/E-Commerce-Backend-Microservices-",
    accent: "gold",
    openToContribute: true,
  },
  {
    title: "IntelliDoc OCR Extraction",
    description:
      "Document intelligence tool that extracts structured data from scanned documents using OCR, turning unstructured files into machine-readable output.",
    tags: ["C#", ".NET", "OCR", "Document AI"],
    repo: "https://github.com/codewithuv/intellidoc-ocr-extraction",
    link: "https://github.com/codewithuv/intellidoc-ocr-extraction",
    accent: "ice",
    openToContribute: true,
  },
  {
    title: "Embedding Grounding PoC",
    description:
      "A proof-of-concept exploring vector embeddings and grounding for AI retrieval — semantic search over content to ground model responses in real data.",
    tags: ["C#", ".NET", "Embeddings", "RAG"],
    repo: "https://github.com/codewithuv/embedding-grounding-poc",
    link: "https://github.com/codewithuv/embedding-grounding-poc",
    accent: "gold",
    openToContribute: true,
  },
  {
    title: "Hospital Management System",
    description:
      "A Java application to manage hospital operations — patient records, appointments, and staff — with a structured backend for day-to-day workflows.",
    tags: ["Java", "OOP", "JDBC"],
    repo: "https://github.com/codewithuv/Hospital-management-system",
    link: "https://github.com/codewithuv/Hospital-management-system",
    accent: "ice",
    openToContribute: true,
  },
  {
    title: "Todo List App",
    description:
      "A clean, responsive to-do app for creating, tracking, and completing tasks. Deployed live on Vercel.",
    tags: ["JavaScript", "CSS", "HTML", "Vercel"],
    repo: "https://github.com/codewithuv/Todo-List-app-",
    link: "https://todo-list-app-seven-delta.vercel.app",
    accent: "gold",
    openToContribute: true,
  },
  {
    title: "ML Projects (CODSOFT)",
    description:
      "A collection of machine-learning notebooks: Titanic survival prediction, sales forecasting, credit-card fraud detection, and Iris flower classification.",
    tags: ["Python", "Jupyter", "scikit-learn", "ML"],
    repo: "https://github.com/codewithuv/CODSOFT1",
    link: "https://github.com/codewithuv?tab=repositories",
    accent: "ice",
    openToContribute: true,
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
