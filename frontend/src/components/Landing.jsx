import NavLogo from './NavLogo'
import { ROLES, DIFF_LABELS } from '../data'

export default function Landing({ onStart }) {
  const interviewRoles = ROLES.filter(r => r.type === 'interview')

  return (
    <div style={{ flexDirection: 'column', minHeight: '100vh', display: 'flex' }}>
      <nav>
        <NavLogo />
        <div className="nav-right">
          <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => onStart('Aptitude & Reasoning')}>Aptitude Test</button>
          <button className="btn-primary" onClick={() => onStart('LeetCode Coding Challenge')}>Start Coding →</button>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-badge">
          <span>✦</span> AI-Powered Interview Platform for Students
        </div>
        <h1>Ace Your <span className="accent">Technical Interview</span> with Confidence</h1>
        <p>Real LeetCode-style coding challenges, aptitude tests, and role-based mock interviews across 10 career tracks — all with instant AI feedback.</p>
        <div className="hero-btns">
          <button className="btn-primary" style={{ padding: '12px 28px', fontSize: 15 }} onClick={() => onStart('Software Engineer')}>
            Start Technical Interview →
          </button>
          <button className="btn-secondary" style={{ padding: '12px 24px', fontSize: 15 }} onClick={() => onStart('LeetCode Coding Challenge')}>
            🧩 Try Coding Challenges
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat"><div className="stat-val">10</div><div className="stat-lbl">Career Tracks</div></div>
        <div className="stat"><div className="stat-val">3</div><div className="stat-lbl">Difficulty Levels</div></div>
        <div className="stat"><div className="stat-val">6</div><div className="stat-lbl">Languages</div></div>
        <div className="stat"><div className="stat-val">AI</div><div className="stat-lbl">Instant Feedback</div></div>
      </div>

      {/* Technical Interview section */}
      <div className="section">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
          <div className="section-badge badge-interview">🎤 Technical Interview Simulator</div>
          <div className="section-title">Role-Based Mock Interviews</div>
          <div className="section-sub">Simulate real interviews for 8 professional roles with AI evaluation</div>
        </div>
        <div className="tracks-grid">
          {interviewRoles.map(r => (
            <div key={r.key} className="track-card" style={{ '--c': r.color, '--c-bg': r.color + '22' }} onClick={() => onStart(r.key)}>
              <div className="track-icon"><span>{r.icon}</span></div>
              <div className="track-name">{r.key}</div>
              <div className="track-tag" style={{ color: r.color }}>{r.tag}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LeetCode & Aptitude */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, margin: '0 28px 32px', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ padding: '28px', background: 'rgba(234,88,12,0.05)', borderRight: '1px solid var(--border)' }}>
          <div className="section-badge badge-coding" style={{ marginBottom: 14 }}>🧩 Coding Platform</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>LeetCode Challenges</div>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 18 }}>
            Easy, Medium, and Hard DSA problems with multi-language support — Python, JavaScript, Java, C++, Go, Rust.
          </p>
          <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)' }} onClick={() => onStart('LeetCode Coding Challenge')}>
            Start Coding →
          </button>
        </div>
        <div style={{ padding: '28px', background: 'rgba(5,150,105,0.05)' }}>
          <div className="section-badge badge-aptitude" style={{ marginBottom: 14 }}>🧮 Psychometric Test</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Aptitude & Reasoning</div>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 18 }}>
            Quantitative math, logical reasoning, and verbal reasoning questions for placement tests and campus drives.
          </p>
          <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #059669, #10b981)' }} onClick={() => onStart('Aptitude & Reasoning')}>
            Take Aptitude Test →
          </button>
        </div>
      </div>

      {/* How it works */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-title">How It Works</div>
        <div className="section-sub">Three steps to sharpen your interview skills</div>
        <div className="steps-row">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Choose Your Track</h3>
            <p>Pick from technical interviews, LeetCode coding, aptitude tests, or any of 8 professional role tracks. Set difficulty.</p>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Attempt Questions</h3>
            <p>For coding: choose your language and write code. For interviews: speak or type. For aptitude: write explanations with working.</p>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <h3>Get AI Feedback</h3>
            <p>Instant scoring with detailed explanations, model answers, and key concepts to review — every question, every time.</p>
          </div>
        </div>
      </div>

      <footer>© 2026 Labmentix · AI Interview &amp; Assessment Platform</footer>
    </div>
  )
}
