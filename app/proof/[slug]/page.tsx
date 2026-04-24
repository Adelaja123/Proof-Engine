"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { DEMO_PROOF } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const PRIORITY_COLORS = {
  medium: "text-score-mid border-score-mid/30 bg-score-mid/10",
  low: "text-muted-foreground border-border bg-secondary",
  high: "text-score-low border-score-low/30 bg-score-low/10",
}

const SCORE_BREAKDOWN_LABELS: Record<string, string> = {
  codeQuality: "Code quality",
  architecture: "Architecture",
  testCoverage: "Test coverage",
  documentation: "Documentation",
  security: "Security",
}

function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 42
  const dashArray = (score / 100) * circumference

  const color =
    score >= 85 ? "var(--color-score-high)"
    : score >= 70 ? "var(--color-brand)"
    : "var(--color-score-mid)"

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg
        width="112"
        height="112"
        viewBox="0 0 112 112"
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle cx="56" cy="56" r="42" fill="none" stroke="var(--color-secondary)" strokeWidth="6" />
        <circle
          cx="56"
          cy="56"
          r="42"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${dashArray} ${circumference}`}
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center gap-0.5">
        <span className="text-3xl font-bold tabular-nums text-foreground">{score}</span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">/ 100</span>
      </div>
    </div>
  )
}

function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      onClick={copy}
      className="inline-flex h-8 items-center gap-2 rounded-md border border-border bg-secondary px-3 text-xs font-medium text-secondary-foreground transition-colors hover:border-brand/40 hover:text-foreground"
      aria-label="Copy proof link to clipboard"
    >
      {copied ? (
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6l3 3 5-5" stroke="var(--color-score-high)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 4V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Copy link
        </>
      )}
    </button>
  )
}

export default function ProofPage() {
  const params = useParams<{ slug: string }>()
  const { getAnalysisById, isReady, user } = useAuth()
  const proof = getAnalysisById(params.slug) ?? (params.slug === DEMO_PROOF.id ? DEMO_PROOF : null)
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://proofengine.dev/proof/demo"
  const hasAuthorContext = Boolean(proof?.description || proof?.portfolioUrl)
  const contextBadges = [
    user ? `Saved in ${user.handle}'s workspace` : null,
    proof?.description ? "Author summary included" : null,
    proof?.portfolioUrl ? "Portfolio context included" : null,
    `${proof?.verifiedStack.length ?? 0} technologies detected`,
  ].filter(Boolean) as string[]

  if (!isReady) {
    return (
      <div className="min-h-screen">
        <Nav />
        <main className="mx-auto flex max-w-3xl items-center justify-center px-6 pb-24 pt-24">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-border border-t-brand" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">Loading proof...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!proof) {
    return (
      <div className="min-h-screen">
        <Nav />
        <main className="mx-auto flex max-w-2xl flex-col items-center px-6 pb-24 pt-28 text-center">
          <div className="rounded-2xl border border-border/60 bg-surface p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">Proof not found</p>
            <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground">This proof page does not exist yet</h1>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Start a new analysis to generate a saved proof page for this repository.
            </p>
            <Link
              href="/submit"
              className="inline-flex h-10 items-center rounded-md bg-brand px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Analyze a repository
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-24">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground font-mono">{proof.projectName}</span>
        </nav>

        {/* Header card */}
        <section className="mb-6 overflow-hidden rounded-2xl border border-border/80 bg-surface" aria-label="Project overview">
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-3 flex-1 min-w-0">
              {/* Project id */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm text-muted-foreground">{proof.developerHandle} /</span>
                <h1 className="text-xl font-semibold text-foreground">{proof.projectName}</h1>
                <span className="inline-flex items-center rounded-full border border-score-high/40 bg-score-high/10 px-2 py-0.5 text-xs font-medium text-score-high">
                  Verified
                </span>
              </div>
              {/* Role */}
              {proof.role && (
                <span className="inline-flex w-fit items-center rounded-md border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {proof.role}
                </span>
              )}
              {/* Summary */}
              <p className="text-sm leading-relaxed text-muted-foreground">{proof.summary}</p>
              <div className="flex flex-wrap gap-2">
                {contextBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full border border-border/60 bg-surface-raised px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={proof.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M6 1C3.24 1 1 3.24 1 6a5 5 0 0 0 3.42 4.75c.25.04.34-.11.34-.24v-.83c-1.39.3-1.68-.67-1.68-.67-.23-.57-.56-.73-.56-.73-.46-.31.03-.31.03-.31.5.04.77.52.77.52.45.76 1.17.54 1.46.41.05-.32.17-.54.31-.67-1.11-.12-2.28-.55-2.28-2.47 0-.54.19-0.99.52-1.34-.05-.13-.22-.64.05-1.32 0 0 .42-.14 1.38.52A4.8 4.8 0 0 1 6 3.63c.42.002.85.057 1.25.17.95-.65 1.37-.52 1.37-.52.27.68.1 1.19.05 1.32.33.35.52.8.52 1.34 0 1.92-1.17 2.35-2.28 2.47.18.16.34.46.34.93v1.37c0 .13.09.29.34.24A5.003 5.003 0 0 0 11 6c0-2.76-2.24-5-5-5Z" fill="currentColor" />
                  </svg>
                  {proof.projectFullName}
                </a>
                <span className="text-xs text-muted-foreground">
                  Analyzed {new Date(proof.analyzedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
                <span className="text-xs text-muted-foreground font-mono">v{proof.analysisVersion}</span>
              </div>
            </div>
            {/* Score ring */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <ScoreRing score={proof.credibilityScore} />
              <span className="text-xs font-medium text-muted-foreground">Credibility Score</span>
            </div>
          </div>

          {/* Score breakdown bar */}
          <div className="grid grid-cols-5 divide-x divide-border/60 border-t border-border/60">
            {Object.entries(proof.scoreBreakdown).map(([key, val]) => (
              <div key={key} className="flex flex-col items-center gap-1.5 px-3 py-4">
                <span className="text-base font-semibold tabular-nums text-foreground">{val}</span>
                <div className="w-full h-1 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand/70"
                    style={{ width: `${val}%` }}
                    aria-label={`${SCORE_BREAKDOWN_LABELS[key]}: ${val}`}
                  />
                </div>
                <span className="text-center text-[10px] text-muted-foreground leading-tight">
                  {SCORE_BREAKDOWN_LABELS[key]}
                </span>
              </div>
            ))}
          </div>
        </section>

        {hasAuthorContext && (
          <section className="mb-6 grid gap-4 sm:grid-cols-[1.35fr_0.95fr]" aria-label="Submission context">
            <div className="rounded-xl border border-border/60 bg-surface p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                  Author Context
                </span>
                <span className="text-xs text-muted-foreground">Included at submission time</span>
              </div>
              <div className="flex flex-col gap-3">
                {proof.description && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Project framing</span>
                    <p className="text-sm leading-relaxed text-foreground/90">{proof.description}</p>
                  </div>
                )}
                {proof.role && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Stated role</span>
                    <p className="text-sm text-foreground/90">{proof.role}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-surface p-5">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Proof Inputs</h2>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Source repository</span>
                  <span className="font-mono text-xs text-foreground/90">{proof.projectFullName}</span>
                </div>
                {proof.portfolioUrl && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Supporting link</span>
                    <a
                      href={proof.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate font-mono text-xs text-foreground/90 transition-colors hover:text-brand"
                    >
                      {proof.portfolioUrl}
                    </a>
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Report posture</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    This proof combines repository analysis with author-supplied context so reviewers can read both implementation signal and intent in one place.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Grid: stack + architecture */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          {/* Verified stack */}
          <section className="rounded-xl border border-border/60 bg-surface p-5" aria-label="Verified stack">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Verified Stack</h2>
            <div className="flex flex-wrap gap-2">
              {proof.verifiedStack.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center rounded-md border border-border/60 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </section>

          {/* Architecture signals */}
          <section className="rounded-xl border border-border/60 bg-surface p-5" aria-label="Architecture signals">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Architecture Signals</h2>
            <ul className="flex flex-col gap-2">
              {proof.architectureSignals.map((signal, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" aria-hidden="true" />
                  {signal}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Strengths */}
        <section className="mb-6 rounded-xl border border-border/60 bg-surface p-5" aria-label="Strength indicators">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Strength Indicators</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {proof.strengths.map((s) => (
              <div key={s.title} className="rounded-lg border border-border/60 bg-surface-raised p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-score-high/10">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M2 5l2 2 4-4" stroke="var(--color-score-high)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{s.title}</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Impact summary */}
        <section className="mb-6 rounded-xl border border-brand/20 bg-brand/5 p-5" aria-label="Impact summary">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand">Impact Summary</h2>
          <p className="text-sm leading-relaxed text-foreground/90">{proof.impactSummary}</p>
        </section>

        {/* Improvements */}
        <section className="mb-6 rounded-xl border border-border/60 bg-surface p-5" aria-label="Improvement opportunities">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Improvement Opportunities</h2>
          <div className="flex flex-col gap-3">
            {proof.improvements.map((imp) => (
              <div key={imp.title} className="flex items-start gap-3 rounded-lg border border-border/60 bg-surface-raised p-4">
                <div className={cn(
                  "mt-0.5 inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide shrink-0",
                  PRIORITY_COLORS[imp.priority as keyof typeof PRIORITY_COLORS]
                )}>
                  {imp.priority}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground">{imp.title}</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">{imp.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Share panel */}
        <section className="rounded-xl border border-border/60 bg-surface p-5" aria-label="Share proof">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Share this proof</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 overflow-hidden rounded-md border border-border bg-input px-3 py-2">
              <span className="flex-1 truncate font-mono text-xs text-muted-foreground">{shareUrl}</span>
              <CopyLinkButton url={shareUrl} />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This link is permanent. Share it in job applications, LinkedIn messages, or your portfolio. No login required to view.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://twitter.com/intent/tweet?text=Check+out+my+developer+proof+page&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                Share on X
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                Share on LinkedIn
              </a>
              <a
                href="/submit"
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-brand px-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Analyze another repo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
