import { useEffect, useState } from 'react'
import { Download, FileText, AlertCircle } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function Resume() {
  const [status, setStatus] = useState('checking') // 'checking' | 'available' | 'unavailable'

  useEffect(() => {
    // FIX: check only status code, not content-type (servers may return application/octet-stream)
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((r) => setStatus(r.ok ? 'available' : 'unavailable'))
      .catch(() => setStatus('unavailable'))
  }, [])

  return (
    <section id="resume" className="section">
      <div className="wrap">
        <Reveal>
          <div className="card resume-card center">
            <div className="resume-icon-wrap">
              <FileText size={36} className="accent" />
            </div>
            <h2 className="title sm">My Resume</h2>
            <p className="muted resume-sub">
              A full overview of my education, skills, and projects — ready to download.
            </p>

            {status === 'checking' && (
              <button className="btn" disabled>
                <Download size={16} /> Checking…
              </button>
            )}

            {status === 'available' && (
              <>
                <a className="btn" href="/resume.pdf" download="Smeet_Vyas_Resume.pdf">
                  <Download size={16} /> Download Resume
                </a>
                <p className="muted small">PDF · Updated 2024</p>
              </>
            )}

            {status === 'unavailable' && (
              <>
                <button className="btn" disabled aria-disabled="true">
                  <Download size={16} /> Resume Coming Soon
                </button>
                <p className="muted small resume-hint">
                  <AlertCircle size={12} /> Place your file at <code>public/resume.pdf</code> to enable this button.
                </p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
