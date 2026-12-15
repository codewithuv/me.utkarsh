/* ============================================================
   EDIT ME — All your content lives here. Change text freely.
   ============================================================ */

export const PROFILE = {
  name: "Utkarsh Gupta",
  firstName: "Utkarsh",
  lastName: "Gupta",
  roles: [
    "Backend & Full-Stack Engineer",
    "Java · Spring Boot microservices",
    "C# · ASP.NET Core APIs",
    "Document AI & RAG pipelines",
  ],
  headline: "Software Engineer — Backend & Full-Stack",
  tagline:
    "I build reliable backend systems and the interfaces on top of them — Spring Boot microservices, ASP.NET Core APIs and AI-assisted document processing, shipped with tests and CI.",
  availability: "Open to SDE & backend roles",
  email: "ind.utkarsh10@gmail.com",
  location: "Noida, India",
  // Drop your résumé at public/resume.pdf — the buttons appear automatically.
  resumeUrl: "/resume.pdf",
  photoUrl: "/profile.jpg",
  siteUrl: "", // e.g. "https://utkarsh.dev" once deployed (used for share links)
};

export const SOCIALS = [
  { label: "GitHub", url: "https://github.com/codewithuv", handle: "codewithuv" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/utkarsh-gupta-2005oct10/",
    handle: "utkarsh-gupta",
  },
  { label: "LeetCode", url: "https://leetcode.com/u/codeuv10/", handle: "codeuv10" },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "journey", label: "Journey" },
];

export const ABOUT = {
  paragraphs: [
    "I'm a software engineer focused on the backend: designing APIs, modelling data, and making systems behave correctly when two users hit the same record at the same time. I work mostly in Java/Spring Boot and C#/.NET, with React or Angular on the front.",
    "Recently I've been building document-intelligence tooling — OCR pipelines that turn invoices into structured data, and embedding-based grounding that checks whether an LLM's extracted values are actually supported by the source text.",
    "I care about the unglamorous parts that make software trustworthy: tests that run in CI, clear service boundaries, role-based access, and READMEs that let someone else run the project in five minutes.",
  ],
  highlights: [
    "Spring Boot microservices with Kafka events & Testcontainers integration tests",
    "ASP.NET Core Minimal APIs with xUnit tests and GitHub Actions CI",
    "JWT auth + role-based access control across Java, .NET, Django and Node",
  ],
  stats: [
    { value: 40, suffix: "+", label: "Public repositories" },
    { value: 4, suffix: "", label: "Production languages" },
    { key: "projects", value: 0, suffix: "", label: "Projects featured here" },
    { value: 2023, suffix: "", label: "Shipping code since", plain: true },
  ],
};

export const SKILLS = [
  {
    group: "Languages",
    icon: "code",
    items: ["Java", "C#", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Backend",
    icon: "server",
    items: [
      "Spring Boot",
      "ASP.NET Core",
      "Node.js / Express",
      "NestJS",
      "Django REST",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "JWT / RBAC",
    ],
  },
  {
    group: "Frontend",
    icon: "layout",
    items: ["React", "Next.js", "Angular", "Tailwind CSS", "Redux / Zustand"],
  },
  {
    group: "Data & Messaging",
    icon: "database",
    items: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "JPA / Hibernate"],
  },
  {
    group: "DevOps & Testing",
    icon: "cloud",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "JUnit / Testcontainers",
      "xUnit",
    ],
  },
  {
    group: "AI & Data",
    icon: "spark",
    items: ["OCR (Tesseract)", "Embeddings / RAG", "Ollama · Azure OpenAI", "scikit-learn", "Pandas"],
  },
];

