export interface ProofTech {
  name: string
  category: string
}

export interface ProofStrength {
  title: string
  detail: string
}

export interface ProofImprovement {
  title: string
  detail: string
  priority: "low" | "medium" | "high"
}

export interface ProofRecord {
  id: string
  projectName: string
  projectFullName: string
  projectUrl: string
  analyzedAt: string
  summary: string
  credibilityScore: number
  scoreBreakdown: {
    codeQuality: number
    architecture: number
    testCoverage: number
    documentation: number
    security: number
  }
  verifiedStack: ProofTech[]
  architectureSignals: string[]
  strengths: ProofStrength[]
  improvements: ProofImprovement[]
  impactSummary: string
  developerHandle: string
  role: string
  analysisVersion: string
  portfolioUrl?: string
  description?: string
}

export interface SubmissionDraft {
  repoUrl: string
  projectName: string
  portfolioUrl: string
  description: string
  role: string
  selectedStack: string[]
}

export const DEMO_PROOF: ProofRecord = {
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

export function createProofFromSubmission(input: SubmissionDraft): ProofRecord {
  const repoPath = input.repoUrl.replace(/^https:\/\/github\.com\//, "").replace(/\/$/, "")
  const [developerHandle = "developer", repoName = "proof-project"] = repoPath.split("/")
  const projectName = input.projectName.trim() || repoName
  const selectedStack = input.selectedStack.length > 0 ? input.selectedStack : DEMO_PROOF.verifiedStack.slice(0, 4).map((tech) => tech.name)
  const normalizedRole = input.role || "Software Engineer"
  const credibilityScore = Math.min(94, 76 + Math.min(selectedStack.length, 6) * 2)

  return {
    ...DEMO_PROOF,
    id: repoName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    projectName,
    projectFullName: repoPath,
    projectUrl: input.repoUrl,
    analyzedAt: new Date().toISOString(),
    summary:
      input.description.trim() ||
      `${projectName} is presented as a production-minded repository with clear engineering intent, practical delivery scope, and visible implementation depth across the stack.`,
    credibilityScore,
    scoreBreakdown: {
      codeQuality: Math.min(96, credibilityScore + 4),
      architecture: Math.min(94, credibilityScore + 1),
      testCoverage: Math.max(68, credibilityScore - 6),
      documentation: Math.max(64, credibilityScore - 9),
      security: Math.min(95, credibilityScore + 2),
    },
    verifiedStack: selectedStack.map((tech) => ({
      name: tech,
      category: "detected",
    })),
    architectureSignals: [
      `Repository structure suggests a focused ${normalizedRole.toLowerCase()} implementation path.`,
      "Project framing and stack selection communicate clear technical intent.",
      "Technology choices align with a production-style developer workflow.",
      input.portfolioUrl
        ? "Portfolio context adds supporting signal around ownership and delivery."
        : "Further surrounding project context would strengthen external reviewer confidence.",
    ],
    strengths: [
      {
        title: "Clear technical positioning",
        detail: `The repository is framed as ${projectName}, making its intended value and implementation scope easier for reviewers to understand quickly.`,
      },
      {
        title: "Relevant stack signal",
        detail: `Detected technologies include ${selectedStack.slice(0, 4).join(", ")}, which gives hiring teams immediate context on the developer's working surface area.`,
      },
      {
        title: "Professional narrative support",
        detail: input.description.trim()
          ? "The submitted project description improves reviewer comprehension and helps connect code to real product intent."
          : "The project still presents enough signal to support a credible proof page, even with minimal added narrative.",
      },
      {
        title: "Shareable proof structure",
        detail: "The proof page turns repository details into a recruiter-friendly artifact with fast scanning, named strengths, and visible improvement opportunities.",
      },
    ],
    improvements: [
      {
        title: "Add deeper project context",
        detail: "A fuller project summary or README-level framing would make the repository easier for non-authors to evaluate quickly.",
        priority: "medium",
      },
      {
        title: "Expand evidence beyond stack detection",
        detail: "Tests, architecture notes, and visible delivery signals would raise reviewer confidence further.",
        priority: "low",
      },
      {
        title: "Increase external proof density",
        detail: input.portfolioUrl
          ? "Connecting the repository to shipped outcomes, metrics, or live usage would strengthen the credibility story."
          : "Adding a portfolio or live project reference would strengthen the credibility story around this repository.",
        priority: "medium",
      },
    ],
    impactSummary: `This proof indicates that the author can package ${projectName} into a credible professional signal. The repository reads as intentional work with relevant stack depth and enough structure to support hiring conversations.`,
    developerHandle,
    role: normalizedRole,
    portfolioUrl: input.portfolioUrl || undefined,
    description: input.description || undefined,
  }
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
