import Link from "next/link"
import { DEMO_PROOF } from "@/lib/mock-data"

const PREVIEW_BADGES = [
  "Author summary included",
  "Portfolio context included",
  `${DEMO_PROOF.verifiedStack.length} technologies detected`,
]

export function ProofPreview() {
  const proof = DEMO_PROOF
  return (
    <section className="border-t border-border/60 py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Output preview</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What a proof page looks like
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            Every proof page is a structured credibility report — designed for fast comprehension by hiring managers and technical leads.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface">
          {/* Header bar */}
          <div className="flex flex-col gap-4 border-b border-border/60 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-muted-foreground">{proof.developerHandle} /</span>
                <span className="text-base font-semibold text-foreground">{proof.projectName}</span>
                <span className="inline-flex items-center rounded-full border border-score-high/40 bg-score-high/10 px-2 py-0.5 text-xs font-medium text-score-high">
                  Verified
                </span>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{proof.summary}</p>
              <div className="flex flex-wrap gap-2">
                {PREVIEW_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full border border-border/60 bg-surface-raised px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-1.5">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <svg className="absolute inset-0 -rotate-90" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
                  <circle cx="40" cy="40" r="33" fill="none" stroke="var(--color-secondary)" strokeWidth="6" />
                  <circle
                    cx="40" cy="40" r="33" fill="none"
                    stroke="var(--color-brand)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${(proof.credibilityScore / 100) * 207} 207`}
                  />
                </svg>
                <span className="text-2xl font-bold tabular-nums text-brand">{proof.credibilityScore}</span>
              </div>
              <span className="text-xs text-muted-foreground">Credibility Score</span>
            </div>
          </div>

          {/* Score breakdown */}
          <div className="grid grid-cols-5 divide-x divide-border/60 border-b border-border/60">
            {Object.entries(proof.scoreBreakdown).map(([key, val]) => (
              <div key={key} className="flex flex-col items-center gap-1.5 p-4">
                <span className="text-lg font-semibold tabular-nums text-foreground">{val}</span>
                <span className="text-center text-xs capitalize text-muted-foreground">
                  {key === "codeQuality" ? "Quality" : key === "testCoverage" ? "Tests" : key}
                </span>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div className="flex flex-col gap-3 border-b border-border/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Verified Stack</p>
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
          </div>

          {/* Strengths preview */}
          <div className="grid gap-3 p-6 sm:grid-cols-2">
            {proof.strengths.slice(0, 2).map((s) => (
              <div key={s.title} className="rounded-lg border border-border/60 bg-surface-raised p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-score-high" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground">{s.title}</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
              </div>
            ))}
          </div>

          {/* CTA footer */}
          <div className="flex flex-col gap-3 border-t border-border/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-muted-foreground">
              This is a live demo. Your proof page will reflect your own repository, context, and credibility signals.
            </span>
            <Link
              href="/proof/demo"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
            >
              View full proof
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
