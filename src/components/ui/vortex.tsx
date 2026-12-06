"use client"

import { useEffect, useRef } from "react"
import { createNoise3D } from "simplex-noise"
import { cn } from "@/lib/utils"

export interface VortexProps {
  className?: string
  children?: React.ReactNode
  /** Number of particles */
  particleCount?: number
  /** Vertical spawn range from center */
  rangeY?: number
  /** Base hue for particles (0-360) */
  baseHue?: number
  /** Base particle speed */
  baseSpeed?: number
  /** Speed variation range */
  rangeSpeed?: number
  /** Base particle radius */
  baseRadius?: number
  /** Radius variation range */
  rangeRadius?: number
  /** Text to form in the background */
  text?: string
}

const TAU = 2 * Math.PI
const rand = (n: number) => n * Math.random()
const randRange = (n: number) => n - rand(2 * n)
const fadeInOut = (t: number, m: number) => {
  const hm = 0.5 * m
  return Math.abs(((t + hm) % m) - hm) / hm
}
const lerp = (n1: number, n2: number, speed: number) => (1 - speed) * n1 + speed * n2

export function Vortex({
  className,
  children,
  particleCount = 700,
  rangeY = 100,
  baseHue = 220,
  baseSpeed = 0.2,
  rangeSpeed = 1.5,
  baseRadius = 1,
  rangeRadius = 2,
  text = "GLM Revolution",
}: VortexProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const noise3D = createNoise3D()
    const particlePropCount = 9
    const particlePropsLength = particleCount * particlePropCount
    let particleProps = new Float32Array(particlePropsLength)
    let tick = 0
    let width = 0
    let height = 0
    let centerX = 0
    let centerY = 0

    // Text sampling
    let textPoints: { x: number; y: number }[] = []
    const sampleText = (txt: string, w: number, h: number) => {
      const offscreen = document.createElement("canvas")
      const offCtx = offscreen.getContext("2d")
      if (!offCtx) return []
      
      offscreen.width = w
      offscreen.height = h
      
      offCtx.fillStyle = "white"
      const fontSize = Math.min(w / 6, h / 3)
      offCtx.font = `900 ${fontSize}px Space Grotesk, sans-serif`
      offCtx.textAlign = "center"
      offCtx.textBaseline = "middle"
      offCtx.fillText(txt, w / 2, h / 2)
      
      const imageData = offCtx.getImageData(0, 0, w, h).data
      const points = []
      const step = 4 // Sample every 4 pixels
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const alpha = imageData[(y * w + x) * 4 + 3]
          if (alpha > 128) {
            points.push({ x, y })
          }
        }
      }
      return points
    }

    const baseTTL = 100
    const rangeTTL = 200
    const rangeHue = 60
    const noiseSteps = 3
    const xOff = 0.00125
    const yOff = 0.00125
    const zOff = 0.0005

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width
      canvas.height = height
      centerX = width * 0.5
      centerY = height * 0.5
      if (text) {
        textPoints = sampleText(text, width, height)
      }
    }

    const initParticle = (i: number) => {
      let x, y
      // Some particles start on the text
      if (textPoints.length > 0 && Math.random() < 0.3) {
        const pt = textPoints[Math.floor(Math.random() * textPoints.length)]
        x = pt.x + randRange(5)
        y = pt.y + randRange(5)
      } else {
        x = rand(width)
        y = centerY + randRange(rangeY)
      }
      
      const vx = 0
      const vy = 0
      const life = 0
      const ttl = baseTTL + rand(rangeTTL)
      const speed = baseSpeed + rand(rangeSpeed)
      const radius = baseRadius + rand(rangeRadius)
      const hue = baseHue + rand(rangeHue)
      particleProps.set([x, y, vx, vy, life, ttl, speed, radius, hue], i)
    }

    const initParticles = () => {
      tick = 0
      particleProps = new Float32Array(particlePropsLength)
      for (let i = 0; i < particlePropsLength; i += particlePropCount) {
        initParticle(i)
      }
    }

    const drawParticle = (
      x: number,
      y: number,
      x2: number,
      y2: number,
      life: number,
      ttl: number,
      radius: number,
      hue: number,
    ) => {
      ctx.save()
      ctx.lineCap = "round"
      ctx.lineWidth = radius
      ctx.strokeStyle = `hsla(${hue},100%,60%,${fadeInOut(life, ttl)})`
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      ctx.restore()
    }

    const updateParticle = (i: number) => {
      let x = particleProps[i]
      let y = particleProps[i + 1]
      const n = noise3D(x * xOff, y * yOff, tick * zOff) * noiseSteps * TAU
      let vx = lerp(particleProps[i + 2], Math.cos(n), 0.1)
      let vy = lerp(particleProps[i + 3], Math.sin(n), 0.1)
      let life = particleProps[i + 4]
      const ttl = particleProps[i + 5]
      const speed = particleProps[i + 6]
      const radius = particleProps[i + 7]
      const hue = particleProps[i + 8]

      // Attraction to text
      if (textPoints.length > 0) {
        // Find nearest point (optimization: just sample a few or use a grid, but here we just influence)
        // To make it efficient, we don't find the ABSOLUTE nearest for every particle every frame.
        // Instead, we just give a slight bias if they are near ANY text point or just random ones.
        const pt = textPoints[Math.floor(Math.random() * textPoints.length)]
        const dx = pt.x - x
        const dy = pt.y - y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          vx += dx * 0.01
          vy += dy * 0.01
        }
      }

      const x2 = x + vx * speed
      const y2 = y + vy * speed

      drawParticle(x, y, x2, y2, life, ttl, radius, hue)

      life++
      particleProps[i] = x2
      particleProps[i + 1] = y2
      particleProps[i + 2] = vx
      particleProps[i + 3] = vy
      particleProps[i + 4] = life

      const outOfBounds = x2 > width || x2 < 0 || y2 > height || y2 < 0
      if (outOfBounds || life > ttl) initParticle(i)
    }

    const renderGlow = () => {
      ctx.save()
      ctx.filter = "blur(8px) brightness(200%)"
      ctx.globalCompositeOperation = "lighter"
      ctx.drawImage(canvas, 0, 0)
      ctx.restore()
    }

    const draw = () => {
      tick++
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)" // Slight trail
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < particlePropsLength; i += particlePropCount) {
        updateParticle(i)
      }

      renderGlow()

      animationRef.current = requestAnimationFrame(draw)
    }

    resize()
    initParticles()
    animationRef.current = requestAnimationFrame(draw)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      resizeObserver.disconnect()
    }
  }, [particleCount, rangeY, baseHue, baseSpeed, rangeSpeed, baseRadius, rangeRadius, text])

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full overflow-hidden bg-black", className)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-50" />
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  )
}
