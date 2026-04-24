"use client"

import Link from "next/link"
import { AuthGuard } from "@/components/auth/auth-guard"
import { useAuth } from "@/components/auth/auth-provider"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"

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
  const { analyses, user, signOut } = useAuth()
  const totalScore = analyses.reduce((sum, analysis) => sum + analysis.credibilityScore, 0)
  const averageScore = analyses.length > 0 ? Math.round(totalScore / analyses.length) : 0
  const statCards = [
    { label: "Analyses run", value: String(analyses.length) },
    { label: "Avg score", value: String(averageScore) },
    { label: "Proof links saved", value: String(analyses.length) },
    { label: "Active plan", value: user?.plan === "Pro trial" ? "Pro" : "Free" },
  ]

  return (
    <div className="min-h-screen">
      <Nav />
      <AuthGuard>
        <main className="mx-auto max-w-4xl px-6 pb-24 pt-24">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
                <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                  {user?.plan ?? "Free"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Your analyzed repositories, proof links, and account signal in one place.</p>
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
            {statCards.map((stat) => (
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
              {analyses.length > 0 ? (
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
                    {analyses.map((analysis) => (
                      <tr key={analysis.id} className="transition-colors hover:bg-surface-raised">
                        <td className="px-5 py-4">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-semibold text-foreground">{analysis.projectName}</span>
                            <span className="font-mono text-xs text-muted-foreground">{analysis.projectFullName}</span>
                          </div>
                        </td>
                        <td className="hidden px-5 py-4 sm:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {analysis.verifiedStack.slice(0, 2).map((t) => (
                              <span key={t.name} className="inline-flex items-center rounded border border-border/60 bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">
                                {t.name}
                              </span>
                            ))}
                            {analysis.verifiedStack.length > 2 && (
                              <span className="text-xs text-muted-foreground">+{analysis.verifiedStack.length - 2}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <ScoreBadge score={analysis.credibilityScore} />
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
              ) : (
                <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
                  <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                    Workspace empty
                  </span>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    Run your first repository analysis to populate this workspace with proof pages, scores, and shareable links.
                  </p>
                  <Link
                    href="/submit"
                    className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Start first analysis
                  </Link>
                </div>
              )}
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
              {analyses.map((analysis) => (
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

          <section className="mt-6 rounded-xl border border-border/60 bg-surface p-5" aria-label="Account">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
                  {user?.initials ?? "PE"}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{user?.name ?? "Proof Engine User"}</span>
                    <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                      {user?.plan ?? "Free"}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">@{user?.handle ?? "proofengine"}</span>
                  <span className="text-xs text-muted-foreground">{user?.email ?? "No email available"}</span>
                  <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
                    Your authenticated workspace currently holds {analyses.length} saved proof {analyses.length === 1 ? "page" : "pages"} and an average credibility score of {averageScore}.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/submit"
                  className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  New analysis
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex h-9 items-center rounded-md border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                >
                  Sign out
                </button>
              </div>
            </div>
          </section>
        </main>
      </AuthGuard>
      <Footer />
    </div>
  )
}