/* ------------------------------------------------------------------
   PROJECTS
   • category:   "Backend" | "Full-Stack" | "AI / ML" | "Web"  (drives the filter tabs)
   • featured:   true → large case-study card at the top
   • highlights: 2–4 short bullets (shown on featured cards)
   • link:       live demo URL, or null
------------------------------------------------------------------ */
export const PROJECTS = [
  {
    title: "Meridian — Hospital Management System",
    year: 2026,
    category: "Full-Stack",
    featured: true,
    description:
      "A full-stack hospital operations console: patient registry, appointment booking, a live bed board and billing, with a Spring Boot 3 REST API and a React 18 front end.",
    highlights: [
      "JWT login with Admin / Doctor / Receptionist / Nurse roles enforced in API (@PreAuthorize) and UI",
      "Double-booking prevented twice — disabled slots in the UI plus an interval-overlap check inside the booking transaction",
      "Optimistic locking (@Version) so two staff can never assign the same bed",
    ],
    tags: ["Java 17", "Spring Boot 3", "React 18", "JWT", "Docker"],
    repo: "https://github.com/codewithuv/Hospital-management-system",
    link: null,
  },
  {
    title: "E-Commerce Backend Microservices",
    year: 2026,
    category: "Backend",
    featured: true,
    description:
      "An event-driven e-commerce backend split into independently deployable Spring services that communicate over Kafka, each with its own Postgres database.",
    highlights: [
      "Integration tests run against real Postgres & Kafka via Testcontainers",
      "GitHub Actions CI: mvn verify on every PR, Docker image builds on main",
      "Clean service boundaries designed for independent scaling",
    ],
    tags: ["Java 17", "Spring Boot", "Kafka", "PostgreSQL", "Testcontainers"],
    repo: "https://github.com/codewithuv/E-Commerce-Backend-Microservices-",
    link: null,
  },
  {
    title: "IntelliDoc — OCR & Document Extraction",
    year: 2026,
    category: "AI / ML",
    featured: true,
    description:
      "An intelligent document-processing service: upload an invoice, receipt or bill and get structured fields back — invoice number, dates, vendor, totals, taxes, GSTIN and PAN.",
    highlights: [
      "ASP.NET Core Minimal API with Tesseract OCR and a rule-based extraction engine",
      "Built-in sample mode so the whole pipeline demos without paid cloud services",
      "xUnit test suite and GitHub Actions CI",
    ],
    tags: ["C#", ".NET", "ASP.NET Core", "Tesseract OCR", "xUnit"],
    repo: "https://github.com/codewithuv/intellidoc-ocr-extraction",
    link: null,
  },
  {
    title: "Embedding Grounding PoC",
    year: 2026,
    category: "AI / ML",
    description:
      "Validates LLM extractions: embeds each extracted value and its OCR context, scores them with cosine similarity, and blends the result with model confidence into a single ExtractionScore.",
    tags: ["C#", ".NET 8", "Embeddings", "Ollama", "Azure OpenAI"],
    repo: "https://github.com/codewithuv/embedding-grounding-poc",
    link: null,
  },
  {
    title: "Secure File Sharing API",
    year: 2025,
    category: "Backend",
    description:
      "A Django REST platform with ops and client roles: JWT auth, email verification, restricted uploads and encrypted one-time download URLs.",
    tags: ["Python", "Django REST", "JWT", "RBAC"],
    repo: "https://github.com/codewithuv/Secure_Filesharing",
    link: null,
  },
  {
    title: "Employee Management System",
    year: 2025,
    category: "Full-Stack",
    description:
      "Angular 17 standalone components with reactive-form validation on top of an ASP.NET Core Web API with input sanitisation and XSS filtering.",
    tags: ["Angular", "TypeScript", "ASP.NET Core", "C#"],
    repo: "https://github.com/codewithuv/EmployeeManagementSystem-",
    link: null,
  },
  {
    title: "Production-Ready Node Backend",
    year: 2025,
    category: "Backend",
    description:
      "An Express + MongoDB API skeleton with JWT auth, file uploads and a layered controller/service structure, built as a reusable starting point.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
    repo: "https://github.com/codewithuv/production-ready-backend",
    link: null,
  },
  {
    title: "Diabetes Prediction Model",
    year: 2025,
    category: "AI / ML",
    description:
      "A hackathon ML model that predicts diabetes risk from health metrics, served through an interactive Streamlit app.",
    tags: ["Python", "scikit-learn", "Streamlit"],
    repo: "https://github.com/codewithuv/gfg-hackthon",
    link: "https://drive.google.com/file/d/1TJm_iKP4gQ0zQ95nI3-mJE_UYfwrV0QG/view",
  },
  {
    title: "Hotel Booking Application",
    year: 2025,
    category: "Full-Stack",
    description:
      "A desktop booking system for rooms, customers and check-ins, built with Java Swing and JDBC.",
    tags: ["Java", "Swing", "JDBC"],
    repo: "https://github.com/codewithuv/Hotel-Booking-Application",
    link: null,
  },
  {
    title: "Myntra-style Storefront",
    year: 2025,
    category: "Web",
    description:
      "A responsive fashion e-commerce front end with product browsing, filtering and a bag flow, in vanilla JavaScript.",
    tags: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/codewithuv/myntra-clone",
    link: "https://codewithuv.github.io/myntra-clone/",
  },
  {
    title: "Smart Water Management",
    year: 2025,
    category: "Web",
    description:
      "A dashboard that visualises water-usage data and surfaces alerts and insights to encourage efficient use.",
    tags: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/codewithuv/Smart-water-management-System",
    link: "https://codewithuv.github.io/Smart-water-management-System/",
  },
  {
    title: "Todo List App",
    year: 2026,
    category: "Web",
    description: "A clean, responsive task manager, deployed on Vercel.",
    tags: ["JavaScript", "CSS", "Vercel"],
    repo: "https://github.com/codewithuv/Todo-List-app-",
    link: "https://todo-list-app-seven-delta.vercel.app",
  },
  {
    title: "ML Foundations (CODSOFT)",
    year: 2023,
    category: "AI / ML",
    description:
      "Four classic ML problems end to end: Titanic survival, sales forecasting, credit-card fraud detection and Iris classification.",
    tags: ["Python", "Jupyter", "scikit-learn"],
    repo: "https://github.com/codewithuv/CODSOFT1",
    link: null,
  },
];

/* ------------------------------------------------------------------
   JOURNEY — how the work above came together (built from GitHub history).
   Add real roles/internships here as { period, title, org, description, tags }.
------------------------------------------------------------------ */
export const JOURNEY = [
  {
    period: "2026",
    title: "Distributed systems & document AI",
    description:
      "Event-driven Spring Boot microservices with Kafka and Testcontainers, a role-secured hospital platform, and an ASP.NET Core OCR service paired with embedding-based grounding for LLM extractions.",
    tags: ["Spring Boot", "Kafka", ".NET", "Embeddings"],
  },
  {
    period: "2025",
    title: "Backend engineering in depth",
    description:
      "Moved from scripts to systems: Django REST with encrypted download links, a reusable Node/Express API skeleton, Angular + ASP.NET Core, advanced Java (JDBC, JSP, Spring) and system-design study.",
    tags: ["Django", "Node.js", "ASP.NET Core", "System design"],
  },
  {
    period: "2024",
    title: "Web development & hackathons",
    description:
      "Shipped responsive front ends to Vercel and GitHub Pages, took part in the NIET GitHub Contribution Challenge and a GenAI club build event, and kept sharpening DSA.",
    tags: ["JavaScript", "Open source", "Hackathons"],
  },
  {
    period: "2023",
    title: "Foundations in Python & ML",
    description:
      "Started on GitHub with Python and machine learning: classification, regression and fraud-detection notebooks built with Pandas and scikit-learn.",
    tags: ["Python", "Pandas", "scikit-learn"],
  },
];
