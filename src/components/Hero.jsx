import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ChevronDown, Code2, ArrowRight } from 'lucide-react'
import { profile } from '../data.js'

const words = ['modern websites', 'Django backends', 'clean interfaces', 'real-world skills']
const code = [
  'const smeet = {',
  "  role: 'Full Stack Developer',",
  "  status: 'learning every day',",
  "  passion: 'building real products',",
  "  goal: 'software internship',",
  '};',
]

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="glow g1" />
      <div className="glow g2" />
      <div className="glow g3" />

      <div className="wrap hero-grid">
        <div className="hero-text">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="badge-dot" />
            Available for internships
          </motion.div>

          <motion.p
            className="muted hero-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Smeet<br />Vyas
          </motion.h1>

          <motion.h2
            className="role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Aspiring Full Stack Developer, building{' '}
            <span className="swap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h2>

          <motion.p
            className="lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            Turning ideas into real, working products — through code, creativity, and a drive to keep improving every day.
          </motion.p>

          <motion.div
            className="row hero-cta"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <a className="btn" href="#projects">
              View Projects <ArrowRight size={16} />
            </a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={20} />
            </a>
          </motion.div>
        </div>

        {/* Terminal card */}
        <motion.div
          className="term glass"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ willChange: 'transform' }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <div className="dots">
              <i className="dot dot-red" />
              <i className="dot dot-yellow" />
              <i className="dot dot-green" />
              <Code2 size={14} className="muted" />
              <span className="term-label">smeet.js</span>
            </div>
            <pre>{code.join('\n')}</pre>
          </motion.div>
        </motion.div>
      </div>

      <a href="#about" className="scroll" aria-label="Scroll down">
        <ChevronDown />
      </a>
    </section>
  )
}
