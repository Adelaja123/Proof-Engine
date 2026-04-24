"use client"

import { useEffect, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { isReady, user } = useAuth()

  useEffect(() => {
    if (!isReady || user) return

    const redirectTo = pathname || "/dashboard"
    router.replace(`/sign-in?redirectTo=${encodeURIComponent(redirectTo)}`)
  }, [isReady, pathname, router, user])

  if (!isReady) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-border border-t-brand" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">Checking your session...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <>{children}</>
}
