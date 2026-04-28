"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"

const STEPS: { text: string; pause: number; dim?: boolean; link?: boolean }[] = [
  { text: "you weren't supposed to find this.", pause: 600 },
  { text: "this page doesn't exist.", pause: 600 },
  { text: "neither does the void.", pause: 1200, dim: true },
  { text: "go back", pause: 0, dim: true, link: true },
]

const CHAR_MS = 40
const INITIAL_BLINK = 500
const START_DELAY = 800

function Cursor() {
  return (
    <motion.span
      className="text-white/75"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        times: [0, 0.5, 0.5, 1],
      }}
    >
      {"▋"}
    </motion.span>
  )
}

export default function NotFound() {
  const [phase, setPhase] = useState<"blink" | "typing" | "done">("blink")
  const [lines, setLines] = useState<string[]>(["", "", "", ""])
  const router = useRouter()

  const stepRef = useRef(0)
  const charRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const phaseRef = useRef(phase)
  useEffect(() => { phaseRef.current = phase }, [phase])

  // Hide header/footer on this page
  useEffect(() => {
    const style = document.createElement("style")
    style.id = "nf-hide"
    style.textContent =
      "body > header, body > footer, body > main > footer { display: none !important } main { padding-top: 0 !important }"
    document.head.appendChild(style)
    return () => {
      const el = document.getElementById("nf-hide")
      if (el) el.remove()
    }
  }, [])

  // Typewriter loop
  useEffect(() => {
    const type = () => {
      const step = STEPS[stepRef.current]

      if (charRef.current < step.text.length) {
        charRef.current++
        setLines((prev) => {
          const next = [...prev]
          next[stepRef.current] = step.text.slice(0, charRef.current)
          return next
        })
        setPhase("typing")
        timerRef.current = setTimeout(type, CHAR_MS)
        return
      }

      const nextStep = stepRef.current + 1
      if (nextStep >= STEPS.length) {
        setPhase("done")
        return
      }

      timerRef.current = setTimeout(() => {
        stepRef.current = nextStep
        charRef.current = 0
        type()
      }, step.pause)
    }

    timerRef.current = setTimeout(type, INITIAL_BLINK + START_DELAY)
    return () => { if (timerRef.current !== null) clearTimeout(timerRef.current) }
  }, [])

  // Enter key navigates home when "go back" is visible
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter" && phaseRef.current === "done") {
        e.preventDefault()
        router.push("/")
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [router])

  const cursorLine =
    phase === "blink" ? -1 : phase === "done" ? STEPS.length - 1 : stepRef.current

  return (
    <div className="fixed inset-0 flex items-center justify-center select-none overflow-hidden bg-black">
      <div className="font-mono text-base leading-[2.2]">
        {/* Initial blinking cursor */}
        {phase === "blink" && <Cursor />}

        {STEPS.map((step, i) => {
          const text = lines[i] || ""
          const isCursorHere =
            cursorLine === i && (phase === "typing" || phase === "done")

          // Don't render lines that haven't started yet
          if (phase !== "done" && i > stepRef.current && !isCursorHere) return null

          const colorClass = step.dim
            ? i === STEPS.length - 1
              ? "text-white/30"
              : "text-white/40"
            : "text-white/75"

          if (step.link) {
            if (!text && !isCursorHere) {
              return <div key={i} className="leading-[2.2]">&nbsp;</div>
            }
            return (
              <div key={i}>
                <span className={colorClass}>{"→ "}</span>
                <Link
                  href="/"
                  className={`${colorClass} no-underline hover:text-white/75 hover:underline`}
                >
                  {text}
                </Link>
                {isCursorHere && <Cursor />}
              </div>
            )
          }

          if (!text && !isCursorHere) {
            return <div key={i} className="leading-[2.2]">&nbsp;</div>
          }

          return (
            <div key={i} className={colorClass}>
              {text}
              {isCursorHere && <Cursor />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
