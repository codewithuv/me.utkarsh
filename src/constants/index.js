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
   PROJECTS — curated from github.com/codewithuv (course exercises,
   forks and duplicate repos are left out on purpose).
   • category:   drives the filter tabs on the site
   • featured:   true → large case-study card at the top
   • highlights: 2–4 short bullets (shown on featured cards)
   • link:       live demo URL, or null
------------------------------------------------------------------ */
export const PROJECTS = [
  /* ---------- Featured ---------- */
  {
    title: "Meridian — Hospital Management System",
    year: 2026,
    category: "Full-Stack",
    featured: true,
    description:
      "A full-stack hospital operations console: patient registry, appointment booking, a live bed board and billing, with a Spring Boot 3 REST API and a React 18 front end. Runs out of the box with seeded demo data.",
    highlights: [
      "JWT login with Admin / Doctor / Receptionist / Nurse roles enforced in the API (@PreAuthorize) and the UI",
      "Double-booking prevented twice — taken slots disabled in the UI, plus an interval-overlap check inside the booking transaction",
      "Optimistic locking (@Version) so two staff can never assign the same bed",
      "Live dashboard: patients, today's appointments, occupancy % and weekly revenue",
    ],
    tags: ["Java 17", "Spring Boot 3", "React 18", "Vite", "JWT", "Docker"],
    repo: "https://github.com/codewithuv/Hospital-management-system",
    link: null,
  },
  {
    title: "E-Commerce Backend Microservices",
    year: 2026,
    category: "Backend",
    featured: true,
    description:
      "An event-driven e-commerce backend split into independently deployable Spring Boot services that talk over Kafka, each owning its own PostgreSQL database.",
    highlights: [
      "Integration tests run against real Postgres & Kafka containers via Testcontainers",
      "GitHub Actions CI: mvn verify on every PR, Docker image builds on main",
      "Multi-module Maven build with per-service Dockerfiles",
    ],
    tags: ["Java 17", "Spring Boot", "Kafka", "PostgreSQL", "Testcontainers", "Docker"],
    repo: "https://github.com/codewithuv/E-Commerce-Backend-Microservices-",
    link: null,
  },
  {
    title: "IntelliDoc — OCR & Document Extraction",
    year: 2026,
    category: "AI / ML",
    featured: true,
    description:
      "An intelligent document-processing service: upload an image or PDF of an invoice, receipt or bill and get structured fields back — invoice number, dates, vendor, totals, taxes, GSTIN and PAN.",
    highlights: [
      "ASP.NET Core Minimal API with Tesseract OCR and a rule-based extraction engine",
      "Built-in sample mode so the whole pipeline demos without paid cloud services",
      "12 xUnit tests and GitHub Actions CI",
    ],
    tags: ["C#", ".NET 10", "ASP.NET Core", "Tesseract OCR", "xUnit"],
    repo: "https://github.com/codewithuv/intellidoc-ocr-extraction",
    link: null,
  },

  /* ---------- Backend & architecture ---------- */
  {
    title: "Embedding Grounding PoC",
    year: 2026,
    category: "AI / ML",
    description:
      "Checks whether each value an LLM extracted from a document is actually supported by the OCR text: embeds value and context, scores them with cosine similarity, and blends that with model confidence into a single ExtractionScore.",
    tags: ["C#", ".NET 8", "Embeddings", "Ollama", "Azure OpenAI"],
    repo: "https://github.com/codewithuv/embedding-grounding-poc",
    link: null,
  },
  {
    title: "Centralized Logging — System Design",
    year: 2025,
    category: "Architecture",
    description:
      "High- to low-level design for a multi-tenant logging platform handling 100k–1M events/sec: shippers → Kafka → stream processing → OpenSearch hot/warm tiers → S3 archive, with RBAC, PII redaction and alerting.",
    tags: ["System design", "Kafka", "OpenSearch", "Loki", "S3"],
    repo: "https://github.com/codewithuv/System_Design_repo",
    link: null,
  },
  {
    title: "Secure File Sharing API",
    year: 2025,
    category: "Backend",
    description:
      "A Django REST platform with ops and client roles: JWT auth, email verification, upload restrictions (.pptx/.docx/.xlsx) and encrypted one-time download URLs signed with itsdangerous.",
    tags: ["Python", "Django REST", "JWT", "RBAC"],
    repo: "https://github.com/codewithuv/Secure_Filesharing",
    link: null,
  },
  {
    title: "Production-Ready Node Backend",
    year: 2025,
    category: "Backend",
    description:
      "An Express + MongoDB Atlas API foundation with JWT auth, file uploads and a layered controller/service structure, built as a reusable starting point for new services.",
    tags: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    repo: "https://github.com/codewithuv/production-ready-backend",
    link: null,
  },
  {
    title: "Employee Management System",
    year: 2025,
    category: "Full-Stack",
    description:
      "Angular 17 standalone components with reactive-form validation on an ASP.NET Core Web API that sanitises input and filters XSS before persisting records.",
    tags: ["Angular", "TypeScript", "ASP.NET Core", "C#"],
    repo: "https://github.com/codewithuv/EmployeeManagementSystem-",
    link: null,
  },
  {
    title: "Travel & Hotel Booking Desktop App",
    year: 2025,
    category: "Full-Stack",
    description:
      "A Java Swing desktop app for browsing destinations, booking tour packages and hotels, viewing booking details and paying by QR — backed by MySQL over JDBC, with login and password recovery.",
    tags: ["Java", "Swing", "JDBC", "MySQL"],
    repo: "https://github.com/codewithuv/Hotel-Booking-Application",
    link: null,
  },
  {
    title: "DSA in Java — LeetCode",
    year: 2025,
    category: "Architecture",
    description:
      "Ongoing LeetCode practice in Java and Python, one folder per problem number, focused on clear, optimised solutions.",
    tags: ["Java", "Python", "Algorithms"],
    repo: "https://github.com/codewithuv/Data-Structures-and-algorithms",
    link: "https://leetcode.com/u/codeuv10/",
  },

  /* ---------- AI / ML ---------- */
  {
    title: "Diabetes Prediction — GFG Hackathon",
    year: 2024,
    category: "AI / ML",
    description:
      "Led team 2AMcoder to build a Streamlit app that predicts diabetes risk from health metrics with a logistic-regression model. No user data is stored.",
    tags: ["Python", "scikit-learn", "Streamlit", "Pandas"],
    repo: "https://github.com/codewithuv/gfg-hackthon",
    link: "https://drive.google.com/file/d/1TJm_iKP4gQ0zQ95nI3-mJE_UYfwrV0QG/view",
  },
  {
    title: "Loan Approval Prediction",
    year: 2024,
    category: "AI / ML",
    description:
      "A loan-approval classifier, first built for the ABES Hack-o-verse hackathon with a web front end, then packaged as a deployable model notebook.",
    tags: ["Python", "scikit-learn", "Jupyter"],
    repo: "https://github.com/codewithuv/ML-projects",
    link: null,
  },
  {
    title: "Cancer Prediction",
    year: 2024,
    category: "AI / ML",
    description: "A supervised-learning notebook that classifies tumours from diagnostic features.",
    tags: ["Python", "scikit-learn", "Jupyter"],
    repo: "https://github.com/codewithuv/cancer-prediction",
    link: null,
  },
  {
    title: "CodSoft ML Internship Tasks",
    year: 2023,
    category: "AI / ML",
    description:
      "Four end-to-end ML tasks: Titanic survival, sales forecasting, Iris classification and credit-card fraud detection with class-imbalance handling.",
    tags: ["Python", "Pandas", "scikit-learn"],
    repo: "https://github.com/codewithuv?tab=repositories&q=CODSOFT",
    link: null,
  },

  /* ---------- Web ---------- */
  {
    title: "Smart Water Management System",
    year: 2024,
    category: "Web",
    description:
      "An interactive dashboard with real-time water-level visualisation, usage charts, overflow / low-level alerts and conservation tips.",
    tags: ["JavaScript", "Chart.js", "HTML", "CSS"],
    repo: "https://github.com/codewithuv/Smart-water-management-System",
    link: "https://codewithuv.github.io/Smart-water-management-System/",
  },
  {
    title: "JavaScript Mini-Apps",
    year: 2025,
    category: "Web",
    description:
      "A series of vanilla-JS projects built while learning advanced JavaScript, including a Guess-the-Number game and a Keyboard Checker.",
    tags: ["JavaScript", "ES6+", "Vercel"],
    repo: "https://github.com/codewithuv/javascript-",
    link: "https://javascript-kappa-lilac.vercel.app",
  },
  {
    title: "Todo List App",
    year: 2026,
    category: "Web",
    description:
      "A responsive to-do app with selectable themes, live date and time, and localStorage persistence.",
    tags: ["JavaScript", "CSS", "localStorage", "Vercel"],
    repo: "https://github.com/codewithuv/Todo-List-app-",
    link: "https://todo-list-app-seven-delta.vercel.app",
  },
  {
    title: "Travelo",
    year: 2024,
    category: "Web",
    description: "A travel-booking website built on Django with an admin panel for managing content.",
    tags: ["Python", "Django", "HTML", "CSS"],
    repo: "https://github.com/codewithuv/travelo",
    link: null,
  },
];

