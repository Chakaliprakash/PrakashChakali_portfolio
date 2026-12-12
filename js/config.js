/**
 * Portfolio Configuration
 * Update profile URLs, repository links, and availability status here.
 */
export const PORTFOLIO_CONFIG = {
  availability: {
    // Set to true when actively open to opportunities
    isAvailable: false,
    defaultLabel: "Java Backend & Full-Stack Focus",
    availableLabel: "Available for Software Engineering roles",
  },
  profiles: {
    email: "prakashchakali6216@gmail.com",
    linkedin: "",
    github: "https://github.com/Chakaliprakash",
  },
  projects: {
    mysterystay: {
      title: "MysteryStay",
      category: "Hotel Inventory Brokerage Platform",
      status: "",
      role: "",
      description:
        "An intelligent masked hotel booking platform that enables hotels to sell unsold room inventory at discounted prices without publicly revealing property identities.",
      features: [
        "Inventory and availability management",
        "Masked booking workflow",
        "Role-based access control",
        "REST API architecture",
        "Multi-criteria search and filtering",
        "Interactive DSA Laboratory demonstrating searching, sorting, and matching algorithms",
      ],
      architecture:
        "Built on a layered Spring Boot REST backend with Hibernate/JPA persistence over MySQL, separating public masked inventory queries from authenticated hotel partner inventory management via role-based access control.",
      tech: ["Java", "Spring Boot", "React.js", "MySQL", "Hibernate", "JPA", "DSA"],
      repoUrl: "https://github.com/Chakaliprakash/mystery_stay",
      liveUrl: "https://mysterystay-six.vercel.app",
    },
    bidsecure: {
      title: "BidSecure",
      category: "Secure Real-Time Auction Backend",
      status: "",
      role: "",
      description:
        "A secure auction backend designed to handle concurrent bidding while maintaining data integrity and authorization.",
      features: [
        "JWT authentication",
        "Role-based authorization",
        "Optimistic locking",
        "Concurrent bidding protection",
        "Automated auction expiration",
        "Centralized exception handling",
      ],
      architecture:
        "Uses JPA optimistic locking (@Version) and transactional boundaries to prevent race conditions under concurrent bid submissions, paired with stateless JWT verification and scheduled auction lifecycle transitions.",
      tech: ["Java", "Spring Boot", "Spring Security", "JWT", "Hibernate", "MySQL"],
      repoUrl: "",
      liveUrl: "",
    },
    minidb: {
      title: "MiniDB",
      category: "In-Memory SQL Database Engine",
      status: "",
      role: "",
      description:
        "A lightweight SQL database engine implemented from scratch to demonstrate how database parsing and execution work internally.",
      features: [
        "SQL tokenizer and parser",
        "CREATE TABLE support",
        "INSERT and SELECT operations",
        "Conditional WHERE queries",
        "HashMap-based indexing",
        "Immutable row storage using Java Records",
      ],
      architecture:
        "Implements a clean lexical tokenizer and recursive statement parser in Core Java, storing schema metadata and immutable Java Record tuples in memory with HashMap-backed lookup indexing for fast predicate evaluation.",
      tech: ["Core Java", "Data Structures", "Regex"],
      repoUrl: "",
      liveUrl: "",
    },
    sentinelx: {
      title: "SentinelX",
      category: "Cybersecurity Detection Platform",
      status: "In Development",
      role: "",
      description:
        "A cybersecurity platform focused on suspicious activity detection, security event analysis, and incident management.",
      features: [
        "Secure event ingestion",
        "API key authentication",
        "JWT-based access control",
        "Failed-login detection",
        "Alert deduplication",
        "Behavioral risk analysis",
      ],
      architecture:
        "Combines Java 21 and Spring Boot with Redis-backed fast state tracking for failed-login thresholds and alert deduplication, separating external ingestion API keys from analyst JWT sessions.",
      tech: ["Java 21", "Spring Boot", "Spring Security", "MySQL", "Redis", "React"],
      repoUrl: "",
      liveUrl: "",
    },
    citewise: {
      title: "CiteWise",
      category: "AI-Powered Document Research Platform",
      status: "3rd Place Overall — Codegnan IT Solutions 12-Hour Intensive Hackathon",
      role: "Full-Stack Team Lead | Team of 3",
      description:
        "An AI-powered document research and question-answering application that generates context-aware answers supported by document-based citations.",
      features: [
        "Document upload and processing",
        "Text extraction",
        "Gemini API integration",
        "Context-aware question answering",
        "HashMap, Trie, and PriorityQueue-based retrieval and ranking",
      ],
      architecture:
        "Extracts and indexes uploaded document chunks using HashMap and Trie structures, ranks relevant passages with a PriorityQueue before grounding Google Gemini API prompts to produce verifiable citations.",
      tech: ["Java 21", "Spring Boot", "Gemini API", "React", "Data Structures"],
      repoUrl: "",
      liveUrl: "",
    },
  },
};
