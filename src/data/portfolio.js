export const SITE_DATA = {
  person: {
    name: "Prakash Chakali",
    role: "Software Engineer",
    headlineLines: [
      "Engineering systems",
      "that scale. Building",
      "solutions that matter.",
    ],
    heroLine:
      "I build Java and Spring Boot backends, database internals, and full-stack systems.",
    location: "Hyderabad, Telangana, India",
    email: "prakashchakali6216@gmail.com",
    resumeUrl: "/documents/Prakash_Chakali_Resume.pdf",
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
    links: {
      github: "https://github.com/Chakaliprakash",
      linkedin: "https://www.linkedin.com/in/prakash-chakali-753b82292/",
      leetcode: "https://leetcode.com/u/6KQA49DFWL/",
      hackerrank: "https://www.hackerrank.com/profile/prakashchakali61",
      takeuforward: "https://takeuforward.org/profile/prakash_chakali",
    },
  },

  routeCurtains: {
    "/": "#5B2A4E",
    "/work": "#1F2A63",
    "/about": "#1F4D3A",
    "/contact": "#B93A22",
  },

  requestTraceLayers: [
    {
      id: "gateway",
      name: "API Gateway",
      swatch: "#5B2A4E",
      ink: "#F2B6C6",
      explanation:
        "Routes incoming HTTP requests, enforces rate limits, and validates payload shape.",
      payload: "POST /api/v1/bookings  ·  HTTP/1.1  ·  TLS 1.3",
    },
    {
      id: "auth",
      name: "Auth",
      swatch: "#1F2A63",
      ink: "#8FD0E8",
      explanation:
        "Verifies stateless JWT signatures or API keys and attaches role claims.",
      payload: "Bearer JWT verified  ·  Role: PARTNER_ADMIN",
    },
    {
      id: "spring",
      name: "Spring Boot",
      swatch: "#B93A22",
      ink: "#F7F6F2",
      explanation:
        "Executes transactional domain rules, optimistic locking, and service orchestration.",
      payload: "@Transactional  ·  @Version lock acquired",
    },
    {
      id: "database",
      name: "Database",
      swatch: "#1F4D3A",
      ink: "#F2DC5D",
      explanation:
        "Persists relational state in MySQL/PostgreSQL or checks Redis TTL windows.",
      payload: "COMMIT  ·  MySQL InnoDB + Redis cache updated",
    },
    {
      id: "response",
      name: "Response",
      swatch: "#F2DC5D",
      ink: "#1F2A63",
      explanation:
        "Serializes deterministic JSON with centralized error mapping and status codes.",
      payload: "200 OK  ·  Deterministic JSON payload returned",
    },
  ],

  whatIBuild: [
    {
      title: "RESTful APIs & Domain Backends",
      swatch: "#5B2A4E",
      ink: "#F2B6C6",
      summary:
        "Layered Java 21 and Spring Boot services with clean validation, DTO boundaries, and centralized exception handling.",
    },
    {
      title: "Security & Access Control",
      swatch: "#1F2A63",
      ink: "#8FD0E8",
      summary:
        "Stateless JWT authentication, role-based authorization, API key ingestion checks, and optimistic locking.",
    },
    {
      title: "Full-Stack Applications",
      swatch: "#B93A22",
      ink: "#F7F6F2",
      summary:
        "Responsive React interfaces wired cleanly to relational MySQL, PostgreSQL, and Redis persistence.",
    },
    {
      title: "AI & Retrieval Integration",
      swatch: "#1F4D3A",
      ink: "#F2DC5D",
      summary:
        "Grounded Gemini API workflows backed by Trie, HashMap, and PriorityQueue document ranking.",
    },
  ],

  howIWork: [
    {
      title: "Reliability first",
      detail:
        "Transactions, optimistic locks, and predictable error states come before surface features.",
    },
    {
      title: "Understand the internals",
      detail:
        "Building engines like MiniDB from scratch sharpens how I use Spring Data JPA and SQL in production.",
    },
    {
      title: "Simple, testable boundaries",
      detail:
        "Clear separation between transport, security filters, domain services, and persistence.",
    },
  ],

  collections: [
    {
      id: "mysterystay",
      title: "MysteryStay",
      category: "Full-Stack",
      subtitle: "Hotel Inventory Brokerage Platform",
      status: "Live",
      bg: "#5B2A4E",
      fg: "#F2B6C6",
      surface: "#4C2141",
      border: "rgba(242, 182, 198, 0.28)",
      image: "/images/mysterystay.webp",
      problem:
        "Hotels carry perishable unsold room inventory, yet public discounting erodes brand pricing parity.",
      solution:
        "An intelligent masked hotel booking platform that sells unsold rooms at discounted rates and reveals property identity only after reservation confirmation, paired with an interactive DSA Laboratory.",
      decisions: [
        "Masked property identity until booking confirmation to protect hotel rate parity.",
        "Role-based access control separating partner inventory APIs from guest search.",
        "Interactive DSA Laboratory demonstrating searching, sorting, and matching.",
      ],
      architectureNodes: [
        { label: "React UI", sub: "Search + DSA Lab" },
        { label: "Spring Security", sub: "RBAC + Roles" },
        { label: "Booking Service", sub: "Masked Workflow" },
        { label: "MySQL + JPA", sub: "Inventory Lock" },
      ],
      stack: ["Java", "Spring Boot", "React.js", "MySQL", "Hibernate", "JPA", "DSA"],
      githubUrl: "https://github.com/Chakaliprakash/mystery_stay",
      liveUrl: "https://mysterystay-six.vercel.app",
    },
    {
      id: "bidsecure",
      title: "BidSecure",
      category: "Java & Backend",
      subtitle: "Secure Real-Time Auction Backend",
      status: "Backend System",
      bg: "#B93A22",
      fg: "#F7F6F2",
      surface: "#9F301B",
      border: "rgba(247, 246, 242, 0.28)",
      image: "/images/bidsecure.jpg",
      problem:
        "Simultaneous bid submissions can cause lost updates, race conditions, and unauthorized state mutations.",
      solution:
        "A Spring Boot auction backend enforcing stateless JWT authentication, role-based authorization, JPA optimistic locking, automated expiration, and centralized exception handling.",
      decisions: [
        "Applied JPA @Version optimistic locking to reject stale concurrent bids with 409 Conflict.",
        "Stateless JWT filter chain with role-based endpoint guards.",
        "Scheduled auction expiration and centralized @RestControllerAdvice error mapping.",
      ],
      architectureNodes: [
        { label: "REST Client", sub: "Concurrent Bids" },
        { label: "JWT Filter", sub: "Stateless Auth" },
        { label: "Auction Service", sub: "@Version Check" },
        { label: "MySQL", sub: "Atomic Commit" },
      ],
      stack: ["Java", "Spring Boot", "Spring Security", "JWT", "Hibernate", "MySQL"],
      githubUrl: "https://github.com/Chakaliprakash",
      liveUrl: "",
    },
    {
      id: "minidb",
      title: "MiniDB",
      category: "Core Java & Systems",
      subtitle: "In-Memory SQL Database Engine",
      status: "Core Java",
      bg: "#1F4D3A",
      fg: "#F2DC5D",
      surface: "#183E2E",
      border: "rgba(242, 220, 93, 0.28)",
      image: "/images/minidb.jpg",
      problem:
        "High-level ORMs hide how SQL tokenization, query parsing, indexing, and row storage work internally.",
      solution:
        "A lightweight relational database engine built from scratch in Core Java with a regex SQL tokenizer/parser, CREATE TABLE, INSERT, SELECT, conditional WHERE filtering, HashMap indexing, and immutable Java Records.",
      decisions: [
        "Regex-driven SQL tokenizer and recursive command parser in pure Core Java.",
        "HashMap-backed indexing for fast conditional WHERE lookups.",
        "Immutable row storage modeled with Java Records.",
      ],
      architectureNodes: [
        { label: "SQL Input", sub: "CLI String" },
        { label: "Tokenizer", sub: "Regex Lexer" },
        { label: "Query Engine", sub: "WHERE Filter" },
        { label: "HashMap Store", sub: "Java Records" },
      ],
      stack: ["Core Java", "Data Structures", "Regex"],
      githubUrl: "https://github.com/Chakaliprakash/MiniDB",
      liveUrl: "",
    },
    {
      id: "sentinelx",
      title: "SentinelX",
      category: "Security",
      subtitle: "Cybersecurity Detection Platform",
      status: "In development",
      bg: "#1F2A63",
      fg: "#8FD0E8",
      surface: "#182150",
      border: "rgba(143, 208, 232, 0.28)",
      image: "/images/sentinelx.jpg",
      problem:
        "Security teams face noisy login anomalies and duplicate alerts across distributed ingestion endpoints.",
      solution:
        "A Java 21 and Redis security platform for API-key authenticated event ingestion, JWT analyst access control, failed-login detection, alert deduplication, and behavioral risk analysis.",
      decisions: [
        "Separated ingestion API key auth from analyst JWT sessions.",
        "Redis TTL sliding windows for failed-login thresholds and alert deduplication.",
        "Behavioral risk scoring pipeline feeding incident triage.",
      ],
      architectureNodes: [
        { label: "Event Ingest", sub: "API Key Auth" },
        { label: "Risk Engine", sub: "Login Thresholds" },
        { label: "Redis Cache", sub: "Deduplication" },
        { label: "MySQL + React", sub: "Incident UI" },
      ],
      stack: ["Java 21", "Spring Boot", "Spring Security", "MySQL", "Redis", "React"],
      githubUrl: "https://github.com/Chakaliprakash/SentinelX",
      liveUrl: "",
    },
    {
      id: "citewise",
      title: "CiteWise",
      category: "AI & Data",
      subtitle: "AI-Powered Document Research Platform",
      status: "Codegnan Hackathon Build",
      bg: "#F2DC5D",
      fg: "#1F2A63",
      surface: "#E7CF49",
      border: "rgba(31, 42, 99, 0.24)",
      image: "/images/citewise.jpg",
      problem:
        "General LLM responses often lack verifiable grounding in uploaded source documents.",
      solution:
        "Built as Full-Stack Team Lead (team of 3) in a 12-hour hackathon: extracts document text, indexes and ranks passages with HashMap, Trie, and PriorityQueue, and grounds Google Gemini API answers with citations.",
      decisions: [
        "Indexed extracted document chunks with HashMap and Trie structures.",
        "Ranked Top-K passages using PriorityQueue before prompting Gemini API.",
        "Attached verifiable document and chunk citations to every answer.",
      ],
      architectureNodes: [
        { label: "PDF Upload", sub: "Text Extraction" },
        { label: "DSA Index", sub: "Trie + HashMap" },
        { label: "PriorityQueue", sub: "Top-K Ranking" },
        { label: "Gemini API", sub: "Cited Answer" },
      ],
      stack: ["Java 21", "Spring Boot", "Gemini API", "React", "Data Structures"],
      githubUrl: "https://github.com/Chakaliprakash/CiteWise",
      liveUrl: "https://citewise-theta.vercel.app",
    },
    {
      id: "dsa-contest-arena",
      title: "DSA Contest Arena",
      category: "Full-Stack",
      subtitle: "Competitive Programming Practice Workspace",
      status: "Live",
      bg: "#1F2A63",
      fg: "#F7F6F2",
      surface: "#182150",
      border: "rgba(247, 246, 242, 0.24)",
      image: "/images/dsa-contest-arena.jpg",
      problem:
        "Tracking upcoming coding contests and practice problems across Codeforces, CodeChef, and LeetCode requires switching between multiple tabs.",
      solution:
        "A contest-first practice dashboard that aggregates Codeforces, CodeChef, and LeetCode contests and problem sets into a single focused workspace.",
      decisions: [
        "Unified contest schedules and problem filtering across multiple competitive programming platforms.",
        "Built responsive client-side state for fast filtering by platform, difficulty, and status.",
        "Deployed as a fast static web application with clean keyboard navigation.",
      ],
      architectureNodes: [
        { label: "Platform Feeds", sub: "CF / CC / LC" },
        { label: "Filter Engine", sub: "Platform & Status" },
        { label: "Practice View", sub: "Contest Workspace" },
        { label: "Vercel Edge", sub: "Static Delivery" },
      ],
      stack: ["JavaScript", "React.js", "REST APIs", "HTML5", "CSS3", "DSA"],
      githubUrl: "https://github.com/Chakaliprakash/DSA-Contest-Arena",
      liveUrl: "https://dsa-contest-arena.vercel.app",
    },
    {
      id: "logsentry",
      title: "LogSentry",
      category: "Core Java & Systems",
      subtitle: "Multithreaded Log Analyzer & Search Engine",
      status: "Core Java",
      bg: "#1F4D3A",
      fg: "#F7F6F2",
      surface: "#183E2E",
      border: "rgba(247, 246, 242, 0.24)",
      image: "/images/logsentry.jpg",
      problem:
        "Scanning large application log files sequentially is slow when filtering across severity levels and error keywords.",
      solution:
        "A Core Java multithreaded log analyzer for parallel keyword search, severity-level filtering, and structured log summaries.",
      decisions: [
        "Partitioned log scanning across worker threads using Core Java concurrency primitives.",
        "Implemented keyword search combined with severity-level filtering (INFO, WARN, ERROR).",
        "Generated structured summaries of matching log entries without external dependencies.",
      ],
      architectureNodes: [
        { label: "Log Files", sub: "Buffered I/O" },
        { label: "Thread Pool", sub: "Parallel Scan" },
        { label: "Filter Pipeline", sub: "Keyword + Level" },
        { label: "Summary", sub: "Structured Output" },
      ],
      stack: ["Core Java", "Multithreading", "Concurrency", "Data Structures"],
      githubUrl: "https://github.com/Chakaliprakash/LogSentry",
      liveUrl: "",
    },
    {
      id: "finix",
      title: "Finix",
      category: "Java & Backend",
      subtitle: "Banking & Financial Transaction System",
      status: "Java Backend",
      bg: "#1B1A1E",
      fg: "#F2DC5D",
      surface: "#2A292E",
      border: "rgba(242, 220, 93, 0.24)",
      image: "/images/finix.jpg",
      problem:
        "Managing multiple account types—savings, current, and fixed deposits—requires strict domain modeling and consistent transaction validation.",
      solution:
        "A Java banking domain and interactive dashboard for savings, current, and fixed-deposit accounts with structured transaction workflows.",
      decisions: [
        "Modeled distinct account rules for savings, current, and fixed-deposit accounts using OOP.",
        "Enforced balance validation and atomic transaction state transitions.",
        "Paired the Java backend domain with an interactive account and transaction view.",
      ],
      architectureNodes: [
        { label: "Account UI", sub: "Balances & Flows" },
        { label: "Domain Model", sub: "Savings / Current / FD" },
        { label: "Validation", sub: "Balance & Rules" },
        { label: "Ledger", sub: "Transaction History" },
      ],
      stack: ["Java", "OOP", "SQL", "REST APIs", "MySQL"],
      githubUrl: "https://github.com/Chakaliprakash/Finix_BankingFInancialTransaction",
      liveUrl: "",
    },
    {
      id: "springai",
      title: "SpringAI",
      category: "AI & Data",
      subtitle: "Java 21 Generative AI Integration Service",
      status: "Java 21 · Spring AI",
      bg: "#5B2A4E",
      fg: "#F7F6F2",
      surface: "#4C2141",
      border: "rgba(247, 246, 242, 0.24)",
      image: "/images/springai.jpg",
      problem:
        "Integrating LLM providers directly into Java microservices often leads to tight coupling and inconsistent prompt handling.",
      solution:
        "A Java 21 and Spring Boot application exposing REST endpoints for integrating generative AI providers cleanly through Spring AI.",
      decisions: [
        "Used Spring AI abstractions to decouple controller endpoints from underlying model providers.",
        "Structured clean REST API contracts for prompt submission and response handling.",
        "Built on Java 21 and Spring Boot for production-style backend integration.",
      ],
      architectureNodes: [
        { label: "REST Client", sub: "Prompt Request" },
        { label: "Spring Boot", sub: "API Controller" },
        { label: "Spring AI", sub: "ChatClient Layer" },
        { label: "LLM Provider", sub: "Generated Output" },
      ],
      stack: ["Java 21", "Spring Boot", "Spring AI", "REST APIs", "Generative AI"],
      githubUrl: "https://github.com/Chakaliprakash/SpringAI",
      liveUrl: "",
    },
  ],

  skills: [
    {
      category: "Programming",
      items: [
        { name: "Java", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "citewise", "logsentry", "finix", "springai"], swatch: "#B93A22" },
        { name: "Python", projects: [], swatch: "#1F4D3A" },
        { name: "SQL", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "finix"], swatch: "#1F2A63" },
        { name: "JavaScript", projects: ["mysterystay", "sentinelx", "citewise", "dsa-contest-arena"], swatch: "#F2DC5D" },
        { name: "HTML5", projects: ["mysterystay", "sentinelx", "citewise", "dsa-contest-arena"], swatch: "#5B2A4E" },
        { name: "CSS3", projects: ["mysterystay", "sentinelx", "citewise", "dsa-contest-arena"], swatch: "#1F2A63" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Spring Boot", projects: ["mysterystay", "bidsecure", "sentinelx", "citewise", "springai"], swatch: "#1F4D3A" },
        { name: "Spring Security", projects: ["bidsecure", "sentinelx"], swatch: "#1F2A63" },
        { name: "Hibernate", projects: ["mysterystay", "bidsecure"], swatch: "#5B2A4E" },
        { name: "JPA", projects: ["mysterystay", "bidsecure"], swatch: "#B93A22" },
        { name: "REST APIs", projects: ["mysterystay", "bidsecure", "sentinelx", "citewise", "dsa-contest-arena", "finix", "springai"], swatch: "#1F4D3A" },
        { name: "JWT", projects: ["bidsecure", "sentinelx"], swatch: "#B93A22" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", projects: ["mysterystay", "sentinelx", "citewise", "dsa-contest-arena"], swatch: "#1F2A63" },
        { name: "Responsive UI Design", projects: ["mysterystay", "sentinelx", "citewise", "dsa-contest-arena"], swatch: "#5B2A4E" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", projects: ["mysterystay", "bidsecure", "sentinelx", "finix"], swatch: "#1F2A63" },
        { name: "PostgreSQL", projects: [], swatch: "#1F4D3A" },
        { name: "Redis", projects: ["sentinelx"], swatch: "#B93A22" },
      ],
    },
    {
      category: "Core Computer Science",
      items: [
        { name: "DSA", projects: ["mysterystay", "minidb", "citewise", "dsa-contest-arena", "logsentry"], swatch: "#5B2A4E" },
        { name: "OOP", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "citewise", "logsentry", "finix"], swatch: "#1F4D3A" },
        { name: "DBMS", projects: ["mysterystay", "bidsecure", "minidb", "finix"], swatch: "#B93A22" },
        { name: "Multithreading", projects: ["bidsecure", "sentinelx", "logsentry"], swatch: "#1F2A63" },
        { name: "Concurrency", projects: ["bidsecure", "sentinelx", "logsentry"], swatch: "#B93A22" },
        { name: "Operating Systems", projects: [], swatch: "#1B1A1E" },
        { name: "Computer Networks", projects: ["sentinelx"], swatch: "#1F2A63" },
      ],
    },
    {
      category: "Tools & AI",
      items: [
        { name: "Git", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "citewise", "dsa-contest-arena", "logsentry", "finix", "springai"], swatch: "#B93A22" },
        { name: "GitHub", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "citewise", "dsa-contest-arena", "logsentry", "finix", "springai"], swatch: "#1B1A1E" },
        { name: "Maven", projects: ["mysterystay", "bidsecure", "sentinelx", "citewise", "springai"], swatch: "#5B2A4E" },
        { name: "Docker", projects: ["mysterystay", "sentinelx"], swatch: "#1F2A63" },
        { name: "Postman", projects: ["mysterystay", "bidsecure", "sentinelx", "citewise", "finix", "springai"], swatch: "#B93A22" },
        { name: "GitHub Actions", projects: [], swatch: "#1F4D3A" },
        { name: "IntelliJ IDEA", projects: ["mysterystay", "bidsecure", "minidb", "sentinelx", "citewise", "logsentry", "finix", "springai"], swatch: "#1B1A1E" },
        { name: "Gemini API", projects: ["citewise"], swatch: "#1F2A63" },
        { name: "Spring AI", projects: ["springai"], swatch: "#1F4D3A" },
      ],
    },
  ],

  internship: {
    role: "Software Development Intern",
    project: "MysteryStay — Full-Stack Hotel Inventory Platform",
    image: "/images/mysterystay.webp",
    summary:
      "Built the full-stack MysteryStay platform using Java, Spring Boot, React.js, MySQL, Hibernate, and JPA.",
    highlights: [
      "Engineered inventory and availability management with masked booking workflows.",
      "Implemented role-based access control and layered REST API architecture.",
      "Built multi-criteria search, filtering, and an interactive DSA Laboratory.",
    ],
  },

  hackathon: {
    organization: "Codegnan IT Solutions",
    event: "12-Hour Intensive Hackathon",
    date: "November 2026",
    role: "Full-Stack Team Lead — CiteWise (Team of 3)",
    image: "/images/citewise.jpg",
    highlights: [
      "Led a three-member team to build CiteWise within 12 hours.",
      "Developed Java 21 and Spring Boot REST APIs for document upload and text extraction.",
      "Integrated Google Gemini API for context-aware, citation-backed answers.",
      "Applied HashMap, Trie, and PriorityQueue structures for retrieval and ranking.",
    ],
  },

  about: {
    headline: "Engineering with clarity. Solving problems with purpose.",
    paragraphs: [
      "I'm a Computer Science and Engineering graduate specializing in Cyber Security, with a strong interest in backend engineering, system design, and problem solving.",
      "My development approach focuses on writing clean code, designing reliable APIs, understanding system internals, and building practical solutions to real-world problems.",
      "I continuously explore Java ecosystem technologies, databases, distributed systems concepts, and emerging AI integrations.",
    ],
    education: {
      institution: "Sri Indu College of Engineering and Technology",
      degree: "B.Tech — Computer Science and Engineering (Cyber Security)",
      period: "2022 – 2026",
      cgpa: "CGPA: 7.6/10",
    },
    certifications: [
      {
        title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
        issuer: "Oracle",
        image: "/icons/cert-oracle.svg",
      },
      {
        title: "Gen AI Academy — Vertex AI, Gemini APIs & Multimodal RAG",
        issuer: "Google Cloud & Hack2skill · May 2025 (ID: 2025H2S04GENAI-A00269)",
        image: "/icons/cert-gcp.svg",
      },
      {
        title: "Data Structures and Algorithms in Java",
        issuer: "Smart Interviews",
        image: "/icons/cert-dsa.svg",
      },
      {
        title: "Cybersecurity Essentials",
        issuer: "Cisco Networking Academy",
        image: "/icons/cert-cisco.svg",
      },
    ],
  },

  otherGithubRepos: [
    {
      name: "PlacementManagement_System-Assessment-",
      title: "Placement Management System",
      language: "Java",
      description: "Java backend assessment project for student placement workflows and tracking.",
      html_url: "https://github.com/Chakaliprakash/PlacementManagement_System-Assessment-",
    },
    {
      name: "Secure-Digital-Wallet--Banking-API",
      title: "Secure Digital Wallet & Banking API",
      language: "JavaScript",
      description: "Digital wallet and banking API endpoints with secure transfer handling.",
      html_url: "https://github.com/Chakaliprakash/Secure-Digital-Wallet--Banking-API",
    },
    {
      name: "Dsa_Java",
      title: "DSA in Java",
      language: "Java",
      description: "Curated Data Structures and Algorithms implementations and problem solutions in Java.",
      html_url: "https://github.com/Chakaliprakash/Dsa_Java",
    },
    {
      name: "AI-Email-Generator",
      title: "AI Email Generator",
      language: "JavaScript",
      description: "Full-stack AI-assisted email composition tool with customizable tone and context.",
      html_url: "https://github.com/Chakaliprakash/AI-Email-Generator",
    },
    {
      name: "Ecommerce",
      title: "E-Commerce Application",
      language: "JavaScript",
      description: "Web storefront with product catalog, cart state, and order workflows.",
      html_url: "https://github.com/Chakaliprakash/Ecommerce",
    },
    {
      name: "Leave-Management-System",
      title: "Leave Management System",
      language: "Java",
      description: "Java application for employee leave requests, approvals, and balance tracking.",
      html_url: "https://github.com/Chakaliprakash/Leave-Management-System",
    },
  ],
};
