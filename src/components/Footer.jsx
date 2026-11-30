import { Github, Heart } from 'lucide-react'
import { profile } from '../data.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <a href="#home" className="logo foot-logo" aria-label="Back to top">
          SMEET<span>VYAS</span>
        </a>
        <p className="muted foot-copy">
          © {year} Smeet Vyas · Built with React, Vite &amp; Framer Motion
        </p>
        <div className="foot-right">
          <span className="muted small foot-made">
            Made with <Heart size={12} className="accent" fill="currentColor" /> in Gujarat
          </span>
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
