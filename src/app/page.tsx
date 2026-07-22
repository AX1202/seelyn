import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Problems } from "@/components/sections/problems"
import { Features } from "@/components/sections/features"
import { Workflow } from "@/components/sections/workflow"
import { WhySeelyn } from "@/components/sections/why-seelyn"
import { Audience } from "@/components/sections/audience"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Problems />
        <Features />
        <Workflow />
        <WhySeelyn />
        <Audience />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
