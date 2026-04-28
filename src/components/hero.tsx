"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { AuroraText } from "./ui/aurora-text"
import { Button } from "./ui/button"

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const Hero = () => {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto py-32 sm:py-40 px-5 xl:px-0 relative text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-extrabold uppercase text-white text-5xl sm:text-7xl md:text-8xl leading-[0.95]"
            variants={itemVariants}
          >
            <span className="inline-block">Web that</span>
            <br />
            <span className="inline-block">
              <AuroraText>works.</AuroraText>
            </span>
            <br />
            <span className="inline-block">Weird that</span>
            <br />
            <span className="inline-block">
              <AuroraText>wins.</AuroraText>
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-muted-foreground tracking-wide text-sm sm:text-base max-w-[50ch] leading-6"
            variants={itemVariants}
          >
            We build high-performance digital architectures for brands that
            aren&apos;t afraid of being different. Precision code meets
            brutalist aesthetics.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4 mt-10"
            variants={itemVariants}
          >
            <Button
              asChild
              variant={"outline"}
              className="px-8 py-7 uppercase text-sm font-bold border-white! hover:bg-white! hover:text-black!"
            >
              <Link href={"/contact"}>Start a Project</Link>
            </Button>
            <Button
              variant={"ghost"}
              className="px-8 py-7 uppercase text-sm font-bold border border-muted text-muted-foreground hover:text-white"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              See Our Work
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
