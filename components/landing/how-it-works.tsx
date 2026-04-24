const STEPS = [
  {
    number: "01",
    title: "Submit your repository",
    body: "Paste a GitHub repository URL. Add an optional project description, your role, or a portfolio link to give the analysis more context.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2C5.58 2 2 5.58 2 10a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.22.48-2.69-1.07-2.69-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.69 7.69 0 0 1 10 5.8c.68 0 1.36.09 2 .27 1.52-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8.01 8.01 0 0 0 18 10c0-4.42-3.58-8-8-8Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Engine analyzes real work",
    body: "Proof Engine reads your actual code — architecture, patterns, test coverage, security posture, and stack. No fluff, no guesses.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Receive your proof page",
    body: "Get a structured credibility report with a score, verified stack, architecture signals, strengths, and improvement opportunities. Share it anywhere.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 4h12v12H4V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 8h6M7 10h4M7 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function HowItWorks() {
  return (
    <section className="border-t border-border/60 py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">How it works</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From repo to proof in under a minute
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            No account required to start. Paste a link, get a proof page.
          </p>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Connector line desktop */}
          <div aria-hidden="true" className="absolute top-8 left-1/6 right-1/6 hidden h-px bg-border/60 md:block" />

          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col gap-4 rounded-xl border border-border/60 bg-surface p-6 transition-colors hover:border-brand/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                  {step.icon}
                </div>
                <span className="font-mono text-xs font-semibold text-muted-foreground">{step.number}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
