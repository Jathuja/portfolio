import { NowData } from "@/lib/types";

/**
 * What I'm Doing Now (/now)
 * 
 * Inspired by Derek Sivers' /now page movement.
 * A public declaration of current engineering priorities, active builds, reading list, and goals.
 * // TODO: Update regularly as your focus and projects evolve.
 */
export const nowData: NowData = {
  lastUpdated: "December 2026",
  location: "Colombo, Sri Lanka",
  statusSummary:
    "Information Technology undergraduate at the University of Moratuwa building backend services, REST APIs, full-stack web and mobile applications, and evidence-grounded AI systems.",
  quote: {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
  focusItems: [
    {
      id: "01",
      category: "building",
      title: "PlanNex & Cross-Platform Engineering",
      description:
        "Continuing development of PlanNex, a cross-platform task and project management application with connected React 19 web and Flutter mobile clients backed by FastAPI and MongoDB.",
      status: "In Progress",
      details: [
        "Hardening Argon2id/bcrypt auth, rotating HttpOnly refresh cookies, and PKCE Google OAuth 2.0/OIDC",
        "Running automated checks across Ruff, Pytest, Vitest, and Playwright end-to-end tests",
        "Expanding real-time ticket-authenticated WebSockets and deadline-alert scheduling",
      ],
      link: {
        label: "View Projects",
        url: "/projects",
      },
    },
    {
      id: "02",
      category: "learning",
      title: "Microservices, Java NIO & Reliable AI Systems",
      description:
        "Deepening practical experience across Spring Boot microservices (Zentro), low-level Java NIO networking (MoraNET), React Native mobile apps (Scoreline), and evidence-grounded AI memory (RecallGuard).",
      status: "Active Focus",
      details: [
        "Building versioned PostgreSQL schemas with Flyway, Spring JDBC, and Testcontainers",
        "Applying Java NIO DatagramChannel and Selector patterns for LAN discovery",
        "Evaluating local-first Ollama/Qwen retrieval with temporal validity and abstention",
      ],
    },
    {
      id: "03",
      category: "reading",
      title: "Engineering Literature & Architecture Monographs",
      description:
        "Studying systems engineering fundamentals to strengthen architectural intuition across distributed services and databases.",
      status: "Current Reading List",
      details: [
        "Designing Data-Intensive Applications by Martin Kleppmann",
        "A Philosophy of Software Design by John Ousterhout",
        "Database Internals: A Deep Dive by Alex Petrov",
      ],
    },
    {
      id: "04",
      category: "seeking",
      title: "Software Engineer Intern Opportunities",
      description:
        "Actively seeking Software Engineer Intern roles where I can contribute to backend services, REST APIs, full-stack web or mobile applications, and automated testing.",
      status: "Open to Inquiries",
      details: [
        "Available for technical interviews and pair-programming assessments",
        "Experienced in Java/Spring Boot, Python/FastAPI, React/TypeScript, and React Native/Flutter",
      ],
      link: {
        label: "Get in Touch",
        url: "/contact",
      },
    },
  ],
};
