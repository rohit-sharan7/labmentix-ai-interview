import { useState } from 'react'
import NavLogo from './NavLogo'
import { ROLES, DIFFICULTY_MAP, DIFF_LABELS } from '../data'

export default function Setup({ initialRole, onBack, onStart }) {
  const [role, setRole] = useState(initialRole || 'Software Engineer')
  const diffs = DIFFICULTY_MAP[role] || DIFFICULTY_MAP.default
  const [difficulty, setDifficulty] = useState(diffs[0])
  const [qcount, setQcount] = useState(5)

  function handleRoleChange(r) {
    setRole(r)
    const d = DIFFICULTY_MAP[r] || DIFFICULTY_MAP.default
    setDifficulty(d[0])
  }

  const selectedRole = ROLES.find(r => r.key === role)
  const isLeetCode = role === 'LeetCode Coding Challenge'
  const isAptitude = role === 'Aptitude & Reasoning'

  const QCOUNTS = isLeetCode
    ? [{ label: '3 Problems', value: 3 }, { label: '5 Problems', value: 5 }]
    : [{ label: '3 Quick', value: 3 }, { label: '5 Standard', value: 5 }, { label: '8 Full', value: 8 }]

  return (
    <div style={{ flexDirection: 'column', minHeight: '100vh', display: 'flex' }}>
      <nav>
        <NavLogo />
        <button className="btn-secondary" onClick={onBack}>← Back</button>
      </nav>

      <div className="setup-wrap">
        <div>
          <div style={{ marginBottom: 6 }}>
            {isLeetCode && <div className="section-badge badge-coding">🧩 Coding Platform</div>}
            {isAptitude && <div className="section-badge badge-aptitude">🧮 Aptitude Test</div>}
            {!isLeetCode && !isAptitude && <div className="section-badge badge-interview">🎤 Technical Interview</div>}
          </div>
          <div className="setup-title">Configure Your Session</div>
          <div className="setup-sub">Select track, difficulty, and number of questions</div>
        </div>

        <div className="option-group">
          <div className="option-label">Select Track</div>
          <div className="roles-chip-grid">
            {ROLES.map(r => (
              <div key={r.key} className={`role-chip-sm${role === r.key ? ' selected' : ''}`} onClick={() => handleRoleChange(r.key)}>
                <span className="ri">{r.icon}</span>
                <span>{r.short}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-label">{isLeetCode ? 'Difficulty' : isAptitude ? 'Category' : 'Experience Level'}</div>
          <div className="chips-row">
            {diffs.map(d => (
              <div key={d} className={`chip${difficulty === d ? ' selected' : ''}`} onClick={() => setDifficulty(d)}>
                {DIFF_LABELS[d] || d}
              </div>
            ))}
          </div>
        </div>

        {isLeetCode && (
          <div className="option-group">
            <div className="option-label">Preferred Language</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>You can switch languages per-question during the session</div>
          </div>
        )}

        <div className="option-group">
          <div className="option-label">Session Length</div>
          <div className="chips-row">
            {QCOUNTS.map(q => (
              <div key={q.value} className={`chip${qcount === q.value ? ' selected' : ''}`} onClick={() => setQcount(q.value)}>
                {q.label}
              </div>
            ))}
          </div>
        </div>

        {selectedRole && (
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 14, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 28 }}>{selectedRole.icon}</div>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>{selectedRole.key}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>
                {qcount} questions · {DIFF_LABELS[difficulty] || difficulty} · {isLeetCode ? 'Multi-language code editor' : isAptitude ? 'Written + working' : 'Verbal/typed answers with AI scoring'}
              </div>
            </div>
          </div>
        )}

        <button className="btn-primary" style={{ alignSelf: 'flex-start', padding: '14px 34px', fontSize: 15 }} onClick={() => onStart({ role, difficulty, questionCount: qcount })}>
          {isLeetCode ? 'Start Coding Session →' : isAptitude ? 'Start Aptitude Test →' : 'Start Interview →'}
        </button>
      </div>
    </div>
  )
}
