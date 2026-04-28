"use client"

import Link from "next/link"
import { Button } from "./ui/button"

const Header = () => {
  return (
    <div className="border-b">
      <div className="flex items-center gap-2 max-w-6xl mx-auto py-5 px-5 xl:px-0">
        <Link
          href={"/"}
          className="text-white font-bold text-sm tracking-widest uppercase hover:opacity-70"
        >
          WEIRDSOFT
        </Link>

        <Button
          asChild
          variant={"outline"}
          className="text-white uppercase tracking-widest ml-auto"
        >
          <Link href={"/contact"}>Start a Project</Link>
        </Button>
      </div>
    </div>
  )
}

export default Header
