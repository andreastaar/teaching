import { useEffect, useRef } from 'react'

export default function RadarSweep() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const cx = canvas.width / 2
    const cy = canvas.height / 2
    const styles = getComputedStyle(document.documentElement)
    const color = (v) => styles.getPropertyValue(v).trim()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function drawRings() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = color('--steel')
      ctx.globalAlpha = 0.25
      ;[0.2, 0.4, 0.6, 0.8, 1.0].forEach((r) => {
        ctx.beginPath()
        ctx.arc(cx, cy, r * (canvas.width / 2 - 4), 0, Math.PI * 2)
        ctx.lineWidth = 1
        ctx.stroke()
      })
      ctx.globalAlpha = 1
    }

    function drawSweep(angle) {
      const grad = ctx.createLinearGradient(
        cx,
        cy,
        cx + Math.cos(angle) * cx,
        cy + Math.sin(angle) * cy,
      )
      grad.addColorStop(0, color('--phosphor'))
      grad.addColorStop(1, 'transparent')
      ctx.strokeStyle = grad
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(angle) * cx, cy + Math.sin(angle) * cy)
      ctx.stroke()
    }

    if (reduced) {
      drawRings()
      drawSweep(-Math.PI / 3)
      return
    }

    let angle = 0
    let frameId
    function frame() {
      drawRings()
      angle += 0.008
      drawSweep(angle)
      frameId = requestAnimationFrame(frame)
    }
    frameId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return <canvas ref={canvasRef} width={520} height={520} aria-hidden="true" />
}
