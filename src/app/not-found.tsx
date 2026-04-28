"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

const TILE = 20
const COLS = 30
const ROWS = 20
const W = COLS * TILE
const H = ROWS * TILE
const GROUND_Y = H - 3 * TILE
const DINO_X = 80
const DINO_W = 20
const DINO_H = 30

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameOver, setGameOver] = useState(false)
  const [started, setStarted] = useState(false)

  const gameOverRef = useRef(false)
  const startedRef = useRef(false)
  const dy = useRef(GROUND_Y - DINO_H)
  const dvy = useRef(0)
  const obs = useRef<{ x: number; w: number; h: number }[]>([])
  const spd = useRef(4)
  const frame = useRef(0)
  const gx = useRef(0)
  const scoreVal = useRef(0)
  const hiScore = useRef(0)

  useEffect(() => { gameOverRef.current = gameOver }, [gameOver])
  useEffect(() => { startedRef.current = started }, [started])

  useEffect(() => {
    const style = document.createElement("style")
    style.id = "nf-hide"
    style.textContent =
      "body > header, body > footer, body > main > footer { display: none !important } main { padding-top: 0 !important }"
    document.head.appendChild(style)
    return () => { const el = document.getElementById("nf-hide"); if (el) el.remove() }
  }, [])

  const jump = useCallback(() => {
    if (dy.current >= GROUND_Y - DINO_H - 1) dvy.current = -10
  }, [])

  const reset = useCallback(() => {
    dy.current = GROUND_Y - DINO_H
    dvy.current = 0
    obs.current = []
    spd.current = 4
    frame.current = 0
    gx.current = 0
    scoreVal.current = 0
    setGameOver(false)
    gameOverRef.current = false
    setStarted(true)
    startedRef.current = true
    jump()
  }, [jump])

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = "#0a0a0a"
    ctx.fillRect(0, 0, W, H)

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.03)"
    ctx.lineWidth = 1
    for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x * TILE, 0); ctx.lineTo(x * TILE, H); ctx.stroke() }
    for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * TILE); ctx.lineTo(W, y * TILE); ctx.stroke() }

    // Ground
    ctx.strokeStyle = "rgba(255,255,255,0.2)"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, GROUND_Y)
    ctx.lineTo(W, GROUND_Y)
    ctx.stroke()

    // Ground texture
    ctx.fillStyle = "rgba(255,255,255,0.08)"
    for (let x = gx.current; x < W; x += 14) {
      ctx.fillRect(x, GROUND_Y + 2, 2, 2 + Math.floor(Math.abs(Math.sin(x * 0.2)) * 3))
    }

    // Obstacles (cacti)
    ctx.fillStyle = "#22c55e"
    for (const o of obs.current) {
      const oy = GROUND_Y - o.h
      ctx.fillRect(o.x, oy, o.w, o.h)
      ctx.fillRect(o.x - 2, oy + 4, 2, 3)
      ctx.fillRect(o.x + o.w, oy + 8, 2, 3)
    }

    // Dino
    const curY = dy.current
    const legCycle = Math.floor(frame.current / 3) % 2

    // Tail
    ctx.fillStyle = "#fff"
    ctx.fillRect(DINO_X - 4, curY + 12, 4, 4)
    ctx.fillRect(DINO_X - 6, curY + 15, 2, 2)
    // Body
    ctx.fillRect(DINO_X, curY + 8, DINO_W, DINO_H - 8)
    // Head
    ctx.fillRect(DINO_X + 8, curY, 12, 10)
    // Jaw
    ctx.fillRect(DINO_X + 6, curY + 8, 6, 4)
    // Eye
    ctx.fillStyle = "#0a0a0a"
    ctx.fillRect(DINO_X + 15, curY + 3, 3, 3)
    // Mouth
    ctx.fillStyle = "#fff"
    ctx.fillRect(DINO_X + 18, curY + 6, 3, 2)
    // Legs
    ctx.fillStyle = "#fff"
    ctx.fillRect(DINO_X + 2, curY + DINO_H - 4, 4, 4 + (legCycle ? 3 : 0))
    ctx.fillRect(DINO_X + 14, curY + DINO_H - 4, 4, 4 + (legCycle ? 0 : 3))
    // Arm
    ctx.fillRect(DINO_X + 18, curY + 14, 3, 4)

    // Score
    ctx.fillStyle = "#a0a0a0"
    ctx.font = "bold 10px monospace"
    ctx.textAlign = "right"
    ctx.fillText(`SCORE ${scoreVal.current}`, W - 10, 16)
    if (hiScore.current > 0) {
      ctx.fillStyle = "#555"
      ctx.font = "8px monospace"
      ctx.fillText(`HI ${hiScore.current}`, W - 10, 27)
    }

    // Game over overlay
    if (gameOverRef.current) {
      ctx.fillStyle = "rgba(0,0,0,0.85)"
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = "#fff"
      ctx.font = "bold 22px monospace"
      ctx.textAlign = "center"
      ctx.fillText("GAME OVER", W / 2, H / 2 - 14)
      ctx.font = "11px monospace"
      ctx.fillStyle = "#a0a0a0"
      ctx.fillText("press SPACE to restart", W / 2, H / 2 + 18)
    }

    // Start overlay
    if (!startedRef.current && !gameOverRef.current) {
      ctx.fillStyle = "rgba(0,0,0,0.65)"
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = "#fff"
      ctx.font = "bold 16px monospace"
      ctx.textAlign = "center"
      ctx.fillText("DINO RUNNER", W / 2, H / 2 - 20)
      ctx.font = "11px monospace"
      ctx.fillStyle = "#a0a0a0"
      ctx.fillText("press SPACE / UP to start", W / 2, H / 2 + 10)
    }
  }, [])

  // Game loop
  useEffect(() => {
    if (!started || gameOver) return

    let animId: number

    const loop = () => {
      frame.current++

      // Gravity
      dvy.current += 0.55
      dy.current += dvy.current
      if (dy.current > GROUND_Y - DINO_H) {
        dy.current = GROUND_Y - DINO_H
        dvy.current = 0
      }

      // Ground scroll
      gx.current = (gx.current - spd.current) % TILE

      // Spawn obstacles
      if (frame.current > 30) {
        const lastObs = obs.current[obs.current.length - 1]
        if (!lastObs || W - lastObs.x > 140 + Math.random() * 160) {
          if (Math.random() < 0.035 + spd.current * 0.003) {
            obs.current.push({
              x: W,
              w: 10 + Math.floor(Math.random() * 10),
              h: 18 + Math.floor(Math.random() * 16),
            })
          }
        }
      }

      // Move obstacles
      for (let i = obs.current.length - 1; i >= 0; i--) {
        obs.current[i].x -= spd.current
        if (obs.current[i].x + obs.current[i].w < 0) obs.current.splice(i, 1)
      }

      // Collision
      for (const o of obs.current) {
        if (
          DINO_X + 3 < o.x + o.w - 1 &&
          DINO_X + DINO_W - 3 > o.x + 1 &&
          dy.current + 3 < (GROUND_Y - o.h) + o.h - 1 &&
          dy.current + DINO_H - 3 > GROUND_Y - o.h + 1
        ) {
          const finalScore = scoreVal.current
          if (finalScore > hiScore.current) hiScore.current = finalScore
          setGameOver(true)
          gameOverRef.current = true
          return
        }
      }

      // Score
      scoreVal.current = Math.floor(frame.current / 4)

      // Speed ramp
      if (frame.current % 200 === 0) spd.current = Math.min(16, spd.current + 0.5)

      draw()
      animId = requestAnimationFrame(loop)
    }

    animId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animId)
  }, [started, gameOver, draw])

  // Static draw for start/game-over screens
  useEffect(() => {
    if (started && !gameOver) return
    draw()
  }, [started, gameOver, draw])

  // Keyboard
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isJump = e.key === " " || e.key === "ArrowUp"
      if (!isJump) return
      e.preventDefault()
      if (gameOverRef.current) { reset(); return }
      if (!startedRef.current) { reset(); return }
      jump()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [reset, jump])

  const handleTap = useCallback(() => {
    if (gameOverRef.current) { reset(); return }
    if (!startedRef.current) { reset(); return }
    jump()
  }, [reset, jump])

  return (
    <div className="fixed inset-0 bg-black select-none overflow-hidden">
      {/* Top bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10 px-1">
        <div className="flex items-center gap-3">
          <span className="text-[10px] border border-white px-2 py-0.5 text-white uppercase tracking-widest">
            404
          </span>
          <span className="text-white font-bold text-sm uppercase tracking-widest">
            Dino Runner
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="text-[10px] text-muted-foreground uppercase tracking-widest hover:text-white transition-colors"
          >
            Reset
          </button>
          <Link
            href="/"
            className="text-[10px] text-muted-foreground uppercase tracking-widest hover:text-white transition-colors underline underline-offset-4"
          >
            Home
          </Link>
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="block touch-none"
        style={{
          width: "100vw",
          height: "100vh",
          objectFit: "contain",
          imageRendering: "pixelated",
        }}
        onPointerDown={(e) => { e.preventDefault(); handleTap() }}
      />
    </div>
  )
}
