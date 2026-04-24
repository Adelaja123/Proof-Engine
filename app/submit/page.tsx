"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"

const TECH_STACK_OPTIONS = [
  "TypeScript", "JavaScript", "Python", "Go", "Rust", "Java", "C#", "Ruby",
  "React", "Next.js", "Vue", "Svelte", "Node.js", "Express", "FastAPI", "Django",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite",
  "Docker", "Kubernetes", "AWS", "GCP", "Azure",
  "GraphQL", "REST", "tRPC",
]

const ROLE_OPTIONS = [
  "Frontend Engineer",
  "Backend Engineer",
  "Full-stack Engineer",
  "DevOps / Platform",
  "Mobile Engineer",
  "Data Engineer",
  "Machine Learning Engineer",
]

export default function SubmitPage() {
  const router = useRouter()
  const { savePendingSubmission, user } = useAuth()
  const [form, setForm] = useState({
    repoUrl: "",
    projectName: "",
    portfolioUrl: "",
    description: "",
    role: "",
  })
  const [selectedStack, setSelectedStack] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const repoValue = form.repoUrl.trim()
  const canSubmit = repoValue.length > 0 && !loading

  function toggleStack(tech: string) {
    setSelectedStack((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    )
  }

  function validate() {
    const errs: Record<string, string> = {}
    if (!form.repoUrl.trim()) {
      errs.repoUrl = "Repository URL is required."
    } else if (!/^https:\/\/github\.com\/.+\/.+/.test(form.repoUrl.trim())) {
      errs.repoUrl = "Enter a valid GitHub repository URL (e.g. https://github.com/user/repo)."
    }
    if (form.portfolioUrl.trim() && !/^https?:\/\/.+/.test(form.portfolioUrl.trim())) {
      errs.portfolioUrl = "Enter a valid URL including http:// or https://."
    }
    if (form.description.length > 300) {
      errs.description = "Keep the project description within 300 characters."
    }
    return errs
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    savePendingSubmission({
      repoUrl: form.repoUrl.trim(),
      projectName: form.projectName.trim(),
      portfolioUrl: form.portfolioUrl.trim(),
      description: form.description.trim().slice(0, 300),
      role: form.role,
      selectedStack,
    })
    const params = new URLSearchParams({
      repo: form.repoUrl.trim(),
      name: form.projectName.trim(),
      role: form.role,
    })
    router.push(`/analyze?${params.toString()}`)
  }

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-2xl px-6 pb-24 pt-28">
        <div className="mb-10 flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Submit a project</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Analyze a repository</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Provide a GitHub repository URL and optionally add context. The more you add, the richer the proof.
          </p>
          <p className="text-xs text-muted-foreground">
            {user ? `Signed in as ${user.handle}. New analyses will appear in your dashboard.` : "You can start publicly. Sign in when you want your dashboard to feel personal."}
          </p>
        </div>

        <div className="mb-8 rounded-xl border border-border/60 bg-surface p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-foreground">What will be used</span>
            <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
              Pre-analysis check
            </span>
          </div>
          <div className="grid gap-3 text-xs text-muted-foreground sm:grid-cols-3">
            <div className="rounded-lg border border-border/60 bg-surface-raised p-3">
              <span className="mb-1 block font-semibold uppercase tracking-widest text-muted-foreground">Repository</span>
              <p className="font-mono text-[11px] leading-relaxed text-foreground/90">
                {repoValue || "No repository added yet"}
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-surface-raised p-3">
              <span className="mb-1 block font-semibold uppercase tracking-widest text-muted-foreground">Context</span>
              <p className="leading-relaxed text-foreground/90">
                {form.description.trim() ? "Project summary included" : "No project summary added yet"}
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-surface-raised p-3">
              <span className="mb-1 block font-semibold uppercase tracking-widest text-muted-foreground">Signal depth</span>
              <p className="leading-relaxed text-foreground/90">
                {selectedStack.length > 0 ? `${selectedStack.length} technologies selected` : "Tech stack can be inferred automatically"}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          {/* Repo URL */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="repoUrl" className="text-sm font-medium text-foreground">
              GitHub repository URL <span className="text-destructive-foreground" aria-hidden="true">*</span>
            </label>
            <div className={cn(
              "flex h-10 items-center overflow-hidden rounded-md border bg-input ring-offset-background transition-colors",
              errors.repoUrl ? "border-destructive-foreground" : "border-border focus-within:border-brand/60 focus-within:ring-1 focus-within:ring-brand/40"
            )}>
              <span className="flex h-full items-center border-r border-border bg-surface px-3 font-mono text-xs text-muted-foreground">
                github.com
              </span>
              <input
                id="repoUrl"
                type="url"
                autoComplete="off"
                spellCheck={false}
                placeholder="https://github.com/user/repo"
                className="h-full flex-1 bg-transparent px-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                value={form.repoUrl}
                onChange={(e) => {
                  setForm((f) => ({ ...f, repoUrl: e.target.value }))
                  if (errors.repoUrl) setErrors((prev) => ({ ...prev, repoUrl: "" }))
                }}
                aria-describedby={errors.repoUrl ? "repoUrl-error" : undefined}
                aria-invalid={!!errors.repoUrl}
              />
            </div>
            {errors.repoUrl ? (
              <p id="repoUrl-error" role="alert" className="text-xs text-destructive-foreground">{errors.repoUrl}</p>
            ) : (
              <p className="text-xs text-muted-foreground">Must be a public repository.</p>
            )}
          </div>

          {/* Project name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="projectName" className="text-sm font-medium text-foreground">
              Project name <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              id="projectName"
              type="text"
              placeholder="e.g. Hyperion API"
              className="h-10 rounded-md border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand/60 focus:outline-none focus:ring-1 focus:ring-brand/40 transition-colors"
              value={form.projectName}
              onChange={(e) => setForm((f) => ({ ...f, projectName: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">Defaults to the repository name if left blank.</p>
          </div>

          {/* Role */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="role" className="text-sm font-medium text-foreground">
              Your role on this project <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <select
              id="role"
              className="h-10 rounded-md border border-border bg-input px-3 text-sm text-foreground focus:border-brand/60 focus:outline-none focus:ring-1 focus:ring-brand/40 transition-colors appearance-none cursor-pointer"
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            >
              <option value="">Select a role...</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Portfolio URL */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="portfolioUrl" className="text-sm font-medium text-foreground">
              Portfolio or personal site <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              id="portfolioUrl"
              type="url"
              placeholder="https://yoursite.dev"
              className={cn(
                "h-10 rounded-md border bg-input px-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-brand/60 focus:outline-none focus:ring-1 focus:ring-brand/40 transition-colors",
                errors.portfolioUrl ? "border-destructive-foreground" : "border-border"
              )}
              value={form.portfolioUrl}
              onChange={(e) => {
                setForm((f) => ({ ...f, portfolioUrl: e.target.value }))
                if (errors.portfolioUrl) setErrors((prev) => ({ ...prev, portfolioUrl: "" }))
              }}
            />
            {errors.portfolioUrl ? (
              <p role="alert" className="text-xs text-destructive-foreground">{errors.portfolioUrl}</p>
            ) : (
              <p className="text-xs text-muted-foreground">Optional, but useful when you want to connect the repo to your broader body of work.</p>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-sm font-medium text-foreground">
              Short project description <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <textarea
              id="description"
              rows={3}
              maxLength={300}
              placeholder="What does this project do? What were you trying to solve?"
              className={cn(
                "resize-none rounded-md border bg-input px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-brand/60 focus:outline-none focus:ring-1 focus:ring-brand/40 transition-colors",
                errors.description ? "border-destructive-foreground" : "border-border"
              )}
              value={form.description}
              onChange={(e) => {
                setForm((f) => ({ ...f, description: e.target.value }))
                if (errors.description) setErrors((prev) => ({ ...prev, description: "" }))
              }}
            />
            <div className="flex items-center justify-between gap-3">
              {errors.description ? (
                <p role="alert" className="text-xs text-destructive-foreground">{errors.description}</p>
              ) : (
                <p className="text-xs text-muted-foreground">Short, specific framing helps the final proof read more credibly.</p>
              )}
              <p className="text-xs text-muted-foreground">
                {form.description.length} / 300
              </p>
            </div>
          </div>

          {/* Tech stack chips */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium text-foreground">
                Primary tech stack <span className="text-muted-foreground font-normal">(optional)</span>
              </p>
              <p className="text-xs text-muted-foreground">Select the technologies most relevant to this project.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK_OPTIONS.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => toggleStack(tech)}
                  className={cn(
                    "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                    selectedStack.includes(tech)
                      ? "border-brand/60 bg-brand/10 text-brand"
                      : "border-border bg-secondary text-secondary-foreground hover:border-brand/30 hover:text-foreground"
                  )}
                  aria-pressed={selectedStack.includes(tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
            {selectedStack.length > 0 && (
              <p className="text-xs text-muted-foreground">{selectedStack.length} selected</p>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-border/60" role="separator" />

          {/* Submit */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Analysis takes under 60 seconds. Results are saved to a permanent link.
            </p>
            <div className="flex flex-col items-end gap-2">
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="25 8" />
                    </svg>
                    Starting analysis...
                  </>
                ) : (
                  <>
                    Analyze repository
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>
              {!canSubmit && !loading && (
                <p className="text-xs text-muted-foreground">Add a valid public GitHub repository URL to continue.</p>
              )}
            </div>
          </div>
        </form>

        {!user && (
          <div className="mt-8 rounded-xl border border-border/60 bg-surface p-4 text-sm text-muted-foreground">
            <p className="leading-relaxed">
              Want these analyses to stay attached to you?
              {" "}
              <Link href="/sign-in" className="text-foreground transition-colors hover:text-brand">
                Sign in
              </Link>
              {" "}
              before you run the next one.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
