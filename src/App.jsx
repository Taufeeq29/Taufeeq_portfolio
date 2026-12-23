import { useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import ParticleCanvas from './components/ParticleCanvas'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          e.target.querySelectorAll('.sk-fill').forEach((b) => {
            b.style.width = `${b.dataset.w}%`
          })
          obs.unobserve(e.target)
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach((el) => obs.observe(el))

    const tlObservers = []
    document.querySelectorAll('.tl-item').forEach((el, i) => {
      const o2 = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setTimeout(() => el.classList.add('in'), i * 180)
            o2.disconnect()
          }
        },
        { threshold: 0.15 }
      )
      o2.observe(el)
      tlObservers.push(o2)
    })

    return () => {
      obs.disconnect()
      tlObservers.forEach((o) => o.disconnect())
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <ParticleCanvas />
      <Loader />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Timeline />
      <Projects />
      <TechStack />
      <Contact />
      <Footer />
    </>
  )
}