/* ------------------------------------------------------------------
   JOURNEY — built from GitHub history. Add jobs as
   { period, title, org, description, tags }.
------------------------------------------------------------------ */
export const JOURNEY = [
  {
    period: "2026",
    title: "Distributed systems & document AI",
    description:
      "Event-driven Spring Boot microservices with Kafka and Testcontainers, a role-secured hospital platform with optimistic locking, and an ASP.NET Core OCR service paired with embedding-based grounding for LLM extractions.",
    tags: ["Spring Boot", "Kafka", ".NET", "Embeddings"],
  },
  {
    period: "2025",
    title: "Backend engineering & system design",
    description:
      "Django REST with encrypted download links, a reusable Node/Express API foundation, Angular + ASP.NET Core, advanced Java (JDBC, JSP, Servlets, Spring), a centralized-logging system design, and daily DSA practice in Java.",
    tags: ["Django", "Node.js", "ASP.NET Core", "System design"],
  },
  {
    period: "2024",
    title: "Hackathons & open source",
    description:
      "Led team 2AMcoder at the GeeksforGeeks hackathon (diabetes prediction), built a loan-approval model at ABES Hack-o-verse, took part in the NIET GitHub Contribution Challenge and the GenAI club's WebWeave event, and shipped web projects to Vercel and GitHub Pages.",
    tags: ["Hackathons", "ML", "Open source", "JavaScript"],
  },
  {
    period: "2023",
    title: "Machine Learning Intern",
    org: "CodSoft",
    description:
      "Virtual internship: delivered four ML tasks end to end — Titanic survival, sales prediction, Iris classification and credit-card fraud detection — covering preprocessing, feature engineering, model selection and evaluation.",
    tags: ["Python", "Pandas", "scikit-learn"],
  },
];
