import { GraduationCap, CalendarDays, MapPin, BookOpen } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <Reveal>
          <span className="section-label">My background</span>
          <h2 className="title">Education</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="timeline">
            <div className="timeline-line" aria-hidden="true" />

            <div className="timeline-entry">
              <div className="node">
                <GraduationCap size={16} />
              </div>

              <div className="card edu-card">
                <div className="edu-header">
                  <div>
                    <h3>Diploma in Information Technology</h3>
                    <p className="accent edu-inst">Gyan Manjari Innovative University (GMIU)</p>
                  </div>
                  <span className="edu-badge">In Progress</span>
                </div>

                <div className="edu-meta">
                  <span className="edu-meta-item">
                    <CalendarDays size={13} /> 5th Semester · 2023 – Present
                  </span>
                  <span className="edu-meta-item">
                    <MapPin size={13} /> Gujarat, India
                  </span>
                </div>

                <p className="edu-desc">
                  Building a strong foundation in programming, databases, web development, networking, and software
                  engineering principles — complemented by hands-on projects and real-world coding practice.
                </p>

                <div className="edu-subjects">
                  {['Programming (C, C++, Java)', 'Web Development', 'Database Management', 'Data Structures', 'Software Engineering', 'Networking Fundamentals'].map((s) => (
                    <span key={s} className="edu-tag">
                      <BookOpen size={11} /> {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
