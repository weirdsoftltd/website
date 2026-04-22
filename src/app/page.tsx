"use client"

import CTA from "@/components/cta"
import Expertise from "@/components/expertise"
import FAQ from "@/components/faq"
import { Footer } from "@/components/footer"
import Hero from "@/components/hero"

const page = () => {
  return (
    <div>
      <Hero />
      <Expertise />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}

export default page
