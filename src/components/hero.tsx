"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { AuroraText } from "./ui/aurora-text"
import SpiralAnimation from "./spiral"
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
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto py-24 sm:py-32 grid xl:grid-cols-3 gap-5 px-5 xl:px-0 relative">
        <motion.div
          className="md:col-span-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-extrabold uppercase text-white text-5xl sm:text-7xl md:text-8xl"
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
            className="mt-3 text-muted-foreground tracking-wide text-xs sm:text-base max-w-[40ch] md:leading-5 sm:leading-4.5"
            variants={itemVariants}
          >
            We build high-performance digital architectures for brands that
            aren&apos;t afraid of being different. Precision code meets brutalist
            aesthetics.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 mt-8"
            variants={itemVariants}
          >
            <Button
              asChild
              variant={"outline"}
              className="px-6 py-6 uppercase text-sm font-bold border-white! hover:bg-white! hover:text-black!"
            >
              <Link href={"/contact"}>Start a Project</Link>
            </Button>
            <Button
              variant={"ghost"}
              className="px-6 py-6 uppercase text-sm font-bold text-muted-foreground hover:text-white"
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

        <motion.div
          className="relative hidden xl:grid place-items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <SpiralAnimation />
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
