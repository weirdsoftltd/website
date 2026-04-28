"use client"

import CTA from "@/components/cta"
import Expertise from "@/components/expertise"
import FAQ from "@/components/faq"
import Hero from "@/components/hero"
import Projects from "@/components/projects"
import Ticker from "@/components/ticker"

const page = () => {
  return (
    <div>
      <Hero />
      <Ticker />
      <Expertise />
      <Projects />
      <FAQ />
      <CTA />
    </div>
  )
}

export default page
