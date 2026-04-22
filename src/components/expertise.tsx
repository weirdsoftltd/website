"use client"

import { Layout, Shield, Zap } from "lucide-react"

const Expertise = () => {
  return (
    <div className="border-b border-t ">
      <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
        <p
          className="text-overline flex items-center gap-2 text-muted-foreground"
          aria-hidden="true"
        >
          <span className="inline-block w-4 h-px bg-muted-foreground" />
          What we do
        </p>

        <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
          Our Expertise
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 mt-5">
          <div className="border border-muted relative overflow-hidden p-10 after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">
            <div className="w-10 h-10 border-2 grid place-items-center">
              <Zap />
            </div>

            <p className="uppercase tracking-wide text-white font-bold mt-5">
              High Performance
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Lightning fast architectures optimized for core web vitals and
              user retention.
            </p>
          </div>
          <div className="border border-muted relative overflow-hidden p-10 after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">
            <div className="w-10 h-10 border-2 grid place-items-center">
              <Layout />
            </div>

            <p className="uppercase tracking-wide text-white font-bold mt-5">
              SCALABLE SYSTEMS
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Robust platforms engineered to grow seamlessly with traffic,
              users, and demand.
            </p>
          </div>
          <div className="border border-muted relative overflow-hidden p-10 after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">
            <div className="w-10 h-10 border-2 grid place-items-center">
              <Shield />
            </div>

            <p className="uppercase tracking-wide text-white font-bold mt-5">
              SECURE INFRASTRUCTURE
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Enterprise-grade security practices protecting data, uptime, and
              reliability.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 sm:gap-5">
          <div className="py-5 text-center">
            <p className="text-sm text-muted-foreground">Foundation</p>
            <p className="text-white text-2xl mt-1 font-bold">Est. 2022</p>
          </div>

          <div className="py-5 text-center">
            <p className="text-sm text-muted-foreground">Origin</p>
            <p className="text-white text-2xl mt-1 font-bold">UK-Based</p>
          </div>

          <div className="py-5 text-center">
            <p className="text-sm text-muted-foreground">Impact</p>
            <p className="text-white text-2xl mt-1 font-bold">5+ Projects</p>
          </div>

          <div className="py-5 text-center">
            <p className="text-sm text-muted-foreground">Success</p>
            <p className="text-white text-2xl mt-1 font-bold">100% CSAT</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Expertise
