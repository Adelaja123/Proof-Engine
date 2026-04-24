import Link from "next/link"

const TESTIMONIALS = [
  {
    quote: "I sent the proof link instead of my resume. Got a callback within 24 hours. The hiring manager said it was the clearest signal they had seen.",
    author: "Priya S.",
    role: "Full-stack engineer",
  },
  {
    quote: "We use it to pre-screen candidates before technical interviews. It cuts screening time in half because we know exactly what to probe.",
    author: "Marcus T.",
    role: "Engineering Lead",
  },
  {
    quote: "My GitHub looked active but messy. The proof page surfaced the architecture I was proud of and gave it a professional frame.",
    author: "James K.",
    role: "Backend developer",
  },
]

export function FinalCTA() {
  return (
    <>
      {/* Testimonials */}
      <section className="border-t border-border/60 py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 flex flex-col gap-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Signal from users</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Proof that proof works
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.author}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border/60 bg-surface p-5"
              >
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">{t.author}</span>
                  <span className="text-xs text-muted-foreground">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border/60 py-24 px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          {/* Subtle glow */}
          <div aria-hidden="true" className="pointer-events-none absolute h-64 w-64 rounded-full bg-brand/[0.07] blur-3xl" />

          <div className="relative flex flex-col items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Get started</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Turn a repo into evidence
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Paste a GitHub URL, wait 60 seconds, share your proof. No account required to analyze.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Analyze a repository
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/proof/demo"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-6 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                View sample proof
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
