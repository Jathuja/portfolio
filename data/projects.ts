import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "zentro",
    title: "Zentro",
    tagline: "Parcel Delivery Microservices Platform",
    description:
      "Zentro is a multi-service parcel delivery platform developed as a group project covering booking, fee estimation, dispatcher operations, courier assignment, live tracking, notifications, and merchant integrations. My individual contribution focused on the Parcel & Pricing microservice.",
    stack: [
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "Spring JDBC",
      "PostgreSQL",
      "Flyway",
      "JUnit 5",
      "Mockito",
      "Testcontainers",
    ],
    featured: true,
    year: "2026",
    role: "Group Project · Parcel & Pricing Microservice",
    problem:
      "Zentro is a group-developed parcel delivery microservices platform integrating React, Keycloak, Apache Kafka, gRPC, Docker, and Kubernetes across multiple services. My individual responsibility was engineering the Parcel & Pricing service (S2) to deliver accurate, role-protected fee estimation and delivery-zone rules.",
    features: [
      "My Contribution — Parcel & Pricing Microservice: Implemented fee-estimation and delivery-zone REST endpoints with dispatcher-managed pricing rules and itemised delivery-cost breakdowns.",
      "Precision Pricing Engine: Developed BigDecimal-based calculations for actual and volumetric weight, cross-zone charges, express surcharges, and delivery estimates with input validation and role-protected APIs.",
      "Database & Migrations: Added PostgreSQL pricing schemas, Spring JDBC data access, and versioned Flyway migrations.",
      "Automated Verification: Authored JUnit 5, Mockito, Testcontainers, and Spring Security tests covering pricing edge cases, business rules, and endpoint authorisation.",
      "Wider Team Architecture Integration: Operated within the group architecture powered by Spring Cloud Gateway, Keycloak/JWT access control, Kafka event messaging, gRPC service-to-service calls, and Server-Sent Events (SSE) for live tracking.",
    ],
    challenge:
      "Ensuring deterministic financial and weight calculations while validating pricing rules and role-based endpoint authorisation across an isolated microservice connected to external gateway, identity, and messaging systems.",
    solution:
      "Isolated pricing domain logic with strict BigDecimal arithmetic and explicit validation guards, backed by Spring JDBC queries, Flyway-versioned PostgreSQL schemas, and comprehensive JUnit 5, Mockito, and Testcontainers integration tests.",
    architectureNotes:
      "Individual focus: Java 21, Spring Boot 3, Spring Security, Spring JDBC, PostgreSQL, Flyway, JUnit 5, Mockito, and Testcontainers in the Parcel & Pricing service. Team stack across other services includes React, TypeScript, Spring Cloud Gateway, Keycloak, Apache Kafka, gRPC, Docker, and Kubernetes.",
    links: {
      demo: "https://zentro.jeyakumaranpiratheepan120.workers.dev/",
      github: "https://github.com/pirathee587/Zentro",
    },
    liveUrl: "https://zentro.jeyakumaranpiratheepan120.workers.dev/",
    githubUrl: "https://github.com/pirathee587/Zentro",
    status: "Completed",
    metrics: [
      { label: "Ownership", value: "Group · Parcel & Pricing" },
      { label: "Calculations", value: "BigDecimal Engine" },
      { label: "Persistence", value: "PostgreSQL / Flyway" },
      { label: "Testing", value: "JUnit 5 / Testcontainers" },
    ],
  },
  {
    slug: "plannex",
    title: "PlanNex",
    tagline: "Cross-Platform Task & Project Management Application",
    description:
      "PlanNex is a personal full-stack task and project management application in active development, connecting React 19 web and Flutter mobile clients to a shared FastAPI REST and WebSocket backend with MongoDB persistence.",
    stack: [
      "Python 3.13",
      "FastAPI",
      "Pydantic v2",
      "MongoDB",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Material UI",
      "Flutter",
      "Dart",
      "Docker Compose",
    ],
    featured: true,
    year: "2025–2026",
    role: "Personal Project · In Progress",
    problem:
      "PlanNex is an ongoing personal full-stack and cross-platform application designed to unify task and project management across web and mobile clients using a single FastAPI REST and WebSocket backend with MongoDB persistence.",
    features: [
      "Project & Task Workflows: Implemented drag-and-drop Kanban boards, milestone tracking, calendar views, progress reporting, and real-time notifications.",
      "Authentication & Account Security: Hardened with Argon2id/bcrypt password verification, short-lived JWT access tokens, rotating HttpOnly refresh cookies, and PKCE-based Google OAuth 2.0/OIDC authentication.",
      "Realtime & Reliability Workflows: Built email verification and password-recovery flows, ticket-authenticated WebSockets, deadline-alert scheduling, Pydantic validation, and secure avatar-upload handling.",
      "React 19 Web Client: Built with Vite, React Router, Material UI, and Tailwind CSS; implemented in-memory access-token handling, coordinated refresh, and cross-tab session synchronisation.",
      "Flutter Mobile Client: Developed with Dart, Provider state management, encrypted local token storage, authenticated API calls, auto-login, derived task views (overdue, upcoming, today's tasks), and calendar views.",
      "Containerisation & Automated Checks: Configured Docker Compose for MongoDB replica-set operation, Mailpit, FastAPI backend, and Nginx-served frontend; verified with Ruff, Pytest, Vitest, lint/build checks, and Playwright E2E tests.",
    ],
    challenge:
      "Supporting secure browser session management alongside mobile token persistence on a shared FastAPI backend while keeping real-time WebSocket updates and cross-tab refresh flows reliable.",
    solution:
      "Paired short-lived in-memory JWTs and rotating HttpOnly refresh cookies with cross-tab coordination on the React web client, encrypted local token storage on Flutter, and ticket-authenticated WebSockets over a shared FastAPI + MongoDB replica-set backend.",
    architectureNotes:
      "Python 3.13, FastAPI, Pydantic v2, and MongoDB (replica set) power the shared REST and WebSocket backend; React 19/TypeScript (Vite, React Router, Material UI, Tailwind CSS) serves the web client via Nginx; Flutter/Dart with Provider powers mobile; orchestrated via Docker Compose with Mailpit for local email verification.",
    links: {
      github: "https://github.com/Jathuja/task-manager",
    },
    githubUrl: "https://github.com/Jathuja/task-manager",
    status: "In Progress",
    metrics: [
      { label: "Ownership", value: "Personal Project" },
      { label: "Auth", value: "JWT + PKCE OAuth2" },
      { label: "Clients", value: "React 19 + Flutter" },
      { label: "Checks", value: "Pytest / Vitest / E2E" },
    ],
  },
  {
    slug: "travelhub",
    title: "TravelHub",
    tagline: "Travel Booking & Hotel Management Platform",
    description:
      "TravelHub is a multi-role travel booking and hotel management platform built as a university group project connecting tourists, travel agencies, hotel owners, and administrators. My individual contributions covered hotel-owner workflows, identity verification, notifications/reviews, and the Python AI travel assistant.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangChain",
      "Groq",
      "ChromaDB",
      "TestNG",
      "Mockito",
    ],
    featured: true,
    year: "2026",
    role: "Group Project · Hotel Owner Workflows & AI Assistant",
    problem:
      "TravelHub is a collaborative multi-role travel platform integrating Spring Boot REST APIs, React/TypeScript interfaces, and a Python AI assistant. My individual contributions focused on the hotel-owner and administration workflows alongside the FastAPI/LangChain travel assistant.",
    features: [
      "Hotel-Owner Workflows: Developed hotel, room, and amenity management, owner dashboards with occupancy and rating analytics, profile updates, and Supabase Storage image uploads with approval-state handling and validation.",
      "Verification, Notifications & Reviews: Implemented identity-verification workflows, notifications, and review-management components for hotel-owner operations and administration.",
      "AI Travel Assistant: Built a FastAPI service combining LangChain/Groq intent detection and live hotel/package queries with ChromaDB retrieval-augmented fallback (RAG) and real-time USD/LKR currency conversion.",
      "Automated Testing: Added TestNG and Mockito tests covering hotel, room, amenity, notification, review, and chatbot validation and error scenarios.",
      "Cloud Deployment: Deployed frontend on Netlify, backend services on AWS EC2 with Docker and Nginx, and media/database infrastructure on Supabase.",
    ],
    challenge:
      "Integrating Java Spring Boot transactional APIs with a Python FastAPI AI assistant while maintaining consistent live query results, approval-state validation, and retrieval-augmented fallback.",
    solution:
      "Built a hybrid intent-detection and RAG pipeline in FastAPI using LangChain, Groq, and ChromaDB backed by Spring Boot REST endpoints and verified with TestNG/Mockito validation and error-path tests.",
    architectureNotes:
      "Spring Boot and Spring Security handle core REST APIs and role-based access control over PostgreSQL (Supabase); FastAPI hosts the LangChain/Groq/ChromaDB AI travel assistant; React/TypeScript serves the frontend on Netlify with AWS EC2, Docker, and Nginx hosting the backend.",
    links: {
      demo: "https://travelhublanka.netlify.app",
      github: "https://github.com/pirathee587/travelhub",
    },
    liveUrl: "https://travelhublanka.netlify.app",
    githubUrl: "https://github.com/pirathee587/travelhub",
    status: "Completed",
    metrics: [
      { label: "Ownership", value: "Group · Owner & AI" },
      { label: "AI Pipeline", value: "LangChain / Groq / RAG" },
      { label: "Testing", value: "TestNG / Mockito" },
      { label: "Hosting", value: "Netlify / AWS EC2" },
    ],
  },
  {
    slug: "recallguard",
    title: "RecallGuard",
    tagline: "AI Memory Reliability System",
    description:
      "RecallGuard is a personal local-first AI memory reliability system that stores information as typed, atomic claims with verbatim source quotations, confidence scores, explicit temporal validity, conflict resolution, and evidence-grounded retrieval.",
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "Streamlit",
      "Ollama",
      "Qwen",
      "Pytest",
    ],
    featured: true,
    year: "2026",
    role: "Personal Project · AI Systems & Backend",
    problem:
      "Standard vector and keyword memory stores frequently retrieve expired facts or conflicting multi-session instructions as current truth. RecallGuard acts as a local-first memory reliability firewall that preserves temporal bounds, verbatim proof quotes, and conflict audit trails.",
    features: [
      "Typed Atomic Claims: Stores memories as structured (Subject, Predicate, Object) claims with verbatim source quotations, confidence scores, and explicit temporal validity.",
      "Conflict Detection & Supersession: Implemented transactional SQLite persistence, deterministic conflict detection, review/approval workflows, and atomic supersession without silently overwriting prior claims.",
      "Evidence-Ranked Retrieval & Abstention: Excludes expired and superseded claims, surfaces supporting source evidence citations, and safely abstains when valid evidence is unavailable.",
      "FastAPI & Local LLM Integration: Exposed FastAPI retrieval, health, and question-answering endpoints (/health, /v1/memories/retrieve, /v1/ask) integrated with a locally hosted Ollama/Qwen model and a Streamlit inspection dashboard.",
      "Reliability Evaluation & Testing: Added synthetic reliability evaluations and authored 167 Pytest test functions across API, persistence, retrieval, memory, conflict-resolution, and evaluation modules.",
    ],
    challenge:
      "Preventing LLM hallucinations on stale or contradictory episodic memory without relying on cloud APIs or losing historical auditability when facts change over time.",
    solution:
      "Designed a deterministic temporal claim lifecycle (active, superseded, needs_review) in transactional SQLite paired with quote verification, evidence-ranked filtering, safe abstention, and local Ollama/Qwen synthesis.",
    architectureNotes:
      "Python backend with Pydantic schemas, transactional SQLite persistence, FastAPI integration API (bound to localhost), local Ollama (qwen3.5:0.8b) client, and a multi-tab Streamlit Reliability Lab dashboard; verified by 167 Pytest tests.",
    links: {
      github: "https://github.com/Jathuja/recallguard",
    },
    githubUrl: "https://github.com/Jathuja/recallguard",
    status: "Completed",
    metrics: [
      { label: "Ownership", value: "Personal Project" },
      { label: "Test Suite", value: "167 Pytest Functions" },
      { label: "Local LLM", value: "Ollama / Qwen" },
      { label: "Persistence", value: "SQLite / Pydantic" },
    ],
  },
  {
    slug: "moranet",
    title: "MoraNET",
    tagline: "Campus Networking System — Member 3: UDP Discovery",
    description:
      "MoraNET (CampusNet NIO) is a team-built Java 17 and Java NIO multi-service campus networking system combining TCP chat, token-authorised file transfer, UDP LAN discovery, and a console client. My individual role was Member 3 – UDP Discovery, owning the campusnet.server.discovery and campusnet.client.discovery packages.",
    stack: [
      "Java 17",
      "Java NIO",
      "DatagramChannel",
      "Selector",
      "InetSocketAddress",
      "NetworkInterface",
      "UDP",
      "TCP/IP",
      "Maven",
      "JUnit 5",
    ],
    featured: true,
    year: "2026",
    role: "Team Project · Member 3 – UDP Discovery",
    problem:
      "In a multi-module Java NIO campus networking platform where other team members built the TCP chat server, file-transfer service, console client, and authentication/token services, clients needed an automatic LAN discovery mechanism to locate the server without hard-coding its IP address.",
    features: [
      "Owned Packages (Member 3): Designed and implemented DiscoveryService (campusnet.server.discovery) and DiscoveryClient (campusnet.client.discovery).",
      "Request/Reply Protocol: Implemented the DISCOVER campusnet/1 request and unicast SERVER <chatPort> <filePort> response contract with exact protocol text and 512-byte payload limit validation.",
      "Multi-Interface Broadcast & Host Resolution: Sends IPv4 global broadcast (255.255.255.255) and per-interface directed broadcasts via NetworkInterface enumeration with 127.0.0.1 loopback fallback, deriving the server host dynamically from the reply datagram source address.",
      "Non-Blocking Retry & Timeout Control: Used DatagramChannel and Selector on the client for non-blocking waiting with deadline-based retries (up to three 1-second attempts bounded by caller timeout).",
      "Server Receive Loop, Shutdown & Rate Limiting: Implemented a DatagramChannel receive loop returning configured chat/file ports, idempotent lifecycle shutdown, and per-source rate limiting (10 replies/sec with expired-entry cleanup and capped address map).",
      "Unit & Integration Testing: Added DiscoveryServiceTest, DiscoveryServiceIT, DiscoveryClientTest, and DiscoveryClientIT covering parsing, invalid ports, malformed/oversized datagrams, retry/timeout bounds, shutdown, rate limiting, and host extraction.",
    ],
    challenge:
      "Delivering reliable, bounded-latency LAN server discovery across heterogeneous network interfaces while protecting the UDP listener against malformed datagrams, oversized packets, and reply floods—and keeping strict module boundaries with team-owned services.",
    solution:
      "Used non-blocking DatagramChannel + Selector deadline loops on DiscoveryClient with NetworkInterface-derived broadcast targets, and a 513-byte oversized-packet detection buffer, synchronized bounded rate-limiter, and clean channel-close shutdown on DiscoveryService.",
    architectureNotes:
      "My individual contribution covers exclusively campusnet.server.discovery (DiscoveryService) and campusnet.client.discovery (DiscoveryClient) using Java 17 NIO, DatagramChannel, Selector, NetworkInterface, and JUnit 5. Core TCP chat server (M1), console client/NetInfo (M2), file transfer (M4), and auth/token services (M5) were implemented by other team members.",
    links: {
      github: "https://github.com/ashmax77/MoraNET",
    },
    githubUrl: "https://github.com/ashmax77/MoraNET",
    status: "Completed",
    metrics: [
      { label: "Ownership", value: "Team · Member 3 (UDP)" },
      { label: "Primitives", value: "DatagramChannel / Selector" },
      { label: "Rate Limit", value: "10 Replies/s / Source" },
      { label: "Retry Policy", value: "3 × 1s Bounded" },
    ],
  },
  {
    slug: "scoreline",
    title: "Scoreline",
    tagline: "Sports Discovery Mobile Application",
    description:
      "Scoreline is a React Native CLI and TypeScript sports-discovery mobile application built for the University of Moratuwa IN3210 Mobile Applications Development module, featuring secure OS-backed authentication, TheSportsDB discovery, Redux Toolkit state, offline favourites, remembered light/dark theming, and scoreline:// deep linking.",
    stack: [
      "React Native",
      "React 18",
      "TypeScript",
      "Redux Toolkit",
      "React Navigation",
      "Axios",
      "TheSportsDB",
      "DummyJSON",
      "react-native-keychain",
      "AsyncStorage",
      "Jest",
      "React Native Testing Library",
      "ESLint",
      "Prettier",
      "Docker",
      "GitHub Actions",
    ],
    featured: true,
    year: "2026",
    role: "Personal / Academic Project · React Native & TypeScript",
    problem:
      "Mobile sports fans need a responsive, reliable way to search teams, leagues, and players, save favourites offline, and open shared entity links directly into detail screens—without compromising credential security or breaking navigation when logged out.",
    features: [
      "Secure Authentication: Registration and login via DummyJSON with input validation, session restoration, sign-out, and hardware-backed token storage via react-native-keychain (iOS Keychain / Android Keystore).",
      "Sports Discovery & Detail Views: Browse sports categories and leagues, run debounced search across teams, leagues, and players via TheSportsDB, and load independent Team, League, and Player detail screens by ID.",
      "Redux Toolkit & Offline Persistence: Managed auth, discovery, favourites, and app/theme state with Redux Toolkit slices and createAsyncThunk; persisted favourites (with duplicate prevention and cold-start hydration) and theme preferences in AsyncStorage.",
      "Navigation & Deep Linking: Built React Navigation 7 Auth, Main Stack, and Bottom Tab navigators with typed params; implemented native share sheets producing scoreline:// links supporting warm-start, cold-start, and deferred navigation when logged out.",
      "UX & Light/Dark Theme: Centralized theme tokens, remembered light/dark mode toggle, responsive layouts, and reusable loading, error-with-retry, and empty states.",
      "Testing & CI Quality: Verified with Jest and React Native Testing Library (27 test suites / 197 tests passed per repository README, passing GitHub Actions CI), ESLint, TypeScript strict checks, Prettier, and Docker.",
    ],
    challenge:
      "Handling inconsistent TheSportsDB endpoint payload shapes alongside secure deep-link navigation so external scoreline:// links work seamlessly across warm starts, cold starts, and logged-out deferred logins.",
    solution:
      "Normalized API responses in dedicated Axios service modules, passed ID-only route parameters to independently hydrate detail screens, and paired React Navigation linking config with a RootNavigator deep-link parser that queues links until authentication succeeds.",
    architectureNotes:
      "React Native CLI 0.76.6, React 18.3.1, TypeScript 5.0.4, React Navigation 7, Redux Toolkit, Axios, react-native-keychain, and AsyncStorage in a feature-based src/features/ architecture; tested with Jest and React Native Testing Library and verified via GitHub Actions CI and Docker.",
    links: {
      github: "https://github.com/Jathuja/scoreline-sports-discovery",
    },
    githubUrl: "https://github.com/Jathuja/scoreline-sports-discovery",
    status: "Completed",
    metrics: [
      { label: "Ownership", value: "Academic · IN3210" },
      { label: "Tests (README)", value: "27 Suites / 197 Passed" },
      { label: "Auth Storage", value: "OS Keychain / Keystore" },
      { label: "Deep Links", value: "scoreline:// Deferred" },
    ],
  },
];
