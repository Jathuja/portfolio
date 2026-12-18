import { SkillCategoryGroup, Skills } from "@/lib/types";

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: "01",
    key: "languages",
    title: "Programming Languages",
    tagline: "Core programming languages for backend, full-stack, mobile, and systems development",
    skills: [
      { name: "Python", descriptor: "FastAPI backend services, Pydantic validation & AI systems", highlighted: true },
      { name: "Java", descriptor: "Java 17/21, Spring Boot microservices & Java NIO networking", highlighted: true },
      { name: "TypeScript", descriptor: "Typed React web apps, React Native mobile apps & APIs", highlighted: true },
      { name: "JavaScript", descriptor: "Modern web client development and interactive UIs" },
      { name: "SQL", descriptor: "Relational schemas, queries, and versioned migrations", highlighted: true },
      { name: "Dart", descriptor: "Cross-platform mobile development with Flutter", highlighted: true },
      { name: "C/C++", descriptor: "Systems programming fundamentals & algorithmic problem solving" },
      { name: "PHP", descriptor: "Server-side web development" },
    ],
  },
  {
    id: "02",
    key: "backend",
    title: "Backend Development & APIs",
    tagline: "REST APIs, authentication, real-time WebSockets, and NIO network services",
    skills: [
      { name: "Spring Boot", descriptor: "Microservices, fee estimation, and RESTful backend APIs", highlighted: true },
      { name: "Spring Security", descriptor: "Role-protected endpoints and JWT/OAuth2 resource security", highlighted: true },
      { name: "Spring JDBC", descriptor: "Relational SQL queries and data access in Spring Boot", highlighted: true },
      { name: "Spring Data JPA", descriptor: "ORM repositories and entity persistence", highlighted: true },
      { name: "FastAPI", descriptor: "Async Python REST & WebSocket APIs with OpenAPI schemas", highlighted: true },
      { name: "Pydantic", descriptor: "Strict request/response validation and typed schemas" },
      { name: "REST APIs", descriptor: "API design, endpoint contracts, and client integration", highlighted: true },
      { name: "JWT & OAuth 2.0/OIDC", descriptor: "Rotating refresh cookies, PKCE OAuth2, and token security", highlighted: true },
      { name: "WebSockets", descriptor: "Ticket-authenticated real-time notifications and updates" },
      { name: "Java NIO", descriptor: "Non-blocking DatagramChannel, Selector, and UDP LAN discovery" },
    ],
  },
  {
    id: "03",
    key: "frontend",
    title: "Frontend & Mobile",
    tagline: "Responsive web interfaces and cross-platform mobile applications",
    skills: [
      { name: "React", descriptor: "Component-based web interfaces and SPAs", highlighted: true },
      { name: "React 19", descriptor: "Modern React web client architecture with TypeScript", highlighted: true },
      { name: "React Native", descriptor: "Mobile apps with React Navigation, Redux Toolkit & deep linking", highlighted: true },
      { name: "Flutter", descriptor: "Cross-platform mobile UIs with Provider and encrypted token storage", highlighted: true },
      { name: "Tailwind CSS", descriptor: "Utility-first design systems and responsive layouts", highlighted: true },
      { name: "Material UI", descriptor: "Accessible React UI components and theming" },
      { name: "Vite", descriptor: "Fast frontend bundling and TypeScript dev tooling" },
      { name: "React Router", descriptor: "Client-side routing for React applications" },
      { name: "HTML5 & CSS3", descriptor: "Semantic markup and modern layout standards" },
      { name: "Provider", descriptor: "State management pattern for Flutter mobile applications" },
      { name: "Streamlit", descriptor: "Interactive Python dashboards for AI evaluation & inspection" },
    ],
  },
  {
    id: "04",
    key: "databases",
    title: "Databases & Storage",
    tagline: "Relational, NoSQL, embedded, cloud, and vector data stores",
    skills: [
      { name: "PostgreSQL", descriptor: "Relational schemas, pricing rules, and Flyway migrations", highlighted: true },
      { name: "MongoDB", descriptor: "Replica-set document storage for tasks, projects, and auth", highlighted: true },
      { name: "SQLite", descriptor: "Transactional local-first storage for atomic AI memory claims", highlighted: true },
      { name: "MySQL", descriptor: "Relational database management and SQL querying" },
      { name: "MS SQL Server", descriptor: "Relational database schemas and SQL queries" },
      { name: "Supabase", descriptor: "Managed PostgreSQL and cloud media storage", highlighted: true },
      { name: "ChromaDB", descriptor: "Vector database for semantic search and RAG fallback", highlighted: true },
    ],
  },
  {
    id: "05",
    key: "tools",
    title: "Architecture, DevOps & Tools",
    tagline: "Microservices infrastructure, containerisation, build pipelines, and tooling",
    skills: [
      { name: "Microservices", descriptor: "Multi-service systems with Spring Cloud Gateway, Keycloak, Kafka & gRPC", highlighted: true },
      { name: "Docker & Docker Compose", descriptor: "Multi-container local environments and Nginx serving", highlighted: true },
      { name: "Maven", descriptor: "Java build automation and Failsafe/Surefire verification" },
      { name: "Flyway", descriptor: "Versioned PostgreSQL schema migrations" },
      { name: "Git & GitHub Actions", descriptor: "Version control and automated CI verification workflows", highlighted: true },
      { name: "Nginx", descriptor: "Reverse proxy and static frontend serving" },
      { name: "Postman", descriptor: "API endpoint testing and request validation" },
      { name: "Android Studio", descriptor: "Mobile emulator tooling and Android builds" },
    ],
  },
  {
    id: "06",
    key: "testing",
    title: "Testing & Engineering Practices",
    tagline: "Automated unit, integration, and end-to-end verification practices",
    skills: [
      { name: "JUnit 5 & Mockito", descriptor: "Java unit/integration tests and mocked service verification", highlighted: true },
      { name: "TestNG & Testcontainers", descriptor: "Controller/service test suites and real database containers", highlighted: true },
      { name: "Pytest", descriptor: "Comprehensive Python API, persistence, and AI evaluation tests", highlighted: true },
      { name: "Vitest & Playwright", descriptor: "Frontend unit testing and end-to-end browser verification" },
      { name: "Jest & Testing Library", descriptor: "Automated React Native component, slice, and navigation tests", highlighted: true },
      { name: "OOP & Agile Development", descriptor: "Maintainable object-oriented design and iterative delivery" },
    ],
  },
  {
    id: "07",
    key: "ai",
    title: "AI & LLM Technologies",
    tagline: "Evidence-grounded retrieval pipelines, intent detection, and local LLMs",
    skills: [
      { name: "LangChain", descriptor: "LLM orchestration, intent detection, and prompt chaining", highlighted: true },
      { name: "RAG & Vector Retrieval", descriptor: "Retrieval-augmented generation and evidence-ranked querying", highlighted: true },
      { name: "Groq", descriptor: "Low-latency hosted LLM inference for conversational assistants" },
      { name: "Ollama & Qwen", descriptor: "Local-first LLM hosting and grounded Q&A synthesis", highlighted: true },
    ],
  },
];

// Flat skills representation for quick lookups & backward compatibility
const getSkillsByKey = (key: string): string[] => {
  const cat = skillCategories.find((c) => c.key === key);
  return cat ? cat.skills.map((s) => s.name) : [];
};

export const skills: Skills = {
  languages: getSkillsByKey("languages"),
  frontend: getSkillsByKey("frontend"),
  backend: getSkillsByKey("backend"),
  databases: getSkillsByKey("databases"),
  cloud: getSkillsByKey("ai"),
  tools: getSkillsByKey("tools"),
  softSkills: ["Unit & Integration Testing", "Object-Oriented Programming", "Agile Development"],
};
