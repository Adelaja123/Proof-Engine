import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md border border-brand/40 bg-brand/10">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" className="text-brand" />
                  <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" className="text-brand/50" />
                  <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" className="text-brand/50" />
                  <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" className="text-brand/20" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-tight text-foreground">Proof Engine</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Turn real code into hiring&#8209;proof evidence. Analyze repositories, extract credibility signals, share your proof.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Product</p>
              <nav className="flex flex-col gap-2" aria-label="Product links">
                <Link href="/submit" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Analyze a repo</Link>
                <Link href="/proof/demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sample proof</Link>
                <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              </nav>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">For</p>
              <nav className="flex flex-col gap-2" aria-label="Audience links">
                <span className="text-sm text-muted-foreground">Developers</span>
                <span className="text-sm text-muted-foreground">Recruiters</span>
                <span className="text-sm text-muted-foreground">Hiring Managers</span>
              </nav>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Company</p>
              <nav className="flex flex-col gap-2" aria-label="Company links">
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Developer Proof Engine. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Analyze real work. Present undeniable proof.
          </p>
        </div>
      </div>
    </footer>
  )
}
