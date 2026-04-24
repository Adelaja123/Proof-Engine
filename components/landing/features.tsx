const FEATURES = [
  {
    title: "Credibility score",
    body: "A single, data-driven number that anchors the proof report. Backed by weighted signals across architecture, quality, security, and test coverage.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9 5v4l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Verified stack detection",
    body: "Identifies languages, frameworks, databases, and tooling from actual code — not from what you wrote on your resume.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3 5l6 3 6-3M3 9l6 3 6-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 13l6 3 6-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Architecture signals",
    body: "Surface structural patterns: separation of concerns, design patterns, dependency management, and module cohesion — the things that reveal senior-level thinking.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
        <rect x="12" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
        <rect x="6.5" y="12" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3.5 6v3h11V6M9 9v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Strength breakdown",
    body: "Specific, named strengths drawn directly from code evidence — not vague praise. Each strength is backed by what was actually found.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M4 10l3 3 7-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: "Improvement opportunities",
    body: "Honest gaps identified with priority and context. Shows reviewers that the report is objective, not just flattering.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 3v6M9 12v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: "Shareable proof link",
    body: "A permanent, clean URL you can drop in job applications, LinkedIn messages, or your portfolio. No login required to view.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M7.5 10.5a3.5 3.5 0 0 0 5 0l2-2a3.536 3.536 0 0 0-5-5L8.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 7.5a3.5 3.5 0 0 0-5 0l-2 2a3.536 3.536 0 0 0 5 5l1-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export function Features() {
  return (
    <section className="border-t border-border/60 py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">What you get</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Structured evidence, not marketing copy
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            Every section of the proof report is grounded in what the engine actually found in your code.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-3 rounded-xl border border-border/60 bg-surface p-5 transition-colors hover:border-brand/30"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                {feature.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
