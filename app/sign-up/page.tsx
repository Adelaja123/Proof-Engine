"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import { useAuth } from "@/components/auth/auth-provider"

export default function SignUpPage() {
  const router = useRouter()
  const { signIn } = useAuth()

  function handleCreate() {
    signIn()
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto flex max-w-md px-6 pb-24 pt-28">
        <section className="w-full rounded-2xl border border-border/70 bg-surface p-6">
          <div className="mb-8 flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Progressive auth</p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Create your workspace</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We&apos;re starting with a lightweight authenticated shell so the personal product surfaces can be refined before backend auth is wired in.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreate}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Create local session
          </button>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Next we can layer in a real provider like Clerk, Descope, or Auth0 without redesigning these routes.
          </p>

          <div className="mt-4 text-xs text-muted-foreground">
            Already started?{" "}
            <Link href="/sign-in" className="transition-colors hover:text-foreground">
              Sign in
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
