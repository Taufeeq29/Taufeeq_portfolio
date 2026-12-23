import { useEffect, useRef, useState } from 'react'
import { TYPED_PHRASES } from '../data/portfolioData'

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const heroRightRef = useRef(null)

  useEffect(() => {
    let pi = 0
    let ci = 0
    let del = false
    let timeoutId

    const type = () => {
      const ph = TYPED_PHRASES[pi]
      if (!del) {
        ci++
        setTypedText(ph.slice(0, ci))
        if (ci === ph.length) {
          del = true
          timeoutId = setTimeout(type, 2200)
          return
        }
      } else {
        ci--
        setTypedText(ph.slice(0, ci))
        if (ci === 0) {
          del = false
          pi = (pi + 1) % TYPED_PHRASES.length
        }
      }
      timeoutId = setTimeout(type, del ? 55 : 105)
    }

    const startTimer = setTimeout(type, 3200)
    return () => {
      clearTimeout(startTimer)
      clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!heroRightRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 18
      const y = (e.clientY / window.innerHeight - 0.5) * 18
      heroRightRef.current.style.transform = `perspective(1000px) rotateY(${x * 0.25}deg) rotateX(${-y * 0.25}deg)`
    }
    document.addEventListener('mousemove', onMouseMove)
    return () => document.removeEventListener('mousemove', onMouseMove)
  }, [])

  return (
    <section id="hero">
      <div className="hero-inner">
        <div>
          <div className="hero-badge">
            <div className="badge-dot" /> Available for Opportunities
          </div>
          <h1 className="hero-h1">
            <span className="h1-line">
              <span className="h1-word">Building Digital</span>
            </span>
            <span className="h1-line">
              <span className="h1-word">Experiences That</span>
            </span>
            <span className="h1-line">
              <span className="h1-word grad">Feel Alive.</span>
            </span>
          </h1>
          <p className="hero-sub">
            Full Stack Developer passionate about creating scalable web applications and exploring
            AI-powered solutions.
          </p>
          <div className="typed-line">
            <span id="typed">{typedText}</span>
            <span className="caret" />
          </div>
          <div className="hero-btns">
            <a href="#projects" className="btn-glow">
              View Projects &#x2197;
            </a>
            <a
              href="https://github.com/Taufeeq29"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              GitHub &#x2197;
            </a>
            <a href="#contact" className="btn-purple">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-right" ref={heroRightRef}>
          <div className="avatar-outer">
            <div className="avatar-inner">
              <img
                src="/taufeeq-photo.jpg"
                alt="Taufeeq Rahman"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          </div>
          <div className="orbit1" />
          <div className="orbit2" />
          <div className="orbit3" />
          <div className="fi fi1">&#x269B;&#xFE0F; React.js</div>
          <div className="fi fi2">&#x2615; Spring Boot</div>
          <div className="fi fi3">&#x1F40D; Python</div>
          <div className="fi fi4">&#x1F916; AI / ML</div>
        </div>
      </div>
    </section>
  )
}
