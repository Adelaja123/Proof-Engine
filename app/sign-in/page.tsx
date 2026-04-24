"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import { useAuth } from "@/components/auth/auth-provider"

function SignInContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isReady, user, signIn } = useAuth()

  const redirectTo = searchParams.get("redirectTo") || "/dashboard"

  function handleContinue() {
    signIn()
    router.push(redirectTo)
  }

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto flex max-w-md px-6 pb-24 pt-28">
        <section className="w-full rounded-2xl border border-border/70 bg-surface p-6">
          <div className="mb-8 flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Your workspace</p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Sign in to Proof Engine</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Start with a local authenticated session so your dashboard and saved proof flow feel personal from here forward.
            </p>
          </div>

          <div className="mb-6 rounded-xl border border-border/60 bg-surface-raised p-4">
            <div className="mb-1 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-foreground">Authenticated by you</span>
              <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                Progressive setup
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              This first step adds a signed-in product shell without changing backend architecture yet.
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!isReady}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            Continue to your dashboard
          </button>

          <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>{user ? `Signed in as ${user.handle}` : "No active session yet"}</span>
            <Link href="/sign-up" className="transition-colors hover:text-foreground">
              Need an account shell?
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInContent />
    </Suspense>
  )
}
