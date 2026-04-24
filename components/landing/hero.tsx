"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const ROTATING_WORDS = ["evidence.", "proof.", "signal.", "credibility."]

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length)
        setVisible(true)
      }, 300)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-20 text-center overflow-hidden">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[600px] w-[600px] rounded-full bg-brand/[0.06] blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-6">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" aria-hidden="true" />
          <span className="text-xs font-medium text-brand">Built for developers who write real code</span>
        </div>

        {/* Headline */}
        <h1 className="text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Prove your skill with{" "}
          <span
            className="text-brand transition-opacity duration-300"
            style={{ opacity: visible ? 1 : 0 }}
            aria-live="polite"
            aria-atomic="true"
          >
            {ROTATING_WORDS[wordIndex]}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
          Proof Engine analyzes your real repositories and generates a structured proof page — a credibility artifact that shows hiring teams exactly what your code says about you.
        </p>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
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
            See a sample proof page
          </Link>
        </div>

        {/* Social proof numbers */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4">
          {[
            { val: "2,400+", label: "repos analyzed" },
            { val: "91%", label: "hiring signal rate" },
            { val: "< 60s", label: "to proof page" },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <span className="text-xl font-semibold tabular-nums text-foreground">{val}</span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Proof card preview */}
      <div className="relative z-10 mt-16 w-full max-w-2xl">
        <div className="overflow-hidden rounded-xl border border-border/80 bg-surface shadow-2xl shadow-black/40">
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b border-border/60 bg-surface-raised px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-border" />
              <div className="h-2.5 w-2.5 rounded-full bg-border" />
              <div className="h-2.5 w-2.5 rounded-full bg-border" />
            </div>
            <div className="mx-auto flex h-6 items-center rounded-md border border-border/60 bg-background px-3">
              <span className="text-xs text-muted-foreground">proofengine.dev/proof/acdevs/hyperion-api</span>
            </div>
          </div>
          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">acdevs /</span>
                  <span className="text-sm font-semibold text-foreground">hyperion-api</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground max-w-xs">
                  Production-grade REST API with TypeScript, multi-tenant auth, and 82% test coverage.
                </p>
              </div>
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand bg-brand/10">
                  <span className="text-xl font-bold tabular-nums text-brand">87</span>
                </div>
                <span className="text-xs text-muted-foreground">Credibility</span>
              </div>
            </div>
            {/* Stack chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker", "Jest"].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md border border-border/60 bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
            {/* Strength bar */}
            <div className="mt-4 grid grid-cols-5 gap-2">
              {[
                { label: "Quality", val: 91 },
                { label: "Arch", val: 88 },
                { label: "Tests", val: 82 },
                { label: "Docs", val: 79 },
                { label: "Security", val: 90 },
              ].map(({ label, val }) => (
                <div key={label} className="flex flex-col gap-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-brand/70"
                      style={{ width: `${val}%` }}
                      aria-label={`${label}: ${val}%`}
                    />
                  </div>
                  <span className="text-center text-[10px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Glow under card */}
        <div aria-hidden="true" className="absolute -bottom-6 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-brand/10 blur-2xl" />
      </div>
    </section>
  )
}
