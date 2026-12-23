import { useEffect, useState } from 'react'

const NAME = 'Taufeeq Rahman'

export default function Loader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div id="loader" className={hidden ? 'out' : ''}>
      <div className="ld-name">
        {NAME.split('').map((char, i) => (
          <span
            key={i}
            className="ld-char"
            style={{ animationDelay: `${0.04 * i}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
      <div className="ld-role">Full Stack Developer &middot; AI/ML Enthusiast</div>
      <div className="ld-bar">
        <div className="ld-fill" />
      </div>
    </div>
  )
}
