
import { useEffect, useRef } from "react"

type BinaryDigit = {
  x: number
  y: number
  baseX: number
  speed: number
  offsetX: number
  offsetY: number
  velocityX: number
  velocityY: number
  value: string
  opacity: number
  size: number
}

function InteractiveCircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")

    if (!canvas || !context) return

    let animationFrame = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

    let mouseX = -1000
    let mouseY = -1000
    let smoothMouseX = mouseX
    let smoothMouseY = mouseY

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const isTouchDevice = window.matchMedia(
      "(pointer: coarse)"
    ).matches

    // Smaller cursor interaction area and fewer background digits.
    const interactionRadius = 45
    const glowRadius = 70
    const spacing = 30

    let digits: BinaryDigit[] = []

    const getColors = () => {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark"

      return isDark
        ? {
            primary: "91, 166, 255",
            secondary: "63, 185, 80",
            glow: "91, 166, 255",
          }
        : {
            primary: "225, 29, 72",
            secondary: "79, 70, 229",
            glow: "225, 29, 72",
          }
    }

    const createDigits = () => {
      const columns = Math.ceil(width / spacing)
      const rows = Math.ceil(height / 34)

      digits = []

      for (let column = 0; column < columns; column += 1) {
        for (let row = 0; row < rows; row += 1) {
          // Lower probability creates a less crowded background.
          if (Math.random() > 0.25) continue

          const x = column * spacing + Math.random() * 10
          const y = row * 38 + Math.random() * height

          digits.push({
            x,
            y,
            baseX: x,
            speed: 0.3 + Math.random() * 0.6,
            offsetX: 0,
            offsetY: 0,
            velocityX: 0,
            velocityY: 0,
            value: Math.random() > 0.5 ? "1" : "0",
            opacity: 0.10 + Math.random() * 0.13,
            size: 11 + Math.random() * 4,
          })
        }
      }
    }

    const addInteractionDigits = () => {
      if (isTouchDevice || mouseX < -500) return

      // Only add one or two digits at a time.
      const amount = 1 + Math.floor(Math.random() * 2)

      for (let i = 0; i < amount; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const distance = Math.random() * interactionRadius

        const x = mouseX + Math.cos(angle) * distance
        const y = mouseY + Math.sin(angle) * distance

        digits.push({
          x,
          y,
          baseX: x,
          speed: 0.35 + Math.random() * 0.8,
          offsetX: 0,
          offsetY: 0,
          velocityX: (Math.random() - 0.5) * 1.2,
          velocityY: -Math.random() * 1.2,
          value: Math.random() > 0.5 ? "1" : "0",
          opacity: 0.3 + Math.random() * 0.2,
          size: 11 + Math.random() * 4,
        })
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return

      mouseX = event.clientX
      mouseY = event.clientY
    }

    const handlePointerLeave = () => {
      mouseX = -1000
      mouseY = -1000
    }

    const draw = () => {
      const colors = getColors()

      context.clearRect(0, 0, width, height)

      smoothMouseX += (mouseX - smoothMouseX) * 0.15
      smoothMouseY += (mouseY - smoothMouseY) * 0.15

      // Smaller cursor glow.
      if (!isTouchDevice && mouseX > -500) {
        const glow = context.createRadialGradient(
          smoothMouseX,
          smoothMouseY,
          0,
          smoothMouseX,
          smoothMouseY,
          glowRadius
        )

        glow.addColorStop(0, `rgba(${colors.glow}, 0.08)`)
        glow.addColorStop(0.5, `rgba(${colors.glow}, 0.025)`)
        glow.addColorStop(1, `rgba(${colors.glow}, 0)`)

        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      }

      // Introduce fewer extra digits near the cursor.
      if (!reducedMotion && !isTouchDevice && mouseX > -500) {
        if (Math.random() > 0.985) {
          addInteractionDigits()
        }
      }

      digits.forEach((digit) => {
        const dx = digit.x + digit.offsetX - smoothMouseX
        const dy = digit.y + digit.offsetY - smoothMouseY
        const distance = Math.hypot(dx, dy)

        let interaction = 0

        if (!isTouchDevice && mouseX > -500) {
          interaction = Math.max(
            0,
            1 - distance / interactionRadius
          )
        }

        // Push nearby digits away from the cursor.
        if (interaction > 0 && !reducedMotion) {
          const force = interaction * 1.5

          digit.velocityX += (dx / (distance || 1)) * force
          digit.velocityY += (dy / (distance || 1)) * force
        }

        // Natural falling motion.
        if (!reducedMotion) {
          digit.y += digit.speed
          digit.offsetX += digit.velocityX
          digit.offsetY += digit.velocityY

          digit.velocityX *= 0.90
          digit.velocityY *= 0.90

          digit.offsetX *= 0.96
          digit.offsetY *= 0.96

          if (digit.y > height + 40) {
            digit.y = -30 - Math.random() * 100
            digit.offsetX = 0
            digit.offsetY = 0
            digit.velocityX = 0
            digit.velocityY = 0
            digit.value = Math.random() > 0.5 ? "1" : "0"
          }
        }

        const opacity = Math.min(
          1,
          digit.opacity + interaction * 0.65
        )

        const color =
          Math.random() > 0.5
            ? colors.primary
            : colors.secondary

        context.font = `${digit.size}px monospace`
        context.textAlign = "center"
        context.fillStyle = `rgba(${color}, ${opacity})`

        if (interaction > 0.1) {
          context.shadowBlur = interaction * 12
          context.shadowColor = `rgba(${colors.glow}, 0.8)`
        } else {
          context.shadowBlur = 0
        }

        context.fillText(
          digit.value,
          digit.x + digit.offsetX,
          digit.y + digit.offsetY
        )
      })

      context.shadowBlur = 0

      // Remove temporary digits after they leave the screen.
      digits = digits.filter(
        (digit) =>
          digit.y < height + 100 &&
          digit.x + digit.offsetX > -100 &&
          digit.x + digit.offsetX < width + 100
      )

      if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(draw)
      }
    }

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      createDigits()

      if (reducedMotion) {
        draw()
      }
    }

    resizeCanvas()

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(draw)
    }

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("pointermove", handlePointerMove)
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    )

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("pointermove", handlePointerMove)
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      )
    }
  }, [])

  return (
    <div className="binary-background" aria-hidden="true">
      <canvas ref={canvasRef} className="binary-canvas" />
    </div>
  )
}

export default InteractiveCircuitBackground
