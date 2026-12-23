import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ct = cv.getContext('2d')
    let W = (cv.width = window.innerWidth)
    let H = (cv.height = window.innerHeight)
    let animId

    const resize = () => {
      W = cv.width = window.innerWidth
      H = cv.height = window.innerHeight
    }

    window.addEventListener('resize', resize)

    const pts = Array.from({ length: 90 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.4,
      o: Math.random() * 0.3 + 0.08,
    }))

    const draw = () => {
      ct.clearRect(0, 0, W, H)

      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
        ct.beginPath()
        ct.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ct.fillStyle = `rgba(0,245,196,${p.o})`
        ct.fill()
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 130) {
            ct.beginPath()
            ct.moveTo(pts[i].x, pts[i].y)
            ct.lineTo(pts[j].x, pts[j].y)
            ct.strokeStyle = `rgba(0,245,196,${0.055 * (1 - d / 130)})`
            ct.lineWidth = 0.5
            ct.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas id="canvas" ref={canvasRef} />
}
