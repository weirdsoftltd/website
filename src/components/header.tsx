"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "./ui/button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="border-b relative">
      <div className="flex items-center gap-2 max-w-6xl mx-auto py-5 px-5 xl:px-0">
        <Link
          href={"/"}
          className="text-white font-bold text-sm tracking-widest uppercase hover:opacity-70"
        >
          WEIRDSOFT
        </Link>

        <nav className="hidden md:flex items-center gap-6 ml-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-widest uppercase transition-colors hover:text-white ${
                pathname === link.href ? "text-white" : "text-zinc-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          asChild
          variant={"outline"}
          className="text-white uppercase tracking-widest ml-auto hidden md:inline-flex"
        >
          <Link href={"/contact"}>Start a Project</Link>
        </Button>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="ml-auto md:hidden flex flex-col gap-1.5 size-8 items-center justify-center"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-5 bg-white transition-transform ${open ? "translate-y-[2.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-white transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-white transition-transform ${open ? "translate-y-[-2.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t overflow-hidden md:hidden"
          >
            <nav className="flex flex-col px-5 py-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-xs tracking-widest uppercase py-2 transition-colors hover:text-white ${
                    pathname === link.href ? "text-white" : "text-zinc-400"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                asChild
                variant={"outline"}
                className="text-white uppercase tracking-widest mt-2"
              >
                <Link href={"/contact"} onClick={() => setOpen(false)}>
                  Start a Project
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Header
