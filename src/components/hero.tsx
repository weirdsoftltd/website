"use client"

import { AuroraText } from "./ui/aurora-text"
import SpiralAnimation from "./spiral"

const Hero = () => {
  return (
    <div>
      <div className="max-w-6xl mx-auto py-20 grid sm:grid-cols-2 md:grid-cols-3 gap-5 px-5 xl:px-0">
        <div className="md:col-span-2 order-1 sm:order-0">
          <h1 className="font-extrabold uppercase text-white text-4xl md:text-8xl">
            Web that
            <br />
            <AuroraText>works.</AuroraText>
            <br />
            Weird that
            <br />
            <AuroraText>wins.</AuroraText>
          </h1>

          <p className="mt-2 text-muted-foreground tracking-wide text-xs sm:text-base max-w-[40ch] md:leading-5 sm:leading-4.5">
            We build high-performance digital architectures for brands that
            aren't afraid of being different. Precision code meets brutalist
            aesthetics.
          </p>
        </div>

        <div className="relative hidden sm:block">
          <SpiralAnimation />
        </div>
      </div>
    </div>
  )
}

export default Hero
