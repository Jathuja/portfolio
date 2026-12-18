import { TimelineItem } from "@/lib/types";

export const timelineData: TimelineItem[] = [
  // ─── LEADERSHIP / EXTRA-CURRICULAR ────────────────────────────────────────────
  {
    id: "leadership-panel",
    category: "experience",
    date: "Leadership",
    title: "Company Panel Coordinator",
    subtitle: "UTE CAT Flagship Fair",
    description:
      "Coordinated company-panel communication, stakeholder engagement and event arrangements.",
    tags: ["Leadership", "Stakeholder Engagement", "Event Coordination"],
    highlight: false,
  },

  // ─── PROJECTS ────────────────────────────────────────────────────────────────
  {
    id: "project-zentro",
    category: "milestone",
    date: "2026",
    title: "Zentro — Parcel Delivery Microservices Platform",
    subtitle: "Group Project · Parcel & Pricing Microservice",
    description:
      "Contributed to the Parcel & Pricing microservice covering fee estimation, delivery-zone REST endpoints, BigDecimal calculations, PostgreSQL/Flyway migrations, and JUnit 5/Mockito/Testcontainers tests.",
    tags: ["Java 21", "Spring Boot 3", "PostgreSQL", "Flyway", "JUnit 5"],
    link: {
      label: "Live Demo",
      url: "https://zentro.jeyakumaranpiratheepan120.workers.dev/",
    },
    highlight: true,
  },
  {
    id: "project-scoreline",
    category: "milestone",
    date: "2026",
    title: "Scoreline — Sports Discovery App",
    subtitle: "IN3210 Academic Project · React Native & TypeScript",
    description:
      "Built a React Native CLI sports-discovery app with DummyJSON Keychain authentication, TheSportsDB search and detail screens, Redux Toolkit state, persisted favourites, dark mode, and scoreline:// deep linking.",
    tags: ["React Native", "TypeScript", "Redux Toolkit", "Deep Linking", "Jest"],
    link: {
      label: "GitHub",
      url: "https://github.com/Jathuja/scoreline-sports-discovery",
    },
    highlight: true,
  },
  {
    id: "project-moranet",
    category: "milestone",
    date: "2026",
    title: "MoraNET — Campus Networking System (UDP Discovery)",
    subtitle: "Team Project · Member 3 – UDP Discovery",
    description:
      "Owned the campusnet.server.discovery and campusnet.client.discovery packages in a Java 17 NIO networking system, implementing DatagramChannel/Selector broadcast discovery, protocol validation, rate limiting, and unit/integration tests.",
    tags: ["Java 17", "Java NIO", "DatagramChannel", "Selector", "JUnit 5"],
    link: {
      label: "GitHub",
      url: "https://github.com/ashmax77/MoraNET",
    },
    highlight: true,
  },
  {
    id: "project-recallguard",
    category: "milestone",
    date: "2026",
    title: "RecallGuard — AI Memory Reliability System",
    subtitle: "Personal Project · Python, FastAPI & Local LLM",
    description:
      "Built a local-first AI memory firewall storing typed atomic claims with source quotations, temporal validity, conflict detection, evidence-ranked retrieval with safe abstention, Ollama/Qwen Q&A, and 167 Pytest functions.",
    tags: ["Python", "FastAPI", "SQLite", "Ollama", "Pytest"],
    link: {
      label: "GitHub",
      url: "https://github.com/Jathuja/recallguard",
    },
    highlight: true,
  },
  {
    id: "project-travelhub",
    category: "milestone",
    date: "2026",
    title: "TravelHub — Travel Booking & Hotel Management Platform",
    subtitle: "Group Project · Hotel Owner Workflows & AI Assistant",
    description:
      "Developed hotel-owner workflows, identity verification, notifications, review management, and a FastAPI LangChain/Groq + ChromaDB RAG travel assistant with TestNG/Mockito tests.",
    tags: ["Java", "Spring Boot", "React", "FastAPI", "LangChain", "PostgreSQL"],
    link: {
      label: "Live Demo",
      url: "https://travelhublanka.netlify.app",
    },
    highlight: true,
  },
  {
    id: "project-plannex",
    category: "milestone",
    date: "2025 – Present",
    title: "PlanNex — Cross-Platform Task & Project Management (In Progress)",
    subtitle: "Personal Project · FastAPI, React 19 & Flutter",
    description:
      "Developing connected React 19/TypeScript web and Flutter/Dart mobile clients backed by a shared FastAPI + MongoDB REST and WebSocket backend with Argon2id/JWT/PKCE OAuth2 security and Docker Compose.",
    tags: ["Python 3.13", "FastAPI", "React 19", "Flutter", "MongoDB"],
    link: {
      label: "GitHub",
      url: "https://github.com/Jathuja/task-manager",
    },
    highlight: true,
  },

  // ─── OPEN SOURCE ─────────────────────────────────────────────────────────────
  {
    id: "opensource-wso2",
    category: "milestone",
    date: "Open Source",
    title: "Open Source Contribution — WSO2 API Manager",
    subtitle: "First Open-Source Contribution",
    description:
      "Contributed to WSO2 API Manager documentation as my first open-source contribution, gaining experience navigating an enterprise open-source project and following open-source contribution workflows.",
    tags: ["Open Source", "WSO2", "Documentation"],
    highlight: false,
  },

  // ─── EDUCATION ───────────────────────────────────────────────────────────────
  {
    id: "edu-undergrad",
    category: "education",
    date: "Ongoing",
    title: "BSc (Hons) in Information Technology",
    subtitle: "University of Moratuwa, Faculty of Information Technology",
    description:
      "Information Technology undergraduate building hands-on experience in backend services, REST APIs, full-stack web and mobile applications, automated testing, and evidence-grounded AI systems.",
    tags: ["Backend Services", "Full-Stack", "Mobile Dev", "Applied AI"],
    highlight: true,
  },
  {
    id: "edu-al",
    category: "education",
    date: "Completed",
    title: "GCE Advanced Level – Non-Stream",
    subtitle: "BT/Vincent Girls' High School, Batticaloa",
    description:
      "Completed GCE Advanced Level with results ABC in Physics, Combined Mathematics, and Information & Communication Technology.",
    tags: ["Physics", "Combined Mathematics", "ICT"],
    highlight: false,
  },
];
