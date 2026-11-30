import { motion } from 'framer-motion'
import { ExternalLink, Github, Star } from 'lucide-react'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'

function Preview({ p }) {
  if (p.image)
    return <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="shot" />
  return (
    <div className={`shot tone-${p.tone}`} role="img" aria-label={`${p.mark} preview`}>
      <span>{p.mark}</span>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <span className="section-label">What I've built</span>
          <h2 className="title">Featured Projects</h2>
        </Reveal>

        <div className="projects">
          {projects.map((p, k) => (
            <Reveal key={p.id} delay={k * 0.1}>
              <motion.article
                className="project card"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              >
                <Preview p={p} />
                <div className="pbody">
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>

                  {/* Tech stack */}
                  <ul className="chips" aria-label="Tech stack">
                    {p.tech.map((t) => (
                      <li key={t} className="pill pill-tech">{t}</li>
                    ))}
                  </ul>

                  {/* Features */}
                  <div className="feat-block">
                    <p className="feat-title"><Star size={12} className="accent" /> Key Features</p>
                    <ul className="feat">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="note">{p.note}</p>

                  <div className="row project-links">
                    <a className="btn btn-sm" href={p.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                    <a
                      className="btn btn-sm btn-ghost"
                      href={p.github !== '#' ? p.github : undefined}
                      target={p.github !== '#' ? '_blank' : undefined}
                      rel="noreferrer"
                      aria-label={`${p.mark} GitHub`}
                      aria-disabled={p.github === '#'}
                      style={p.github === '#' ? { opacity: 0.55, pointerEvents: 'none' } : {}}
                    >
                      <Github size={14} />
                      {p.github === '#' ? 'GitHub (soon)' : 'GitHub'}
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
