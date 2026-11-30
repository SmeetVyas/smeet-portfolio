import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { nav } from '../data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Active section tracking
  useEffect(() => {
    const ids = nav.map((n) => n.toLowerCase())
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
      <div className="wrap nav-in">
        <a href="#home" className="logo" aria-label="Smeet Vyas, home">
          SMEET<span>VYAS</span>
        </a>

        <nav className={`links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {nav.map((n) => {
            const id = n.toLowerCase()
            return (
              <a
                key={n}
                href={`#${id}`}
                className={active === id ? 'nav-active' : ''}
                onClick={() => setOpen(false)}
              >
                {n}
              </a>
            )
          })}
          <a
            className="btn btn-sm"
            href="/Smeet_Vyas_Resume.pdf"
            download="Smeet_Vyas_Resume.pdf"
            onClick={() => setOpen(false)}
          >
            <Download size={14} /> Resume
          </a>
        </nav>

        <button
          className="burger"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
