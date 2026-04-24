import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Features } from "@/components/landing/features"
import { ProofPreview } from "@/components/landing/proof-preview"
import { FinalCTA } from "@/components/landing/final-cta"

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <ProofPreview />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
