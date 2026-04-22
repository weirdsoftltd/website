"use client"

import CTA from "@/components/cta"
import Expertise from "@/components/expertise"
import Hero from "@/components/hero"
import Location from "@/components/location"

const page = () => {
  return (
    <div>
      <Hero />
      <Expertise />
      <CTA />
      {/*<Location />*/}
    </div>
  )
}

export default page
