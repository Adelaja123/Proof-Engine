"use client"

import { useEffect, useState, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Nav } from "@/components/nav"
import { ANALYSIS_STEPS } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type StepStatus = "pending" | "active" | "done"

interface StepState {
  id: string
  label: string
  status: StepStatus
}

function AnalyzeContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { completePendingAnalysis, pendingSubmission, user } = useAuth()
  const repoUrl = searchParams.get("repo") ?? "https://github.com/acdevs/hyperion-api"
  const repoShort = repoUrl.replace("https://github.com/", "")
  const hasPendingSubmission = Boolean(pendingSubmission || searchParams.get("repo"))

  const [steps, setSteps] = useState<StepState[]>(
    ANALYSIS_STEPS.map((s, i) => ({ ...s, status: i === 0 ? "active" : "pending" }))
  )
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!hasPendingSubmission) {
      setSteps(ANALYSIS_STEPS.map((s) => ({ ...s, status: "pending" })))
    }
  }, [hasPendingSubmission])

  useEffect(() => {
    if (!hasPendingSubmission) return

    let stepIdx = 0
    let elapsed = 0
    const totalTime = ANALYSIS_STEPS.reduce((a, s) => a + s.duration, 0)

    function advance() {
      if (stepIdx >= ANALYSIS_STEPS.length) {
        setDone(true)
        setProgress(100)
        setTimeout(() => {
          const proof = completePendingAnalysis()
          router.push(`/proof/${proof.id}`)
        }, 1200)
        return
      }

      const step = ANALYSIS_STEPS[stepIdx]

      setSteps((prev) =>
        prev.map((s, i) => ({
          ...s,
          status: i < stepIdx ? "done" : i === stepIdx ? "active" : "pending",
        }))
      )
      setCurrentStep(stepIdx)

      // Smooth progress during this step
      const start = elapsed
      const startTime = performance.now()
      function tick() {
        const t = Math.min((performance.now() - startTime) / step.duration, 1)
        const p = ((start + t * step.duration) / totalTime) * 100
        setProgress(Math.round(p))
        if (t < 1) {
          requestAnimationFrame(tick)
        } else {
          elapsed += step.duration
          stepIdx++
          advance()
        }
      }
      requestAnimationFrame(tick)
    }

    advance()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasPendingSubmission])

  if (!hasPendingSubmission) {
    return (
      <div className="min-h-screen">
        <Nav />
        <main className="mx-auto flex max-w-2xl flex-col items-center px-6 pb-24 pt-28 text-center">
          <div className="rounded-2xl border border-border/60 bg-surface p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">No active analysis</p>
            <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground">There is nothing to analyze yet</h1>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Start from the repository submission flow so Proof Engine has the right project context before generating a proof page.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/submit"
                className="inline-flex h-10 items-center rounded-md bg-brand px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Submit a repository
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                Go to dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto flex max-w-xl flex-col items-center px-6 pb-24 pt-32 text-center">
        {/* Animated indicator */}
        <div className="relative mb-10 flex items-center justify-center">
          {/* Outer ring */}
          <div
            aria-hidden="true"
            className="absolute h-24 w-24 rounded-full border border-brand/20 animate-pulse-ring"
          />
          {/* Progress ring */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="33" fill="none" stroke="var(--color-secondary)" strokeWidth="3" />
            <circle
              cx="40"
              cy="40"
              r="33"
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(progress / 100) * 207} 207`}
              style={{ transition: "stroke-dasharray 0.2s ease" }}
            />
          </svg>
          {/* Center percentage */}
          <span className="absolute font-mono text-sm font-semibold tabular-nums text-foreground">
            {progress}%
          </span>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-xl font-semibold text-foreground">
            {done ? "Analysis complete" : "Analyzing repository"}
          </h1>
          <p className="font-mono text-xs text-muted-foreground">{repoShort}</p>
          <p className="text-xs text-muted-foreground">
            {user ? `Saving this result to ${user.handle}'s workspace.` : "This proof will still be generated even if you are not signed in."}
          </p>
        </div>

        {/* Steps list */}
        <div className="w-full flex flex-col gap-1 mb-10" role="list" aria-label="Analysis progress">
          {steps.map((step, i) => (
            <div
              key={step.id}
              role="listitem"
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-2.5 text-left transition-all",
                step.status === "active" && "bg-brand/10",
                step.status === "done" && "opacity-70",
              )}
            >
              {/* Status icon */}
              <div className="flex h-5 w-5 shrink-0 items-center justify-center">
                {step.status === "done" && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" fill="var(--color-score-high)" fillOpacity="0.15" />
                    <path d="M5 8l2 2 4-4" stroke="var(--color-score-high)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {step.status === "active" && (
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-label="In progress" aria-hidden="true">
                    <circle cx="8" cy="8" r="6" stroke="var(--color-brand)" strokeWidth="2" strokeDasharray="24 14" />
                  </svg>
                )}
                {step.status === "pending" && (
                  <div className="h-1.5 w-1.5 rounded-full bg-border" aria-hidden="true" />
                )}
              </div>

              <span
                className={cn(
                  "text-sm",
                  step.status === "active" && "font-medium text-foreground",
                  step.status === "done" && "text-muted-foreground",
                  step.status === "pending" && "text-muted-foreground/60",
                )}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full flex flex-col gap-2">
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Analysis ${progress}% complete`}
            className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
          >
            <div
              className="h-full rounded-full bg-brand transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-xs text-muted-foreground">
            {done
              ? "Redirecting to proof page..."
              : `Step ${Math.min(currentStep + 1, ANALYSIS_STEPS.length)} of ${ANALYSIS_STEPS.length} — ${ANALYSIS_STEPS[Math.min(currentStep, ANALYSIS_STEPS.length - 1)]?.label}`
            }
          </p>
        </div>

        {/* Subtext */}
        <p className="mt-8 max-w-xs text-xs leading-relaxed text-muted-foreground">
          Reading real code takes time done right. We analyze architecture, patterns, security posture, and test coverage — not just file counts.
        </p>
      </main>
    </div>
  )
}

export default function AnalyzePage() {
  return (
    <Suspense>
      <AnalyzeContent />
    </Suspense>
  )
}
