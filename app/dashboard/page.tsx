import Link from "next/link"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { DEMO_PROOF } from "@/lib/mock-data"

const MOCK_ANALYSES = [
  {
    id: "demo",
    projectName: "hyperion-api",
    repo: "acdevs/hyperion-api",
    score: 87,
    stack: ["TypeScript", "Node.js", "PostgreSQL"],
    analyzedAt: "2025-04-18",
    status: "complete",
  },
  {
    id: "2",
    projectName: "flux-ui",
    repo: "acdevs/flux-ui",
    score: 79,
    stack: ["React", "TypeScript", "Tailwind CSS"],
    analyzedAt: "2025-04-10",
    status: "complete",
  },
  {
    id: "3",
    projectName: "synapse-ml",
    repo: "acdevs/synapse-ml",
    score: 73,
    stack: ["Python", "FastAPI", "PostgreSQL"],
    analyzedAt: "2025-04-02",
    status: "complete",
  },
]

const STAT_CARDS = [
  { label: "Analyses run", value: "3" },
  { label: "Avg score", value: "80" },
  { label: "Proof links shared", value: "14" },
  { label: "Recruiter views", value: "41" },
]

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 85 ? "text-score-high border-score-high/30 bg-score-high/10"
    : score >= 75 ? "text-brand border-brand/30 bg-brand/10"
    : "text-score-mid border-score-mid/30 bg-score-mid/10"
  return (
    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold tabular-nums ${color}`}>
      {score}
    </span>
  )
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-4xl px-6 pb-24 pt-24">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Your analyzed repositories and proof links.</p>
          </div>
          <Link
            href="/submit"
            className="mt-3 inline-flex h-9 w-fit items-center gap-1.5 rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:mt-0"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path d="M6.5 2v9M2 6.5h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            New analysis
          </Link>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STAT_CARDS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 rounded-xl border border-border/60 bg-surface p-4">
              <span className="text-2xl font-bold tabular-nums text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Analyses table */}
        <section aria-label="Recent analyses">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Recent analyses</h2>
          <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground">Project</th>
                  <th className="hidden px-5 py-3 text-left text-xs font-semibold text-muted-foreground sm:table-cell">Stack</th>
                  <th className="px-5 py-3 text-center text-xs font-semibold text-muted-foreground">Score</th>
                  <th className="hidden px-5 py-3 text-left text-xs font-semibold text-muted-foreground md:table-cell">Analyzed</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {MOCK_ANALYSES.map((analysis) => (
                  <tr key={analysis.id} className="transition-colors hover:bg-surface-raised">
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold text-foreground">{analysis.projectName}</span>
                        <span className="font-mono text-xs text-muted-foreground">{analysis.repo}</span>
                      </div>
                    </td>
                    <td className="hidden px-5 py-4 sm:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {analysis.stack.slice(0, 2).map((t) => (
                          <span key={t} className="inline-flex items-center rounded border border-border/60 bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">
                            {t}
                          </span>
                        ))}
                        {analysis.stack.length > 2 && (
                          <span className="text-xs text-muted-foreground">+{analysis.stack.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <ScoreBadge score={analysis.score} />
                    </td>
                    <td className="hidden px-5 py-4 text-xs text-muted-foreground md:table-cell">
                      {new Date(analysis.analyzedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/proof/${analysis.id}`}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                      >
                        View proof
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Upgrade callout */}
        <section className="mt-6 flex flex-col gap-4 rounded-xl border border-brand/20 bg-brand/5 p-5 sm:flex-row sm:items-center sm:justify-between" aria-label="Upgrade prompt">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">Pro</span>
              <h3 className="text-sm font-semibold text-foreground">Unlock unlimited analyses</h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Get priority processing, private proof pages, custom branding, and PDF exports.
            </p>
          </div>
          <Link
            href="#pricing"
            className="inline-flex h-9 shrink-0 items-center rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Upgrade to Pro
          </Link>
        </section>

        {/* Saved links */}
        <section className="mt-6" aria-label="Saved proof links">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Saved proof links</h2>
          <div className="flex flex-col gap-2">
            {MOCK_ANALYSES.map((analysis) => (
              <div key={analysis.id} className="flex items-center gap-3 rounded-lg border border-border/60 bg-surface px-4 py-3">
                <div className="flex-1 min-w-0">
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    proofengine.dev/proof/{analysis.id}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground hidden sm:inline">{analysis.projectName}</span>
                <Link
                  href={`/proof/${analysis.id}`}
                  className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                >
                  Open
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Account placeholder */}
        <section className="mt-6 rounded-xl border border-border/60 bg-surface p-5" aria-label="Account">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
                AC
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">acdevs</span>
                <span className="text-xs text-muted-foreground">Free plan — 3 analyses used</span>
              </div>
            </div>
            <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Manage account
            </span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
