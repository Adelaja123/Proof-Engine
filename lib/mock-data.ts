export const DEMO_PROOF = {
  id: "demo",
  projectName: "hyperion-api",
  projectFullName: "acdevs/hyperion-api",
  projectUrl: "https://github.com/acdevs/hyperion-api",
  analyzedAt: "2025-04-18T14:32:00Z",
  summary:
    "A production-grade REST API built with Node.js and TypeScript, featuring multi-tenant auth, rate limiting, structured logging, and a robust test suite. The architecture demonstrates strong separation of concerns and clear understanding of scalable backend patterns.",
  credibilityScore: 87,
  scoreBreakdown: {
    codeQuality: 91,
    architecture: 88,
    testCoverage: 82,
    documentation: 79,
    security: 90,
  },
  verifiedStack: [
    { name: "TypeScript", category: "language" },
    { name: "Node.js", category: "runtime" },
    { name: "Express", category: "framework" },
    { name: "PostgreSQL", category: "database" },
    { name: "Redis", category: "cache" },
    { name: "Docker", category: "infra" },
    { name: "Jest", category: "testing" },
    { name: "GitHub Actions", category: "ci" },
  ],
  architectureSignals: [
    "Clean layered architecture: routes → controllers → services → repositories",
    "Dependency injection pattern via custom container",
    "Middleware pipeline with typed request context",
    "Domain-driven module structure with clear bounded contexts",
    "Database migrations tracked with versioned SQL scripts",
  ],
  strengths: [
    {
      title: "Production-ready error handling",
      detail:
        "Centralized error middleware with structured logging, unique error IDs, and differentiated HTTP status codes. No raw error objects exposed to clients.",
    },
    {
      title: "Security-conscious implementation",
      detail:
        "JWT with refresh token rotation, bcrypt password hashing, rate limiting per-user and per-IP, and parameterized queries throughout.",
    },
    {
      title: "Comprehensive test coverage",
      detail:
        "Unit tests for all service-layer logic, integration tests against a test database, and snapshot tests for API response shapes. 82% line coverage.",
    },
    {
      title: "Typed throughout",
      detail:
        "Strict TypeScript with no implicit any. Custom type guards, discriminated unions for result types, and well-typed middleware chain.",
    },
  ],
  improvements: [
    {
      title: "OpenAPI documentation missing",
      detail: "No Swagger or OpenAPI schema. Adding this would significantly improve API discoverability and hiring visibility.",
      priority: "medium",
    },
    {
      title: "Frontend integration tests absent",
      detail: "No E2E or contract tests. Adding Pact or Playwright tests would complete the quality picture.",
      priority: "low",
    },
    {
      title: "Observability layer minimal",
      detail: "Structured logs exist but no distributed tracing or metrics export. Adding OpenTelemetry would demonstrate production maturity.",
      priority: "medium",
    },
  ],
  impactSummary:
    "This repository demonstrates that the author can build and ship production-grade backend systems. The architecture, security posture, and test coverage are above the bar for senior backend roles. The code reflects real production experience, not tutorial-level knowledge.",
  developerHandle: "acdevs",
  role: "Senior Backend Engineer",
  analysisVersion: "1.0.4",
}

export const ANALYSIS_STEPS = [
  { id: "fetch", label: "Fetching repository structure", duration: 1800 },
  { id: "detect", label: "Detecting technologies and dependencies", duration: 2200 },
  { id: "patterns", label: "Evaluating code patterns and architecture", duration: 2800 },
  { id: "signals", label: "Extracting credibility signals", duration: 2400 },
  { id: "security", label: "Scanning for security patterns", duration: 1600 },
  { id: "quality", label: "Assessing code quality and test coverage", duration: 2000 },
  { id: "summary", label: "Generating credibility summary", duration: 1400 },
]
