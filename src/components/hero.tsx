"use client"

import Image from "next/image"
import { AuroraText } from "./ui/aurora-text"

const Hero = () => {
  return (
    <div>
      <div className="max-w-6xl mx-auto py-20 grid sm:grid-cols-2 md:grid-cols-3 gap-5 px-5 xl:px-0">
        <div className="md:col-span-2 order-1 sm:order-0">
          <h1 className="font-extrabold uppercase text-white text-4xl md:text-7xl">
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

        <div className="relative order-0 sm:order-1">
          <Image
            src="/cat-removebg.png"
            width={512}
            height={512}
            alt="ASCII Cat"
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
