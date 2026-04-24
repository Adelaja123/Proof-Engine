"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { cn } from "@/lib/utils"

export function Nav() {
  const pathname = usePathname()
  const { isReady, user, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/submit", label: "Analyze", active: pathname === "/submit" },
    { href: "/proof/demo", label: "Sample Proof", active: pathname.startsWith("/proof") },
    { href: "/dashboard", label: "Dashboard", active: pathname === "/dashboard" },
  ]

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""

    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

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
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition-colors",
                link.active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          {isReady && user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex h-8 items-center rounded-md border border-border px-3 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                {user.handle}
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-brand px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              className="hidden md:inline-flex h-8 items-center gap-1.5 rounded-md bg-brand px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Sign in
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden">
          <button
            type="button"
            className="fixed inset-0 top-14 bg-black/40 backdrop-blur-sm"
            aria-label="Close menu overlay"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav"
            className="absolute left-4 right-4 top-[4.25rem] rounded-2xl border border-border/70 bg-surface p-4 shadow-2xl shadow-black/30"
          >
            <div className="mb-4 rounded-xl border border-border/60 bg-surface-raised p-4">
              {isReady && user ? (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
                    {user.initials}
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-semibold text-foreground">{user.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground">Proof Engine workspace</span>
                  <span className="text-xs text-muted-foreground">Sign in to save analyses and make your dashboard feel personal.</span>
                </div>
              )}
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                    link.active
                      ? "bg-brand/10 text-foreground"
                      : "text-muted-foreground hover:bg-surface-raised hover:text-foreground"
                  )}
                >
                  {link.label}
                  <span className="text-xs text-muted-foreground/70">Open</span>
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-border/60 pt-4">
              {isReady && user ? (
                <>
                  <Link
                    href="/submit"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Analyze a repository
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      signOut()
                      setMenuOpen(false)
                    }}
                    className="inline-flex h-10 items-center justify-center rounded-md border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-brand px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/sign-up"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                  >
                    Create workspace
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
