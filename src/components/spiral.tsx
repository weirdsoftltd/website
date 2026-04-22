import type React from "react"
import { useEffect, useRef, useState } from "react"

interface SpiralAnimationProps {
  totalDots?: number
  dotRadius?: number
  margin?: number
  duration?: number
  dotColor?: string
  backgroundColor?: string
}

const SpiralAnimation: React.FC<SpiralAnimationProps> = ({
  totalDots = 500,
  dotRadius = 2,
  margin = 0,
  duration = 3,
  dotColor = "#fff",
  backgroundColor = "transparent",
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState(0)

  // Track container size with ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect
      setSize(Math.floor(width))
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // Redraw SVG whenever size or other props change
  useEffect(() => {
    if (!svgRef.current || size === 0) return
    const svg = svgRef.current
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
    const CENTER = size / 2
    const MAX_RADIUS = CENTER - margin - dotRadius
    const svgNS = "http://www.w3.org/2000/svg"

    svg.innerHTML = ""

    for (let i = 0; i < totalDots; i++) {
      const idx = i + 0.5
      const frac = idx / totalDots
      const r = Math.sqrt(frac) * MAX_RADIUS
      const theta = idx * GOLDEN_ANGLE
      const x = CENTER + r * Math.cos(theta)
      const y = CENTER + r * Math.sin(theta)

      const c = document.createElementNS(svgNS, "circle")
      c.setAttribute("cx", x.toString())
      c.setAttribute("cy", y.toString())
      c.setAttribute("r", dotRadius.toString())
      c.setAttribute("fill", dotColor)
      c.setAttribute("opacity", "0.6")
      svg.appendChild(c)

      const animR = document.createElementNS(svgNS, "animate")
      animR.setAttribute("attributeName", "r")
      animR.setAttribute(
        "values",
        `${dotRadius * 0.5};${dotRadius * 1.5};${dotRadius * 0.5}`,
      )
      animR.setAttribute("dur", `${duration}s`)
      animR.setAttribute("begin", `${frac * duration}s`)
      animR.setAttribute("repeatCount", "indefinite")
      animR.setAttribute("calcMode", "spline")
      animR.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1")
      c.appendChild(animR)

      const animO = document.createElementNS(svgNS, "animate")
      animO.setAttribute("attributeName", "opacity")
      animO.setAttribute("values", "0.3;1;0.3")
      animO.setAttribute("dur", `${duration}s`)
      animO.setAttribute("begin", `${frac * duration}s`)
      animO.setAttribute("repeatCount", "indefinite")
      animO.setAttribute("calcMode", "spline")
      animO.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1")
      c.appendChild(animO)
    }
  }, [size, totalDots, dotRadius, margin, duration, dotColor])

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor }}
    >
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ display: "block" }}
      />
    </div>
  )
}

export default SpiralAnimation
