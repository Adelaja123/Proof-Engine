"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Nav() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-md border border-brand/40 bg-brand/10">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" className="text-brand" />
              <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" className="text-brand/50" />
              <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" className="text-brand/50" />
              <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" className="text-brand/20" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-brand transition-colors">
            Proof Engine
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          <Link
            href="/"
            className={cn(
              "text-sm transition-colors",
              pathname === "/" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Home
          </Link>
          <Link
            href="/submit"
            className={cn(
              "text-sm transition-colors",
              pathname === "/submit" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Analyze
          </Link>
          <Link
            href="/proof/demo"
            className={cn(
              "text-sm transition-colors",
              pathname.startsWith("/proof") ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Sample Proof
          </Link>
          <Link
            href="/dashboard"
            className={cn(
              "text-sm transition-colors",
              pathname === "/dashboard" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Dashboard
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/submit"
            className="hidden md:inline-flex h-8 items-center gap-1.5 rounded-md bg-brand px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Analyze a repo
          </Link>
          {/* Mobile menu placeholder */}
          <button className="md:hidden flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground" aria-label="Open menu">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
