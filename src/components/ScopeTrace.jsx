import { useEffect, useRef } from 'react'

export default function ScopeTrace() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const w = canvas.width
    const h = canvas.height
    const styles = getComputedStyle(document.documentElement)
    const trace = styles.getPropertyValue('--scope-trace').trim()
    const grid = styles.getPropertyValue('--scope-grid').trim()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function drawGrid() {
      ctx.strokeStyle = grid
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += 20) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
    }

    function wave(x, t) {
      return h / 2 + Math.sin(x * 0.045 + t) * 22 + Math.sin(x * 0.11 + t * 1.7) * 8
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h)
      drawGrid()
      ctx.strokeStyle = trace
      ctx.lineWidth = 2
      ctx.shadowColor = trace
      ctx.shadowBlur = reduced ? 0 : 6
      ctx.beginPath()
      for (let x = 0; x <= w; x += 2) {
        const y = wave(x, t)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.shadowBlur = 0
    }

    if (reduced) {
      draw(0)
      return
    }

    let t0 = 0
    let frameId
    function frame() {
      t0 += 0.05
      draw(t0)
      frameId = requestAnimationFrame(frame)
    }
    frameId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return <canvas ref={canvasRef} width={360} height={140} />
}
