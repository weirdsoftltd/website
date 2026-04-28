"use client"

import { Card } from "./ui/card"

const Projects = () => {
  return (
    <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
      <p
        className="text-overline flex items-center gap-2 text-muted-foreground"
        aria-hidden="true"
      >
        <span className="inline-block w-4 h-px bg-muted-foreground" />
        What we've built
      </p>

      <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
        Selected Work
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
        <Card></Card>
      </div>
    </div>
  )
}

export default Projects
