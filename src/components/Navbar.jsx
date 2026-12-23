import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#timeline', label: 'Journey' },
  { href: '#projects', label: 'Projects' },
  { href: '#techstack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [stuck, setStuck] = useState(false)
  const [mobOpen, setMobOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav id="nav" className={stuck ? 'stuck' : ''}>
      <a href="#hero" className="nav-logo">
        TAUFEEQ RAHMAN
      </a>
      <ul className={`nav-links${mobOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setMobOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="nav-btn">
        Let&rsquo;s Talk &rarr;
      </a>
      <button
        className="ham"
        aria-label="Toggle menu"
        onClick={() => setMobOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}
