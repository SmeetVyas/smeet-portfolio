import { skills } from '../data.js'
import Reveal from './Reveal.jsx'

const label = { practiced: 'Practiced', learning: 'Learning', basic: 'Basic' }

const categoryIcons = {
  Frontend: '🎨',
  Backend: '⚙️',
  Programming: '💻',
  Database: '🗄️',
  Tools: '🛠️',
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <span className="section-label">What I know</span>
          <h2 className="title">Skills</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="legend">
            <span className="pill practiced">Practiced</span>
            <span className="legend-sep">— built real projects with it</span>
            <span className="pill learning">Learning</span>
            <span className="legend-sep">— actively studying</span>
            <span className="pill basic">Basic</span>
            <span className="legend-sep">— early-stage familiarity</span>
          </div>
        </Reveal>

        <div className="grid3 skills-grid">
          {Object.entries(skills).map(([cat, list], k) => (
            <Reveal key={cat} delay={k * 0.07}>
              <div className="card skill-card">
                <div className="skill-cat-header">
                  <span className="skill-emoji">{categoryIcons[cat] || '📦'}</span>
                  <h3>{cat}</h3>
                </div>
                <ul className="chips">
                  {list.map(([n, s]) => (
                    <li key={n} className={`pill ${s}`} title={label[s]}>
                      {n}
                      {s !== 'practiced' && <em> ({label[s]})</em>}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
