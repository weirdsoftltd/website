"use client"

import CTA from "@/components/cta"
import Expertise from "@/components/expertise"
import FAQ from "@/components/faq"
import Hero from "@/components/hero"
import Location from "@/components/location"

const page = () => {
  return (
    <div>
      <Hero />
      <Expertise />
      <FAQ />
      <CTA />
      {/*<Location />*/}
    </div>
  )
}

export default page
