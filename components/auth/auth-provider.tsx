"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import {
  DEMO_PROOF,
  createProofFromSubmission,
  type ProofRecord,
  type SubmissionDraft,
} from "@/lib/mock-data"

const STORAGE_KEY = "proof-engine-auth-session"
const ANALYSES_STORAGE_KEY = "proof-engine-analyses"
const PENDING_STORAGE_KEY = "proof-engine-pending-analysis"

export interface AuthUser {
  id: string
  name: string
  email: string
  handle: string
  initials: string
  plan: string
}

interface AuthContextValue {
  isReady: boolean
  user: AuthUser | null
  analyses: ProofRecord[]
  pendingSubmission: SubmissionDraft | null
  signIn: () => AuthUser
  signOut: () => void
  savePendingSubmission: (submission: SubmissionDraft) => void
  completePendingAnalysis: () => ProofRecord
  getAnalysisById: (id: string) => ProofRecord | undefined
}

const DEFAULT_USER: AuthUser = {
  id: "local-user",
  name: "Adelaja",
  email: "adelaja@proofengine.dev",
  handle: "adelaja",
  initials: "AD",
  plan: "Pro trial",
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [analyses, setAnalyses] = useState<ProofRecord[]>([])
  const [pendingSubmission, setPendingSubmission] = useState<SubmissionDraft | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      const storedAnalyses = window.localStorage.getItem(ANALYSES_STORAGE_KEY)
      const storedPending = window.localStorage.getItem(PENDING_STORAGE_KEY)

      if (stored) {
        setUser(JSON.parse(stored) as AuthUser)
      }
      if (storedAnalyses) {
        setAnalyses(JSON.parse(storedAnalyses) as ProofRecord[])
      } else {
        setAnalyses([DEMO_PROOF])
      }
      if (storedPending) {
        setPendingSubmission(JSON.parse(storedPending) as SubmissionDraft)
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY)
      window.localStorage.removeItem(ANALYSES_STORAGE_KEY)
      window.localStorage.removeItem(PENDING_STORAGE_KEY)
      setAnalyses([DEMO_PROOF])
    } finally {
      setIsReady(true)
    }
  }, [])

  useEffect(() => {
    if (!isReady) return
    window.localStorage.setItem(ANALYSES_STORAGE_KEY, JSON.stringify(analyses))
  }, [analyses, isReady])

  useEffect(() => {
    if (!isReady) return
    if (!pendingSubmission) {
      window.localStorage.removeItem(PENDING_STORAGE_KEY)
      return
    }

    window.localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(pendingSubmission))
  }, [isReady, pendingSubmission])

  function signIn() {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USER))
    setUser(DEFAULT_USER)
    return DEFAULT_USER
  }

  function signOut() {
    window.localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  function savePendingSubmission(submission: SubmissionDraft) {
    setPendingSubmission(submission)
  }

  function completePendingAnalysis() {
    const proof = createProofFromSubmission(
      pendingSubmission ?? {
        repoUrl: DEMO_PROOF.projectUrl,
        projectName: DEMO_PROOF.projectName,
        portfolioUrl: "",
        description: "",
        role: DEMO_PROOF.role,
        selectedStack: DEMO_PROOF.verifiedStack.map((tech) => tech.name),
      }
    )

    setAnalyses((prev) => [proof, ...prev.filter((item) => item.id !== proof.id)])
    setPendingSubmission(null)
    return proof
  }

  function getAnalysisById(id: string) {
    return analyses.find((analysis) => analysis.id === id)
  }

  return (
    <AuthContext.Provider
      value={{
        isReady,
        user,
        analyses,
        pendingSubmission,
        signIn,
        signOut,
        savePendingSubmission,
        completePendingAnalysis,
        getAnalysisById,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
