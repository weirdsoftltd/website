"use client"

import { ArrowUpRight, Bot, Globe } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    name: "makeown.cc",
    tagline: "Create unlimited custom commands for your Discord server.",
    description:
      "A Discord bot platform that lets server owners create custom text, embed, and role commands through a web dashboard — no coding required.",
    href: "https://makeown.cc",
    icon: Bot,
    metrics: [
      { label: "Servers", value: "23K+" },
      { label: "Uptime", value: "99.9%" },
    ],
  },
  {
    name: "ccbot.app",
    tagline: "#1 Custom commands Discord bot on the internet.",
    description:
      "Feature-rich Discord bot management platform with powerful dashboard, granular permission controls, backup/restore, and third-party API integrations.",
    href: "https://ccbot.app",
    icon: Globe,
    metrics: [
      { label: "Latency", value: "<35ms" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
]

const Projects = () => {
  return (
    <div id="projects" className="border-t">
      <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
        <p
          className="flex items-center gap-2 text-muted-foreground"
          aria-hidden="true"
        >
          <span className="inline-block w-4 h-px bg-muted-foreground" />
          What we&apos;ve built
        </p>

        <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
          Selected Work
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {projects.map((project) => (
            <Link
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-muted p-8 relative overflow-hidden after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              <div className="flex items-start justify-between shrink-0">
                <div className="w-11 h-11 border-2 grid place-items-center shrink-0">
                  <project.icon className="size-5" />
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>

              <h3 className="text-2xl font-bold uppercase text-white mt-6 font-mono tracking-tight">
                {project.name}
              </h3>
              <p className="text-sm text-white/80 mt-1.5 font-medium leading-snug">
                {project.tagline}
              </p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex gap-6 pt-5 border-t border-muted mt-auto">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">
                      {m.label}
                    </p>
                    <p className="text-lg font-bold text-white mt-0.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
