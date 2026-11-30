import { GraduationCap, Compass, Target, Sprout, Code2, Layers, Rocket } from 'lucide-react'
import Reveal from './Reveal.jsx'

const cards = [
  [GraduationCap, 'Education', 'Diploma in IT at GMIU — currently in the 5th semester, building strong technical foundations.'],
  [Compass, 'Interests', 'Crafting web apps, exploring backend architectures, and solving real-world problems with code.'],
  [Target, 'Career Goal', 'Land a software development internship, contribute to real projects, and grow into a confident Full Stack Developer.'],
  [Sprout, 'Growth Mindset', 'Every project teaches something new. I embrace challenges, ship imperfect code, and iterate fast.'],
]

const highlights = [
  [Code2, '2+', 'Projects Shipped'],
  [Layers, '10+', 'Technologies Learned'],
  [Rocket, '5th', 'Semester, GMIU'],
]

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="wrap">
        <Reveal>
          <span className="section-label">Who I am</span>
          <h2 className="title">About me</h2>
        </Reveal>

        <div className="about-layout">
          {/* Summary / bio */}
          <Reveal delay={0.1} className="about-bio">
            <p className="big">
              Hey! I'm <strong className="accent-text">Smeet Vyas</strong> — a passionate Full Stack Developer in the making,
              currently studying Information Technology at{' '}
              <strong className="accent-text">Gyan Manjari Innovative University (GMIU)</strong>, Gujarat.
            </p>
            <p className="about-body">
              I love turning ideas into real, working products. Whether it's crafting a pixel-perfect frontend or wiring up a
              Django backend, I'm always eager to learn and build. Right now I'm focused on deepening my React and Django skills
              while actively looking for a <span className="highlight-chip">software internship</span> where I can contribute,
              grow, and work alongside experienced developers.
            </p>
            <p className="about-body">
              Outside of coding, I enjoy exploring how modern applications are designed, keeping up with tech trends, and
              continuously pushing the bar on my own projects.
            </p>

            {/* Quick stats */}
            <div className="about-stats">
              {highlights.map(([Icon, num, label]) => (
                <div key={label} className="stat-pill">
                  <Icon size={16} className="accent" />
                  <span className="stat-num">{num}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Cards */}
          <div className="about-cards">
            {cards.map(([Icon, h, p], k) => (
              <Reveal key={h} delay={0.1 + k * 0.07}>
                <div className="about-card card">
                  <div className="about-card-icon">
                    <Icon size={20} className="accent" />
                  </div>
                  <div>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
