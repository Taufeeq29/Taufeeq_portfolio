import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const curRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mx = 0
    let my = 0
    let rx = 0
    let ry = 0
    let animId

    const onMouseMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (curRef.current) {
        curRef.current.style.left = `${mx}px`
        curRef.current.style.top = `${my}px`
      }
    }

    const onMouseOver = (e) => {
      if (e.target.closest('a, button')) {
        curRef.current?.classList.add('hover')
        ringRef.current?.classList.add('hover')
      }
    }

    const onMouseOut = (e) => {
      if (e.target.closest('a, button')) {
        curRef.current?.classList.remove('hover')
        ringRef.current?.classList.remove('hover')
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top = `${ry}px`
      }
      animId = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    animId = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div id="cur" ref={curRef} />
      <div id="cur-ring" ref={ringRef} />
    </>
  )
}
